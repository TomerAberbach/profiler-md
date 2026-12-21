# Wall time profile diff

Spent 5.36s → 5.88s (+523.72ms, +9.8%) over 3,125 → 3,102 samples (1.7ms → 1.9ms per sample).

| Category         | Change |     Delta |             % |              Time |       Samples |
| ---------------- | -----: | --------: | ------------: | ----------------: | ------------: |
| Third-party      | +10.0% | +370.44ms | 69.0% → 69.1% |     3.69s → 4.07s | 2,150 → 2,168 |
| Standard library |  +1.5% |  +23.06ms | 27.8% → 25.7% |     1.49s → 1.51s |     872 → 812 |
| Native           | +76.4% | +130.23ms |   3.2% → 5.1% | 170.6ms → 300.8ms |     103 → 122 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 5.34s → 5.81s (99.7% → 98.8%) Main() at Profile.Program
│   ├── 4.47s → 4.66s (83.4% → 79.2%) DeserializeObject(String, Type, JsonSerializerSettings) at Newtonsoft.Json.JsonConvert
│   │   ├── 4.38s → 4.59s (81.9% → 78.1%) DeserializeInternal(JsonReader, Type) at Newtonsoft.Json.JsonSerializer
│   │   │   └── 4.38s → 4.58s (81.8% → 77.9%) Deserialize(JsonReader, Type, bool) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
│   │   │       └── 4.34s → 4.54s (81.1% → 77.2%) CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)
│   │   │           ├── … 3.01s → 3.16s (56.1% → 53.8%) CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
│   │   │           │   ├── 2.95s → 3.11s (55.2% → 52.9%, self 1.2% → 1.4%) PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)
│   │   │           │   │   ├── 2.78s → 2.88s (52.0% → 48.9%, self 49.3% → 45.1%, self 50.4% → 46.6% globally) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
│   │   │           │   │   │   ├── 95.2ms → 136.9ms (1.8% → 2.3%, self 0.7%) ReadNumberValue(ReadType) at Newtonsoft.Json.JsonTextReader
│   │   │           │   │   │   │   └── 55.3ms → 97.7ms (1.0% → 1.7%, self 0.3% → 1.1%) ParseReadNumber(ReadType, wchar, int32)
│   │   │           │   │   │   │       └── 21.3ms → 16.9ms (0.4% → 0.3%) TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&) at System.Number
│   │   │           │   │   │   ├── 14.1ms → 38.6ms (0.3% → 0.7%) ParseValue() at Newtonsoft.Json.JsonTextReader
│   │   │           │   │   │   └── 33.2ms → 47.0ms (0.6% → 0.8%) 2 more callees, led by (0.6% → 0.7%) ReadStringValue(ReadType) at Newtonsoft.Json.JsonTextReader
│   │   │           │   │   ├── 58.2ms → 82.1ms (1.1% → 1.4%) ParseObject() at Newtonsoft.Json.JsonTextReader
│   │   │           │   │   │   └── 55.6ms → 80.3ms (1.0% → 1.4%, self 0.5% → 0.8%) ParseProperty()
│   │   │           │   │   │       └── 23.9ms → 28.9ms (0.4% → 0.5%, self 1.2% → 1.5% globally) ReadStringIntoBuffer(wchar)
│   │   │           │   │   └── 47.0ms → 73.7ms (0.9% → 1.3%) 4 more callees, led by (0.5% → 0.6%) Read() at Newtonsoft.Json.JsonTextReader
│   │   │           │   └── 50.6ms → 51.0ms (0.9%) 3 more callees, led by (0.8% → 0.6%) ParseObject() at Newtonsoft.Json.JsonTextReader
│   │   │           └── … 1.33s → 1.36s (24.9% → 23.1%) CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
│   │   │               ├── 1.24s → 1.18s (23.1% → 20.1%, self 23.1% → 20.0%, self 24.6% → 21.2% globally) System.Collections.ICollection.CopyTo(Array, int32) at System.Collections.Generic.List`1[System.__Canon]
│   │   │               └── 97.2ms → 171.6ms (1.8% → 2.9%, self 0.5% → 0.6%) PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)
│   │   │                   ├── 54.7ms → 104.6ms (1.0% → 1.8%) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
│   │   │                   │   └── 39.8ms → 79.6ms (0.7% → 1.4%, self 0.3% → 0.5%) ReadStringValue(ReadType) at Newtonsoft.Json.JsonTextReader
│   │   │                   │       └── 12.1ms → 24.1ms (0.2% → 0.4%) ReadStringIntoBuffer(wchar)
│   │   │                   └── 7.7ms → 24.3ms (0.1% → 0.4%) System.Collections.IList.Add(Object) at System.Collections.Generic.List`1[System.__Canon]
│   │   └── 81.7ms → 64.3ms (1.5% → 1.1%) 2 more callees, led by (1.3% → 0.9%) Deserialize(JsonReader, Type) at Newtonsoft.Json.JsonSerializer
│   ├── 471.7ms → 610.7ms (8.8% → 10.4%) SerializeObjectInternal(Object, Type, JsonSerializer) at Newtonsoft.Json.JsonConvert
│   │   └── … 425.5ms → 573.8ms (7.9% → 9.8%, self 0.4% → 0.7%) SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
│   │       ├── … 108.5ms → 137.5ms (2.0% → 2.3%) WriteValue(JsonWriter, PrimitiveTypeCode, Object) at Newtonsoft.Json.JsonWriter
│   │       │   ├── 47.8ms → 87.2ms (0.9% → 1.5%) WriteValue(float64) at Newtonsoft.Json.JsonTextWriter
│   │       │   │   └── 25.8ms → 69.7ms (0.5% → 1.2%) FormatDouble(float64, String, NumberFormatInfo) at System.Number
│   │       │   │       └── 22.3ms → 53.5ms (0.4% → 0.9%) 2 more callees, led by (0.4% → 0.8%) FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)
│   │       │   └── 39.0ms → 34.4ms (0.7% → 0.6%) WriteEscapedJavaScriptString(TextWriter, String, wchar, bool, bool[], StringEscapeHandling, IArrayPool`1<wchar>, wchar[]&) at Newtonsoft.Json.Utilities.JavaScriptUtils
│   │       ├── … 85.9ms → 146.2ms (1.6% → 2.5%, self 1.0% → 2.0%) SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
│   │       │   └── 17.5ms → 6.2ms (0.3% → 0.1%) IsInstance_Helper(void*, Object) at System.Runtime.CompilerServices.CastHelpers
│   │       └── 210.8ms → 250.0ms (3.9% → 4.3%) 3 more callees, led by (3.6% → 3.8%) SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
│   └── 399.4ms → 539.8ms (7.5% → 9.2%) 5 more callees, led by (5.1% → 5.6%) DeserializeObject(String) at Newtonsoft.Json.JsonConvert
└── … 16.9ms → 70.6ms (0.3% → 1.2%) CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions) at System.Diagnostics.Tracing.EventSource
    ├── 9.3ms → 23.3ms (0.2% → 0.4%) CreateManifest() at System.Diagnostics.Tracing.ManifestBuilder
    └── … 1.6ms → 19.6ms (<0.1% → 0.3%, self 3.2% → 5.1% globally) UNMANAGED_CODE_TIME
```

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in wall time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|   Change |     Delta |             % |              Time |       Samples | Function                                                                                                       | Location                                                                   |
| -------: | --------: | ------------: | ----------------: | ------------: | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
|   +76.4% | +130.23ms |   3.2% → 5.1% | 170.6ms → 300.8ms |     103 → 122 | `UNMANAGED_CODE_TIME`                                                                                          | `<unknown>`                                                                |
|  +132.0% |  +75.55ms |   1.1% → 2.3% |  57.2ms → 132.8ms |       35 → 64 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`               |
|  +180.7% |  +40.71ms |   0.4% → 1.1% |   22.5ms → 63.2ms |       13 → 30 | `ParseReadNumber(ReadType, wchar, int32)`                                                                      | `Newtonsoft.Json.JsonTextReader`                                           |
|    +1.5% |  +39.65ms | 50.4% → 46.6% |     2.70s → 2.74s | 1,577 → 1,514 | `ReadForType(JsonContract, bool)`                                                                              | `Newtonsoft.Json.JsonReader`                                               |
|  +121.6% |  +24.71ms |   0.4% → 0.8% |   20.3ms → 45.0ms |       12 → 22 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`               |
|   +33.5% |  +21.60ms |   1.2% → 1.5% |   64.5ms → 86.1ms |       38 → 42 | `ReadStringIntoBuffer(wchar)`                                                                                  | `Newtonsoft.Json.JsonTextReader`                                           |
|   +43.4% |  +19.15ms |   0.8% → 1.1% |   44.1ms → 63.3ms |       26 → 32 | `ParseProperty()`                                                                                              | `Newtonsoft.Json.JsonTextReader`                                           |
|   +82.0% |  +17.44ms |   0.4% → 0.7% |   21.3ms → 38.7ms |       11 → 14 | `ParseValue()`                                                                                                 | `Newtonsoft.Json.JsonTextReader`                                           |
|  +501.6% |  +17.23ms |   0.1% → 0.4% |    3.4ms → 20.7ms |         2 → 8 | `FormatDouble(float64, String, NumberFormatInfo)`                                                              | `System.Number`                                                            |
| +1040.1% |  +17.03ms |  <0.1% → 0.3% |    1.6ms → 18.7ms |         1 → 9 | ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)``                   | `System.Number`                                                            |
|      new |  +16.89ms |   0.0% → 0.3% |      0ms → 16.9ms |         0 → 9 | `IndexOf(!0[], !0, int32, int32)`                                                                              | ``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]``    |
|   +23.4% |  +16.12ms |   1.3% → 1.4% |   68.9ms → 85.1ms |       38 → 44 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`               |
|  +944.3% |  +16.04ms |  <0.1% → 0.3% |    1.7ms → 17.7ms |         1 → 9 | `System.Collections.IList.Add(Object)`                                                                         | ``System.Collections.Generic.List`1[System.__Canon]``                      |
|  +104.2% |  +15.05ms |   0.3% → 0.5% |   14.4ms → 29.5ms |        8 → 12 | `Read()`                                                                                                       | `Newtonsoft.Json.JsonTextReader`                                           |
|  +179.2% |  +14.83ms |   0.2% → 0.4% |    8.3ms → 23.1ms |        5 → 10 | `ReadAsDouble()`                                                                                               | `Newtonsoft.Json.JsonTextReader`                                           |
|    +7.6% |  +13.75ms |   3.4% → 3.3% | 181.4ms → 195.1ms |     104 → 108 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`               |
|      new |  +12.57ms |   0.0% → 0.2% |      0ms → 12.6ms |         0 → 8 | `EnsureType(JsonReader, Object, CultureInfo, JsonContract, Type)`                                              | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`               |
|   +41.0% |  +12.52ms |   0.6% → 0.7% |   30.5ms → 43.1ms |       16 → 22 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`               |
|   +80.5% |  +12.19ms |   0.3% → 0.5% |   15.1ms → 27.3ms |        9 → 16 | `FindValue(!0)`                                                                                                | ``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]`` |
|   +63.8% |  +12.05ms |   0.4% → 0.5% |   18.9ms → 30.9ms |       11 → 16 | `Memmove(unsigned int8&, unsigned int8&, unsigned int)`                                                        | `System.Buffer`                                                            |

##### Third-party

|  Change |    Delta |             % |              Time |       Samples | Function                                                                                                           | Location                                                     |
| ------: | -------: | ------------: | ----------------: | ------------: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| +132.0% | +75.55ms |   1.1% → 2.3% |  57.2ms → 132.8ms |       35 → 64 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +180.7% | +40.71ms |   0.4% → 1.1% |   22.5ms → 63.2ms |       13 → 30 | `ParseReadNumber(ReadType, wchar, int32)`                                                                          | `Newtonsoft.Json.JsonTextReader`                             |
|   +1.5% | +39.65ms | 50.4% → 46.6% |     2.70s → 2.74s | 1,577 → 1,514 | `ReadForType(JsonContract, bool)`                                                                                  | `Newtonsoft.Json.JsonReader`                                 |
| +121.6% | +24.71ms |   0.4% → 0.8% |   20.3ms → 45.0ms |       12 → 22 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`              | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +33.5% | +21.60ms |   1.2% → 1.5% |   64.5ms → 86.1ms |       38 → 42 | `ReadStringIntoBuffer(wchar)`                                                                                      | `Newtonsoft.Json.JsonTextReader`                             |
|  +43.4% | +19.15ms |   0.8% → 1.1% |   44.1ms → 63.3ms |       26 → 32 | `ParseProperty()`                                                                                                  | `Newtonsoft.Json.JsonTextReader`                             |
|  +82.0% | +17.44ms |   0.4% → 0.7% |   21.3ms → 38.7ms |       11 → 14 | `ParseValue()`                                                                                                     | `Newtonsoft.Json.JsonTextReader`                             |
|  +23.4% | +16.12ms |   1.3% → 1.4% |   68.9ms → 85.1ms |       38 → 44 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +104.2% | +15.05ms |   0.3% → 0.5% |   14.4ms → 29.5ms |        8 → 12 | `Read()`                                                                                                           | `Newtonsoft.Json.JsonTextReader`                             |
| +179.2% | +14.83ms |   0.2% → 0.4% |    8.3ms → 23.1ms |        5 → 10 | `ReadAsDouble()`                                                                                                   | `Newtonsoft.Json.JsonTextReader`                             |
|   +7.6% | +13.75ms |   3.4% → 3.3% | 181.4ms → 195.1ms |     104 → 108 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`       | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|     new | +12.57ms |   0.0% → 0.2% |      0ms → 12.6ms |         0 → 8 | `EnsureType(JsonReader, Object, CultureInfo, JsonContract, Type)`                                                  | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +41.0% | +12.52ms |   0.6% → 0.7% |   30.5ms → 43.1ms |       16 → 22 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                         | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +58.4% | +10.52ms |   0.3% → 0.5% |   18.0ms → 28.5ms |       10 → 15 | `ParsePostValue(bool)`                                                                                             | `Newtonsoft.Json.JsonTextReader`                             |
|  +24.9% |  +8.66ms |   0.6% → 0.7% |   34.8ms → 43.4ms |       20 → 25 | `ReadStringValue(ReadType)`                                                                                        | `Newtonsoft.Json.JsonTextReader`                             |
|     new |  +8.36ms |   0.0% → 0.1% |       0ms → 8.4ms |         0 → 5 | `GetValue(Object)`                                                                                                 | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
|  +28.3% |  +8.30ms |   0.5% → 0.6% |   29.4ms → 37.7ms |       18 → 22 | `SetToken(JsonToken, Object, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|     new |  +7.18ms |   0.0% → 0.1% |       0ms → 7.2ms |         0 → 1 | `WriteStartArray(JsonWriter, Object, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +144.0% |  +5.16ms |          0.1% |     3.6ms → 8.7ms |         2 → 5 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +142.6% |  +4.95ms |          0.1% |     3.5ms → 8.4ms |             2 | `SerializePrimitive(JsonWriter, Object, JsonPrimitiveContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### Standard library

|   Change |    Delta |            % |            Time | Samples | Function                                                                                         | Location                                                                   |
| -------: | -------: | -----------: | --------------: | ------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
|  +501.6% | +17.23ms |  0.1% → 0.4% |  3.4ms → 20.7ms |   2 → 8 | `FormatDouble(float64, String, NumberFormatInfo)`                                                | `System.Number`                                                            |
| +1040.1% | +17.03ms | <0.1% → 0.3% |  1.6ms → 18.7ms |   1 → 9 | ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)``     | `System.Number`                                                            |
|      new | +16.89ms |  0.0% → 0.3% |    0ms → 16.9ms |   0 → 9 | `IndexOf(!0[], !0, int32, int32)`                                                                | ``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]``    |
|  +944.3% | +16.04ms | <0.1% → 0.3% |  1.7ms → 17.7ms |   1 → 9 | `System.Collections.IList.Add(Object)`                                                           | ``System.Collections.Generic.List`1[System.__Canon]``                      |
|   +80.5% | +12.19ms |  0.3% → 0.5% | 15.1ms → 27.3ms |  9 → 16 | `FindValue(!0)`                                                                                  | ``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]`` |
|   +63.8% | +12.05ms |  0.4% → 0.5% | 18.9ms → 30.9ms | 11 → 16 | `Memmove(unsigned int8&, unsigned int8&, unsigned int)`                                          | `System.Buffer`                                                            |
|  +302.7% |  +8.96ms |  0.1% → 0.2% |  3.0ms → 11.9ms |   2 → 7 | ``FormatGeneral(ValueListBuilder`1<!!0>&, NumberBuffer&, int32, NumberFormatInfo, wchar, bool)`` | `System.Number`                                                            |
|   +84.9% |  +7.74ms |  0.2% → 0.3% |  9.1ms → 16.8ms |   5 → 9 | ``TryDigitGenShortest(DiyFp&, DiyFp&, DiyFp&, Span`1<unsigned int8>, int32&, int32&)``           | `System.Number+Grisu3`                                                     |
|   +68.5% |  +5.41ms |  0.1% → 0.2% |  7.9ms → 13.3ms |   5 → 8 | `Append(wchar&, int32)`                                                                          | `System.Text.StringBuilder`                                                |
|  +210.6% |  +3.22ms | <0.1% → 0.1% |   1.5ms → 4.7ms |   1 → 3 | `RoundNumber(NumberBuffer&, int32, bool)`                                                        | `System.Number`                                                            |
|      new |  +2.61ms | 0.0% → <0.1% |     0ms → 2.6ms |   0 → 1 | `Grow(int32)`                                                                                    | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``        |
|   +30.9% |  +2.27ms |  0.1% → 0.2% |   7.3ms → 9.6ms |   4 → 5 | `IsInstanceOfInterface(void*, Object)`                                                           | `System.Runtime.CompilerServices.CastHelpers`                              |
|   +45.4% |  +2.03ms |         0.1% |   4.5ms → 6.5ms |       3 | `ChkCastInterface(void*, Object)`                                                                | `System.Runtime.CompilerServices.CastHelpers`                              |
|   +54.0% |  +1.73ms |         0.1% |   3.2ms → 4.9ms |       2 | `AddWithResize(!0)`                                                                              | ``System.Collections.Generic.List`1[System.__Canon]``                      |
|      new |  +1.69ms | 0.0% → <0.1% |     0ms → 1.7ms |   0 → 1 | `Copy(Array, int32, Array, int32, int32)`                                                        | `System.Array`                                                             |
|      new |  +1.60ms | 0.0% → <0.1% |     0ms → 1.6ms |   0 → 1 | `IndexOf(!!0[], !!0, int32, int32)`                                                              | `System.Array`                                                             |
|    +8.4% |  +0.54ms |         0.1% |   6.4ms → 6.9ms |       3 | `GetNonRandomizedHashCode()`                                                                     | `System.String`                                                            |

##### Native

| Change |     Delta |           % |              Time |   Samples | Function              | Location    |
| -----: | --------: | ----------: | ----------------: | --------: | --------------------- | ----------- |
| +76.4% | +130.23ms | 3.2% → 5.1% | 170.6ms → 300.8ms | 103 → 122 | `UNMANAGED_CODE_TIME` | `<unknown>` |

#### Improvements

Functions with the largest decrease in wall time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |             % |            Time |   Samples | Function                                                                                                                       | Location                                                     |
| ------: | -------: | ------------: | --------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|   -5.2% | -68.86ms | 24.6% → 21.2% |   1.32s → 1.25s | 772 → 674 | `System.Collections.ICollection.CopyTo(Array, int32)`                                                                          | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  -64.6% | -11.31ms |   0.3% → 0.1% |  17.5ms → 6.2ms |    11 → 4 | `IsInstance_Helper(void*, Object)`                                                                                             | `System.Runtime.CompilerServices.CastHelpers`                |
|  -54.9% | -10.02ms |   0.3% → 0.1% |  18.3ms → 8.2ms |    11 → 5 | `WriteValue(float64)`                                                                                                          | `Newtonsoft.Json.JsonTextWriter`                             |
|  -78.8% |  -6.14ms |  0.1% → <0.1% |   7.8ms → 1.7ms |     4 → 1 | `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)`       | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  -73.4% |  -5.14ms |  0.1% → <0.1% |   7.0ms → 1.9ms |     3 → 1 | `ToString()`                                                                                                                   | `System.Text.StringBuilder`                                  |
|  -11.7% |  -4.56ms |   0.7% → 0.6% | 39.0ms → 34.4ms |   22 → 19 | ``WriteEscapedJavaScriptString(TextWriter, String, wchar, bool, bool[], StringEscapeHandling, IArrayPool`1<wchar>, wchar[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |
|  -35.3% |  -4.07ms |   0.2% → 0.1% |  11.5ms → 7.5ms |     6 → 4 | `Int32TryParse(wchar[], int32, int32, int32&)`                                                                                 | `Newtonsoft.Json.Utilities.ConvertUtils`                     |
|  -36.1% |  -4.03ms |   0.2% → 0.1% |  11.2ms → 7.1ms |         4 | `ParseObject()`                                                                                                                | `Newtonsoft.Json.JsonTextReader`                             |
|  -34.0% |  -4.02ms |   0.2% → 0.1% |  11.8ms → 7.8ms |     6 → 4 | `Serialize(JsonWriter, Object, Type)`                                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| removed |  -3.73ms |   0.1% → 0.0% |     3.7ms → 0ms |     3 → 0 | `GetValue(Object)`                                                                                                             | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| removed |  -3.66ms |   0.1% → 0.0% |     3.7ms → 0ms |     2 → 0 | `TryRunDouble(float64, int32, NumberBuffer&)`                                                                                  | `System.Number+Grisu3`                                       |
|  -44.7% |  -2.83ms |          0.1% |   6.3ms → 3.5ms |     4 → 2 | `NonPackedIndexOfValueType(!!0&, !!0, int32)`                                                                                  | `System.SpanHelpers`                                         |
|  -27.2% |  -2.77ms |   0.2% → 0.1% |  10.2ms → 7.4ms |     6 → 2 | `SetStateBasedOnCurrent()`                                                                                                     | `Newtonsoft.Json.JsonReader`                                 |
| removed |  -1.98ms |  <0.1% → 0.0% |     2.0ms → 0ms |     1 → 0 | `ToString()`                                                                                                                   | `Newtonsoft.Json.Utilities.StringReference`                  |
|  -39.3% |  -1.97ms |          0.1% |   5.0ms → 3.0ms |     3 → 2 | `AppendWithExpansion(wchar&, int32)`                                                                                           | `System.Text.StringBuilder`                                  |
|  -18.2% |  -1.88ms |   0.2% → 0.1% |  10.3ms → 8.4ms |     6 → 5 | `StelemRef(Array, int, Object)`                                                                                                | `System.Runtime.CompilerServices.CastHelpers`                |
| removed |  -1.88ms |  <0.1% → 0.0% |     1.9ms → 0ms |     1 → 0 | ``MatchChars(!!0*, !!0*, ReadOnlySpan`1<!!0>)``                                                                                | `System.Number`                                              |
| removed |  -1.85ms |  <0.1% → 0.0% |     1.8ms → 0ms |     1 → 0 | `DigitsToUInt64(unsigned int8*, int32)`                                                                                        | `System.Number`                                              |
| removed |  -1.78ms |  <0.1% → 0.0% |     1.8ms → 0ms |     1 → 0 | `WriteNumberToBuffer(unsigned int32, bool)`                                                                                    | `Newtonsoft.Json.JsonTextWriter`                             |
| removed |  -1.76ms |  <0.1% → 0.0% |     1.8ms → 0ms |     1 → 0 | `InvokeOnDeserializing(Object, StreamingContext)`                                                                              | `Newtonsoft.Json.Serialization.JsonContract`                 |

##### Third-party

|  Change |    Delta |            % |            Time | Samples | Function                                                                                                                       | Location                                                     |
| ------: | -------: | -----------: | --------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|  -54.9% | -10.02ms |  0.3% → 0.1% |  18.3ms → 8.2ms |  11 → 5 | `WriteValue(float64)`                                                                                                          | `Newtonsoft.Json.JsonTextWriter`                             |
|  -78.8% |  -6.14ms | 0.1% → <0.1% |   7.8ms → 1.7ms |   4 → 1 | `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)`       | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  -11.7% |  -4.56ms |  0.7% → 0.6% | 39.0ms → 34.4ms | 22 → 19 | ``WriteEscapedJavaScriptString(TextWriter, String, wchar, bool, bool[], StringEscapeHandling, IArrayPool`1<wchar>, wchar[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |
|  -35.3% |  -4.07ms |  0.2% → 0.1% |  11.5ms → 7.5ms |   6 → 4 | `Int32TryParse(wchar[], int32, int32, int32&)`                                                                                 | `Newtonsoft.Json.Utilities.ConvertUtils`                     |
|  -36.1% |  -4.03ms |  0.2% → 0.1% |  11.2ms → 7.1ms |       4 | `ParseObject()`                                                                                                                | `Newtonsoft.Json.JsonTextReader`                             |
|  -34.0% |  -4.02ms |  0.2% → 0.1% |  11.8ms → 7.8ms |   6 → 4 | `Serialize(JsonWriter, Object, Type)`                                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| removed |  -3.73ms |  0.1% → 0.0% |     3.7ms → 0ms |   3 → 0 | `GetValue(Object)`                                                                                                             | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
|  -27.2% |  -2.77ms |  0.2% → 0.1% |  10.2ms → 7.4ms |   6 → 2 | `SetStateBasedOnCurrent()`                                                                                                     | `Newtonsoft.Json.JsonReader`                                 |
| removed |  -1.98ms | <0.1% → 0.0% |     2.0ms → 0ms |   1 → 0 | `ToString()`                                                                                                                   | `Newtonsoft.Json.Utilities.StringReference`                  |
| removed |  -1.78ms | <0.1% → 0.0% |     1.8ms → 0ms |   1 → 0 | `WriteNumberToBuffer(unsigned int32, bool)`                                                                                    | `Newtonsoft.Json.JsonTextWriter`                             |
| removed |  -1.76ms | <0.1% → 0.0% |     1.8ms → 0ms |   1 → 0 | `InvokeOnDeserializing(Object, StreamingContext)`                                                                              | `Newtonsoft.Json.Serialization.JsonContract`                 |
| removed |  -1.73ms | <0.1% → 0.0% |     1.7ms → 0ms |   1 → 0 | `Serialize(JsonWriter, Object, Type)`                                                                                          | `Newtonsoft.Json.JsonSerializer`                             |
| removed |  -1.71ms | <0.1% → 0.0% |     1.7ms → 0ms |   1 → 0 | `SetToken(JsonToken)`                                                                                                          | `Newtonsoft.Json.JsonReader`                                 |
| removed |  -1.71ms | <0.1% → 0.0% |     1.7ms → 0ms |   1 → 0 | `.ctor(JsonSerializer)`                                                                                                        | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  -48.8% |  -1.67ms | 0.1% → <0.1% |   3.4ms → 1.8ms |   2 → 1 | `WriteNull()`                                                                                                                  | `Newtonsoft.Json.JsonTextWriter`                             |
|  -18.8% |  -1.53ms |  0.2% → 0.1% |   8.2ms → 6.6ms |   5 → 3 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                                        | `Newtonsoft.Json.JsonConvert`                                |
|  -42.8% |  -1.42ms | 0.1% → <0.1% |   3.3ms → 1.9ms |   2 → 1 | `WritePropertyName(JsonWriter)`                                                                                                | `Newtonsoft.Json.Serialization.JsonProperty`                 |
|  -19.9% |  -1.38ms |         0.1% |   6.9ms → 5.5ms |   4 → 3 | `ParseReadString(wchar, ReadType)`                                                                                             | `Newtonsoft.Json.JsonTextReader`                             |
| removed |  -1.19ms | <0.1% → 0.0% |     1.2ms → 0ms |   1 → 0 | `WriteEscapedString(String, bool)`                                                                                             | `Newtonsoft.Json.JsonTextWriter`                             |
|   -5.6% |  -0.80ms |  0.3% → 0.2% | 14.4ms → 13.6ms |   8 → 7 | `Deserialize(JsonReader, Type, bool)`                                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### Standard library

|  Change |    Delta |             % |            Time |   Samples | Function                                                                     | Location                                                                                |
| ------: | -------: | ------------: | --------------: | --------: | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|   -5.2% | -68.86ms | 24.6% → 21.2% |   1.32s → 1.25s | 772 → 674 | `System.Collections.ICollection.CopyTo(Array, int32)`                        | ``System.Collections.Generic.List`1[System.__Canon]``                                   |
|  -64.6% | -11.31ms |   0.3% → 0.1% |  17.5ms → 6.2ms |    11 → 4 | `IsInstance_Helper(void*, Object)`                                           | `System.Runtime.CompilerServices.CastHelpers`                                           |
|  -73.4% |  -5.14ms |  0.1% → <0.1% |   7.0ms → 1.9ms |     3 → 1 | `ToString()`                                                                 | `System.Text.StringBuilder`                                                             |
| removed |  -3.66ms |   0.1% → 0.0% |     3.7ms → 0ms |     2 → 0 | `TryRunDouble(float64, int32, NumberBuffer&)`                                | `System.Number+Grisu3`                                                                  |
|  -44.7% |  -2.83ms |          0.1% |   6.3ms → 3.5ms |     4 → 2 | `NonPackedIndexOfValueType(!!0&, !!0, int32)`                                | `System.SpanHelpers`                                                                    |
|  -39.3% |  -1.97ms |          0.1% |   5.0ms → 3.0ms |     3 → 2 | `AppendWithExpansion(wchar&, int32)`                                         | `System.Text.StringBuilder`                                                             |
|  -18.2% |  -1.88ms |   0.2% → 0.1% |  10.3ms → 8.4ms |     6 → 5 | `StelemRef(Array, int, Object)`                                              | `System.Runtime.CompilerServices.CastHelpers`                                           |
| removed |  -1.88ms |  <0.1% → 0.0% |     1.9ms → 0ms |     1 → 0 | ``MatchChars(!!0*, !!0*, ReadOnlySpan`1<!!0>)``                              | `System.Number`                                                                         |
| removed |  -1.85ms |  <0.1% → 0.0% |     1.8ms → 0ms |     1 → 0 | `DigitsToUInt64(unsigned int8*, int32)`                                      | `System.Number`                                                                         |
| removed |  -1.70ms |  <0.1% → 0.0% |     1.7ms → 0ms |     1 → 0 | `IndexOf(wchar, StringComparison)`                                           | `System.String`                                                                         |
| removed |  -1.64ms |  <0.1% → 0.0% |     1.6ms → 0ms |     1 → 0 | `IsWhiteSpace(wchar)`                                                        | `System.Char`                                                                           |
|  -47.6% |  -1.62ms |  0.1% → <0.1% |   3.4ms → 1.8ms |     2 → 1 | `IsInstanceOfClass(void*, Object)`                                           | `System.Runtime.CompilerServices.CastHelpers`                                           |
|   -9.4% |  -1.15ms |          0.2% | 12.2ms → 11.1ms |     6 → 4 | `TryGetValueInternal(Tables<!0, !1>, !0, int32, !1&)`                        | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |
|   -3.7% |  -0.57ms |          0.3% | 15.3ms → 14.8ms |     9 → 8 | `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)` | `System.Number`                                                                         |
|   -4.5% |  -0.10ms |         <0.1% |   2.3ms → 2.2ms |         1 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number`                                                                         |

#### Callers

Callers with the largest change in contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `UNMANAGED_CODE_TIME` (`<unknown>`)

|   Change |    Delta |           % |           Time | Samples | Caller                                                                    | Location                                                               |
| -------: | -------: | ----------: | -------------: | ------: | ------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| +1088.5% | +17.93ms | 1.0% → 6.5% | 1.6ms → 19.6ms |   1 → 6 | `InvokePropertySetter(Object, BindingFlags, Binder, Object, CultureInfo)` | `System.Reflection.MethodBaseInvoker`                                  |
|      new | +15.21ms | 0.0% → 5.1% |   0ms → 15.2ms |   0 → 2 | `TranslateToManifestConvention(String, String)`                           | `System.Diagnostics.Tracing.ManifestBuilder`                           |
|      new |  +8.17ms | 0.0% → 2.7% |    0ms → 8.2ms |   0 → 1 | `.cctor()`                                                                | ``System.Collections.Generic.Comparer`1[System.__Canon]``              |
|      new |  +6.43ms | 0.0% → 2.1% |    0ms → 6.4ms |   0 → 1 | `Main()`                                                                  | `Profile.Program`                                                      |
|  removed |  -6.15ms | 3.6% → 0.0% |    6.1ms → 0ms |   1 → 0 | ``IntroSort(Span`1<!0>, int32)``                                          | ``System.Collections.Generic.GenericArraySortHelper`1[System.UInt64]`` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change |    Delta |      % |             Time | Samples | Caller                                                                                                | Location                                                     |
| ------: | -------: | -----: | ---------------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +132.0% | +75.55ms | 100.0% | 57.2ms → 132.8ms | 35 → 64 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ParseReadNumber(ReadType, wchar, int32)` (`Newtonsoft.Json.JsonTextReader`)

|  Change |    Delta |              % |            Time | Samples | Caller                      | Location                         |
| ------: | -------: | -------------: | --------------: | ------: | --------------------------- | -------------------------------- |
| +304.7% | +47.62ms | 69.3% → 100.0% | 15.6ms → 63.2ms |  9 → 30 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |
| removed |  -6.91ms |   30.7% → 0.0% |     6.9ms → 0ms |   4 → 0 | `ParseNumber(ReadType)`     | `Newtonsoft.Json.JsonTextReader` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|  Change |    Delta |             % |          Time |       Samples | Caller                                                                         | Location                                                     |
| ------: | -------: | ------------: | ------------: | ------------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|   +1.3% | +33.94ms | 99.9% → 99.7% | 2.70s → 2.73s | 1,575 → 1,509 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +161.2% |  +5.71ms |   0.1% → 0.3% | 3.5ms → 9.2ms |         2 → 5 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change |    Delta |             % |            Time | Samples | Caller                                                                                                         | Location                                                     |
| ------: | -------: | ------------: | --------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +97.9% | +16.50ms | 82.9% → 74.0% | 16.8ms → 33.3ms | 10 → 16 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +236.6% |  +8.21ms | 17.1% → 26.0% |  3.5ms → 11.7ms |   2 → 6 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ReadStringIntoBuffer(wchar)` (`Newtonsoft.Json.JsonTextReader`)

|  Change |    Delta |             % |            Time | Samples | Caller                         | Location                         |
| ------: | -------: | ------------: | --------------: | ------: | ------------------------------ | -------------------------------- |
|  +55.6% | +14.71ms | 41.0% → 47.8% | 26.4ms → 41.2ms | 15 → 20 | `ReadStringValue(ReadType)`    | `Newtonsoft.Json.JsonTextReader` |
|  +23.0% |  +8.40ms | 56.7% → 52.2% | 36.6ms → 45.0ms |      22 | `ParseProperty()`              | `Newtonsoft.Json.JsonTextReader` |
| removed |  -1.51ms |   2.3% → 0.0% |     1.5ms → 0ms |   1 → 0 | `ParseString(wchar, ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`)

| Change |    Delta |      % |            Time | Samples | Caller          | Location                         |
| -----: | -------: | -----: | --------------: | ------: | --------------- | -------------------------------- |
| +43.4% | +19.15ms | 100.0% | 44.1ms → 63.3ms | 26 → 32 | `ParseObject()` | `Newtonsoft.Json.JsonTextReader` |

##### `ParseValue()` (`Newtonsoft.Json.JsonTextReader`)

| Change |    Delta |      % |            Time | Samples | Caller                            | Location                     |
| -----: | -------: | -----: | --------------: | ------: | --------------------------------- | ---------------------------- |
| +82.0% | +17.44ms | 100.0% | 21.3ms → 38.7ms | 11 → 14 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`)

|  Change |    Delta |              % |           Time | Samples | Caller                                                | Location                         |
| ------: | -------: | -------------: | -------------: | ------: | ----------------------------------------------------- | -------------------------------- |
| +370.9% | +12.74ms | 100.0% → 78.3% | 3.4ms → 16.2ms |   2 → 7 | `WriteValue(float64)`                                 | `Newtonsoft.Json.JsonTextWriter` |
|     new |  +4.49ms |   0.0% → 21.7% |    0ms → 4.5ms |   0 → 1 | `ToString(float64, FloatFormatHandling, wchar, bool)` | `Newtonsoft.Json.JsonConvert`    |

##### ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` (`System.Number`)

|   Change |    Delta |      % |           Time | Samples | Caller                                            | Location        |
| -------: | -------: | -----: | -------------: | ------: | ------------------------------------------------- | --------------- |
| +1040.1% | +17.03ms | 100.0% | 1.6ms → 18.7ms |   1 → 9 | `FormatDouble(float64, String, NumberFormatInfo)` | `System.Number` |

##### `IndexOf(!0[], !0, int32, int32)` (``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]``)

| Change |    Delta |             % |         Time | Samples | Caller                              | Location       |
| -----: | -------: | ------------: | -----------: | ------: | ----------------------------------- | -------------- |
|    new | +16.89ms | 0.0% → 100.0% | 0ms → 16.9ms |   0 → 9 | `IndexOf(!!0[], !!0, int32, int32)` | `System.Array` |

##### `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |    Delta |      % |            Time | Samples | Caller                                                                                                    | Location                                                     |
| -----: | -------: | -----: | --------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +23.4% | +16.12ms | 100.0% | 68.9ms → 85.1ms | 38 → 44 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `System.Collections.IList.Add(Object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|  Change |    Delta |      % |           Time | Samples | Caller                                                                     | Location                                                     |
| ------: | -------: | -----: | -------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +944.3% | +16.04ms | 100.0% | 1.7ms → 17.7ms |   1 → 9 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

|  Change |    Delta |             % |           Time | Samples | Caller                                                                                                    | Location                                                     |
| ------: | -------: | ------------: | -------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +413.8% | +15.91ms | 26.6% → 67.0% | 3.8ms → 19.8ms |   2 → 7 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |  -1.52ms |  10.5% → 0.0% |    1.5ms → 0ms |   1 → 0 | `ReadAndMoveToContent()`                                                                                  | `Newtonsoft.Json.JsonReader`                                 |
|  +25.4% |  +0.35ms |   9.5% → 5.8% |  1.4ms → 1.7ms |       1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   +4.2% |  +0.32ms | 53.4% → 27.2% |  7.7ms → 8.0ms |       4 | `ReadForType(JsonContract, bool)`                                                                         | `Newtonsoft.Json.JsonReader`                                 |

##### `ReadAsDouble()` (`Newtonsoft.Json.JsonTextReader`)

|  Change |    Delta |      % |           Time | Samples | Caller                            | Location                     |
| ------: | -------: | -----: | -------------: | ------: | --------------------------------- | ---------------------------- |
| +179.2% | +14.83ms | 100.0% | 8.3ms → 23.1ms |  5 → 10 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |    Delta |      % |              Time |   Samples | Caller                                                                                                | Location                                                     |
| -----: | -------: | -----: | ----------------: | --------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +7.6% | +13.75ms | 100.0% | 181.4ms → 195.1ms | 104 → 108 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `EnsureType(JsonReader, Object, CultureInfo, JsonContract, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |    Delta |             % |         Time | Samples | Caller                                                                                                           | Location                                                     |
| -----: | -------: | ------------: | -----------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new | +12.57ms | 0.0% → 100.0% | 0ms → 12.6ms |   0 → 8 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |    Delta |      % |            Time | Samples | Caller                                                                     | Location                                                     |
| -----: | -------: | -----: | --------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +41.0% | +12.52ms | 100.0% | 30.5ms → 43.1ms | 16 → 22 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `FindValue(!0)` (``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]``)

| Change |    Delta |      % |            Time | Samples | Caller                                                                         | Location                                                     |
| -----: | -------: | -----: | --------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| +80.5% | +12.19ms | 100.0% | 15.1ms → 27.3ms |  9 → 16 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Memmove(unsigned int8&, unsigned int8&, unsigned int)` (`System.Buffer`)

|  Change |   Delta |             % |           Time | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ------: | ------------: | -------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| +194.8% | +9.19ms | 25.0% → 45.0% | 4.7ms → 13.9ms |   3 → 6 | `Ctor(wchar[], int32, int32)`                                                                                | `System.String`                                              |
|  -44.9% | -3.73ms | 43.9% → 14.8% |  8.3ms → 4.6ms |   5 → 3 | `Read(wchar[], int32, int32)`                                                                                | `System.IO.StringReader`                                     |
| +215.0% | +3.61ms |  8.9% → 17.1% |  1.7ms → 5.3ms |   1 → 3 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|     new | +3.60ms |  0.0% → 11.7% |    0ms → 3.6ms |   0 → 2 | `Write(String)`                                                                                              | `System.IO.StringWriter`                                     |
|  -66.3% | -2.78ms |  22.2% → 4.6% |  4.2ms → 1.4ms |   2 → 1 | `ToString()`                                                                                                 | `System.Text.StringBuilder`                                  |

##### `ParsePostValue(bool)` (`Newtonsoft.Json.JsonTextReader`)

|  Change |   Delta |             % |            Time | Samples | Caller                      | Location                         |
| ------: | ------: | ------------: | --------------: | ------: | --------------------------- | -------------------------------- |
| +159.3% | +5.37ms | 18.7% → 30.6% |   3.4ms → 8.7ms |   2 → 5 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |
|  +35.2% | +5.15ms | 81.3% → 69.4% | 14.7ms → 19.8ms |  8 → 10 | `Read()`                    | `Newtonsoft.Json.JsonTextReader` |

##### `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|  Change |    Delta |              % |            Time | Samples | Caller                            | Location                         |
| ------: | -------: | -------------: | --------------: | ------: | --------------------------------- | -------------------------------- |
|  +45.2% | +13.53ms | 86.0% → 100.0% | 29.9ms → 43.4ms | 17 → 25 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader`     |
| removed |  -4.86ms |   14.0% → 0.0% |     4.9ms → 0ms |   3 → 0 | `ReadAsString()`                  | `Newtonsoft.Json.JsonTextReader` |

##### `GetValue(Object)` (`Newtonsoft.Json.Serialization.DynamicValueProvider`)

| Change |   Delta |            % |        Time | Samples | Caller                                                                                                                   | Location                                                     |
| -----: | ------: | -----------: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new | +4.90ms | 0.0% → 58.6% | 0ms → 4.9ms |   0 → 3 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`             | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|    new | +1.79ms | 0.0% → 21.4% | 0ms → 1.8ms |   0 → 1 | `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|    new | +1.67ms | 0.0% → 20.0% | 0ms → 1.7ms |   0 → 1 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SetToken(JsonToken, Object, bool)` (`Newtonsoft.Json.JsonReader`)

|  Change |   Delta |             % |           Time | Samples | Caller                                    | Location                         |
| ------: | ------: | ------------: | -------------: | ------: | ----------------------------------------- | -------------------------------- |
| +233.7% | +8.17ms | 11.9% → 31.0% | 3.5ms → 11.7ms |   2 → 7 | `ParseReadString(wchar, ReadType)`        | `Newtonsoft.Json.JsonTextReader` |
|  +66.6% | +4.48ms | 22.9% → 29.8% | 6.7ms → 11.2ms |   4 → 6 | `ParseValue()`                            | `Newtonsoft.Json.JsonTextReader` |
|  -34.2% | -1.72ms |  17.2% → 8.8% |  5.0ms → 3.3ms |   3 → 2 | `ParsePostValue(bool)`                    | `Newtonsoft.Json.JsonTextReader` |
|  -30.2% | -1.51ms |  17.0% → 9.3% |  5.0ms → 3.5ms |   3 → 2 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |
|  -12.3% | -1.12ms | 31.0% → 21.2% |  9.1ms → 8.0ms |   6 → 5 | `ParseProperty()`                         | `Newtonsoft.Json.JsonTextReader` |

##### `WriteStartArray(JsonWriter, Object, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |   Delta |             % |        Time | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new | +7.18ms | 0.0% → 100.0% | 0ms → 7.2ms |   0 → 1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |    Delta |             % |        Time | Samples | Caller                                                                                                   | Location                                                     |
| -----: | -------: | ------------: | ----------: | ------: | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new |  +5.12ms |  0.0% → 58.6% | 0ms → 5.1ms |   0 → 3 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +2.9% |  +0.05ms | 52.2% → 22.0% |       1.9ms |       1 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -0.9% | -15.54µs | 47.8% → 19.4% |       1.7ms |       1 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializePrimitive(JsonWriter, Object, JsonPrimitiveContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change |   Delta |      % |          Time | Samples | Caller                                                                                                | Location                                                     |
| ------: | ------: | -----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +142.6% | +4.95ms | 100.0% | 3.5ms → 8.4ms |       2 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### ``FormatGeneral(ValueListBuilder`1<!!0>&, NumberBuffer&, int32, NumberFormatInfo, wchar, bool)`` (`System.Number`)

|  Change |   Delta |      % |           Time | Samples | Caller                                                                                      | Location        |
| ------: | ------: | -----: | -------------: | ------: | ------------------------------------------------------------------------------------------- | --------------- |
| +302.7% | +8.96ms | 100.0% | 3.0ms → 11.9ms |   2 → 7 | ``NumberToString(ValueListBuilder`1<!!0>&, NumberBuffer&, wchar, int32, NumberFormatInfo)`` | `System.Number` |

##### ``TryDigitGenShortest(DiyFp&, DiyFp&, DiyFp&, Span`1<unsigned int8>, int32&, int32&)`` (`System.Number+Grisu3`)

| Change |   Delta |      % |           Time | Samples | Caller                                        | Location               |
| -----: | ------: | -----: | -------------: | ------: | --------------------------------------------- | ---------------------- |
| +84.9% | +7.74ms | 100.0% | 9.1ms → 16.8ms |   5 → 9 | `TryRunDouble(float64, int32, NumberBuffer&)` | `System.Number+Grisu3` |

##### `Append(wchar&, int32)` (`System.Text.StringBuilder`)

| Change |   Delta |      % |           Time | Samples | Caller        | Location                         |
| -----: | ------: | -----: | -------------: | ------: | ------------- | -------------------------------- |
| +68.5% | +5.41ms | 100.0% | 7.9ms → 13.3ms |   5 → 8 | `WriteNull()` | `Newtonsoft.Json.JsonTextWriter` |

##### `RoundNumber(NumberBuffer&, int32, bool)` (`System.Number`)

|  Change |   Delta |      % |          Time | Samples | Caller                                                                                      | Location        |
| ------: | ------: | -----: | ------------: | ------: | ------------------------------------------------------------------------------------------- | --------------- |
| +210.6% | +3.22ms | 100.0% | 1.5ms → 4.7ms |   1 → 3 | ``NumberToString(ValueListBuilder`1<!!0>&, NumberBuffer&, wchar, int32, NumberFormatInfo)`` | `System.Number` |

##### `Grow(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

| Change |   Delta |             % |        Time | Samples | Caller              | Location                                                            |
| -----: | ------: | ------------: | ----------: | ------: | ------------------- | ------------------------------------------------------------------- |
|    new | +2.61ms | 0.0% → 100.0% | 0ms → 2.6ms |   0 → 1 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `IsInstanceOfInterface(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|  Change |   Delta |             % |          Time | Samples | Caller                                                                                                         | Location                                                     |
| ------: | ------: | ------------: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +163.3% | +2.72ms | 22.7% → 45.6% | 1.7ms → 4.4ms |   1 → 3 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|   -8.0% | -0.45ms | 77.3% → 54.4% | 5.7ms → 5.2ms |   3 → 2 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ChkCastInterface(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

| Change |   Delta |             % |          Time | Samples | Caller                                                                                                | Location                                                     |
| -----: | ------: | ------------: | ------------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +53.6% | +1.63ms | 68.0% → 71.9% | 3.0ms → 4.7ms |       2 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +27.8% | +0.40ms | 32.0% → 28.1% | 1.4ms → 1.8ms |       1 | `CreateTemporaryCollection()`                                                                         | `Newtonsoft.Json.Serialization.JsonArrayContract`            |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

| Change |   Delta |      % |          Time | Samples | Caller                                 | Location                                              |
| -----: | ------: | -----: | ------------: | ------: | -------------------------------------- | ----------------------------------------------------- |
| +54.0% | +1.73ms | 100.0% | 3.2ms → 4.9ms |       2 | `System.Collections.IList.Add(Object)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `Copy(Array, int32, Array, int32, int32)` (`System.Array`)

| Change |   Delta |             % |        Time | Samples | Caller                                                | Location                                              |
| -----: | ------: | ------------: | ----------: | ------: | ----------------------------------------------------- | ----------------------------------------------------- |
|    new | +1.69ms | 0.0% → 100.0% | 0ms → 1.7ms |   0 → 1 | `System.Collections.ICollection.CopyTo(Array, int32)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `IndexOf(!!0[], !!0, int32, int32)` (`System.Array`)

| Change |   Delta |             % |        Time | Samples | Caller                                                                                                           | Location                                                     |
| -----: | ------: | ------------: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new | +1.60ms | 0.0% → 100.0% | 0ms → 1.6ms |   0 → 1 | `CheckForCircularReference(JsonWriter, Object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `GetNonRandomizedHashCode()` (`System.String`)

| Change |   Delta |      % |          Time | Samples | Caller          | Location                                                                   |
| -----: | ------: | -----: | ------------: | ------: | --------------- | -------------------------------------------------------------------------- |
|  +8.4% | +0.54ms | 100.0% | 6.4ms → 6.9ms |       3 | `FindValue(!0)` | ``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]`` |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

| Change |    Delta |      % |          Time |   Samples | Caller                                                                     | Location                                                     |
| -----: | -------: | -----: | ------------: | --------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -5.2% | -68.86ms | 100.0% | 1.32s → 1.25s | 772 → 674 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `IsInstance_Helper(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

| Change |    Delta |      % |           Time | Samples | Caller                                                                                                         | Location                                                     |
| -----: | -------: | -----: | -------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| -64.6% | -11.31ms | 100.0% | 17.5ms → 6.2ms |  11 → 4 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`)

| Change |    Delta |      % |           Time | Samples | Caller                                              | Location                     |
| -----: | -------: | -----: | -------------: | ------: | --------------------------------------------------- | ---------------------------- |
| -54.9% | -10.02ms | 100.0% | 18.3ms → 8.2ms |  11 → 5 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` | `Newtonsoft.Json.JsonWriter` |

##### `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |   Delta |      % |          Time | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ------: | -----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| -78.8% | -6.14ms | 100.0% | 7.8ms → 1.7ms |   4 → 1 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ToString()` (`System.Text.StringBuilder`)

| Change |   Delta |      % |          Time | Samples | Caller   | Location          |
| -----: | ------: | -----: | ------------: | ------: | -------- | ----------------- |
| -73.4% | -5.14ms | 100.0% | 7.0ms → 1.9ms |   3 → 1 | `Main()` | `Profile.Program` |

##### ``WriteEscapedJavaScriptString(TextWriter, String, wchar, bool, bool[], StringEscapeHandling, IArrayPool`1<wchar>, wchar[]&)`` (`Newtonsoft.Json.Utilities.JavaScriptUtils`)

| Change |   Delta |      % |            Time | Samples | Caller                                              | Location                     |
| -----: | ------: | -----: | --------------: | ------: | --------------------------------------------------- | ---------------------------- |
| -11.7% | -4.56ms | 100.0% | 39.0ms → 34.4ms | 22 → 19 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` | `Newtonsoft.Json.JsonWriter` |

##### `Int32TryParse(wchar[], int32, int32, int32&)` (`Newtonsoft.Json.Utilities.ConvertUtils`)

| Change |   Delta |      % |           Time | Samples | Caller                                    | Location                         |
| -----: | ------: | -----: | -------------: | ------: | ----------------------------------------- | -------------------------------- |
| -35.3% | -4.07ms | 100.0% | 11.5ms → 7.5ms |   6 → 4 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `ParseObject()` (`Newtonsoft.Json.JsonTextReader`)

| Change |   Delta |             % |          Time | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | ------------: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| -63.7% | -5.50ms | 77.3% → 43.8% | 8.6ms → 3.1ms |   3 → 2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|    new | +2.22ms |  0.0% → 31.1% |   0ms → 2.2ms |   0 → 1 | `Read()`                                                                                                  | `Newtonsoft.Json.JsonTextReader`                             |
| -29.4% | -0.75ms | 22.7% → 25.1% | 2.5ms → 1.8ms |       1 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |   Delta |      % |           Time | Samples | Caller                                        | Location                         |
| -----: | ------: | -----: | -------------: | ------: | --------------------------------------------- | -------------------------------- |
| -34.0% | -4.02ms | 100.0% | 11.8ms → 7.8ms |   6 → 4 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `GetValue(Object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`)

|  Change |   Delta |             % |        Time | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed | -3.73ms | 100.0% → 0.0% | 3.7ms → 0ms |   3 → 0 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `TryRunDouble(float64, int32, NumberBuffer&)` (`System.Number+Grisu3`)

|  Change |   Delta |             % |        Time | Samples | Caller                                                                                       | Location        |
| ------: | ------: | ------------: | ----------: | ------: | -------------------------------------------------------------------------------------------- | --------------- |
| removed | -3.66ms | 100.0% → 0.0% | 3.7ms → 0ms |   2 → 0 | ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` | `System.Number` |

##### `NonPackedIndexOfValueType(!!0&, !!0, int32)` (`System.SpanHelpers`)

| Change |   Delta |      % |          Time | Samples | Caller                                | Location                      |
| -----: | ------: | -----: | ------------: | ------: | ------------------------------------- | ----------------------------- |
| -44.7% | -2.83ms | 100.0% | 6.3ms → 3.5ms |   4 → 2 | `EnsureDecimalPlace(float64, String)` | `Newtonsoft.Json.JsonConvert` |

##### `SetStateBasedOnCurrent()` (`Newtonsoft.Json.JsonReader`)

| Change |   Delta |      % |           Time | Samples | Caller                 | Location                         |
| -----: | ------: | -----: | -------------: | ------: | ---------------------- | -------------------------------- |
| -27.2% | -2.77ms | 100.0% | 10.2ms → 7.4ms |   6 → 2 | `ParsePostValue(bool)` | `Newtonsoft.Json.JsonTextReader` |

##### `ToString()` (`Newtonsoft.Json.Utilities.StringReference`)

|  Change |   Delta |             % |        Time | Samples | Caller                                    | Location                         |
| ------: | ------: | ------------: | ----------: | ------: | ----------------------------------------- | -------------------------------- |
| removed | -1.98ms | 100.0% → 0.0% | 2.0ms → 0ms |   1 → 0 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `AppendWithExpansion(wchar&, int32)` (`System.Text.StringBuilder`)

| Change |   Delta |      % |          Time | Samples | Caller        | Location                         |
| -----: | ------: | -----: | ------------: | ------: | ------------- | -------------------------------- |
| -39.3% | -1.97ms | 100.0% | 5.0ms → 3.0ms |   3 → 2 | `WriteNull()` | `Newtonsoft.Json.JsonTextWriter` |

##### `StelemRef(Array, int, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|  Change |   Delta |             % |          Time | Samples | Caller                                                                                                         | Location                                                     |
| ------: | ------: | ------------: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed | -2.79ms |  27.0% → 0.0% |   2.8ms → 0ms |   2 → 0 | `System.Collections.IList.Add(Object)`                                                                         | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  +16.6% | +0.49ms | 28.3% → 40.4% | 2.9ms → 3.4ms |   1 → 2 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +34.2% | +0.42ms | 12.0% → 19.7% | 1.2ms → 1.7ms |       1 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|     ~0% | -1.50µs | 32.6% → 39.8% |         3.4ms |       2 | `AddWithResize(!0)`                                                                                            | ``System.Collections.Generic.List`1[System.__Canon]``        |

##### ``MatchChars(!!0*, !!0*, ReadOnlySpan`1<!!0>)`` (`System.Number`)

|  Change |   Delta |             % |        Time | Samples | Caller                                                                       | Location        |
| ------: | ------: | ------------: | ----------: | ------: | ---------------------------------------------------------------------------- | --------------- |
| removed | -1.88ms | 100.0% → 0.0% | 1.9ms → 0ms |   1 → 0 | `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)` | `System.Number` |

##### `DigitsToUInt64(unsigned int8*, int32)` (`System.Number`)

|  Change |   Delta |             % |        Time | Samples | Caller                                     | Location        |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------------------------ | --------------- |
| removed | -1.85ms | 100.0% → 0.0% | 1.8ms → 0ms |   1 → 0 | `NumberToFloatingPointBits(NumberBuffer&)` | `System.Number` |

##### `WriteNumberToBuffer(unsigned int32, bool)` (`Newtonsoft.Json.JsonTextWriter`)

|  Change |   Delta |             % |        Time | Samples | Caller                     | Location                         |
| ------: | ------: | ------------: | ----------: | ------: | -------------------------- | -------------------------------- |
| removed | -1.78ms | 100.0% → 0.0% | 1.8ms → 0ms |   1 → 0 | `WriteIntegerValue(int32)` | `Newtonsoft.Json.JsonTextWriter` |

##### `InvokeOnDeserializing(Object, StreamingContext)` (`Newtonsoft.Json.Serialization.JsonContract`)

|  Change |   Delta |             % |        Time | Samples | Caller                                              | Location                                                     |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------------------------------- | ------------------------------------------------------------ |
| removed | -1.76ms | 100.0% → 0.0% | 1.8ms → 0ms |   1 → 0 | `OnDeserializing(JsonReader, JsonContract, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|  Change |   Delta |             % |        Time | Samples | Caller                                                  | Location                      |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------------------------------------- | ----------------------------- |
| removed | -1.73ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert` |

##### `SetToken(JsonToken)` (`Newtonsoft.Json.JsonReader`)

|  Change |   Delta |             % |        Time | Samples | Caller         | Location                         |
| ------: | ------: | ------------: | ----------: | ------: | -------------- | -------------------------------- |
| removed | -1.71ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `ParseValue()` | `Newtonsoft.Json.JsonTextReader` |

##### `.ctor(JsonSerializer)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change |   Delta |             % |        Time | Samples | Caller                                        | Location                         |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------------------------- | -------------------------------- |
| removed | -1.71ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `WriteNull()` (`Newtonsoft.Json.JsonTextWriter`)

| Change |   Delta |      % |          Time | Samples | Caller                                                                                                | Location                                                     |
| -----: | ------: | -----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| -48.8% | -1.67ms | 100.0% | 3.4ms → 1.8ms |   2 → 1 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

|  Change |   Delta |              % |          Time | Samples | Caller                                                  | Location                      |
| ------: | ------: | -------------: | ------------: | ------: | ------------------------------------------------------- | ----------------------------- |
| removed | -1.30ms |   15.9% → 0.0% |   1.3ms → 0ms |   1 → 0 | `SerializeObject(Object, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |
|   -3.4% | -0.23ms | 84.1% → 100.0% | 6.9ms → 6.6ms |   4 → 3 | `Main()`                                                | `Profile.Program`             |

##### `WritePropertyName(JsonWriter)` (`Newtonsoft.Json.Serialization.JsonProperty`)

| Change |   Delta |      % |          Time | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ------: | -----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| -42.8% | -1.42ms | 100.0% | 3.3ms → 1.9ms |   2 → 1 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ParseReadString(wchar, ReadType)` (`Newtonsoft.Json.JsonTextReader`)

| Change |   Delta |             % |          Time | Samples | Caller                         | Location                         |
| -----: | ------: | ------------: | ------------: | ------: | ------------------------------ | -------------------------------- |
| -47.1% | -1.66ms | 51.0% → 33.7% | 3.5ms → 1.9ms |   2 → 1 | `ReadStringValue(ReadType)`    | `Newtonsoft.Json.JsonTextReader` |
|  +8.4% | +0.28ms | 49.0% → 66.3% | 3.4ms → 3.7ms |       2 | `ParseString(wchar, ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `WriteEscapedString(String, bool)` (`Newtonsoft.Json.JsonTextWriter`)

|  Change |   Delta |             % |        Time | Samples | Caller               | Location                         |
| ------: | ------: | ------------: | ----------: | ------: | -------------------- | -------------------------------- |
| removed | -1.19ms | 100.0% → 0.0% | 1.2ms → 0ms |   1 → 0 | `WriteValue(String)` | `Newtonsoft.Json.JsonTextWriter` |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |   Delta |      % |            Time | Samples | Caller                                  | Location                         |
| -----: | ------: | -----: | --------------: | ------: | --------------------------------------- | -------------------------------- |
|  -5.6% | -0.80ms | 100.0% | 14.4ms → 13.6ms |   8 → 7 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `IndexOf(wchar, StringComparison)` (`System.String`)

|  Change |   Delta |             % |        Time | Samples | Caller                   | Location                                |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------ | --------------------------------------- |
| removed | -1.70ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `IndexOf(String, wchar)` | `Newtonsoft.Json.Utilities.StringUtils` |

##### `IsWhiteSpace(wchar)` (`System.Char`)

|  Change |   Delta |             % |        Time | Samples | Caller          | Location                         |
| ------: | ------: | ------------: | ----------: | ------: | --------------- | -------------------------------- |
| removed | -1.64ms | 100.0% → 0.0% | 1.6ms → 0ms |   1 → 0 | `ParseObject()` | `Newtonsoft.Json.JsonTextReader` |

##### `IsInstanceOfClass(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|  Change |   Delta |              % |          Time | Samples | Caller                                                                                                                                                                     | Location                                                     |
| ------: | ------: | -------------: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed | -1.72ms |   50.5% → 0.0% |   1.7ms → 0ms |   1 → 0 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)`                                                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   +5.8% | +0.10ms | 49.5% → 100.0% | 1.7ms → 1.8ms |       1 | ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, String&)`` | `Newtonsoft.Json.JsonSerializer`                             |

##### `TryGetValueInternal(Tables<!0, !1>, !0, int32, !1&)` (``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]``)

|  Change |   Delta |             % |          Time | Samples | Caller                                                                                                         | Location                                                                                |
| ------: | ------: | ------------: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|     new | +7.96ms |  0.0% → 71.8% |   0ms → 8.0ms |   0 → 3 | `Deserialize(JsonReader, Type, bool)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`                            |
|  -55.1% | -3.83ms | 56.9% → 28.2% | 7.0ms → 3.1ms |   3 → 1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`                            |
| removed | -3.52ms |  28.7% → 0.0% |   3.5ms → 0ms |   2 → 0 | `Serialize(JsonWriter, Object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`                            |
| removed | -1.75ms |  14.4% → 0.0% |   1.8ms → 0ms |   1 → 0 | ``GetOrAdd(!0, Func`2<!0, !1>)``                                                                               | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |

##### `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)` (`System.Number`)

| Change |   Delta |      % |            Time | Samples | Caller                                                                       | Location        |
| -----: | ------: | -----: | --------------: | ------: | ---------------------------------------------------------------------------- | --------------- |
|  -3.7% | -0.57ms | 100.0% | 15.3ms → 14.8ms |   9 → 8 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number` |

##### ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

| Change |   Delta |      % |          Time | Samples | Caller                                    | Location                         |
| -----: | ------: | -----: | ------------: | ------: | ----------------------------------------- | -------------------------------- |
|  -4.5% | -0.10ms | 100.0% | 2.3ms → 2.2ms |       1 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |

### Total time

Every value includes callees.

#### Regressions

Functions with the largest increase in wall time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time |       Samples | Function                                                                                                         | Location                                                     |
| -----: | --------: | ------------: | ----------------: | ------------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +8.8% | +467.47ms | 99.7% → 98.8% |     5.34s → 5.81s | 3,117 → 3,083 | `Main()`                                                                                                         | `Profile.Program`                                            |
|  +5.1% | +243.33ms | 88.5% → 84.8% |     4.74s → 4.99s | 2,767 → 2,672 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                        | `Newtonsoft.Json.JsonConvert`                                |
|  +5.1% | +242.55ms | 88.3% → 84.6% |     4.73s → 4.97s | 2,759 → 2,664 | `DeserializeInternal(JsonReader, Type)`                                                                          | `Newtonsoft.Json.JsonSerializer`                             |
|  +5.0% | +235.91ms | 88.2% → 84.3% |     4.72s → 4.96s | 2,755 → 2,657 | `Deserialize(JsonReader, Type, bool)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +5.0% | +234.03ms | 86.5% → 82.8% |     4.63s → 4.87s | 2,705 → 2,613 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +5.0% | +233.55ms | 87.4% → 83.5% |     4.68s → 4.91s | 2,729 → 2,633 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +5.0% | +233.55ms | 87.4% → 83.5% |     4.68s → 4.91s | 2,729 → 2,633 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +37.1% | +213.32ms | 10.7% → 13.4% | 575.6ms → 789.0ms |     338 → 398 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                          | `Newtonsoft.Json.JsonConvert`                                |
| +39.1% | +206.39ms |  9.9% → 12.5% | 527.7ms → 734.1ms |     309 → 374 | `Serialize(JsonWriter, Object, Type)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +37.3% | +199.76ms | 10.0% → 12.5% | 536.0ms → 735.8ms |     314 → 375 | `SerializeInternal(JsonWriter, Object, Type)`                                                                    | `Newtonsoft.Json.JsonSerializer`                             |
| +40.4% | +196.42ms |  9.1% → 11.6% | 485.9ms → 682.3ms |     284 → 352 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +40.0% | +194.59ms |  9.1% → 11.6% | 485.9ms → 680.5ms |     284 → 351 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +5.2% | +160.99ms | 57.8% → 55.4% |     3.10s → 3.26s | 1,808 → 1,755 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| +47.1% | +149.70ms |   5.9% → 7.9% | 317.6ms → 467.3ms |     186 → 241 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +76.4% | +130.23ms |   3.2% → 5.1% | 170.6ms → 300.8ms |     103 → 122 | `UNMANAGED_CODE_TIME`                                                                                            | `<unknown>`                                                  |
|  +6.1% | +100.47ms | 30.6% → 29.6% |     1.64s → 1.74s |     952 → 927 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +3.7% |  +88.59ms | 44.7% → 42.2% |     2.39s → 2.48s | 1,395 → 1,328 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +72.4% |  +78.60ms |   2.0% → 3.2% | 108.5ms → 187.1ms |       67 → 71 | `SerializeObject(Object, Type, JsonSerializerSettings)`                                                          | `Newtonsoft.Json.JsonConvert`                                |
| +72.4% |  +78.60ms |   2.0% → 3.2% | 108.5ms → 187.1ms |       67 → 71 | `SerializeObject(Object)`                                                                                        | `Newtonsoft.Json.JsonConvert`                                |
| +65.7% |  +61.42ms |   1.7% → 2.6% |  93.5ms → 154.9ms |       56 → 59 | `Serialize(JsonWriter, Object, Type)`                                                                            | `Newtonsoft.Json.JsonSerializer`                             |

##### Third-party

| Change |     Delta |             % |              Time |       Samples | Function                                                                                                         | Location                                                     |
| -----: | --------: | ------------: | ----------------: | ------------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +5.1% | +243.33ms | 88.5% → 84.8% |     4.74s → 4.99s | 2,767 → 2,672 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                        | `Newtonsoft.Json.JsonConvert`                                |
|  +5.1% | +242.55ms | 88.3% → 84.6% |     4.73s → 4.97s | 2,759 → 2,664 | `DeserializeInternal(JsonReader, Type)`                                                                          | `Newtonsoft.Json.JsonSerializer`                             |
|  +5.0% | +235.91ms | 88.2% → 84.3% |     4.72s → 4.96s | 2,755 → 2,657 | `Deserialize(JsonReader, Type, bool)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +5.0% | +234.03ms | 86.5% → 82.8% |     4.63s → 4.87s | 2,705 → 2,613 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +5.0% | +233.55ms | 87.4% → 83.5% |     4.68s → 4.91s | 2,729 → 2,633 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +5.0% | +233.55ms | 87.4% → 83.5% |     4.68s → 4.91s | 2,729 → 2,633 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +37.1% | +213.32ms | 10.7% → 13.4% | 575.6ms → 789.0ms |     338 → 398 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                          | `Newtonsoft.Json.JsonConvert`                                |
| +39.1% | +206.39ms |  9.9% → 12.5% | 527.7ms → 734.1ms |     309 → 374 | `Serialize(JsonWriter, Object, Type)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +37.3% | +199.76ms | 10.0% → 12.5% | 536.0ms → 735.8ms |     314 → 375 | `SerializeInternal(JsonWriter, Object, Type)`                                                                    | `Newtonsoft.Json.JsonSerializer`                             |
| +40.4% | +196.42ms |  9.1% → 11.6% | 485.9ms → 682.3ms |     284 → 352 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +40.0% | +194.59ms |  9.1% → 11.6% | 485.9ms → 680.5ms |     284 → 351 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +5.2% | +160.99ms | 57.8% → 55.4% |     3.10s → 3.26s | 1,808 → 1,755 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| +47.1% | +149.70ms |   5.9% → 7.9% | 317.6ms → 467.3ms |     186 → 241 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +6.1% | +100.47ms | 30.6% → 29.6% |     1.64s → 1.74s |     952 → 927 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +3.7% |  +88.59ms | 44.7% → 42.2% |     2.39s → 2.48s | 1,395 → 1,328 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +72.4% |  +78.60ms |   2.0% → 3.2% | 108.5ms → 187.1ms |       67 → 71 | `SerializeObject(Object, Type, JsonSerializerSettings)`                                                          | `Newtonsoft.Json.JsonConvert`                                |
| +72.4% |  +78.60ms |   2.0% → 3.2% | 108.5ms → 187.1ms |       67 → 71 | `SerializeObject(Object)`                                                                                        | `Newtonsoft.Json.JsonConvert`                                |
| +65.7% |  +61.42ms |   1.7% → 2.6% |  93.5ms → 154.9ms |       56 → 59 | `Serialize(JsonWriter, Object, Type)`                                                                            | `Newtonsoft.Json.JsonSerializer`                             |
| +20.9% |  +57.40ms |   5.1% → 5.6% | 274.7ms → 332.1ms |     168 → 130 | `DeserializeObject(String)`                                                                                      | `Newtonsoft.Json.JsonConvert`                                |
| +20.1% |  +55.28ms |   5.1% → 5.6% | 274.7ms → 330.0ms |     168 → 129 | `DeserializeObject(String, JsonSerializerSettings)`                                                              | `Newtonsoft.Json.JsonConvert`                                |

##### Standard library

|   Change |    Delta |            % |            Time | Samples | Function                                                                                                        | Location                                                                                |
| -------: | -------: | -----------: | --------------: | ------: | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  +331.9% | +56.26ms |  0.3% → 1.2% | 16.9ms → 73.2ms |  8 → 19 | `Initialize(Guid, String, String[])`                                                                            | `System.Diagnostics.Tracing.EventSource`                                                |
|  +331.9% | +56.26ms |  0.3% → 1.2% | 16.9ms → 73.2ms |  8 → 19 | `.ctor()`                                                                                                       | `System.Diagnostics.Tracing.NativeRuntimeEventSource`                                   |
|  +331.9% | +56.26ms |  0.3% → 1.2% | 16.9ms → 73.2ms |  8 → 19 | `.cctor()`                                                                                                      | `System.Diagnostics.Tracing.NativeRuntimeEventSource`                                   |
|  +331.9% | +56.26ms |  0.3% → 1.2% | 16.9ms → 73.2ms |  8 → 19 | `StartAssemblyLoad(Guid&, Guid&)`                                                                               | `System.Runtime.Loader.AssemblyLoadContext`                                             |
|  +316.5% | +53.64ms |  0.3% → 1.2% | 16.9ms → 70.6ms |  8 → 18 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)`                                 | `System.Diagnostics.Tracing.EventSource`                                                |
|  +316.5% | +53.64ms |  0.3% → 1.2% | 16.9ms → 70.6ms |  8 → 18 | `EnsureDescriptorsInitialized()`                                                                                | `System.Diagnostics.Tracing.EventSource`                                                |
|  +316.5% | +53.64ms |  0.3% → 1.2% | 16.9ms → 70.6ms |  8 → 18 | `DoCommand(EventCommandEventArgs)`                                                                              | `System.Diagnostics.Tracing.EventSource`                                                |
|  +184.3% | +50.44ms |  0.5% → 1.3% | 27.4ms → 77.8ms | 16 → 39 | `FormatDouble(float64, String, NumberFormatInfo)`                                                               | `System.Number`                                                                         |
|  +176.2% | +33.28ms |  0.4% → 0.9% | 18.9ms → 52.2ms | 11 → 28 | ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)``                    | `System.Number`                                                                         |
|   +63.9% | +20.37ms |  0.6% → 0.9% | 31.9ms → 52.2ms | 20 → 23 | ``GetOrAdd(!0, Func`2<!0, !1>)``                                                                                | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |
| +1220.7% | +20.11ms | <0.1% → 0.4% |  1.6ms → 21.8ms |   1 → 7 | `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)`                                                     | `System.Reflection.CustomAttribute`                                                     |
|      new | +18.49ms |  0.0% → 0.3% |    0ms → 18.5ms |  0 → 10 | `IndexOf(!!0[], !!0, int32, int32)`                                                                             | `System.Array`                                                                          |
|  +564.3% | +18.48ms |  0.1% → 0.4% |  3.3ms → 21.8ms |   2 → 7 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute`                                                     |
|  +564.3% | +18.48ms |  0.1% → 0.4% |  3.3ms → 21.8ms |   2 → 7 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`                                                 | `System.Reflection.CustomAttribute`                                                     |
|  +564.3% | +18.48ms |  0.1% → 0.4% |  3.3ms → 21.8ms |   2 → 7 | `GetCustomAttributes(MemberInfo, Type, bool)`                                                                   | `System.Attribute`                                                                      |
|  +564.3% | +18.48ms |  0.1% → 0.4% |  3.3ms → 21.8ms |   2 → 7 | `GetCustomAttribute(MemberInfo, Type, bool)`                                                                    | `System.Attribute`                                                                      |
|  +564.3% | +18.48ms |  0.1% → 0.4% |  3.3ms → 21.8ms |   2 → 7 | `GetCustomAttributeHelper(MemberInfo, Type, EventManifestOptions)`                                              | `System.Diagnostics.Tracing.EventSource`                                                |
| +1088.5% | +17.93ms | <0.1% → 0.3% |  1.6ms → 19.6ms |   1 → 6 | `InvokePropertySetter(Object, BindingFlags, Binder, Object, CultureInfo)`                                       | `System.Reflection.MethodBaseInvoker`                                                   |
| +1061.2% | +17.85ms | <0.1% → 0.3% |  1.7ms → 19.5ms |   1 → 3 | `TranslateToManifestConvention(String, String)`                                                                 | `System.Diagnostics.Tracing.ManifestBuilder`                                            |
| +1061.2% | +17.85ms | <0.1% → 0.3% |  1.7ms → 19.5ms |   1 → 3 | `EndEvent()`                                                                                                    | `System.Diagnostics.Tracing.ManifestBuilder`                                            |

##### Native

| Change |     Delta |           % |              Time |   Samples | Function              | Location    |
| -----: | --------: | ----------: | ----------------: | --------: | --------------------- | ----------- |
| +76.4% | +130.23ms | 3.2% → 5.1% | 170.6ms → 300.8ms | 103 → 122 | `UNMANAGED_CODE_TIME` | `<unknown>` |

#### Improvements

Functions with the largest decrease in wall time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |             % |              Time |   Samples | Function                                                                                                                       | Location                                                               |
| ------: | -------: | ------------: | ----------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
|   -4.9% | -64.81ms | 24.6% → 21.3% |     1.32s → 1.25s | 772 → 676 | `System.Collections.ICollection.CopyTo(Array, int32)`                                                                          | ``System.Collections.Generic.List`1[System.__Canon]``                  |
|  -12.6% | -22.55ms |   3.3% → 2.7% | 179.3ms → 156.7ms |  107 → 62 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)`                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|  -64.6% | -11.31ms |   0.3% → 0.1% |    17.5ms → 6.2ms |    11 → 4 | `IsInstance_Helper(void*, Object)`                                                                                             | `System.Runtime.CompilerServices.CastHelpers`                          |
| removed | -10.33ms |   0.2% → 0.0% |      10.3ms → 0ms |     7 → 0 | `GetValue(Object)`                                                                                                             | `Newtonsoft.Json.Serialization.ExpressionValueProvider`                |
|  -42.4% |  -8.46ms |   0.4% → 0.2% |   19.9ms → 11.5ms |    12 → 4 | `ParseNumber(ReadType)`                                                                                                        | `Newtonsoft.Json.JsonTextReader`                                       |
|   -5.1% |  -7.06ms |   2.6% → 2.2% | 138.4ms → 131.3ms |   85 → 50 | `ReadAsInt32()`                                                                                                                | `Newtonsoft.Json.JsonTextReader`                                       |
| removed |  -6.61ms |   0.1% → 0.0% |       6.6ms → 0ms |     4 → 0 | `CreateGet(PropertyInfo)`                                                                                                      | `Newtonsoft.Json.Utilities.ExpressionReflectionDelegateFactory`        |
| removed |  -6.61ms |   0.1% → 0.0% |       6.6ms → 0ms |     4 → 0 | `CreateGet(MemberInfo)`                                                                                                        | `Newtonsoft.Json.Utilities.ReflectionDelegateFactory`                  |
|  -15.6% |  -6.34ms |   0.8% → 0.6% |   40.8ms → 34.4ms |   23 → 19 | ``WriteEscapedJavaScriptString(TextWriter, String, wchar, bool, bool[], StringEscapeHandling, IArrayPool`1<wchar>, wchar[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                            |
| removed |  -6.15ms |   0.1% → 0.0% |       6.1ms → 0ms |     1 → 0 | ``IntroSort(Span`1<!0>, int32)``                                                                                               | ``System.Collections.Generic.GenericArraySortHelper`1[System.UInt64]`` |
| removed |  -6.15ms |   0.1% → 0.0% |       6.1ms → 0ms |     1 → 0 | ``Sort(Span`1<!0>, IComparer`1<!0>)``                                                                                          | ``System.Collections.Generic.GenericArraySortHelper`1[System.UInt64]`` |
| removed |  -6.15ms |   0.1% → 0.0% |       6.1ms → 0ms |     1 → 0 | ``Sort(int32, int32, IComparer`1<!0>)``                                                                                        | ``System.Collections.Generic.List`1[System.UInt64]``                   |
|  -31.0% |  -6.06ms |   0.4% → 0.2% |   19.6ms → 13.5ms |    11 → 8 | `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)`       | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
|  -21.3% |  -5.23ms |   0.5% → 0.3% |   24.5ms → 19.3ms |   14 → 10 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)``                                                   | `System.Number`                                                        |
| removed |  -4.92ms |   0.1% → 0.0% |       4.9ms → 0ms |     3 → 0 | `Compile(LambdaExpression)`                                                                                                    | `System.Linq.Expressions.Compiler.LambdaCompiler`                      |
|  -22.1% |  -4.18ms |   0.4% → 0.3% |   18.9ms → 14.8ms |    11 → 8 | `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)`                                                   | `System.Number`                                                        |
|  -35.3% |  -4.07ms |   0.2% → 0.1% |    11.5ms → 7.5ms |     6 → 4 | `Int32TryParse(wchar[], int32, int32, int32&)`                                                                                 | `Newtonsoft.Json.Utilities.ConvertUtils`                               |
|  -44.9% |  -3.73ms |   0.2% → 0.1% |     8.3ms → 4.6ms |     5 → 3 | `Read(wchar[], int32, int32)`                                                                                                  | `System.IO.StringReader`                                               |
|  -53.9% |  -2.86ms |  0.1% → <0.1% |     5.3ms → 2.4ms |     3 → 1 | `ReadAndAssert()`                                                                                                              | `Newtonsoft.Json.JsonReader`                                           |
|  -44.7% |  -2.83ms |          0.1% |     6.3ms → 3.5ms |     4 → 2 | `NonPackedIndexOfValueType(!!0&, !!0, int32)`                                                                                  | `System.SpanHelpers`                                                   |

##### Third-party

|  Change |    Delta |            % |              Time |  Samples | Function                                                                                                                       | Location                                                        |
| ------: | -------: | -----------: | ----------------: | -------: | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- |
|  -12.6% | -22.55ms |  3.3% → 2.7% | 179.3ms → 156.7ms | 107 → 62 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)`                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`    |
| removed | -10.33ms |  0.2% → 0.0% |      10.3ms → 0ms |    7 → 0 | `GetValue(Object)`                                                                                                             | `Newtonsoft.Json.Serialization.ExpressionValueProvider`         |
|  -42.4% |  -8.46ms |  0.4% → 0.2% |   19.9ms → 11.5ms |   12 → 4 | `ParseNumber(ReadType)`                                                                                                        | `Newtonsoft.Json.JsonTextReader`                                |
|   -5.1% |  -7.06ms |  2.6% → 2.2% | 138.4ms → 131.3ms |  85 → 50 | `ReadAsInt32()`                                                                                                                | `Newtonsoft.Json.JsonTextReader`                                |
| removed |  -6.61ms |  0.1% → 0.0% |       6.6ms → 0ms |    4 → 0 | `CreateGet(PropertyInfo)`                                                                                                      | `Newtonsoft.Json.Utilities.ExpressionReflectionDelegateFactory` |
| removed |  -6.61ms |  0.1% → 0.0% |       6.6ms → 0ms |    4 → 0 | `CreateGet(MemberInfo)`                                                                                                        | `Newtonsoft.Json.Utilities.ReflectionDelegateFactory`           |
|  -15.6% |  -6.34ms |  0.8% → 0.6% |   40.8ms → 34.4ms |  23 → 19 | ``WriteEscapedJavaScriptString(TextWriter, String, wchar, bool, bool[], StringEscapeHandling, IArrayPool`1<wchar>, wchar[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                     |
|  -31.0% |  -6.06ms |  0.4% → 0.2% |   19.6ms → 13.5ms |   11 → 8 | `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)`       | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`    |
|  -35.3% |  -4.07ms |  0.2% → 0.1% |    11.5ms → 7.5ms |    6 → 4 | `Int32TryParse(wchar[], int32, int32, int32&)`                                                                                 | `Newtonsoft.Json.Utilities.ConvertUtils`                        |
|  -53.9% |  -2.86ms | 0.1% → <0.1% |     5.3ms → 2.4ms |    3 → 1 | `ReadAndAssert()`                                                                                                              | `Newtonsoft.Json.JsonReader`                                    |
|  -27.2% |  -2.77ms |  0.2% → 0.1% |    10.2ms → 7.4ms |    6 → 2 | `SetStateBasedOnCurrent()`                                                                                                     | `Newtonsoft.Json.JsonReader`                                    |
|  -42.1% |  -2.68ms |         0.1% |     6.4ms → 3.7ms |    4 → 2 | `ReadAndMoveToContent()`                                                                                                       | `Newtonsoft.Json.JsonReader`                                    |
| removed |  -1.78ms | <0.1% → 0.0% |       1.8ms → 0ms |    1 → 0 | `WriteNumberToBuffer(unsigned int32, bool)`                                                                                    | `Newtonsoft.Json.JsonTextWriter`                                |
| removed |  -1.76ms | <0.1% → 0.0% |       1.8ms → 0ms |    1 → 0 | `InvokeOnDeserializing(Object, StreamingContext)`                                                                              | `Newtonsoft.Json.Serialization.JsonContract`                    |
| removed |  -1.76ms | <0.1% → 0.0% |       1.8ms → 0ms |    1 → 0 | `OnDeserializing(JsonReader, JsonContract, Object)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`    |
| removed |  -1.74ms | <0.1% → 0.0% |       1.7ms → 0ms |    1 → 0 | `OnSerialized(JsonWriter, JsonContract, Object)`                                                                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`    |
| removed |  -1.72ms | <0.1% → 0.0% |       1.7ms → 0ms |    1 → 0 | `GetAssociateMetadataTypeFromAttribute(Type)`                                                                                  | `Newtonsoft.Json.Serialization.JsonTypeReflector`               |
| removed |  -1.72ms | <0.1% → 0.0% |       1.7ms → 0ms |    1 → 0 | `GetAssociatedMetadataType(Type)`                                                                                              | `Newtonsoft.Json.Serialization.JsonTypeReflector`               |
| removed |  -1.71ms | <0.1% → 0.0% |       1.7ms → 0ms |    1 → 0 | `SetToken(JsonToken)`                                                                                                          | `Newtonsoft.Json.JsonReader`                                    |
| removed |  -1.71ms | <0.1% → 0.0% |       1.7ms → 0ms |    1 → 0 | `Get(int32)`                                                                                                                   | `Newtonsoft.Json.Utilities.BoxedPrimitives`                     |

##### Standard library

|  Change |    Delta |             % |            Time |   Samples | Function                                                                                  | Location                                                                             |
| ------: | -------: | ------------: | --------------: | --------: | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
|   -4.9% | -64.81ms | 24.6% → 21.3% |   1.32s → 1.25s | 772 → 676 | `System.Collections.ICollection.CopyTo(Array, int32)`                                     | ``System.Collections.Generic.List`1[System.__Canon]``                                |
|  -64.6% | -11.31ms |   0.3% → 0.1% |  17.5ms → 6.2ms |    11 → 4 | `IsInstance_Helper(void*, Object)`                                                        | `System.Runtime.CompilerServices.CastHelpers`                                        |
| removed |  -6.15ms |   0.1% → 0.0% |     6.1ms → 0ms |     1 → 0 | ``IntroSort(Span`1<!0>, int32)``                                                          | ``System.Collections.Generic.GenericArraySortHelper`1[System.UInt64]``               |
| removed |  -6.15ms |   0.1% → 0.0% |     6.1ms → 0ms |     1 → 0 | ``Sort(Span`1<!0>, IComparer`1<!0>)``                                                     | ``System.Collections.Generic.GenericArraySortHelper`1[System.UInt64]``               |
| removed |  -6.15ms |   0.1% → 0.0% |     6.1ms → 0ms |     1 → 0 | ``Sort(int32, int32, IComparer`1<!0>)``                                                   | ``System.Collections.Generic.List`1[System.UInt64]``                                 |
|  -21.3% |  -5.23ms |   0.5% → 0.3% | 24.5ms → 19.3ms |   14 → 10 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)``              | `System.Number`                                                                      |
| removed |  -4.92ms |   0.1% → 0.0% |     4.9ms → 0ms |     3 → 0 | `Compile(LambdaExpression)`                                                               | `System.Linq.Expressions.Compiler.LambdaCompiler`                                    |
|  -22.1% |  -4.18ms |   0.4% → 0.3% | 18.9ms → 14.8ms |    11 → 8 | `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)`              | `System.Number`                                                                      |
|  -44.9% |  -3.73ms |   0.2% → 0.1% |   8.3ms → 4.6ms |     5 → 3 | `Read(wchar[], int32, int32)`                                                             | `System.IO.StringReader`                                                             |
|  -44.7% |  -2.83ms |          0.1% |   6.3ms → 3.5ms |     4 → 2 | `NonPackedIndexOfValueType(!!0&, !!0, int32)`                                             | `System.SpanHelpers`                                                                 |
|  -15.0% |  -2.19ms |   0.3% → 0.2% | 14.6ms → 12.4ms |     7 → 6 | `ToString()`                                                                              | `System.Text.StringBuilder`                                                          |
|  -18.2% |  -1.88ms |   0.2% → 0.1% |  10.3ms → 8.4ms |     6 → 5 | `StelemRef(Array, int, Object)`                                                           | `System.Runtime.CompilerServices.CastHelpers`                                        |
| removed |  -1.88ms |  <0.1% → 0.0% |     1.9ms → 0ms |     1 → 0 | ``MatchChars(!!0*, !!0*, ReadOnlySpan`1<!!0>)``                                           | `System.Number`                                                                      |
| removed |  -1.85ms |  <0.1% → 0.0% |     1.8ms → 0ms |     1 → 0 | `DigitsToUInt64(unsigned int8*, int32)`                                                   | `System.Number`                                                                      |
| removed |  -1.85ms |  <0.1% → 0.0% |     1.8ms → 0ms |     1 → 0 | `NumberToFloatingPointBits(NumberBuffer&)`                                                | `System.Number`                                                                      |
| removed |  -1.85ms |  <0.1% → 0.0% |     1.8ms → 0ms |     1 → 0 | `.ctor()`                                                                                 | `System.Linq.Expressions.Compiler.VariableBinder`                                    |
| removed |  -1.74ms |  <0.1% → 0.0% |     1.7ms → 0ms |     1 → 0 | `Contains(!0)`                                                                            | ``System.Collections.Generic.List`1[System.__Canon]``                                |
| removed |  -1.74ms |  <0.1% → 0.0% |     1.7ms → 0ms |     1 → 0 | `TryGetValue(!0, !1&)`                                                                    | ``System.Collections.Generic.Dictionary`2[System.__Canon,Newtonsoft.Json.ReadType]`` |
| removed |  -1.73ms |  <0.1% → 0.0% |     1.7ms → 0ms |     1 → 0 | ``TryStringToNumber(ReadOnlySpan`1<!!0>, NumberStyles, NumberBuffer&, NumberFormatInfo)`` | `System.Number`                                                                      |
| removed |  -1.70ms |  <0.1% → 0.0% |     1.7ms → 0ms |     1 → 0 | `IndexOf(wchar, StringComparison)`                                                        | `System.String`                                                                      |

#### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

| Change |     Delta |             % |              Time |       Samples | Caller                                              | Location                      |
| -----: | --------: | ------------: | ----------------: | ------------: | --------------------------------------------------- | ----------------------------- |
|  +4.2% | +188.06ms | 94.2% → 93.4% |     4.47s → 4.66s | 2,599 → 2,543 | `Main()`                                            | `Profile.Program`             |
| +20.1% |  +55.28ms |   5.8% → 6.6% | 274.7ms → 330.0ms |     168 → 129 | `DeserializeObject(String, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

| Change |     Delta |             % |              Time |       Samples | Caller                                                    | Location                         |
| -----: | --------: | ------------: | ----------------: | ------------: | --------------------------------------------------------- | -------------------------------- |
|  +4.7% | +205.26ms | 92.7% → 92.3% |     4.38s → 4.59s | 2,553 → 2,515 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert`    |
| +10.8% |  +37.29ms |   7.3% → 7.7% | 344.5ms → 381.8ms |     206 → 149 | `Deserialize(JsonReader, Type)`                           | `Newtonsoft.Json.JsonSerializer` |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |     Delta |      % |          Time |       Samples | Caller                                  | Location                         |
| -----: | --------: | -----: | ------------: | ------------: | --------------------------------------- | -------------------------------- |
|  +5.0% | +235.91ms | 100.0% | 4.72s → 4.96s | 2,755 → 2,657 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |     Delta |      % |          Time |       Samples | Caller                                                                                                    | Location                                                     |
| -----: | --------: | -----: | ------------: | ------------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +5.0% | +234.03ms | 100.0% | 4.63s → 4.87s | 2,705 → 2,613 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |     Delta |      % |          Time |       Samples | Caller                                                                                                           | Location                                                     |
| -----: | --------: | -----: | ------------: | ------------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +5.0% | +233.55ms | 100.0% | 4.68s → 4.91s | 2,729 → 2,633 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |     Delta |             % |              Time |       Samples | Caller                                                                                                   | Location                                                     |
| -----: | --------: | ------------: | ----------------: | ------------: | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +5.0% | +233.55ms |        100.0% |     4.68s → 4.91s | 2,729 → 2,633 | `Deserialize(JsonReader, Type, bool)`                                                                    | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +4.9% | +108.49ms | 47.5% → 47.4% |     2.22s → 2.33s | 1,292 → 1,268 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +3.5% |  +55.44ms | 33.7% → 33.2% |     1.58s → 1.63s |     916 → 874 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| -12.7% |  -22.31ms |   3.8% → 3.1% | 175.8ms → 153.5ms |      105 → 61 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

| Change |     Delta |             % |              Time |   Samples | Caller                                                  | Location                      |
| -----: | --------: | ------------: | ----------------: | --------: | ------------------------------------------------------- | ----------------------------- |
| +29.5% | +139.02ms | 81.9% → 77.4% | 471.7ms → 610.7ms | 274 → 330 | `Main()`                                                | `Profile.Program`             |
| +71.5% |  +74.31ms | 18.1% → 22.6% | 104.0ms → 178.3ms |   64 → 68 | `SerializeObject(Object, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |     Delta |      % |              Time |   Samples | Caller                                        | Location                         |
| -----: | --------: | -----: | ----------------: | --------: | --------------------------------------------- | -------------------------------- |
| +39.1% | +206.39ms | 100.0% | 527.7ms → 734.1ms | 309 → 374 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

| Change |     Delta |             % |              Time |   Samples | Caller                                                  | Location                         |
| -----: | --------: | ------------: | ----------------: | --------: | ------------------------------------------------------- | -------------------------------- |
| +31.3% | +139.03ms | 82.9% → 79.3% | 444.3ms → 583.3ms | 259 → 317 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`    |
| +66.2% |  +60.73ms | 17.1% → 20.7% |  91.8ms → 152.5ms |   55 → 58 | `Serialize(JsonWriter, Object, Type)`                   | `Newtonsoft.Json.JsonSerializer` |

##### `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |     Delta |             % |              Time |   Samples | Caller                                                                                                         | Location                                                     |
| -----: | --------: | ------------: | ----------------: | --------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +40.4% | +196.42ms |        100.0% | 485.9ms → 682.3ms | 284 → 352 | `Serialize(JsonWriter, Object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +48.6% | +189.97ms | 80.4% → 85.1% | 390.5ms → 580.4ms | 228 → 296 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +37.0% |  +91.35ms | 50.8% → 49.6% | 246.8ms → 338.2ms | 144 → 184 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |     Delta |      % |              Time |   Samples | Caller                                                                                                | Location                                                     |
| -----: | --------: | -----: | ----------------: | --------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +40.0% | +194.59ms | 100.0% | 485.9ms → 680.5ms | 284 → 351 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

| Change |     Delta |             % |             Time |       Samples | Caller                                                                         | Location                                                     |
| -----: | --------: | ------------: | ---------------: | ------------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|  +4.1% | +122.67ms | 97.0% → 95.9% |    3.00s → 3.12s | 1,751 → 1,687 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +72.3% |  +46.51ms |   2.1% → 3.4% | 64.3ms → 110.8ms |       39 → 56 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| -27.6% |   -8.19ms |   1.0% → 0.7% |  29.6ms → 21.5ms |       18 → 12 | `Deserialize(JsonReader, Type, bool)`                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |     Delta |      % |              Time |   Samples | Caller                                                                                                | Location                                                     |
| -----: | --------: | -----: | ----------------: | --------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +47.1% | +149.70ms | 100.0% | 317.6ms → 467.3ms | 186 → 241 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `UNMANAGED_CODE_TIME` (`<unknown>`)

|   Change |    Delta |           % |           Time | Samples | Caller                                                                    | Location                                                               |
| -------: | -------: | ----------: | -------------: | ------: | ------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| +1088.5% | +17.93ms | 1.0% → 6.5% | 1.6ms → 19.6ms |   1 → 6 | `InvokePropertySetter(Object, BindingFlags, Binder, Object, CultureInfo)` | `System.Reflection.MethodBaseInvoker`                                  |
|      new | +15.21ms | 0.0% → 5.1% |   0ms → 15.2ms |   0 → 2 | `TranslateToManifestConvention(String, String)`                           | `System.Diagnostics.Tracing.ManifestBuilder`                           |
|      new |  +8.17ms | 0.0% → 2.7% |    0ms → 8.2ms |   0 → 1 | `.cctor()`                                                                | ``System.Collections.Generic.Comparer`1[System.__Canon]``              |
|      new |  +6.43ms | 0.0% → 2.1% |    0ms → 6.4ms |   0 → 1 | `Main()`                                                                  | `Profile.Program`                                                      |
|  removed |  -6.15ms | 3.6% → 0.0% |    6.1ms → 0ms |   1 → 0 | ``IntroSort(Span`1<!0>, int32)``                                          | ``System.Collections.Generic.GenericArraySortHelper`1[System.UInt64]`` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |     Delta |      % |          Time |   Samples | Caller                                                                     | Location                                                     |
| -----: | --------: | -----: | ------------: | --------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +6.1% | +100.47ms | 100.0% | 1.64s → 1.74s | 952 → 927 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |    Delta |      % |          Time |       Samples | Caller                                                                                                           | Location                                                     |
| -----: | -------: | -----: | ------------: | ------------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +3.7% | +88.59ms | 100.0% | 2.39s → 2.48s | 1,395 → 1,328 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeObject(Object, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

| Change |    Delta |      % |              Time | Samples | Caller                    | Location                      |
| -----: | -------: | -----: | ----------------: | ------: | ------------------------- | ----------------------------- |
| +72.4% | +78.60ms | 100.0% | 108.5ms → 187.1ms | 67 → 71 | `SerializeObject(Object)` | `Newtonsoft.Json.JsonConvert` |

##### `SerializeObject(Object)` (`Newtonsoft.Json.JsonConvert`)

| Change |    Delta |      % |              Time | Samples | Caller   | Location          |
| -----: | -------: | -----: | ----------------: | ------: | -------- | ----------------- |
| +72.4% | +78.60ms | 100.0% | 108.5ms → 187.1ms | 67 → 71 | `Main()` | `Profile.Program` |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

| Change |    Delta |      % |             Time | Samples | Caller                                                  | Location                      |
| -----: | -------: | -----: | ---------------: | ------: | ------------------------------------------------------- | ----------------------------- |
| +65.7% | +61.42ms | 100.0% | 93.5ms → 154.9ms | 56 → 59 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert` |

##### `DeserializeObject(String)` (`Newtonsoft.Json.JsonConvert`)

| Change |    Delta |      % |              Time |   Samples | Caller   | Location          |
| -----: | -------: | -----: | ----------------: | --------: | -------- | ----------------- |
| +20.9% | +57.40ms | 100.0% | 274.7ms → 332.1ms | 168 → 130 | `Main()` | `Profile.Program` |

##### `DeserializeObject(String, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

| Change |    Delta |      % |              Time |   Samples | Caller                      | Location                      |
| -----: | -------: | -----: | ----------------: | --------: | --------------------------- | ----------------------------- |
| +20.1% | +55.28ms | 100.0% | 274.7ms → 330.0ms | 168 → 129 | `DeserializeObject(String)` | `Newtonsoft.Json.JsonConvert` |

##### `Initialize(Guid, String, String[])` (`System.Diagnostics.Tracing.EventSource`)

|  Change |    Delta |      % |            Time | Samples | Caller    | Location                                              |
| ------: | -------: | -----: | --------------: | ------: | --------- | ----------------------------------------------------- |
| +331.9% | +56.26ms | 100.0% | 16.9ms → 73.2ms |  8 → 19 | `.ctor()` | `System.Diagnostics.Tracing.NativeRuntimeEventSource` |

##### `.ctor()` (`System.Diagnostics.Tracing.NativeRuntimeEventSource`)

|  Change |    Delta |      % |            Time | Samples | Caller     | Location                                              |
| ------: | -------: | -----: | --------------: | ------: | ---------- | ----------------------------------------------------- |
| +331.9% | +56.26ms | 100.0% | 16.9ms → 73.2ms |  8 → 19 | `.cctor()` | `System.Diagnostics.Tracing.NativeRuntimeEventSource` |

##### `.cctor()` (`System.Diagnostics.Tracing.NativeRuntimeEventSource`)

|  Change |    Delta |      % |            Time | Samples | Caller                            | Location                                    |
| ------: | -------: | -----: | --------------: | ------: | --------------------------------- | ------------------------------------------- |
| +331.9% | +56.26ms | 100.0% | 16.9ms → 73.2ms |  8 → 19 | `StartAssemblyLoad(Guid&, Guid&)` | `System.Runtime.Loader.AssemblyLoadContext` |

##### `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` (`System.Diagnostics.Tracing.EventSource`)

|  Change |    Delta |      % |            Time | Samples | Caller                           | Location                                 |
| ------: | -------: | -----: | --------------: | ------: | -------------------------------- | ---------------------------------------- |
| +316.5% | +53.64ms | 100.0% | 16.9ms → 70.6ms |  8 → 18 | `EnsureDescriptorsInitialized()` | `System.Diagnostics.Tracing.EventSource` |

##### `EnsureDescriptorsInitialized()` (`System.Diagnostics.Tracing.EventSource`)

|  Change |    Delta |      % |            Time | Samples | Caller                             | Location                                 |
| ------: | -------: | -----: | --------------: | ------: | ---------------------------------- | ---------------------------------------- |
| +316.5% | +53.64ms | 100.0% | 16.9ms → 70.6ms |  8 → 18 | `DoCommand(EventCommandEventArgs)` | `System.Diagnostics.Tracing.EventSource` |

##### `DoCommand(EventCommandEventArgs)` (`System.Diagnostics.Tracing.EventSource`)

|  Change |    Delta |      % |            Time | Samples | Caller                               | Location                                 |
| ------: | -------: | -----: | --------------: | ------: | ------------------------------------ | ---------------------------------------- |
| +316.5% | +53.64ms | 100.0% | 16.9ms → 70.6ms |  8 → 18 | `Initialize(Guid, String, String[])` | `System.Diagnostics.Tracing.EventSource` |

##### `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`)

|  Change |    Delta |             % |            Time | Samples | Caller                                                | Location                         |
| ------: | -------: | ------------: | --------------: | ------: | ----------------------------------------------------- | -------------------------------- |
| +170.5% | +43.92ms | 94.1% → 89.6% | 25.8ms → 69.7ms | 15 → 37 | `WriteValue(float64)`                                 | `Newtonsoft.Json.JsonTextWriter` |
| +407.2% |  +6.52ms |  5.9% → 10.4% |   1.6ms → 8.1ms |   1 → 2 | `ToString(float64, FloatFormatHandling, wchar, bool)` | `Newtonsoft.Json.JsonConvert`    |

##### ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` (`System.Number`)

|  Change |    Delta |      % |            Time | Samples | Caller                                            | Location        |
| ------: | -------: | -----: | --------------: | ------: | ------------------------------------------------- | --------------- |
| +176.2% | +33.28ms | 100.0% | 18.9ms → 52.2ms | 11 → 28 | `FormatDouble(float64, String, NumberFormatInfo)` | `System.Number` |

##### ``GetOrAdd(!0, Func`2<!0, !1>)`` (``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]``)

| Change |    Delta |      % |            Time | Samples | Caller    | Location                                                                       |
| -----: | -------: | -----: | --------------: | ------: | --------- | ------------------------------------------------------------------------------ |
| +63.9% | +20.37ms | 100.0% | 31.9ms → 52.2ms | 20 → 23 | `Get(!0)` | ``Newtonsoft.Json.Utilities.ThreadSafeStore`2[System.__Canon,System.__Canon]`` |

##### `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)` (`System.Reflection.CustomAttribute`)

|   Change |    Delta |      % |           Time | Samples | Caller                                        | Location           |
| -------: | -------: | -----: | -------------: | ------: | --------------------------------------------- | ------------------ |
| +1220.7% | +20.11ms | 100.0% | 1.6ms → 21.8ms |   1 → 7 | `GetCustomAttributes(MemberInfo, Type, bool)` | `System.Attribute` |

##### `IndexOf(!!0[], !!0, int32, int32)` (`System.Array`)

| Change |    Delta |             % |         Time | Samples | Caller                                                                                                           | Location                                                     |
| -----: | -------: | ------------: | -----------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new | +18.49ms | 0.0% → 100.0% | 0ms → 18.5ms |  0 → 10 | `CheckForCircularReference(JsonWriter, Object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` (`System.Reflection.CustomAttribute`)

|  Change |    Delta |      % |           Time | Samples | Caller                                                          | Location                            |
| ------: | -------: | -----: | -------------: | ------: | --------------------------------------------------------------- | ----------------------------------- |
| +564.3% | +18.48ms | 100.0% | 3.3ms → 21.8ms |   2 → 7 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` | `System.Reflection.CustomAttribute` |

##### `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` (`System.Reflection.CustomAttribute`)

|   Change |    Delta |              % |           Time | Samples | Caller                                                      | Location                            |
| -------: | -------: | -------------: | -------------: | ------: | ----------------------------------------------------------- | ----------------------------------- |
| +1220.7% | +20.11ms | 50.3% → 100.0% | 1.6ms → 21.8ms |   1 → 7 | `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |
|  removed |  -1.63ms |   49.7% → 0.0% |    1.6ms → 0ms |   1 → 0 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)`       | `System.Reflection.CustomAttribute` |

##### `GetCustomAttributes(MemberInfo, Type, bool)` (`System.Attribute`)

|  Change |    Delta |      % |           Time | Samples | Caller                                       | Location           |
| ------: | -------: | -----: | -------------: | ------: | -------------------------------------------- | ------------------ |
| +564.3% | +18.48ms | 100.0% | 3.3ms → 21.8ms |   2 → 7 | `GetCustomAttribute(MemberInfo, Type, bool)` | `System.Attribute` |

##### `GetCustomAttribute(MemberInfo, Type, bool)` (`System.Attribute`)

|  Change |    Delta |      % |           Time | Samples | Caller                                                             | Location                                 |
| ------: | -------: | -----: | -------------: | ------: | ------------------------------------------------------------------ | ---------------------------------------- |
| +564.3% | +18.48ms | 100.0% | 3.3ms → 21.8ms |   2 → 7 | `GetCustomAttributeHelper(MemberInfo, Type, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `GetCustomAttributeHelper(MemberInfo, Type, EventManifestOptions)` (`System.Diagnostics.Tracing.EventSource`)

|  Change |    Delta |      % |           Time | Samples | Caller                                                                          | Location                                 |
| ------: | -------: | -----: | -------------: | ------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| +564.3% | +18.48ms | 100.0% | 3.3ms → 21.8ms |   2 → 7 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `InvokePropertySetter(Object, BindingFlags, Binder, Object, CultureInfo)` (`System.Reflection.MethodBaseInvoker`)

|   Change |    Delta |      % |           Time | Samples | Caller                                                                                                          | Location                            |
| -------: | -------: | -----: | -------------: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| +1088.5% | +17.93ms | 100.0% | 1.6ms → 19.6ms |   1 → 6 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute` |

##### `TranslateToManifestConvention(String, String)` (`System.Diagnostics.Tracing.ManifestBuilder`)

|   Change |    Delta |      % |           Time | Samples | Caller       | Location                                     |
| -------: | -------: | -----: | -------------: | ------: | ------------ | -------------------------------------------- |
| +1061.2% | +17.85ms | 100.0% | 1.7ms → 19.5ms |   1 → 3 | `EndEvent()` | `System.Diagnostics.Tracing.ManifestBuilder` |

##### `EndEvent()` (`System.Diagnostics.Tracing.ManifestBuilder`)

|   Change |    Delta |      % |           Time | Samples | Caller                                                                          | Location                                 |
| -------: | -------: | -----: | -------------: | ------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| +1061.2% | +17.85ms | 100.0% | 1.7ms → 19.5ms |   1 → 3 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

| Change |    Delta |      % |          Time |   Samples | Caller                                                                     | Location                                                     |
| -----: | -------: | -----: | ------------: | --------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -4.9% | -64.81ms | 100.0% | 1.32s → 1.25s | 772 → 676 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |    Delta |      % |              Time |  Samples | Caller                                                                         | Location                                                     |
| -----: | -------: | -----: | ----------------: | -------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| -12.6% | -22.55ms | 100.0% | 179.3ms → 156.7ms | 107 → 62 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `IsInstance_Helper(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

| Change |    Delta |      % |           Time | Samples | Caller                                                                                                         | Location                                                     |
| -----: | -------: | -----: | -------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| -64.6% | -11.31ms | 100.0% | 17.5ms → 6.2ms |  11 → 4 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `GetValue(Object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`)

|  Change |   Delta |            % |        Time | Samples | Caller                                                                                                                   | Location                                                     |
| ------: | ------: | -----------: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed | -6.61ms | 63.9% → 0.0% | 6.6ms → 0ms |   4 → 0 | `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| removed | -3.73ms | 36.1% → 0.0% | 3.7ms → 0ms |   3 → 0 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`             | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ParseNumber(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

| Change |   Delta |      % |            Time | Samples | Caller                      | Location                         |
| -----: | ------: | -----: | --------------: | ------: | --------------------------- | -------------------------------- |
| -42.4% | -8.46ms | 100.0% | 19.9ms → 11.5ms |  12 → 4 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadAsInt32()` (`Newtonsoft.Json.JsonTextReader`)

| Change |   Delta |      % |              Time | Samples | Caller                            | Location                     |
| -----: | ------: | -----: | ----------------: | ------: | --------------------------------- | ---------------------------- |
|  -5.1% | -7.06ms | 100.0% | 138.4ms → 131.3ms | 85 → 50 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `CreateGet(PropertyInfo)` (`Newtonsoft.Json.Utilities.ExpressionReflectionDelegateFactory`)

|  Change |   Delta |             % |        Time | Samples | Caller                  | Location                                              |
| ------: | ------: | ------------: | ----------: | ------: | ----------------------- | ----------------------------------------------------- |
| removed | -6.61ms | 100.0% → 0.0% | 6.6ms → 0ms |   4 → 0 | `CreateGet(MemberInfo)` | `Newtonsoft.Json.Utilities.ReflectionDelegateFactory` |

##### `CreateGet(MemberInfo)` (`Newtonsoft.Json.Utilities.ReflectionDelegateFactory`)

|  Change |   Delta |             % |        Time | Samples | Caller             | Location                                                |
| ------: | ------: | ------------: | ----------: | ------: | ------------------ | ------------------------------------------------------- |
| removed | -6.61ms | 100.0% → 0.0% | 6.6ms → 0ms |   4 → 0 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### ``WriteEscapedJavaScriptString(TextWriter, String, wchar, bool, bool[], StringEscapeHandling, IArrayPool`1<wchar>, wchar[]&)`` (`Newtonsoft.Json.Utilities.JavaScriptUtils`)

|  Change |   Delta |              % |            Time | Samples | Caller                                              | Location                         |
| ------: | ------: | -------------: | --------------: | ------: | --------------------------------------------------- | -------------------------------- |
|  -11.7% | -4.56ms | 95.6% → 100.0% | 39.0ms → 34.4ms | 22 → 19 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` | `Newtonsoft.Json.JsonWriter`     |
| removed | -1.78ms |    4.4% → 0.0% |     1.8ms → 0ms |   1 → 0 | `WriteEscapedString(String, bool)`                  | `Newtonsoft.Json.JsonTextWriter` |

##### ``IntroSort(Span`1<!0>, int32)`` (``System.Collections.Generic.GenericArraySortHelper`1[System.UInt64]``)

|  Change |   Delta |             % |        Time | Samples | Caller                                | Location                                                               |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------------------- | ---------------------------------------------------------------------- |
| removed | -6.15ms | 100.0% → 0.0% | 6.1ms → 0ms |   1 → 0 | ``Sort(Span`1<!0>, IComparer`1<!0>)`` | ``System.Collections.Generic.GenericArraySortHelper`1[System.UInt64]`` |

##### ``Sort(Span`1<!0>, IComparer`1<!0>)`` (``System.Collections.Generic.GenericArraySortHelper`1[System.UInt64]``)

|  Change |   Delta |             % |        Time | Samples | Caller                                          | Location       |
| ------: | ------: | ------------: | ----------: | ------: | ----------------------------------------------- | -------------- |
| removed | -6.15ms | 100.0% → 0.0% | 6.1ms → 0ms |   1 → 0 | ``Sort(!!0[], int32, int32, IComparer`1<!!0>)`` | `System.Array` |

##### ``Sort(int32, int32, IComparer`1<!0>)`` (``System.Collections.Generic.List`1[System.UInt64]``)

|  Change |   Delta |             % |        Time | Samples | Caller                   | Location                                     |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------ | -------------------------------------------- |
| removed | -6.15ms | 100.0% → 0.0% | 6.1ms → 0ms |   1 → 0 | `CreateManifestString()` | `System.Diagnostics.Tracing.ManifestBuilder` |

##### `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |   Delta |      % |            Time | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ------: | -----: | --------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| -31.0% | -6.06ms | 100.0% | 19.6ms → 13.5ms |  11 → 8 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

| Change |   Delta |             % |            Time | Samples | Caller                                                      | Location                         |
| -----: | ------: | ------------: | --------------: | ------: | ----------------------------------------------------------- | -------------------------------- |
| -20.6% | -4.40ms | 87.0% → 87.8% | 21.3ms → 16.9ms |  12 → 9 | `ParseReadNumber(ReadType, wchar, int32)`                   | `Newtonsoft.Json.JsonTextReader` |
| -25.9% | -0.83ms | 13.0% → 12.2% |   3.2ms → 2.4ms |   2 → 1 | `TryParse(String, NumberStyles, IFormatProvider, float64&)` | `System.Double`                  |

##### `Compile(LambdaExpression)` (`System.Linq.Expressions.Compiler.LambdaCompiler`)

|  Change |   Delta |             % |        Time | Samples | Caller                    | Location                                                        |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------- | --------------------------------------------------------------- |
| removed | -4.92ms | 100.0% → 0.0% | 4.9ms → 0ms |   3 → 0 | `CreateGet(PropertyInfo)` | `Newtonsoft.Json.Utilities.ExpressionReflectionDelegateFactory` |

##### `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)` (`System.Number`)

|  Change |   Delta |              % |            Time | Samples | Caller                                                                                    | Location        |
| ------: | ------: | -------------: | --------------: | ------: | ----------------------------------------------------------------------------------------- | --------------- |
|  -14.2% | -2.45ms | 90.9% → 100.0% | 17.2ms → 14.8ms |  10 → 8 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)``              | `System.Number` |
| removed | -1.73ms |    9.1% → 0.0% |     1.7ms → 0ms |   1 → 0 | ``TryStringToNumber(ReadOnlySpan`1<!!0>, NumberStyles, NumberBuffer&, NumberFormatInfo)`` | `System.Number` |

##### `Int32TryParse(wchar[], int32, int32, int32&)` (`Newtonsoft.Json.Utilities.ConvertUtils`)

| Change |   Delta |      % |           Time | Samples | Caller                                    | Location                         |
| -----: | ------: | -----: | -------------: | ------: | ----------------------------------------- | -------------------------------- |
| -35.3% | -4.07ms | 100.0% | 11.5ms → 7.5ms |   6 → 4 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `Read(wchar[], int32, int32)` (`System.IO.StringReader`)

| Change |   Delta |      % |          Time | Samples | Caller         | Location                         |
| -----: | ------: | -----: | ------------: | ------: | -------------- | -------------------------------- |
| -44.9% | -3.73ms | 100.0% | 8.3ms → 4.6ms |   5 → 3 | `ParseValue()` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadAndAssert()` (`Newtonsoft.Json.JsonReader`)

| Change |   Delta |      % |          Time | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | -----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| -53.9% | -2.86ms | 100.0% | 5.3ms → 2.4ms |   3 → 1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `NonPackedIndexOfValueType(!!0&, !!0, int32)` (`System.SpanHelpers`)

| Change |   Delta |      % |          Time | Samples | Caller                                | Location                      |
| -----: | ------: | -----: | ------------: | ------: | ------------------------------------- | ----------------------------- |
| -44.7% | -2.83ms | 100.0% | 6.3ms → 3.5ms |   4 → 2 | `EnsureDecimalPlace(float64, String)` | `Newtonsoft.Json.JsonConvert` |

##### `SetStateBasedOnCurrent()` (`Newtonsoft.Json.JsonReader`)

| Change |   Delta |      % |           Time | Samples | Caller                 | Location                         |
| -----: | ------: | -----: | -------------: | ------: | ---------------------- | -------------------------------- |
| -27.2% | -2.77ms | 100.0% | 10.2ms → 7.4ms |   6 → 2 | `ParsePostValue(bool)` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadAndMoveToContent()` (`Newtonsoft.Json.JsonReader`)

| Change |   Delta |      % |          Time | Samples | Caller                            | Location                     |
| -----: | ------: | -----: | ------------: | ------: | --------------------------------- | ---------------------------- |
| -42.1% | -2.68ms | 100.0% | 6.4ms → 3.7ms |   4 → 2 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `WriteNumberToBuffer(unsigned int32, bool)` (`Newtonsoft.Json.JsonTextWriter`)

|  Change |   Delta |             % |        Time | Samples | Caller                     | Location                         |
| ------: | ------: | ------------: | ----------: | ------: | -------------------------- | -------------------------------- |
| removed | -1.78ms | 100.0% → 0.0% | 1.8ms → 0ms |   1 → 0 | `WriteIntegerValue(int32)` | `Newtonsoft.Json.JsonTextWriter` |

##### `InvokeOnDeserializing(Object, StreamingContext)` (`Newtonsoft.Json.Serialization.JsonContract`)

|  Change |   Delta |             % |        Time | Samples | Caller                                              | Location                                                     |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------------------------------- | ------------------------------------------------------------ |
| removed | -1.76ms | 100.0% → 0.0% | 1.8ms → 0ms |   1 → 0 | `OnDeserializing(JsonReader, JsonContract, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `OnDeserializing(JsonReader, JsonContract, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|  Change |   Delta |             % |        Time | Samples | Caller                                                                         | Location                                                     |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed | -1.76ms | 100.0% → 0.0% | 1.8ms → 0ms |   1 → 0 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `OnSerialized(JsonWriter, JsonContract, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change |   Delta |             % |        Time | Samples | Caller                                                                                                         | Location                                                     |
| ------: | ------: | ------------: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed | -1.74ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `GetAssociateMetadataTypeFromAttribute(Type)` (`Newtonsoft.Json.Serialization.JsonTypeReflector`)

|  Change |   Delta |             % |        Time | Samples | Caller                           | Location                                                                                |
| ------: | ------: | ------------: | ----------: | ------: | -------------------------------- | --------------------------------------------------------------------------------------- |
| removed | -1.72ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | ``GetOrAdd(!0, Func`2<!0, !1>)`` | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |

##### `GetAssociatedMetadataType(Type)` (`Newtonsoft.Json.Serialization.JsonTypeReflector`)

|  Change |   Delta |             % |        Time | Samples | Caller               | Location                                          |
| ------: | ------: | ------------: | ----------: | ------: | -------------------- | ------------------------------------------------- |
| removed | -1.72ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `GetAttribute(Type)` | `Newtonsoft.Json.Serialization.JsonTypeReflector` |

##### `SetToken(JsonToken)` (`Newtonsoft.Json.JsonReader`)

|  Change |   Delta |             % |        Time | Samples | Caller         | Location                         |
| ------: | ------: | ------------: | ----------: | ------: | -------------- | -------------------------------- |
| removed | -1.71ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `ParseValue()` | `Newtonsoft.Json.JsonTextReader` |

##### `Get(int32)` (`Newtonsoft.Json.Utilities.BoxedPrimitives`)

|  Change |   Delta |             % |        Time | Samples | Caller                                    | Location                         |
| ------: | ------: | ------------: | ----------: | ------: | ----------------------------------------- | -------------------------------- |
| removed | -1.71ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `ToString()` (`System.Text.StringBuilder`)

| Change |   Delta |      % |            Time | Samples | Caller   | Location          |
| -----: | ------: | -----: | --------------: | ------: | -------- | ----------------- |
| -15.0% | -2.19ms | 100.0% | 14.6ms → 12.4ms |   7 → 6 | `Main()` | `Profile.Program` |

##### `StelemRef(Array, int, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|  Change |   Delta |             % |          Time | Samples | Caller                                                                                                         | Location                                                     |
| ------: | ------: | ------------: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed | -2.79ms |  27.0% → 0.0% |   2.8ms → 0ms |   2 → 0 | `System.Collections.IList.Add(Object)`                                                                         | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  +16.6% | +0.49ms | 28.3% → 40.4% | 2.9ms → 3.4ms |   1 → 2 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +34.2% | +0.42ms | 12.0% → 19.7% | 1.2ms → 1.7ms |       1 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|     ~0% | -1.50µs | 32.6% → 39.8% |         3.4ms |       2 | `AddWithResize(!0)`                                                                                            | ``System.Collections.Generic.List`1[System.__Canon]``        |

##### ``MatchChars(!!0*, !!0*, ReadOnlySpan`1<!!0>)`` (`System.Number`)

|  Change |   Delta |             % |        Time | Samples | Caller                                                                       | Location        |
| ------: | ------: | ------------: | ----------: | ------: | ---------------------------------------------------------------------------- | --------------- |
| removed | -1.88ms | 100.0% → 0.0% | 1.9ms → 0ms |   1 → 0 | `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)` | `System.Number` |

##### `DigitsToUInt64(unsigned int8*, int32)` (`System.Number`)

|  Change |   Delta |             % |        Time | Samples | Caller                                     | Location        |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------------------------ | --------------- |
| removed | -1.85ms | 100.0% → 0.0% | 1.8ms → 0ms |   1 → 0 | `NumberToFloatingPointBits(NumberBuffer&)` | `System.Number` |

##### `NumberToFloatingPointBits(NumberBuffer&)` (`System.Number`)

|  Change |   Delta |             % |        Time | Samples | Caller                                                                       | Location        |
| ------: | ------: | ------------: | ----------: | ------: | ---------------------------------------------------------------------------- | --------------- |
| removed | -1.85ms | 100.0% → 0.0% | 1.8ms → 0ms |   1 → 0 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number` |

##### `.ctor()` (`System.Linq.Expressions.Compiler.VariableBinder`)

|  Change |   Delta |             % |        Time | Samples | Caller                      | Location                                          |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------- | ------------------------------------------------- |
| removed | -1.85ms | 100.0% → 0.0% | 1.8ms → 0ms |   1 → 0 | `Compile(LambdaExpression)` | `System.Linq.Expressions.Compiler.LambdaCompiler` |

##### `Contains(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

|  Change |   Delta |             % |        Time | Samples | Caller                                                                                                           | Location                                                     |
| ------: | ------: | ------------: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed | -1.74ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `CheckForCircularReference(JsonWriter, Object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `TryGetValue(!0, !1&)` (``System.Collections.Generic.Dictionary`2[System.__Canon,Newtonsoft.Json.ReadType]``)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                              |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ----------------------------------------------------- |
| removed | -1.74ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `.ctor(Type)` | `Newtonsoft.Json.Serialization.JsonPrimitiveContract` |

##### ``TryStringToNumber(ReadOnlySpan`1<!!0>, NumberStyles, NumberBuffer&, NumberFormatInfo)`` (`System.Number`)

|  Change |   Delta |             % |        Time | Samples | Caller                                                                       | Location        |
| ------: | ------: | ------------: | ----------: | ------: | ---------------------------------------------------------------------------- | --------------- |
| removed | -1.73ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number` |

##### `IndexOf(wchar, StringComparison)` (`System.String`)

|  Change |   Delta |             % |        Time | Samples | Caller                   | Location                                |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------ | --------------------------------------- |
| removed | -1.70ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `IndexOf(String, wchar)` | `Newtonsoft.Json.Utilities.StringUtils` |

#### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Main()` (`Profile.Program`)

| Change |     Delta |             % |              Time |       Samples | Callee                                                    | Location                      |
| -----: | --------: | ------------: | ----------------: | ------------: | --------------------------------------------------------- | ----------------------------- |
|  +4.2% | +188.06ms | 83.7% → 80.2% |     4.47s → 4.66s | 2,599 → 2,543 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |
| +29.5% | +139.02ms |  8.8% → 10.5% | 471.7ms → 610.7ms |     274 → 330 | `SerializeObjectInternal(Object, Type, JsonSerializer)`   | `Newtonsoft.Json.JsonConvert` |
| +72.4% |  +78.60ms |   2.0% → 3.2% | 108.5ms → 187.1ms |       67 → 71 | `SerializeObject(Object)`                                 | `Newtonsoft.Json.JsonConvert` |
| +20.9% |  +57.40ms |   5.1% → 5.7% | 274.7ms → 332.1ms |     168 → 130 | `DeserializeObject(String)`                               | `Newtonsoft.Json.JsonConvert` |
|    new |   +6.43ms |   0.0% → 0.1% |       0ms → 6.4ms |         0 → 1 | `UNMANAGED_CODE_TIME`                                     | `<unknown>`                   |

##### `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

| Change |     Delta |             % |              Time |       Samples | Callee                                  | Location                         |
| -----: | --------: | ------------: | ----------------: | ------------: | --------------------------------------- | -------------------------------- |
|  +4.7% | +205.26ms | 92.4% → 92.1% |     4.38s → 4.59s | 2,553 → 2,515 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |
| +10.8% |  +37.29ms |   7.3% → 7.7% | 344.5ms → 381.8ms |     206 → 149 | `Deserialize(JsonReader, Type)`         | `Newtonsoft.Json.JsonSerializer` |
|  +5.3% |   +0.63ms |          0.3% |   11.9ms → 12.5ms |             7 | `UNMANAGED_CODE_TIME`                   | `<unknown>`                      |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|  Change |     Delta |             % |          Time |       Samples | Callee                                                                                                                                                                     | Location                                                     |
| ------: | --------: | ------------: | ------------: | ------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|   +5.0% | +235.91ms | 99.9% → 99.7% | 4.72s → 4.96s | 2,755 → 2,657 | `Deserialize(JsonReader, Type, bool)`                                                                                                                                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +229.2% |   +2.84ms |  <0.1% → 0.1% | 1.2ms → 4.1ms |         1 → 2 | `UNMANAGED_CODE_TIME`                                                                                                                                                      | `<unknown>`                                                  |
| +123.3% |   +2.07ms |  <0.1% → 0.1% | 1.7ms → 3.8ms |         1 → 2 | ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, String&)`` | `Newtonsoft.Json.JsonSerializer`                             |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |     Delta |           % |            Time |       Samples | Callee                                                                                                           | Location                                                                                |
| -----: | --------: | ----------: | --------------: | ------------: | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  +5.0% | +233.55ms |       99.1% |   4.68s → 4.91s | 2,729 → 2,633 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`                            |
| -27.6% |   -8.19ms | 0.6% → 0.4% | 29.6ms → 21.5ms |       18 → 12 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                                            |
|    new |   +7.96ms | 0.0% → 0.2% |     0ms → 8.0ms |         0 → 3 | `TryGetValueInternal(Tables<!0, !1>, !0, int32, !1&)`                                                            | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |
|    new |   +3.40ms | 0.0% → 0.1% |     0ms → 3.4ms |         0 → 2 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                                                        |

##### `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |     Delta |             % |              Time |       Samples | Callee                                                                                                           | Location                                                     |
| -----: | --------: | ------------: | ----------------: | ------------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +4.1% | +122.67ms | 64.8% → 64.2% |     3.00s → 3.12s | 1,751 → 1,687 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  +4.9% | +108.49ms | 47.9% → 47.8% |     2.22s → 2.33s | 1,292 → 1,268 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +41.1% |  +23.88ms |   1.3% → 1.7% |   58.2ms → 82.1ms |       35 → 42 | `ParseObject()`                                                                                                  | `Newtonsoft.Json.JsonTextReader`                             |
| +84.8% |  +23.04ms |   0.6% → 1.0% |   27.2ms → 50.2ms |       15 → 21 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
| -12.6% |  -22.55ms |   3.9% → 3.2% | 179.3ms → 156.7ms |      107 → 62 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)`         | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|  Change |     Delta |            % |            Time |       Samples | Callee                                                                         | Location                                                     |
| ------: | --------: | -----------: | --------------: | ------------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|   +5.0% | +234.03ms |        99.1% |   4.63s → 4.87s | 2,705 → 2,613 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +353.0% |   +5.74ms | <0.1% → 0.2% |   1.6ms → 7.4ms |             1 | `UNMANAGED_CODE_TIME`                                                          | `<unknown>`                                                  |
|  +53.0% |   +5.18ms |  0.2% → 0.3% |  9.8ms → 14.9ms |         6 → 8 | `CreateProfile.Node()`                                                         | `dynamicClass`                                               |
|   -8.2% |   -3.38ms |  0.9% → 0.8% | 41.0ms → 37.7ms |       22 → 20 | `ParseObject()`                                                                | `Newtonsoft.Json.JsonTextReader`                             |
|  -53.9% |   -2.86ms | 0.1% → <0.1% |   5.3ms → 2.4ms |         3 → 1 | `ReadAndAssert()`                                                              | `Newtonsoft.Json.JsonReader`                                 |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|  Change |     Delta |             % |           Time |       Samples | Callee                                                                                                    | Location                                                     |
| ------: | --------: | ------------: | -------------: | ------------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|   +5.0% | +233.55ms |        100.0% |  4.68s → 4.91s | 2,729 → 2,633 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   +3.7% |  +88.59ms | 51.2% → 50.5% |  2.39s → 2.48s | 1,395 → 1,328 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +579.2% |  +10.72ms |  <0.1% → 0.3% | 1.9ms → 12.6ms |         1 → 8 | `EnsureType(JsonReader, Object, CultureInfo, JsonContract, Type)`                                         | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

|  Change |     Delta |             % |              Time |   Samples | Callee                                        | Location                         |
| ------: | --------: | ------------: | ----------------: | --------: | --------------------------------------------- | -------------------------------- |
|  +31.3% | +139.03ms | 77.2% → 73.9% | 444.3ms → 583.3ms | 259 → 317 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |
|  +65.7% |  +61.42ms | 16.2% → 19.6% |  93.5ms → 154.9ms |   56 → 59 | `Serialize(JsonWriter, Object, Type)`         | `Newtonsoft.Json.JsonSerializer` |
| +127.2% |  +12.17ms |   1.7% → 2.8% |    9.6ms → 21.7ms |     6 → 8 | `.ctor(TextWriter)`                           | `Newtonsoft.Json.JsonTextWriter` |
|  +20.0% |   +3.74ms |   3.2% → 2.8% |   18.6ms → 22.4ms |        11 | `UNMANAGED_CODE_TIME`                         | `<unknown>`                      |
| removed |   -1.51ms |   0.3% → 0.0% |       1.5ms → 0ms |     1 → 0 | `System.IDisposable.Dispose()`                | `Newtonsoft.Json.JsonWriter`     |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change |     Delta |             % |              Time |   Samples | Callee                                                                                                | Location                                                                                |
| ------: | --------: | ------------: | ----------------: | --------: | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  +40.4% | +196.42ms | 92.1% → 93.0% | 485.9ms → 682.3ms | 284 → 352 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`                            |
|  +75.9% |  +18.96ms |   4.7% → 6.0% |   25.0ms → 43.9ms |   16 → 18 | `GetContractSafe(Object)`                                                                             | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`                            |
| removed |   -3.52ms |   0.7% → 0.0% |       3.5ms → 0ms |     2 → 0 | `TryGetValueInternal(Tables<!0, !1>, !0, int32, !1&)`                                                 | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |
| removed |   -1.45ms |   0.3% → 0.0% |       1.4ms → 0ms |     1 → 0 | `UNMANAGED_CODE_TIME`                                                                                 | `<unknown>`                                                                             |

##### `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|  Change |     Delta |             % |              Time |   Samples | Callee                                | Location                                                     |
| ------: | --------: | ------------: | ----------------: | --------: | ------------------------------------- | ------------------------------------------------------------ |
|  +39.1% | +206.39ms | 98.4% → 99.8% | 527.7ms → 734.1ms | 309 → 374 | `Serialize(JsonWriter, Object, Type)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  -74.0% |   -4.92ms |   1.2% → 0.2% |     6.6ms → 1.7ms |     4 → 1 | `UNMANAGED_CODE_TIME`                 | `<unknown>`                                                  |
| removed |   -1.71ms |   0.3% → 0.0% |       1.7ms → 0ms |     1 → 0 | `.ctor(JsonSerializer)`               | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change |     Delta |              % |              Time |   Samples | Callee                                                                                                             | Location                                                     |
| ------: | --------: | -------------: | ----------------: | --------: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|  +40.0% | +194.59ms | 100.0% → 99.7% | 485.9ms → 680.5ms | 284 → 351 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`       | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +47.1% | +149.70ms |  65.4% → 68.5% | 317.6ms → 467.3ms | 186 → 241 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +26.7% |  +28.98ms |  22.3% → 20.1% | 108.5ms → 137.5ms |   63 → 76 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)`                                                                | `Newtonsoft.Json.JsonWriter`                                 |
| +120.9% |  +18.70ms |    3.2% → 5.0% |   15.5ms → 34.2ms |    9 → 12 | `SerializePrimitive(JsonWriter, Object, JsonPrimitiveContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +43.5% |   +7.66ms |    3.6% → 3.7% |   17.6ms → 25.3ms |   11 → 14 | `WriteNull()`                                                                                                      | `Newtonsoft.Json.JsonTextWriter`                             |

##### `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change |     Delta |             % |              Time |   Samples | Callee                                                                                                                   | Location                                                     |
| ------: | --------: | ------------: | ----------------: | --------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|  +48.6% | +189.97ms | 80.4% → 85.3% | 390.5ms → 580.4ms | 228 → 296 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`                    | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +170.2% |  +12.00ms |   1.5% → 2.8% |    7.1ms → 19.1ms |    4 → 11 | `CheckForCircularReference(JsonWriter, Object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)`         | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  -31.0% |   -6.06ms |   4.0% → 2.0% |   19.6ms → 13.5ms |    11 → 8 | `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|     new |   +4.90ms |   0.0% → 0.7% |       0ms → 4.9ms |     0 → 3 | `GetValue(Object)`                                                                                                       | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
| removed |   -3.73ms |   0.8% → 0.0% |       3.7ms → 0ms |     3 → 0 | `GetValue(Object)`                                                                                                       | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

| Change |    Delta |           % |              Time | Samples | Callee                      | Location                         |
| -----: | -------: | ----------: | ----------------: | ------: | --------------------------- | -------------------------------- |
| +64.0% | +48.64ms | 2.5% → 3.8% |  76.0ms → 124.6ms | 44 → 67 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |
| +43.5% | +42.10ms | 3.1% → 4.3% |  96.9ms → 139.0ms | 54 → 71 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |
| +69.6% | +26.19ms | 1.2% → 2.0% |   37.6ms → 63.8ms | 21 → 29 | `ParseValue()`              | `Newtonsoft.Json.JsonTextReader` |
| +81.1% | +13.48ms | 0.5% → 0.9% |   16.6ms → 30.1ms | 10 → 12 | `ReadAsDouble()`            | `Newtonsoft.Json.JsonTextReader` |
|  -5.1% |  -7.06ms | 4.5% → 4.0% | 138.4ms → 131.3ms | 85 → 50 | `ReadAsInt32()`             | `Newtonsoft.Json.JsonTextReader` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |    Delta |             % |              Time |   Samples | Callee                                                                                                           | Location                                                     |
| -----: | -------: | ------------: | ----------------: | --------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +37.0% | +91.35ms | 77.7% → 72.4% | 246.8ms → 338.2ms | 144 → 184 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| -64.6% | -11.31ms |   5.5% → 1.3% |    17.5ms → 6.2ms |    11 → 4 | `IsInstance_Helper(void*, Object)`                                                                               | `System.Runtime.CompilerServices.CastHelpers`                |
|    new |  +9.26ms |   0.0% → 2.0% |       0ms → 9.3ms |     0 → 3 | `WriteStartArray()`                                                                                              | `Newtonsoft.Json.JsonTextWriter`                             |
|    new |  +7.18ms |   0.0% → 1.5% |       0ms → 7.2ms |     0 → 1 | `WriteStartArray(JsonWriter, Object, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`      | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +90.2% |  +4.36ms |   1.5% → 2.0% |     4.8ms → 9.2ms |     3 → 4 | `CheckForCircularReference(JsonWriter, Object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|  Change |    Delta |             % |             Time |   Samples | Callee                                                                                                           | Location                                                     |
| ------: | -------: | ------------: | ---------------: | --------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|   +3.5% | +55.44ms | 96.2% → 93.8% |    1.58s → 1.63s | 916 → 874 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +72.3% | +46.51ms |   3.9% → 6.4% | 64.3ms → 110.8ms |   39 → 56 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| +216.3% | +16.65ms |   0.5% → 1.4% |   7.7ms → 24.3ms |    5 → 12 | `System.Collections.IList.Add(Object)`                                                                           | ``System.Collections.Generic.List`1[System.__Canon]``        |
|   -8.0% |  -0.45ms |          0.3% |    5.7ms → 5.2ms |     3 → 2 | `IsInstanceOfInterface(void*, Object)`                                                                           | `System.Runtime.CompilerServices.CastHelpers`                |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|  Change |     Delta |             % |          Time |   Samples | Callee                                                                     | Location                                                     |
| ------: | --------: | ------------: | ------------: | --------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
|   +6.1% | +100.47ms | 68.5% → 70.1% | 1.64s → 1.74s | 952 → 927 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   -4.9% |  -64.81ms | 55.0% → 50.4% | 1.32s → 1.25s | 772 → 676 | `System.Collections.ICollection.CopyTo(Array, int32)`                      | ``System.Collections.Generic.List`1[System.__Canon]``        |
| +433.0% |   +6.20ms |   0.1% → 0.3% | 1.4ms → 7.6ms |     1 → 4 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |   -1.73ms |   0.1% → 0.0% |   1.7ms → 0ms |     1 → 0 | `UNMANAGED_CODE_TIME`                                                      | `<unknown>`                                                  |

##### `SerializeObject(Object, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|  Change |    Delta |             % |              Time | Samples | Callee                                                  | Location                         |
| ------: | -------: | ------------: | ----------------: | ------: | ------------------------------------------------------- | -------------------------------- |
|  +71.5% | +74.31ms | 95.8% → 95.3% | 104.0ms → 178.3ms | 64 → 68 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`    |
| +200.8% |  +5.90ms |   2.7% → 4.7% |     2.9ms → 8.8ms |   2 → 3 | `CreateDefault(JsonSerializerSettings)`                 | `Newtonsoft.Json.JsonSerializer` |
| removed |  -1.62ms |   1.5% → 0.0% |       1.6ms → 0ms |   1 → 0 | `UNMANAGED_CODE_TIME`                                   | `<unknown>`                      |

##### `SerializeObject(Object)` (`Newtonsoft.Json.JsonConvert`)

| Change |    Delta |      % |              Time | Samples | Callee                                                  | Location                      |
| -----: | -------: | -----: | ----------------: | ------: | ------------------------------------------------------- | ----------------------------- |
| +72.4% | +78.60ms | 100.0% | 108.5ms → 187.1ms | 67 → 71 | `SerializeObject(Object, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

| Change |    Delta |             % |             Time | Samples | Callee                                        | Location                         |
| -----: | -------: | ------------: | ---------------: | ------: | --------------------------------------------- | -------------------------------- |
| +66.2% | +60.73ms | 98.2% → 98.4% | 91.8ms → 152.5ms | 55 → 58 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |
|    new |  +2.42ms |   0.0% → 1.6% |      0ms → 2.4ms |   0 → 1 | `UNMANAGED_CODE_TIME`                         | `<unknown>`                      |

##### `DeserializeObject(String)` (`Newtonsoft.Json.JsonConvert`)

| Change |    Delta |              % |              Time |   Samples | Callee                                              | Location                      |
| -----: | -------: | -------------: | ----------------: | --------: | --------------------------------------------------- | ----------------------------- |
| +20.1% | +55.28ms | 100.0% → 99.4% | 274.7ms → 330.0ms | 168 → 129 | `DeserializeObject(String, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |
|    new |  +2.13ms |    0.0% → 0.6% |       0ms → 2.1ms |     0 → 1 | `UNMANAGED_CODE_TIME`                               | `<unknown>`                   |

##### `DeserializeObject(String, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

| Change |    Delta |      % |              Time |   Samples | Callee                                                    | Location                      |
| -----: | -------: | -----: | ----------------: | --------: | --------------------------------------------------------- | ----------------------------- |
| +20.1% | +55.28ms | 100.0% | 274.7ms → 330.0ms | 168 → 129 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `Initialize(Guid, String, String[])` (`System.Diagnostics.Tracing.EventSource`)

|  Change |    Delta |              % |            Time | Samples | Callee                             | Location                                            |
| ------: | -------: | -------------: | --------------: | ------: | ---------------------------------- | --------------------------------------------------- |
| +316.5% | +53.64ms | 100.0% → 96.4% | 16.9ms → 70.6ms |  8 → 18 | `DoCommand(EventCommandEventArgs)` | `System.Diagnostics.Tracing.EventSource`            |
|     new |  +2.62ms |    0.0% → 3.6% |     0ms → 2.6ms |   0 → 1 | `Register(EventSource)`            | `System.Diagnostics.Tracing.EventPipeEventProvider` |

##### `.ctor()` (`System.Diagnostics.Tracing.NativeRuntimeEventSource`)

|  Change |    Delta |      % |            Time | Samples | Callee                               | Location                                 |
| ------: | -------: | -----: | --------------: | ------: | ------------------------------------ | ---------------------------------------- |
| +331.9% | +56.26ms | 100.0% | 16.9ms → 73.2ms |  8 → 19 | `Initialize(Guid, String, String[])` | `System.Diagnostics.Tracing.EventSource` |

##### `.cctor()` (`System.Diagnostics.Tracing.NativeRuntimeEventSource`)

|  Change |    Delta |      % |            Time | Samples | Callee    | Location                                              |
| ------: | -------: | -----: | --------------: | ------: | --------- | ----------------------------------------------------- |
| +331.9% | +56.26ms | 100.0% | 16.9ms → 73.2ms |  8 → 19 | `.ctor()` | `System.Diagnostics.Tracing.NativeRuntimeEventSource` |

##### `StartAssemblyLoad(Guid&, Guid&)` (`System.Runtime.Loader.AssemblyLoadContext`)

|  Change |    Delta |      % |            Time | Samples | Callee     | Location                                              |
| ------: | -------: | -----: | --------------: | ------: | ---------- | ----------------------------------------------------- |
| +331.9% | +56.26ms | 100.0% | 16.9ms → 73.2ms |  8 → 19 | `.cctor()` | `System.Diagnostics.Tracing.NativeRuntimeEventSource` |

##### `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` (`System.Diagnostics.Tracing.EventSource`)

|   Change |    Delta |             % |           Time | Samples | Callee                                                             | Location                                     |
| -------: | -------: | ------------: | -------------: | ------: | ------------------------------------------------------------------ | -------------------------------------------- |
|  +564.3% | +18.48ms | 19.3% → 30.8% | 3.3ms → 21.8ms |   2 → 7 | `GetCustomAttributeHelper(MemberInfo, Type, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource`     |
| +1061.2% | +17.85ms |  9.9% → 27.7% | 1.7ms → 19.5ms |   1 → 3 | `EndEvent()`                                                       | `System.Diagnostics.Tracing.ManifestBuilder` |
|  +150.7% | +13.99ms | 54.8% → 33.0% | 9.3ms → 23.3ms |   3 → 6 | `CreateManifest()`                                                 | `System.Diagnostics.Tracing.ManifestBuilder` |
|      new |  +2.52ms |   0.0% → 3.6% |    0ms → 2.5ms |   0 → 1 | `AddProviderEnumKind(ManifestBuilder, FieldInfo, String)`          | `System.Diagnostics.Tracing.EventSource`     |
|  +179.3% |  +2.24ms |   7.4% → 5.0% |  1.3ms → 3.5ms |       1 | `GetMethods(BindingFlags)`                                         | `System.RuntimeType`                         |

##### `EnsureDescriptorsInitialized()` (`System.Diagnostics.Tracing.EventSource`)

|  Change |    Delta |      % |            Time | Samples | Callee                                                                          | Location                                 |
| ------: | -------: | -----: | --------------: | ------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| +316.5% | +53.64ms | 100.0% | 16.9ms → 70.6ms |  8 → 18 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `DoCommand(EventCommandEventArgs)` (`System.Diagnostics.Tracing.EventSource`)

|  Change |    Delta |      % |            Time | Samples | Callee                           | Location                                 |
| ------: | -------: | -----: | --------------: | ------: | -------------------------------- | ---------------------------------------- |
| +316.5% | +53.64ms | 100.0% | 16.9ms → 70.6ms |  8 → 18 | `EnsureDescriptorsInitialized()` | `System.Diagnostics.Tracing.EventSource` |

##### `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`)

|  Change |    Delta |             % |            Time | Samples | Callee                                                                                       | Location                               |
| ------: | -------: | ------------: | --------------: | ------: | -------------------------------------------------------------------------------------------- | -------------------------------------- |
| +176.2% | +33.28ms | 69.0% → 67.1% | 18.9ms → 52.2ms | 11 → 28 | ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` | `System.Number`                        |
| removed |  -1.60ms |   5.9% → 0.0% |     1.6ms → 0ms |   1 → 0 | `UNMANAGED_CODE_TIME`                                                                        | `<unknown>`                            |
|  +44.6% |  +1.53ms |  12.6% → 6.4% |   3.4ms → 5.0ms |   2 → 3 | `ToString()`                                                                                 | ``System.ReadOnlySpan`1[System.Char]`` |

##### ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` (`System.Number`)

|  Change |    Delta |             % |            Time | Samples | Callee                                                                                      | Location               |
| ------: | -------: | ------------: | --------------: | ------: | ------------------------------------------------------------------------------------------- | ---------------------- |
| +271.3% | +12.18ms | 23.8% → 31.9% |  4.5ms → 16.7ms |  3 → 10 | ``NumberToString(ValueListBuilder`1<!!0>&, NumberBuffer&, wchar, int32, NumberFormatInfo)`` | `System.Number`        |
|  +31.9% |  +4.08ms | 67.6% → 32.3% | 12.8ms → 16.8ms |   7 → 9 | `TryRunDouble(float64, int32, NumberBuffer&)`                                               | `System.Number+Grisu3` |

##### ``GetOrAdd(!0, Func`2<!0, !1>)`` (``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]``)

|  Change |    Delta |             % |            Time | Samples | Callee                                                | Location                                                                                |
| ------: | -------: | ------------: | --------------: | ------: | ----------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  +60.4% | +17.33ms | 90.0% → 88.1% | 28.7ms → 46.0ms | 18 → 20 | `CreateContract(Type)`                                | `Newtonsoft.Json.Serialization.DefaultContractResolver`                                 |
| +335.9% |  +4.80ms |  4.5% → 11.9% |   1.4ms → 6.2ms |   1 → 3 | `UNMANAGED_CODE_TIME`                                 | `<unknown>`                                                                             |
|  +63.0% |  +2.21ms | 11.0% → 10.9% |   3.5ms → 5.7ms |       2 | `GetAttribute(Object)`                                | `Newtonsoft.Json.Serialization.JsonTypeReflector`                                       |
| removed |  -1.75ms |   5.5% → 0.0% |     1.8ms → 0ms |   1 → 0 | `TryGetValueInternal(Tables<!0, !1>, !0, int32, !1&)` | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |
| removed |  -1.72ms |   5.4% → 0.0% |     1.7ms → 0ms |   1 → 0 | `GetAssociateMetadataTypeFromAttribute(Type)`         | `Newtonsoft.Json.Serialization.JsonTypeReflector`                                       |

##### `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)` (`System.Reflection.CustomAttribute`)

|   Change |    Delta |      % |           Time | Samples | Callee                                                          | Location                            |
| -------: | -------: | -----: | -------------: | ------: | --------------------------------------------------------------- | ----------------------------------- |
| +1220.7% | +20.11ms | 100.0% | 1.6ms → 21.8ms |   1 → 7 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` | `System.Reflection.CustomAttribute` |

##### `IndexOf(!!0[], !!0, int32, int32)` (`System.Array`)

| Change |    Delta |            % |         Time | Samples | Callee                            | Location                                                                |
| -----: | -------: | -----------: | -----------: | ------: | --------------------------------- | ----------------------------------------------------------------------- |
|    new | +16.89ms | 0.0% → 91.3% | 0ms → 16.9ms |   0 → 9 | `IndexOf(!0[], !0, int32, int32)` | ``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]`` |

##### ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` (`System.Reflection.CustomAttribute`)

|   Change |    Delta |             % |           Time | Samples | Callee                                                                             | Location                              |
| -------: | -------: | ------------: | -------------: | ------: | ---------------------------------------------------------------------------------- | ------------------------------------- |
| +1088.5% | +17.93ms | 50.3% → 90.0% | 1.6ms → 19.6ms |   1 → 6 | `InvokePropertySetter(Object, BindingFlags, Binder, Object, CultureInfo)`          | `System.Reflection.MethodBaseInvoker` |
|      new |  +2.18ms |  0.0% → 10.0% |    0ms → 2.2ms |   0 → 1 | `0x1085083c4`                                                                      | `<unknown>`                           |
|  removed |  -1.63ms |  49.7% → 0.0% |    1.6ms → 0ms |   1 → 0 | `GetPropertyImpl(String, BindingFlags, Binder, Type, Type[], ParameterModifier[])` | `System.RuntimeType`                  |

##### `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` (`System.Reflection.CustomAttribute`)

|  Change |    Delta |      % |           Time | Samples | Callee                                                                                                          | Location                            |
| ------: | -------: | -----: | -------------: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| +564.3% | +18.48ms | 100.0% | 3.3ms → 21.8ms |   2 → 7 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute` |

##### `GetCustomAttributes(MemberInfo, Type, bool)` (`System.Attribute`)

|   Change |    Delta |              % |           Time | Samples | Callee                                                      | Location                            |
| -------: | -------: | -------------: | -------------: | ------: | ----------------------------------------------------------- | ----------------------------------- |
| +1220.7% | +20.11ms | 50.3% → 100.0% | 1.6ms → 21.8ms |   1 → 7 | `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |
|  removed |  -1.63ms |   49.7% → 0.0% |    1.6ms → 0ms |   1 → 0 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)`       | `System.Reflection.CustomAttribute` |

##### `GetCustomAttribute(MemberInfo, Type, bool)` (`System.Attribute`)

|  Change |    Delta |      % |           Time | Samples | Callee                                        | Location           |
| ------: | -------: | -----: | -------------: | ------: | --------------------------------------------- | ------------------ |
| +564.3% | +18.48ms | 100.0% | 3.3ms → 21.8ms |   2 → 7 | `GetCustomAttributes(MemberInfo, Type, bool)` | `System.Attribute` |

##### `GetCustomAttributeHelper(MemberInfo, Type, EventManifestOptions)` (`System.Diagnostics.Tracing.EventSource`)

|  Change |    Delta |      % |           Time | Samples | Callee                                       | Location           |
| ------: | -------: | -----: | -------------: | ------: | -------------------------------------------- | ------------------ |
| +564.3% | +18.48ms | 100.0% | 3.3ms → 21.8ms |   2 → 7 | `GetCustomAttribute(MemberInfo, Type, bool)` | `System.Attribute` |

##### `InvokePropertySetter(Object, BindingFlags, Binder, Object, CultureInfo)` (`System.Reflection.MethodBaseInvoker`)

|   Change |    Delta |      % |           Time | Samples | Callee                | Location    |
| -------: | -------: | -----: | -------------: | ------: | --------------------- | ----------- |
| +1088.5% | +17.93ms | 100.0% | 1.6ms → 19.6ms |   1 → 6 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `TranslateToManifestConvention(String, String)` (`System.Diagnostics.Tracing.ManifestBuilder`)

|  Change |    Delta |              % |          Time | Samples | Callee                       | Location                    |
| ------: | -------: | -------------: | ------------: | ------: | ---------------------------- | --------------------------- |
|     new | +15.21ms |   0.0% → 77.9% |  0ms → 15.2ms |   0 → 2 | `UNMANAGED_CODE_TIME`        | `<unknown>`                 |
| +156.8% |  +2.64ms | 100.0% → 22.1% | 1.7ms → 4.3ms |       1 | `AppendSpanFormattable(!!0)` | `System.Text.StringBuilder` |

##### `EndEvent()` (`System.Diagnostics.Tracing.ManifestBuilder`)

|   Change |    Delta |      % |           Time | Samples | Callee                                          | Location                                     |
| -------: | -------: | -----: | -------------: | ------: | ----------------------------------------------- | -------------------------------------------- |
| +1061.2% | +17.85ms | 100.0% | 1.7ms → 19.5ms |   1 → 3 | `TranslateToManifestConvention(String, String)` | `System.Diagnostics.Tracing.ManifestBuilder` |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

| Change |   Delta |           % |        Time | Samples | Callee                                    | Location       |
| -----: | ------: | ----------: | ----------: | ------: | ----------------------------------------- | -------------- |
|    new | +2.36ms | 0.0% → 0.2% | 0ms → 2.4ms |   0 → 1 | `UNMANAGED_CODE_TIME`                     | `<unknown>`    |
|    new | +1.69ms | 0.0% → 0.1% | 0ms → 1.7ms |   0 → 1 | `Copy(Array, int32, Array, int32, int32)` | `System.Array` |

##### `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|  Change |    Delta |             % |              Time |  Samples | Callee                                                                                                           | Location                                                     |
| ------: | -------: | ------------: | ----------------: | -------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -12.7% | -22.31ms | 98.0% → 97.9% | 175.8ms → 153.5ms | 105 → 61 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |  -1.78ms |   1.0% → 0.0% |       1.8ms → 0ms |    1 → 0 | `UNMANAGED_CODE_TIME`                                                                                            | `<unknown>`                                                  |
| removed |  -1.72ms |   1.0% → 0.0% |       1.7ms → 0ms |    1 → 0 | `IsInstanceOfClass(void*, Object)`                                                                               | `System.Runtime.CompilerServices.CastHelpers`                |
| removed |  -1.51ms |   0.8% → 0.0% |       1.5ms → 0ms |    1 → 0 | `ShouldSetPropertyValue(JsonProperty, JsonObjectContract, Object)`                                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `GetValue(Object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`)

|  Change |   Delta |            % |        Time | Samples | Callee                  | Location                                              |
| ------: | ------: | -----------: | ----------: | ------: | ----------------------- | ----------------------------------------------------- |
| removed | -6.61ms | 63.9% → 0.0% | 6.6ms → 0ms |   4 → 0 | `CreateGet(MemberInfo)` | `Newtonsoft.Json.Utilities.ReflectionDelegateFactory` |

##### `ParseNumber(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

| Change |   Delta |             % |           Time | Samples | Callee                                    | Location                         |
| -----: | ------: | ------------: | -------------: | ------: | ----------------------------------------- | -------------------------------- |
| -48.7% | -8.91ms | 91.8% → 81.8% | 18.3ms → 9.4ms |  11 → 3 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |
| +27.4% | +0.45ms |  8.2% → 18.2% |  1.6ms → 2.1ms |       1 | `ReadNumberIntoBuffer()`                  | `Newtonsoft.Json.JsonTextReader` |

##### `ReadAsInt32()` (`Newtonsoft.Json.JsonTextReader`)

| Change |   Delta |           % |           Time | Samples | Callee                      | Location                         |
| -----: | ------: | ----------: | -------------: | ------: | --------------------------- | -------------------------------- |
| -79.3% | -9.20ms | 8.4% → 1.8% | 11.6ms → 2.4ms |   7 → 1 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `CreateGet(PropertyInfo)` (`Newtonsoft.Json.Utilities.ExpressionReflectionDelegateFactory`)

|  Change |   Delta |            % |        Time | Samples | Callee                      | Location                                          |
| ------: | ------: | -----------: | ----------: | ------: | --------------------------- | ------------------------------------------------- |
| removed | -4.92ms | 74.5% → 0.0% | 4.9ms → 0ms |   3 → 0 | `Compile(LambdaExpression)` | `System.Linq.Expressions.Compiler.LambdaCompiler` |
| removed | -1.69ms | 25.5% → 0.0% | 1.7ms → 0ms |   1 → 0 | `UNMANAGED_CODE_TIME`       | `<unknown>`                                       |

##### `CreateGet(MemberInfo)` (`Newtonsoft.Json.Utilities.ReflectionDelegateFactory`)

|  Change |   Delta |             % |        Time | Samples | Callee                    | Location                                                        |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------- | --------------------------------------------------------------- |
| removed | -6.61ms | 100.0% → 0.0% | 6.6ms → 0ms |   4 → 0 | `CreateGet(PropertyInfo)` | `Newtonsoft.Json.Utilities.ExpressionReflectionDelegateFactory` |

##### ``WriteEscapedJavaScriptString(TextWriter, String, wchar, bool, bool[], StringEscapeHandling, IArrayPool`1<wchar>, wchar[]&)`` (`Newtonsoft.Json.Utilities.JavaScriptUtils`)

|  Change |   Delta |           % |        Time | Samples | Callee                | Location    |
| ------: | ------: | ----------: | ----------: | ------: | --------------------- | ----------- |
| removed | -1.78ms | 4.4% → 0.0% | 1.8ms → 0ms |   1 → 0 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### ``IntroSort(Span`1<!0>, int32)`` (``System.Collections.Generic.GenericArraySortHelper`1[System.UInt64]``)

|  Change |   Delta |             % |        Time | Samples | Callee                | Location    |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ----------- |
| removed | -6.15ms | 100.0% → 0.0% | 6.1ms → 0ms |   1 → 0 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### ``Sort(Span`1<!0>, IComparer`1<!0>)`` (``System.Collections.Generic.GenericArraySortHelper`1[System.UInt64]``)

|  Change |   Delta |             % |        Time | Samples | Callee                           | Location                                                               |
| ------: | ------: | ------------: | ----------: | ------: | -------------------------------- | ---------------------------------------------------------------------- |
| removed | -6.15ms | 100.0% → 0.0% | 6.1ms → 0ms |   1 → 0 | ``IntroSort(Span`1<!0>, int32)`` | ``System.Collections.Generic.GenericArraySortHelper`1[System.UInt64]`` |

##### ``Sort(int32, int32, IComparer`1<!0>)`` (``System.Collections.Generic.List`1[System.UInt64]``)

|  Change |   Delta |             % |        Time | Samples | Callee                                          | Location       |
| ------: | ------: | ------------: | ----------: | ------: | ----------------------------------------------- | -------------- |
| removed | -6.15ms | 100.0% → 0.0% | 6.1ms → 0ms |   1 → 0 | ``Sort(!!0[], int32, int32, IComparer`1<!!0>)`` | `System.Array` |

##### `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change |   Delta |             % |          Time | Samples | Callee                  | Location                                                |
| ------: | ------: | ------------: | ------------: | ------: | ----------------------- | ------------------------------------------------------- |
| removed | -6.61ms |  33.8% → 0.0% |   6.6ms → 0ms |   4 → 0 | `GetValue(Object)`      | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |
|  +61.4% | +3.16ms | 26.4% → 61.6% | 5.2ms → 8.3ms |   3 → 5 | `ResolveContract(Type)` | `Newtonsoft.Json.Serialization.DefaultContractResolver` |
|     new | +1.79ms |  0.0% → 13.3% |   0ms → 1.8ms |   0 → 1 | `GetValue(Object)`      | `Newtonsoft.Json.Serialization.DynamicValueProvider`    |
|     new | +1.74ms |  0.0% → 12.9% |   0ms → 1.7ms |   0 → 1 | `UNMANAGED_CODE_TIME`   | `<unknown>`                                             |

##### ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

|  Change |   Delta |             % |            Time | Samples | Callee                                                                                    | Location        |
| ------: | ------: | ------------: | --------------: | ------: | ----------------------------------------------------------------------------------------- | --------------- |
|  -14.2% | -2.45ms | 70.1% → 76.4% | 17.2ms → 14.8ms |  10 → 8 | `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)`              | `System.Number` |
| removed | -1.85ms |   7.5% → 0.0% |     1.8ms → 0ms |   1 → 0 | `NumberToFloatingPointBits(NumberBuffer&)`                                                | `System.Number` |
| removed | -1.73ms |   7.1% → 0.0% |     1.7ms → 0ms |   1 → 0 | ``TryStringToNumber(ReadOnlySpan`1<!!0>, NumberStyles, NumberBuffer&, NumberFormatInfo)`` | `System.Number` |
|  +62.0% | +0.90ms |  5.9% → 12.2% |   1.5ms → 2.4ms |       1 | `NumberToFloat(NumberBuffer&)`                                                            | `System.Number` |

##### `Compile(LambdaExpression)` (`System.Linq.Expressions.Compiler.LambdaCompiler`)

|  Change |   Delta |            % |        Time | Samples | Callee                                  | Location                                          |
| ------: | ------: | -----------: | ----------: | ------: | --------------------------------------- | ------------------------------------------------- |
| removed | -1.85ms | 37.6% → 0.0% | 1.8ms → 0ms |   1 → 0 | `.ctor()`                               | `System.Linq.Expressions.Compiler.VariableBinder` |
| removed | -1.61ms | 32.7% → 0.0% | 1.6ms → 0ms |   1 → 0 | ``VisitLambda(Expression`1<!!0>)``      | `System.Linq.Expressions.Compiler.VariableBinder` |
| removed | -1.46ms | 29.7% → 0.0% | 1.5ms → 0ms |   1 → 0 | `.ctor(AnalyzedTree, LambdaExpression)` | `System.Linq.Expressions.Compiler.LambdaCompiler` |

##### `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)` (`System.Number`)

|  Change |   Delta |           % |        Time | Samples | Callee                                          | Location        |
| ------: | ------: | ----------: | ----------: | ------: | ----------------------------------------------- | --------------- |
| removed | -1.88ms | 9.9% → 0.0% | 1.9ms → 0ms |   1 → 0 | ``MatchChars(!!0*, !!0*, ReadOnlySpan`1<!!0>)`` | `System.Number` |
| removed | -1.73ms | 9.1% → 0.0% | 1.7ms → 0ms |   1 → 0 | `UNMANAGED_CODE_TIME`                           | `<unknown>`     |

##### `Read(wchar[], int32, int32)` (`System.IO.StringReader`)

| Change |   Delta |      % |          Time | Samples | Callee                                                  | Location        |
| -----: | ------: | -----: | ------------: | ------: | ------------------------------------------------------- | --------------- |
| -44.9% | -3.73ms | 100.0% | 8.3ms → 4.6ms |   5 → 3 | `Memmove(unsigned int8&, unsigned int8&, unsigned int)` | `System.Buffer` |

##### `ReadAndAssert()` (`Newtonsoft.Json.JsonReader`)

| Change |   Delta |      % |          Time | Samples | Callee   | Location                         |
| -----: | ------: | -----: | ------------: | ------: | -------- | -------------------------------- |
| -53.9% | -2.86ms | 100.0% | 5.3ms → 2.4ms |   3 → 1 | `Read()` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadAndMoveToContent()` (`Newtonsoft.Json.JsonReader`)

| Change |   Delta |              % |          Time | Samples | Callee                | Location                         |
| -----: | ------: | -------------: | ------------: | ------: | --------------------- | -------------------------------- |
| -64.3% | -4.09ms | 100.0% → 61.6% | 6.4ms → 2.3ms |   4 → 1 | `Read()`              | `Newtonsoft.Json.JsonTextReader` |
|    new | +1.41ms |   0.0% → 38.4% |   0ms → 1.4ms |   0 → 1 | `UNMANAGED_CODE_TIME` | `<unknown>`                      |

##### `OnDeserializing(JsonReader, JsonContract, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|  Change |   Delta |             % |        Time | Samples | Callee                                            | Location                                     |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------------------------------- | -------------------------------------------- |
| removed | -1.76ms | 100.0% → 0.0% | 1.8ms → 0ms |   1 → 0 | `InvokeOnDeserializing(Object, StreamingContext)` | `Newtonsoft.Json.Serialization.JsonContract` |

##### `OnSerialized(JsonWriter, JsonContract, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change |   Delta |             % |        Time | Samples | Callee                | Location    |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ----------- |
| removed | -1.74ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `GetAssociateMetadataTypeFromAttribute(Type)` (`Newtonsoft.Json.Serialization.JsonTypeReflector`)

|  Change |   Delta |             % |        Time | Samples | Callee                | Location    |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ----------- |
| removed | -1.72ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `GetAssociatedMetadataType(Type)` (`Newtonsoft.Json.Serialization.JsonTypeReflector`)

|  Change |   Delta |             % |        Time | Samples | Callee    | Location                                                                       |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ------------------------------------------------------------------------------ |
| removed | -1.72ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `Get(!0)` | ``Newtonsoft.Json.Utilities.ThreadSafeStore`2[System.__Canon,System.__Canon]`` |

##### `Get(int32)` (`Newtonsoft.Json.Utilities.BoxedPrimitives`)

|  Change |   Delta |             % |        Time | Samples | Callee                | Location    |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ----------- |
| removed | -1.71ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `ToString()` (`System.Text.StringBuilder`)

|  Change |   Delta |             % |          Time | Samples | Callee                                                  | Location        |
| ------: | ------: | ------------: | ------------: | ------: | ------------------------------------------------------- | --------------- |
| +169.5% | +5.73ms | 23.2% → 73.6% | 3.4ms → 9.1ms |   2 → 4 | `UNMANAGED_CODE_TIME`                                   | `<unknown>`     |
|  -66.3% | -2.78ms | 28.7% → 11.4% | 4.2ms → 1.4ms |   2 → 1 | `Memmove(unsigned int8&, unsigned int8&, unsigned int)` | `System.Buffer` |

##### `NumberToFloatingPointBits(NumberBuffer&)` (`System.Number`)

|  Change |   Delta |             % |        Time | Samples | Callee                                  | Location        |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------------------- | --------------- |
| removed | -1.85ms | 100.0% → 0.0% | 1.8ms → 0ms |   1 → 0 | `DigitsToUInt64(unsigned int8*, int32)` | `System.Number` |

##### `.ctor()` (`System.Linq.Expressions.Compiler.VariableBinder`)

|  Change |   Delta |             % |        Time | Samples | Callee                | Location    |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ----------- |
| removed | -1.85ms | 100.0% → 0.0% | 1.8ms → 0ms |   1 → 0 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `Contains(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

|  Change |   Delta |             % |        Time | Samples | Callee                | Location    |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ----------- |
| removed | -1.74ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `TryGetValue(!0, !1&)` (``System.Collections.Generic.Dictionary`2[System.__Canon,Newtonsoft.Json.ReadType]``)

|  Change |   Delta |             % |        Time | Samples | Callee                | Location    |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ----------- |
| removed | -1.74ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### ``TryStringToNumber(ReadOnlySpan`1<!!0>, NumberStyles, NumberBuffer&, NumberFormatInfo)`` (`System.Number`)

|  Change |   Delta |             % |        Time | Samples | Callee                                                                       | Location        |
| ------: | ------: | ------------: | ----------: | ------: | ---------------------------------------------------------------------------- | --------------- |
| removed | -1.73ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)` | `System.Number` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in wall time spent in their leaf frame.

|   Change |    Delta |             % |              Time |       Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------: | -------: | ------------: | ----------------: | ------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|   +97.9% | +40.03ms |   0.8% → 1.4% |   40.9ms → 80.9ms |       25 → 40 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  +201.8% | +26.04ms |   0.2% → 0.7% |   12.9ms → 39.0ms |        8 → 22 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  +712.6% | +24.79ms |   0.1% → 0.5% |    3.5ms → 28.3ms |        2 → 14 | `ParseReadNumber(ReadType, wchar, int32)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadNumberValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  +187.9% | +22.83ms |   0.2% → 0.6% |   12.1ms → 35.0ms |        7 → 16 | `ParseReadNumber(ReadType, wchar, int32)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadNumberValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                  |
| +1088.5% | +17.93ms |  <0.1% → 0.3% |    1.6ms → 19.6ms |         1 → 6 | `UNMANAGED_CODE_TIME` ← `InvokePropertySetter(Object, BindingFlags, Binder, Object, CultureInfo)` (`System.Reflection.MethodBaseInvoker`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` (`System.Reflection.CustomAttribute`) ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)` ← `GetCustomAttributes(MemberInfo, Type, bool)` (`System.Attribute`) ← `GetCustomAttribute(MemberInfo, Type, bool)` ← `GetCustomAttributeHelper(MemberInfo, Type, EventManifestOptions)` (`System.Diagnostics.Tracing.EventSource`) ← `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` ← `EnsureDescriptorsInitialized()` ← `DoCommand(EventCommandEventArgs)` ← `Initialize(Guid, String, String[])` ← `.ctor()` (`System.Diagnostics.Tracing.NativeRuntimeEventSource`) ← `.cctor()` ← `StartAssemblyLoad(Guid&, Guid&)` (`System.Runtime.Loader.AssemblyLoadContext`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  +171.9% | +17.37ms |   0.2% → 0.5% |   10.1ms → 27.5ms |        6 → 13 | `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)` ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|    +0.9% | +16.74ms | 36.3% → 33.3% |     1.94s → 1.96s | 1,137 → 1,090 | `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|      new | +15.21ms |   0.0% → 0.3% |      0ms → 15.2ms |         0 → 2 | `UNMANAGED_CODE_TIME` ← `TranslateToManifestConvention(String, String)` (`System.Diagnostics.Tracing.ManifestBuilder`) ← `EndEvent()` ← `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` (`System.Diagnostics.Tracing.EventSource`) ← `EnsureDescriptorsInitialized()` ← `DoCommand(EventCommandEventArgs)` ← `Initialize(Guid, String, String[])` ← `.ctor()` (`System.Diagnostics.Tracing.NativeRuntimeEventSource`) ← `.cctor()` ← `StartAssemblyLoad(Guid&, Guid&)` (`System.Runtime.Loader.AssemblyLoadContext`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  +305.0% | +14.89ms |   0.1% → 0.3% |    4.9ms → 19.8ms |         3 → 8 | `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)` ← `Main()` (`Profile.Program`)                                                                                                              |
|  +185.7% | +14.57ms |   0.1% → 0.4% |    7.8ms → 22.4ms |        5 → 10 | `ReadStringIntoBuffer(wchar)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadStringValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|   +17.0% | +13.93ms |   1.5% → 1.6% |   81.9ms → 95.8ms |       50 → 36 | `ReadAsInt32()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)` ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  +226.3% | +13.41ms |   0.1% → 0.3% |    5.9ms → 19.3ms |         2 → 6 | `ParseValue()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  +818.0% | +13.39ms |  <0.1% → 0.3% |    1.6ms → 15.0ms |         1 → 8 | ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` (`System.Number`) ← `FormatDouble(float64, String, NumberFormatInfo)` ← `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`) ← `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` (`Newtonsoft.Json.JsonWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  +136.5% | +13.20ms |   0.2% → 0.4% |    9.7ms → 22.9ms |        6 → 12 | `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`) ← `ParseObject()` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  +141.8% | +12.04ms |   0.2% → 0.3% |    8.5ms → 20.5ms |        5 → 11 | `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`) |
|  +680.5% | +11.56ms |  <0.1% → 0.2% |    1.7ms → 13.3ms |         1 → 6 | `System.Collections.IList.Add(Object)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  +183.1% | +11.43ms |   0.1% → 0.3% |    6.2ms → 17.7ms |         4 → 7 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  +810.1% | +11.36ms |  <0.1% → 0.2% |    1.4ms → 12.8ms |         1 → 5 | `ReadAsDouble()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)` ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  +655.6% | +11.29ms |  <0.1% → 0.2% |    1.7ms → 13.0ms |         1 → 5 | `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`) ← `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`) ← `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` (`Newtonsoft.Json.JsonWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|    +9.8% | +10.84ms |          2.1% | 110.7ms → 121.5ms |       62 → 68 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

### Improvements

Call stacks with the largest decrease in wall time spent in their leaf frame.

|  Change |    Delta |             % |              Time |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------: | -------: | ------------: | ----------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -9.2% | -48.09ms |   9.7% → 8.0% | 521.0ms → 472.9ms | 305 → 262 | `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                             |
|  -87.2% | -15.06ms |  0.3% → <0.1% |    17.3ms → 2.2ms |     9 → 1 | `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  -26.3% | -11.80ms |   0.8% → 0.6% |   44.9ms → 33.1ms |   28 → 13 | `ReadAsInt32()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)` ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                    |
|   -1.2% |  -8.82ms | 13.3% → 12.0% | 714.4ms → 705.6ms | 419 → 386 | `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -84.0% |  -7.25ms |  0.2% → <0.1% |     8.6ms → 1.4ms |     3 → 1 | `ParseObject()` (`Newtonsoft.Json.JsonTextReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |  -6.91ms |   0.1% → 0.0% |       6.9ms → 0ms |     4 → 0 | `ParseReadNumber(ReadType, wchar, int32)` (`Newtonsoft.Json.JsonTextReader`) ← `ParseNumber(ReadType)` ← `ReadNumberValue(ReadType)` ← `ReadAsInt32()` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)` ← `Main()` (`Profile.Program`)                                                                                                                                                                                                |
|  -51.9% |  -6.69ms |   0.2% → 0.1% |    12.9ms → 6.2ms |     8 → 4 | `IsInstance_Helper(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`) ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -83.7% |  -6.46ms |  0.1% → <0.1% |     7.7ms → 1.3ms |     4 → 1 | `Read()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |  -6.15ms |   0.1% → 0.0% |       6.1ms → 0ms |     1 → 0 | `UNMANAGED_CODE_TIME` ← ``IntroSort(Span`1<!0>, int32)`` (``System.Collections.Generic.GenericArraySortHelper`1[System.UInt64]``) ← ``Sort(Span`1<!0>, IComparer`1<!0>)`` ← ``Sort(!!0[], int32, int32, IComparer`1<!!0>)`` (`System.Array`) ← ``Sort(int32, int32, IComparer`1<!0>)`` (``System.Collections.Generic.List`1[System.UInt64]``) ← `CreateManifestString()` (`System.Diagnostics.Tracing.ManifestBuilder`) ← `CreateManifest()` ← `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` (`System.Diagnostics.Tracing.EventSource`) ← `EnsureDescriptorsInitialized()` ← `DoCommand(EventCommandEventArgs)` ← `Initialize(Guid, String, String[])` ← `.ctor()` (`System.Diagnostics.Tracing.NativeRuntimeEventSource`) ← `.cctor()` ← `StartAssemblyLoad(Guid&, Guid&)` (`System.Runtime.Loader.AssemblyLoadContext`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| removed |  -5.67ms |   0.1% → 0.0% |       5.7ms → 0ms |     3 → 0 | `IsInstanceOfInterface(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`) ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                       |
|  -19.0% |  -5.55ms |   0.5% → 0.4% |   29.2ms → 23.6ms |    18 → 9 | `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)` ← `Main()` (`Profile.Program`) |
| removed |  -5.27ms |   0.1% → 0.0% |       5.3ms → 0ms |     3 → 0 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Serialize(JsonWriter, Object, Type)` ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `SerializeObject(Object, Type, JsonSerializerSettings)` ← `SerializeObject(Object)` ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -73.4% |  -5.14ms |  0.1% → <0.1% |     7.0ms → 1.9ms |     3 → 1 | `ToString()` (`System.Text.StringBuilder`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|   -0.7% |  -4.78ms | 13.0% → 11.8% | 698.7ms → 693.9ms | 407 → 385 | `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -36.9% |  -4.70ms |   0.2% → 0.1% |    12.7ms → 8.0ms |     8 → 4 | `ReadStringIntoBuffer(wchar)` (`Newtonsoft.Json.JsonTextReader`) ← `ParseProperty()` ← `ParseObject()` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| removed |  -4.68ms |   0.1% → 0.0% |       4.7ms → 0ms |     3 → 0 | `NonPackedIndexOfValueType(!!0&, !!0, int32)` (`System.SpanHelpers`) ← `EnsureDecimalPlace(float64, String)` (`Newtonsoft.Json.JsonConvert`) ← `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`) ← `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` (`Newtonsoft.Json.JsonWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed |  -4.62ms |   0.1% → 0.0% |       4.6ms → 0ms |     3 → 0 | `IsInstance_Helper(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`) ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -75.9% |  -4.61ms |  0.1% → <0.1% |     6.1ms → 1.5ms |     4 → 1 | `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`) ← `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` (`Newtonsoft.Json.JsonWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |  -4.38ms |   0.1% → 0.0% |       4.4ms → 0ms |     2 → 0 | `SetToken(JsonToken, Object, bool)` (`Newtonsoft.Json.JsonReader`) ← `ParseValue()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -35.3% |  -4.07ms |   0.2% → 0.1% |    11.5ms → 7.5ms |     6 → 4 | `Int32TryParse(wchar[], int32, int32, int32&)` (`Newtonsoft.Json.Utilities.ConvertUtils`) ← `ParseReadNumber(ReadType, wchar, int32)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadNumberValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
