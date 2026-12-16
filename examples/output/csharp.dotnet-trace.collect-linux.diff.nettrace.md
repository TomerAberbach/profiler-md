# Sampling profile diff

Collected 1,972 → 1,962 samples (-10 samples, -0.5%).

| Category         | Change | Delta |             % |       Samples |
| ---------------- | -----: | ----: | ------------: | ------------: |
| Third-party      |  -2.4% |   -31 | 64.8% → 63.6% | 1,278 → 1,247 |
| Native           |  +9.9% |   +30 | 15.4% → 17.0% |     304 → 334 |
| Standard library |  -3.7% |    -8 | 11.1% → 10.8% |     219 → 211 |
| JIT              |  -6.4% |    -9 |   7.2% → 6.7% |     141 → 132 |
| Kernel           | +17.4% |    +4 |   1.2% → 1.4% |       23 → 27 |
| Ours             | +57.1% |    +4 |   0.4% → 0.6% |        7 → 11 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── … 1,957 → 1,946 samples (99.2%) 0x5be2bc at /usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so
│   ├── 1,945 → 1,918 samples (98.6% → 97.8%, self 0.4% → 0.6%) Main() at Profile.Program
│   │   ├── 1,275 → 1,231 samples (64.7% → 62.7%) DeserializeInternal(JsonReader, Type) at Newtonsoft.Json.JsonSerializer
│   │   │   ├── 1,223 → 1,183 samples (62.0% → 60.3%) Deserialize(JsonReader, Type, bool) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
│   │   │   │   ├── 1,178 → 1,123 samples (59.7% → 57.2%, self 0.7%) CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)
│   │   │   │   │   ├── … 1,074 → 982 samples (54.5% → 50.1%, self 6.4% → 6.1%) PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
│   │   │   │   │   │   ├── 423 → 370 samples (21.5% → 18.9%, self 1.3% → 0.8%) CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)
│   │   │   │   │   │   │   └── 398 → 354 samples (20.2% → 18.0%) 42 more callees, led by (12.9% → 12.0%) PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)
│   │   │   │   │   │   ├── 266 → 238 samples (13.5% → 12.1%, self 1.2% → 0.8%, self 2.4% → 1.7% globally) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
│   │   │   │   │   │   │   ├── 149 → 129 samples (7.6% → 6.6%, self 1.7% → 1.0%) ReadNumberValue(ReadType) at Newtonsoft.Json.JsonTextReader
│   │   │   │   │   │   │   │   └── 115 → 110 samples (5.8% → 5.6%) 7 more callees, led by (4.9%) ParseReadNumber(ReadType, char, int32)
│   │   │   │   │   │   │   └── 93 → 94 samples (4.7% → 4.8%) 7 more callees, led by (2.6% → 2.1%) ReadStringValue(ReadType) at Newtonsoft.Json.JsonTextReader
│   │   │   │   │   │   ├── 99 → 109 samples (5.0% → 5.6%, self 3.0% → 3.4%, self 4.1% → 4.8% globally) ParseProperty() at Newtonsoft.Json.JsonTextReader
│   │   │   │   │   │   │   └── 35 → 38 samples (1.8% → 1.9%, self 5.2% → 4.9% globally) ReadStringIntoBuffer(char)
│   │   │   │   │   │   ├── 0 → 25 samples (0.0% → 1.3%, self 0.0% → 0.7%) SetValue(object, object) at Newtonsoft.Json.Serialization.DynamicValueProvider
│   │   │   │   │   │   │   └── 0 → 3 samples (0.0% → 0.2%) SetCount(object, object) at dynamicClass
│   │   │   │   │   │   ├── 23 → 0 samples (1.2% → 0.0%, self 0.7% → 0.0%) SetValue(object, object) at Newtonsoft.Json.Serialization.ExpressionValueProvider
│   │   │   │   │   │   └── 136 → 121 samples (6.9% → 6.2%) 30 more callees, led by (2.9% → 2.7%) Read() at Newtonsoft.Json.JsonTextReader
│   │   │   │   │   └── 91 → 128 samples (4.6% → 6.5%) 25 more callees, led by (2.4% → 2.2%) ParseProperty() at Newtonsoft.Json.JsonTextReader
│   │   │   │   └── 36 → 47 samples (1.8% → 2.4%) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
│   │   │   │       ├── 11 → 20 samples (0.6% → 1.0%, self 2.1% → 3.1% globally) Read() at Newtonsoft.Json.JsonTextReader
│   │   │   │       │   └── 9 → 18 samples (0.5% → 0.9%) 2 more callees, led by (0.5% → 0.9%) 0x5bf174 at /usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so
│   │   │   │       └── 22 → 26 samples (1.1% → 1.3%) 8 more callees, led by (0.9% → 1.0%) ParseValue() at Newtonsoft.Json.JsonTextReader
│   │   │   └── 46 → 44 samples (2.3% → 2.2%) SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, string&)
│   │   ├── 619 → 595 samples (31.4% → 30.3%) SerializeInternal(JsonWriter, object, Type) at Newtonsoft.Json.JsonSerializer
│   │   │   ├── 604 → 591 samples (30.6% → 30.1%) Serialize(JsonWriter, object, Type) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
│   │   │   │   ├── 590 → 575 samples (29.9% → 29.3%, self 6.3% → 6.4%) SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)
│   │   │   │   │   ├── … 139 → 116 samples (7.0% → 5.9%, self 0.9% → 1.1%, self 1.8% → 2.5% globally) WriteValue(JsonWriter, PrimitiveTypeCode, object) at Newtonsoft.Json.JsonWriter
│   │   │   │   │   │   └── 122 → 94 samples (6.2% → 4.8%) 12 more callees, led by (3.8% → 3.3%) WriteValue(float64) at Newtonsoft.Json.JsonTextWriter
│   │   │   │   │   ├── … 30 → 0 samples (1.5% → 0.0%) GetValue(object) at Newtonsoft.Json.Serialization.ExpressionValueProvider
│   │   │   │   │   │   └── 21 → 0 samples (1.1% → 0.0%) 9 more callees, led by (0.4% → 0.0%) 0x128c4 at /usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1
│   │   │   │   │   └── 297 → 334 samples (15.1% → 17.0%) 38 more callees, led by (9.5% → 10.1%) SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
│   │   │   │   └── 4 → 6 samples (0.2% → 0.3%, self 2.5% → 2.4% globally) SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)
│   │   │   └── 13 → 2 samples (0.7% → 0.1%) 3 more callees, led by (0.6% → 0.1%) 0x5befbc at /usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so
│   │   ├── 7 → 50 samples (0.4% → 2.5%) ToString() at System.Text.StringBuilder
│   │   │   ├── 3 → 39 samples (0.2% → 2.0%) 0x5bf174 at /usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so …
│   │   │   └── 3 → 11 samples (0.2% → 0.6%, self 1.6% → 2.4% globally) Memmove(uint8&, uint8&, native uint) at System.SpanHelpers
│   │   └── 37 → 31 samples (1.9% → 1.6%) 16 more callees, led by (1.0% → 0.5%) 0x5befbc at /usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so
│   └── 12 → 28 samples (0.6% → 1.4%) 17 more callees, led by (0.1% → 0.4%) 0x128c4 at /usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1
└── 15 → 16 samples (0.8%) 0xeba8c at /usr/lib/aarch64-linux-gnu/libc.so.6 …
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                                                                         | Location                                                               |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|  +48.8% |   +20 | 2.1% → 3.1% | 41 → 61 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                                       |
|  +51.6% |   +16 | 1.6% → 2.4% | 31 → 47 | `Memmove(uint8&, uint8&, native uint)`                                                                           | `System.SpanHelpers`                                                   |
|     new |   +15 | 0.0% → 0.8% |  0 → 15 | `SetValue(object, object)`                                                                                       | `Newtonsoft.Json.Serialization.DynamicValueProvider`                   |
|  +17.3% |   +14 | 4.1% → 4.8% | 81 → 95 | `ParseProperty()`                                                                                                | `Newtonsoft.Json.JsonTextReader`                                       |
|  +36.1% |   +13 | 1.8% → 2.5% | 36 → 49 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                              | `Newtonsoft.Json.JsonWriter`                                           |
| +142.9% |   +10 | 0.4% → 0.9% |  7 → 17 | `0x12900`                                                                                                        | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|     new |    +8 | 0.0% → 0.4% |   0 → 8 | `GetValue(object)`                                                                                               | `Newtonsoft.Json.Serialization.DynamicValueProvider`                   |
|  +58.3% |    +7 | 0.6% → 1.0% | 12 → 19 | `ParseReadNumber(ReadType, char, int32)`                                                                         | `Newtonsoft.Json.JsonTextReader`                                       |
|  +21.2% |    +7 | 1.7% → 2.0% | 33 → 40 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|  +50.0% |    +7 | 0.7% → 1.1% | 14 → 21 | `ValidateEnd(JsonToken)`                                                                                         | `Newtonsoft.Json.JsonReader`                                           |
|     new |    +7 | 0.0% → 0.4% |   0 → 7 | `0xa2e00`                                                                                                        | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                 |
|   +8.3% |    +6 | 3.7% → 4.0% | 72 → 78 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
|  +60.0% |    +6 | 0.5% → 0.8% | 10 → 16 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)``                                     | `System.Number`                                                        |
|  +12.0% |    +6 | 2.5% → 2.9% | 50 → 56 | `0x128c4`                                                                                                        | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| +150.0% |    +6 | 0.2% → 0.5% |  4 → 10 | `WriteEnd(JsonToken)`                                                                                            | `Newtonsoft.Json.JsonTextWriter`                                       |
|  +75.0% |    +6 | 0.4% → 0.7% |  8 → 14 | `SetToken(JsonToken, object, bool)`                                                                              | `Newtonsoft.Json.JsonReader`                                           |
|     new |    +5 | 0.0% → 0.3% |   0 → 5 | `0x4116c0`                                                                                                       | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +57.1% |    +4 | 0.4% → 0.6% |  7 → 11 | `Main()`                                                                                                         | `Profile.Program`                                                      |
|     new |    +4 | 0.0% → 0.2% |   0 → 4 | ``Ctor(ReadOnlySpan`1<char>)``                                                                                   | `System.String`                                                        |
|     new |    +4 | 0.0% → 0.2% |   0 → 4 | `GetTags(object)`                                                                                                | `dynamicClass`                                                         |

##### Third-party

|  Change | Delta |           % | Samples | Function                                                                                                         | Location                                                     |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +48.8% |   +20 | 2.1% → 3.1% | 41 → 61 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
|     new |   +15 | 0.0% → 0.8% |  0 → 15 | `SetValue(object, object)`                                                                                       | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
|  +17.3% |   +14 | 4.1% → 4.8% | 81 → 95 | `ParseProperty()`                                                                                                | `Newtonsoft.Json.JsonTextReader`                             |
|  +36.1% |   +13 | 1.8% → 2.5% | 36 → 49 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                              | `Newtonsoft.Json.JsonWriter`                                 |
|     new |    +8 | 0.0% → 0.4% |   0 → 8 | `GetValue(object)`                                                                                               | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
|  +58.3% |    +7 | 0.6% → 1.0% | 12 → 19 | `ParseReadNumber(ReadType, char, int32)`                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
|  +21.2% |    +7 | 1.7% → 2.0% | 33 → 40 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +50.0% |    +7 | 0.7% → 1.1% | 14 → 21 | `ValidateEnd(JsonToken)`                                                                                         | `Newtonsoft.Json.JsonReader`                                 |
|   +8.3% |    +6 | 3.7% → 4.0% | 72 → 78 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +150.0% |    +6 | 0.2% → 0.5% |  4 → 10 | `WriteEnd(JsonToken)`                                                                                            | `Newtonsoft.Json.JsonTextWriter`                             |
|  +75.0% |    +6 | 0.4% → 0.7% |  8 → 14 | `SetToken(JsonToken, object, bool)`                                                                              | `Newtonsoft.Json.JsonReader`                                 |
|     new |    +4 | 0.0% → 0.2% |   0 → 4 | `EnsureFloatFormat(float64, string, FloatFormatHandling, char, bool)`                                            | `Newtonsoft.Json.JsonConvert`                                |
| +300.0% |    +3 | 0.1% → 0.2% |   1 → 4 | `IsSeparator(char)`                                                                                              | `Newtonsoft.Json.JsonTextReader`                             |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `WriteValueInternal(string, JsonToken)`                                                                          | `Newtonsoft.Json.JsonTextWriter`                             |
|  +40.0% |    +2 | 0.3% → 0.4% |   5 → 7 | `Get(int32)`                                                                                                     | `Newtonsoft.Json.Utilities.BoxedPrimitives`                  |
|  +18.2% |    +2 | 0.6% → 0.7% | 11 → 13 | `ReadNumberCharIntoBuffer(char, int32)`                                                                          | `Newtonsoft.Json.JsonTextReader`                             |
|  +66.7% |    +2 | 0.2% → 0.3% |   3 → 5 | `FinishReadQuotedStringValue(ReadType)`                                                                          | `Newtonsoft.Json.JsonTextReader`                             |
|  +11.1% |    +2 | 0.9% → 1.0% | 18 → 20 | `Push(JsonContainerType)`                                                                                        | `Newtonsoft.Json.JsonReader`                                 |
|  +14.3% |    +2 | 0.7% → 0.8% | 14 → 16 | `EnsureType(JsonReader, object, CultureInfo, JsonContract, Type)`                                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +50.0% |    +2 | 0.2% → 0.3% |   4 → 6 | `ParseReadString(char, ReadType)`                                                                                | `Newtonsoft.Json.JsonTextReader`                             |

##### Native

|  Change | Delta |           % | Samples | Function   | Location                                                               |
| ------: | ----: | ----------: | ------: | ---------- | ---------------------------------------------------------------------- |
| +142.9% |   +10 | 0.4% → 0.9% |  7 → 17 | `0x12900`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|     new |    +7 | 0.0% → 0.4% |   0 → 7 | `0xa2e00`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                 |
|  +12.0% |    +6 | 2.5% → 2.9% | 50 → 56 | `0x128c4`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|     new |    +5 | 0.0% → 0.3% |   0 → 5 | `0x4116c0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +4 | 0.0% → 0.2% |   0 → 4 | `0x128fc`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| +300.0% |    +3 | 0.1% → 0.2% |   1 → 4 | `0x128e0`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| +300.0% |    +3 | 0.1% → 0.2% |   1 → 4 | `0x37b074` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +300.0% |    +3 | 0.1% → 0.2% |   1 → 4 | `0x474f88` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +50.0% |    +2 | 0.2% → 0.3% |   4 → 6 | `0x5bf034` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `0x5bef50` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `0x3c2960` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x128b8`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x472978` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x34a3d4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x5bf054` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x5a10c0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x2efb70` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x34e23c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x471b80` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x2f06e8` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### Standard library

|  Change | Delta |           % | Samples | Function                                                                       | Location                                                                |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
|  +51.6% |   +16 | 1.6% → 2.4% | 31 → 47 | `Memmove(uint8&, uint8&, native uint)`                                         | `System.SpanHelpers`                                                    |
|  +60.0% |    +6 | 0.5% → 0.8% | 10 → 16 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)``   | `System.Number`                                                         |
|     new |    +4 | 0.0% → 0.2% |   0 → 4 | ``Ctor(ReadOnlySpan`1<char>)``                                                 | `System.String`                                                         |
|  +42.9% |    +3 | 0.4% → 0.5% |  7 → 10 | `Ctor(char[], int32, int32)`                                                   | `System.String`                                                         |
| +100.0% |    +3 | 0.2% → 0.3% |   3 → 6 | `Concat(string, string)`                                                       | `System.String`                                                         |
|  +75.0% |    +3 | 0.2% → 0.4% |   4 → 7 | `StelemRef(object[], native int, object)`                                      | `System.Runtime.CompilerServices.CastHelpers`                           |
| +100.0% |    +2 | 0.1% → 0.2% |   2 → 4 | `System.Collections.ICollection.CopyTo(Array, int32)`                          | ``System.Collections.Generic.List`1[System.__Canon]``                   |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `IndexOf(char, StringComparison)`                                              | `System.String`                                                         |
| +100.0% |    +1 |        0.1% |   1 → 2 | `GetEnumerator()`                                                              | `System.Array`                                                          |
|  +25.0% |    +1 | 0.2% → 0.3% |   4 → 5 | `IndexOf(!0[], !0, int32, int32)`                                              | ``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]`` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `GetFloatingPointMaxDigitsAndPrecision(char, int32&, NumberFormatInfo, bool&)` | `System.Number`                                                         |

##### JIT

|  Change | Delta |           % | Samples | Function                   | Location              |
| ------: | ----: | ----------: | ------: | -------------------------- | --------------------- |
|     new |    +4 | 0.0% → 0.2% |   0 → 4 | `GetTags(object)`          | `dynamicClass`        |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `SetName(object, object)`  | `dynamicClass`        |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `SetCount(object, object)` | `dynamicClass`        |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `0x5b010c`                 | `/memfd:doublemapper` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `0xe098`                   | `/memfd:doublemapper` |
|  +15.4% |    +2 | 0.7% → 0.8% | 13 → 15 | `0x64`                     | `/memfd:doublemapper` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `0x4c`                     | `/memfd:doublemapper` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x43a5d8`                 | `/memfd:doublemapper` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0xe178`                   | `/memfd:doublemapper` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x40`                     | `/memfd:doublemapper` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x43a5f0`                 | `/memfd:doublemapper` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x5afff4`                 | `/memfd:doublemapper` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x43a518`                 | `/memfd:doublemapper` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x5b0100`                 | `/memfd:doublemapper` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0xe170`                   | `/memfd:doublemapper` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x5affe8`                 | `/memfd:doublemapper` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `GetRatio(object)`         | `dynamicClass`        |
| +100.0% |    +1 |        0.1% |   1 → 2 | `0xe2548`                  | `/memfd:doublemapper` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `0xe25f0`                  | `/memfd:doublemapper` |
|  +50.0% |    +1 | 0.1% → 0.2% |   2 → 3 | `0xe010`                   | `/memfd:doublemapper` |

##### Kernel

|  Change | Delta |           % | Samples | Function                   | Location  |
| ------: | ----: | ----------: | ------: | -------------------------- | --------- |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `vsnprintf`                | `vmlinux` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `fput`                     | `vmlinux` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `__kmalloc_cache_noprof`   | `vmlinux` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `el0_svc`                  | `vmlinux` |
|  +50.0% |    +1 | 0.1% → 0.2% |   2 → 3 | `nr_blockdev_pages`        | `vmlinux` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `hugetlb_report_meminfo`   | `vmlinux` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `__arm64_sys_membarrier`   | `vmlinux` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `hook_file_alloc_security` | `vmlinux` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `init_file`                | `vmlinux` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `__do_sys_newfstat`        | `vmlinux` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `inode_to_bdi`             | `vmlinux` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `0x3e0`                    | `[vdso]`  |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `percpu_counter_add_batch` | `vmlinux` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `alloc_fd`                 | `vmlinux` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `0x478`                    | `[vdso]`  |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `proc_misc_d_revalidate`   | `vmlinux` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `format_decode`            | `vmlinux` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % |   Samples | Function                                                                                                         | Location                                                     |
| ------: | ----: | ----------: | --------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -44.1% |   -15 | 1.7% → 1.0% |   34 → 19 | `ReadNumberValue(ReadType)`                                                                                      | `Newtonsoft.Json.JsonTextReader`                             |
| removed |   -15 | 0.8% → 0.0% |    15 → 0 | `SetValue(object, object)`                                                                                       | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
|  -29.2% |   -14 | 2.4% → 1.7% |   48 → 34 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| removed |   -14 | 0.7% → 0.0% |    14 → 0 | `GetValue(object)`                                                                                               | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
|  -40.7% |   -11 | 1.4% → 0.8% |   27 → 16 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -31.4% |   -11 | 1.8% → 1.2% |   35 → 24 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  -34.5% |   -10 | 1.5% → 1.0% |   29 → 19 | `0x3c`                                                                                                           | `/memfd:doublemapper`                                        |
|  -22.0% |    -9 | 2.1% → 1.6% |   41 → 32 | `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)`                              | `System.Number`                                              |
|   -6.3% |    -8 | 6.4% → 6.1% | 127 → 119 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -33.3% |    -8 | 1.2% → 0.8% |   24 → 16 | `ParseObject()`                                                                                                  | `Newtonsoft.Json.JsonTextReader`                             |
|  -46.7% |    -7 | 0.8% → 0.4% |    15 → 8 | `WriteValue(float64)`                                                                                            | `Newtonsoft.Json.JsonTextWriter`                             |
|  -23.3% |    -7 | 1.5% → 1.2% |   30 → 23 | `ParsePostValue(bool)`                                                                                           | `Newtonsoft.Json.JsonTextReader`                             |
| removed |    -7 | 0.4% → 0.0% |     7 → 0 | `0x5ad7e8`                                                                                                       | `/memfd:doublemapper`                                        |
|   -5.9% |    -6 | 5.2% → 4.9% |  102 → 96 | `ReadStringIntoBuffer(char)`                                                                                     | `Newtonsoft.Json.JsonTextReader`                             |
|  -85.7% |    -6 | 0.4% → 0.1% |     7 → 1 | `MatchValueWithTrailingSeparator(string)`                                                                        | `Newtonsoft.Json.JsonTextReader`                             |
|  -54.5% |    -6 | 0.6% → 0.3% |    11 → 5 | `GetTypeForCloseToken(JsonToken)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  -23.8% |    -5 | 1.1% → 0.8% |   21 → 16 | `ReadStringValue(ReadType)`                                                                                      | `Newtonsoft.Json.JsonTextReader`                             |
|  -71.4% |    -5 | 0.4% → 0.1% |     7 → 2 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -5 | 0.3% → 0.0% |     5 → 0 | `AppendWithExpansion(char&, int32)`                                                                              | `System.Text.StringBuilder`                                  |
|  -29.4% |    -5 | 0.9% → 0.6% |   17 → 12 | `System.Collections.IList.Add(object)`                                                                           | ``System.Collections.Generic.List`1[System.__Canon]``        |

##### Third-party

|  Change | Delta |           % |   Samples | Function                                                                                                         | Location                                                     |
| ------: | ----: | ----------: | --------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -44.1% |   -15 | 1.7% → 1.0% |   34 → 19 | `ReadNumberValue(ReadType)`                                                                                      | `Newtonsoft.Json.JsonTextReader`                             |
| removed |   -15 | 0.8% → 0.0% |    15 → 0 | `SetValue(object, object)`                                                                                       | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
|  -29.2% |   -14 | 2.4% → 1.7% |   48 → 34 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| removed |   -14 | 0.7% → 0.0% |    14 → 0 | `GetValue(object)`                                                                                               | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
|  -40.7% |   -11 | 1.4% → 0.8% |   27 → 16 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -31.4% |   -11 | 1.8% → 1.2% |   35 → 24 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|   -6.3% |    -8 | 6.4% → 6.1% | 127 → 119 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -33.3% |    -8 | 1.2% → 0.8% |   24 → 16 | `ParseObject()`                                                                                                  | `Newtonsoft.Json.JsonTextReader`                             |
|  -46.7% |    -7 | 0.8% → 0.4% |    15 → 8 | `WriteValue(float64)`                                                                                            | `Newtonsoft.Json.JsonTextWriter`                             |
|  -23.3% |    -7 | 1.5% → 1.2% |   30 → 23 | `ParsePostValue(bool)`                                                                                           | `Newtonsoft.Json.JsonTextReader`                             |
|   -5.9% |    -6 | 5.2% → 4.9% |  102 → 96 | `ReadStringIntoBuffer(char)`                                                                                     | `Newtonsoft.Json.JsonTextReader`                             |
|  -85.7% |    -6 | 0.4% → 0.1% |     7 → 1 | `MatchValueWithTrailingSeparator(string)`                                                                        | `Newtonsoft.Json.JsonTextReader`                             |
|  -54.5% |    -6 | 0.6% → 0.3% |    11 → 5 | `GetTypeForCloseToken(JsonToken)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  -23.8% |    -5 | 1.1% → 0.8% |   21 → 16 | `ReadStringValue(ReadType)`                                                                                      | `Newtonsoft.Json.JsonTextReader`                             |
|  -71.4% |    -5 | 0.4% → 0.1% |     7 → 2 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   -9.1% |    -4 | 2.2% → 2.0% |   44 → 40 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -80.0% |    -4 | 0.3% → 0.1% |     5 → 1 | `WriteNumberToBuffer(uint32, bool)`                                                                              | `Newtonsoft.Json.JsonTextWriter`                             |
|  -66.7% |    -4 | 0.3% → 0.1% |     6 → 2 | `AutoComplete(JsonToken)`                                                                                        | `Newtonsoft.Json.JsonWriter`                                 |
|  -75.0% |    -3 | 0.2% → 0.1% |     4 → 1 | `DeserializeInternal(JsonReader, Type)`                                                                          | `Newtonsoft.Json.JsonSerializer`                             |
|  -27.3% |    -3 | 0.6% → 0.4% |    11 → 8 | `SetStateBasedOnCurrent()`                                                                                       | `Newtonsoft.Json.JsonReader`                                 |

##### Native

|  Change | Delta |           % | Samples | Function               | Location                                                               |
| ------: | ----: | ----------: | ------: | ---------------------- | ---------------------------------------------------------------------- |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `0x4f1b04`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -4 | 0.2% → 0.0% |   4 → 0 | `0x2f0368`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `0x44d628`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `0x2f0e64`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `0x4f2ce0`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `0x593ce0`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `0x3c2998`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `__pthread_mutex_lock` | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                 |
|  -14.3% |    -2 | 0.7% → 0.6% | 14 → 12 | `0xa2e04`              | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                 |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x2faeb8`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  -50.0% |    -2 | 0.2% → 0.1% |   4 → 2 | `0x5bd958`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x472fa4`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x2f03c4`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x2efbec`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x58ada8`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x2efa54`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x474e70`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x2f04a4`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x5a11ac`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x2f03d0`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### Standard library

|  Change | Delta |           % | Samples | Function                                                                                          | Location                                              |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
|  -22.0% |    -9 | 2.1% → 1.6% | 41 → 32 | `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)`               | `System.Number`                                       |
| removed |    -5 | 0.3% → 0.0% |   5 → 0 | `AppendWithExpansion(char&, int32)`                                                               | `System.Text.StringBuilder`                           |
|  -29.4% |    -5 | 0.9% → 0.6% | 17 → 12 | `System.Collections.IList.Add(object)`                                                            | ``System.Collections.Generic.List`1[System.__Canon]`` |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `FormatFloat(!!0, string, NumberFormatInfo)`                                                      | `System.Number`                                       |
|  -28.6% |    -4 | 0.7% → 0.5% | 14 → 10 | `AddWithResize(!0)`                                                                               | ``System.Collections.Generic.List`1[System.__Canon]`` |
| removed |    -4 | 0.2% → 0.0% |   4 → 0 | `Write(string)`                                                                                   | `System.IO.StringWriter`                              |
|  -25.0% |    -3 | 0.6% → 0.5% |  12 → 9 | `TryRun(!!0, int32, Number/NumberBuffer&)`                                                        | `System.Number+Grisu3`                                |
|  -18.8% |    -3 | 0.8% → 0.7% | 16 → 13 | ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` | `System.Number`                                       |
|  -15.4% |    -2 | 0.7% → 0.6% | 13 → 11 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)``            | `System.Number`                                       |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `DigitsToUInt64(uint8*, int32)`                                                                   | `System.Number`                                       |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `NumberToFloatingPointBits(Number/NumberBuffer&)`                                                 | `System.Number`                                       |
|  -10.0% |    -1 |        0.5% |  10 → 9 | `GetType()`                                                                                       | `System.Object`                                       |
|  -50.0% |    -1 |        0.1% |   2 → 1 | `Read(char[], int32, int32)`                                                                      | `System.IO.StringReader`                              |
|  -33.3% |    -1 | 0.2% → 0.1% |   3 → 2 | `ChkCastInterface(void*, object)`                                                                 | `System.Runtime.CompilerServices.CastHelpers`         |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ToString()`                                                                                      | `System.Text.StringBuilder`                           |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `get_Count()`                                                                                     | ``System.Collections.Generic.List`1[System.__Canon]`` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `System.Collections.IList.get_IsFixedSize()`                                                      | ``System.Collections.Generic.List`1[System.__Canon]`` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Equals(object)`                                                                                  | `System.Object`                                       |

##### JIT

|  Change | Delta |           % | Samples | Function                                                                                                                                                   | Location              |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
|  -34.5% |   -10 | 1.5% → 1.0% | 29 → 19 | `0x3c`                                                                                                                                                     | `/memfd:doublemapper` |
| removed |    -7 | 0.4% → 0.0% |   7 → 0 | `0x5ad7e8`                                                                                                                                                 | `/memfd:doublemapper` |
| removed |    -5 | 0.3% → 0.0% |   5 → 0 | `lambda_method3(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
| removed |    -4 | 0.2% → 0.0% |   4 → 0 | `lambda_method7(Closure /* MT: 0xffff4418d308 */, object, object)`                                                                                         | `dynamicClass`        |
|  -75.0% |    -3 | 0.2% → 0.1% |   4 → 1 | `0x50`                                                                                                                                                     | `/memfd:doublemapper` |
|  -60.0% |    -3 | 0.3% → 0.1% |   5 → 2 | `0x14`                                                                                                                                                     | `/memfd:doublemapper` |
|  -75.0% |    -3 | 0.2% → 0.1% |   4 → 1 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=10.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass`        |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `lambda_method5(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `lambda_method4(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `lambda_method2(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
|   -7.4% |    -2 | 1.4% → 1.3% | 27 → 25 | `0xbc`                                                                                                                                                     | `/memfd:doublemapper` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0xc0`                                                                                                                                                     | `/memfd:doublemapper` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `lambda_method10(Closure /* MT: 0xffff4418d308 */, object, object)`                                                                                        | `dynamicClass`        |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x43a608`                                                                                                                                                 | `/memfd:doublemapper` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x5c9cf8`                                                                                                                                                 | `/memfd:doublemapper` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x5c9d00`                                                                                                                                                 | `/memfd:doublemapper` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `lambda_method6(Closure /* MT: 0xffff4418d308 */, object, object)`                                                                                         | `dynamicClass`        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `lambda_method9(Closure /* MT: 0xffff4418d308 */, object, object)`                                                                                         | `dynamicClass`        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `lambda_method1(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `0x5ad7f4`                                                                                                                                                 | `/memfd:doublemapper` |

##### Kernel

|  Change | Delta |           % | Samples | Function                        | Location  |
| ------: | ----: | ----------: | ------: | ------------------------------- | --------- |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `__arm64_sys_prlimit64`         | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `__account_obj_stock`           | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `call_rcu`                      | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `__arm64_sys_mmap`              | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `link_path_walk`                | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `lookup_fast`                   | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `__arch_copy_to_user`           | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `set_root`                      | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `kfree`                         | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `__mmap_region`                 | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `putname`                       | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `number`                        | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `dnotify_flush`                 | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `__d_lookup_rcu`                | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `__call_rcu_common.constprop.0` | `vmlinux` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

| Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +50.0% |    +8 | 39.0% → 39.3% | 16 → 24 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +31.3% |    +5 | 39.0% → 34.4% | 16 → 21 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +55.6% |    +5 | 22.0% → 23.0% |  9 → 14 | `ReadForType(JsonContract, bool)`                                                                         | `Newtonsoft.Json.JsonReader`                                 |
|    new |    +2 |   0.0% → 3.3% |   0 → 2 | `Deserialize(JsonReader, Type, bool)`                                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Memmove(uint8&, uint8&, native uint)` (`System.SpanHelpers`)

|  Change | Delta |             % | Samples | Caller                                                                                                                      | Location                                                     |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +266.7% |    +8 |  9.7% → 23.4% |  3 → 11 | `ToString()`                                                                                                                | `System.Text.StringBuilder`                                  |
| +150.0% |    +3 |  6.5% → 10.6% |   2 → 5 | `Ctor(char[], int32, int32)`                                                                                                | `System.String`                                              |
|  +23.1% |    +3 | 41.9% → 34.0% | 13 → 16 | `Read(char[], int32, int32)`                                                                                                | `System.IO.StringReader`                                     |
|  +50.0% |    +2 | 12.9% → 12.8% |   4 → 6 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`                | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  -20.0% |    -1 |  16.1% → 8.5% |   5 → 4 | ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |

##### `SetValue(object, object)` (`Newtonsoft.Json.Serialization.DynamicValueProvider`)

| Change | Delta |            % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new |   +14 | 0.0% → 93.3% |  0 → 14 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|    new |    +1 |  0.0% → 6.7% |   0 → 1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`)

| Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +11.9% |    +7 | 72.8% → 69.5% | 59 → 66 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +31.8% |    +7 | 27.2% → 30.5% | 22 → 29 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `WriteValue(JsonWriter, PrimitiveTypeCode, object)` (`Newtonsoft.Json.JsonWriter`)

| Change | Delta |             % | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +42.1% |    +8 | 52.8% → 55.1% | 19 → 27 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +29.4% |    +5 | 47.2% → 44.9% | 17 → 22 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x12900` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|  Change | Delta |             % | Samples | Caller                                                                                                       | Location                                                               |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
|     new |    +5 |  0.0% → 29.4% |   0 → 5 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.DynamicValueProvider`                   |
|     new |    +4 |  0.0% → 23.5% |   0 → 4 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| +200.0% |    +2 | 14.3% → 17.6% |   1 → 3 | `0x5be2bc`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 |  0.0% → 11.8% |   0 → 2 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `0x5bf174`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `GetValue(object)` (`Newtonsoft.Json.Serialization.DynamicValueProvider`)

| Change | Delta |            % | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ----: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new |    +5 | 0.0% → 62.5% |   0 → 5 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|    new |    +2 | 0.0% → 25.0% |   0 → 2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|    new |    +1 | 0.0% → 12.5% |   0 → 1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ParseReadNumber(ReadType, char, int32)` (`Newtonsoft.Json.JsonTextReader`)

| Change | Delta |      % | Samples | Caller                      | Location                         |
| -----: | ----: | -----: | ------: | --------------------------- | -------------------------------- |
| +58.3% |    +7 | 100.0% | 12 → 19 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|  Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +28.6% |    +4 | 42.4% → 45.0% | 14 → 18 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -12.5% |    -2 | 48.5% → 35.0% | 16 → 14 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|     new |    +2 |   0.0% → 5.0% |   0 → 2 | `Deserialize(JsonReader, Type, bool)`                                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +50.0% |    +1 |   6.1% → 7.5% |   2 → 3 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +100.0% |    +1 |   3.0% → 5.0% |   1 → 2 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ValidateEnd(JsonToken)` (`Newtonsoft.Json.JsonReader`)

| Change | Delta |              % | Samples | Caller                      | Location                         |
| -----: | ----: | -------------: | ------: | --------------------------- | -------------------------------- |
| +42.9% |    +6 | 100.0% → 95.2% | 14 → 20 | `ParsePostValue(bool)`      | `Newtonsoft.Json.JsonTextReader` |
|    new |    +1 |    0.0% → 4.8% |   0 → 1 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `0xa2e00` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |             % | Samples | Caller     | Location                                                               |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|    new |    +7 | 0.0% → 100.0% |   0 → 7 | `0x5885e0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change | Delta |              % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|   +9.9% |    +7 | 98.6% → 100.0% | 71 → 78 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| removed |    -1 |    1.4% → 0.0% |   1 → 0 | `Serialize(JsonWriter, object, Type)`                                                                        | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

| Change | Delta |      % | Samples | Caller                                   | Location                         |
| -----: | ----: | -----: | ------: | ---------------------------------------- | -------------------------------- |
| +60.0% |    +6 | 100.0% | 10 → 16 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `0x128c4` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|  Change | Delta |            % | Samples | Caller                                                                     | Location                                                               |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|     new |    +8 | 0.0% → 14.3% |   0 → 8 | `GetValue(object)`                                                         | `Newtonsoft.Json.Serialization.DynamicValueProvider`                   |
| removed |    -7 | 14.0% → 0.0% |   7 → 0 | `GetValue(object)`                                                         | `Newtonsoft.Json.Serialization.ExpressionValueProvider`                |
| +600.0% |    +6 | 2.0% → 12.5% |   1 → 7 | `0x5be2bc`                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +250.0% |    +5 | 4.0% → 12.5% |   2 → 7 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|  -62.5% |    -5 | 16.0% → 5.4% |   8 → 3 | `ParseReadString(char, ReadType)`                                          | `Newtonsoft.Json.JsonTextReader`                                       |

##### `WriteEnd(JsonToken)` (`Newtonsoft.Json.JsonTextWriter`)

|  Change | Delta |             % | Samples | Caller                                                                                                         | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +500.0% |    +5 | 25.0% → 60.0% |   1 → 6 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +33.3% |    +1 | 75.0% → 40.0% |   3 → 4 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SetToken(JsonToken, object, bool)` (`Newtonsoft.Json.JsonReader`)

|  Change | Delta |             % | Samples | Caller                                   | Location                         |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | -------------------------------- |
| +400.0% |    +4 | 12.5% → 35.7% |   1 → 5 | `ParseValue()`                           | `Newtonsoft.Json.JsonTextReader` |
|  +16.7% |    +1 | 75.0% → 50.0% |   6 → 7 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |
| +100.0% |    +1 | 12.5% → 14.3% |   1 → 2 | `ParsePostValue(bool)`                   | `Newtonsoft.Json.JsonTextReader` |

##### `0x4116c0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |             % | Samples | Caller     | Location                                                               |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `0x34e2b4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `Main()` (`Profile.Program`)

| Change | Delta |      % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +57.1% |    +4 | 100.0% |  7 → 11 | `0x5be2bc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### ``Ctor(ReadOnlySpan`1<char>)`` (`System.String`)

| Change | Delta |             % | Samples | Caller                                       | Location        |
| -----: | ----: | ------------: | ------: | -------------------------------------------- | --------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `FormatFloat(!!0, string, NumberFormatInfo)` | `System.Number` |

##### `GetTags(object)` (`dynamicClass`)

| Change | Delta |             % | Samples | Caller             | Location                                             |
| -----: | ----: | ------------: | ------: | ------------------ | ---------------------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `GetValue(object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `EnsureFloatFormat(float64, string, FloatFormatHandling, char, bool)` (`Newtonsoft.Json.JsonConvert`)

| Change | Delta |            % | Samples | Caller                                              | Location                         |
| -----: | ----: | -----------: | ------: | --------------------------------------------------- | -------------------------------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter`     |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `WriteValue(float64)`                               | `Newtonsoft.Json.JsonTextWriter` |

##### `IsSeparator(char)` (`Newtonsoft.Json.JsonTextReader`)

|  Change | Delta |      % | Samples | Caller                                    | Location                         |
| ------: | ----: | -----: | ------: | ----------------------------------------- | -------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `MatchValueWithTrailingSeparator(string)` | `Newtonsoft.Json.JsonTextReader` |

##### `WriteValueInternal(string, JsonToken)` (`Newtonsoft.Json.JsonTextWriter`)

| Change | Delta |             % | Samples | Caller                                              | Location                     |
| -----: | ----: | ------------: | ------: | --------------------------------------------------- | ---------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter` |

##### `Get(int32)` (`Newtonsoft.Json.Utilities.BoxedPrimitives`)

| Change | Delta |      % | Samples | Caller                                   | Location                         |
| -----: | ----: | -----: | ------: | ---------------------------------------- | -------------------------------- |
| +40.0% |    +2 | 100.0% |   5 → 7 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadNumberCharIntoBuffer(char, int32)` (`Newtonsoft.Json.JsonTextReader`)

| Change | Delta |             % | Samples | Caller                      | Location                         |
| -----: | ----: | ------------: | ------: | --------------------------- | -------------------------------- |
| +22.2% |    +2 | 81.8% → 84.6% |  9 → 11 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `FinishReadQuotedStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|  Change | Delta |              % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +150.0% |    +3 | 66.7% → 100.0% |   2 → 5 | `ReadForType(JsonContract, bool)`                                          | `Newtonsoft.Json.JsonReader`                                 |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Push(JsonContainerType)` (`Newtonsoft.Json.JsonReader`)

| Change | Delta |              % | Samples | Caller                            | Location                         |
| -----: | ----: | -------------: | ------: | --------------------------------- | -------------------------------- |
|  +5.6% |    +1 | 100.0% → 95.0% | 18 → 19 | `ParseValue()`                    | `Newtonsoft.Json.JsonTextReader` |
|    new |    +1 |    0.0% → 5.0% |   0 → 1 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader`     |

##### `EnsureType(JsonReader, object, CultureInfo, JsonContract, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|  Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +133.3% |    +4 | 21.4% → 43.8% |   3 → 7 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -10.0% |    -1 | 71.4% → 56.3% |  10 → 9 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -1 |   7.1% → 0.0% |   1 → 0 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ParseReadString(char, ReadType)` (`Newtonsoft.Json.JsonTextReader`)

| Change | Delta |      % | Samples | Caller                      | Location                         |
| -----: | ----: | -----: | ------: | --------------------------- | -------------------------------- |
| +50.0% |    +2 | 100.0% |   4 → 6 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `0x128fc` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

| Change | Delta |            % | Samples | Caller                                                                     | Location                                                               |
| -----: | ----: | -----------: | ------: | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `Main()`                                                                   | `Profile.Program`                                                      |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `0x2f06f4`                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x128e0` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|  Change | Delta |             % | Samples | Caller                                                                                                       | Location                                                               |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.ExpressionValueProvider`                |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `0x2f06f4`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                                                        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`    | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |

##### `0x37b074` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |      % | Samples | Caller     | Location                                                               |
| ------: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `0x472980` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x474f88` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |      % | Samples | Caller     | Location                                                               |
| ------: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `0x472f78` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5bf034` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Caller                            | Location                         |
| ------: | ----: | ------------: | ------: | --------------------------------- | -------------------------------- |
| +200.0% |    +2 | 25.0% → 50.0% |   1 → 3 | `ParseReadString(char, ReadType)` | `Newtonsoft.Json.JsonTextReader` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `WriteValue(float64)`             | `Newtonsoft.Json.JsonTextWriter` |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `Main()`                          | `Profile.Program`                |

##### `0x5bef50` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |            % | Samples | Caller   | Location          |
| -----: | ----: | -----------: | ------: | -------- | ----------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `Main()` | `Profile.Program` |

##### `0x3c2960` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |              % | Samples | Caller                                                                     | Location                                                               |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| +100.0% |    +1 | 100.0% → 66.7% |   1 → 2 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|     new |    +1 |   0.0% → 33.3% |   0 → 1 | `0x2f06ac`                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x128b8` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

| Change | Delta |            % | Samples | Caller                                                                     | Location                                                               |
| -----: | ----: | -----------: | ------: | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `0x5befbc`                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x472978` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |             % | Samples | Caller     | Location                                                               |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `0x5bf174` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x34a3d4` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |             % | Samples | Caller     | Location                                                               |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `0x349f5c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5bf054` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |             % | Samples | Caller                            | Location                         |
| -----: | ----: | ------------: | ------: | --------------------------------- | -------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ParseReadString(char, ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `0x5a10c0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |            % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----------: | ------: | ---------- | ---------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `0x5910a4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `0x5a64ac` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x2efb70` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |             % | Samples | Caller                                                | Location                                              |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------- | ----------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `System.Collections.ICollection.CopyTo(Array, int32)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `0x34e23c` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |             % | Samples | Caller     | Location                                                               |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `0x2f06ac` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x471b80` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |             % | Samples | Caller     | Location                                                               |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `0x5897cc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x2f06e8` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |             % | Samples | Caller                                                                     | Location                                                     |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Ctor(char[], int32, int32)` (`System.String`)

|  Change | Delta |             % | Samples | Caller                            | Location                         |
| ------: | ----: | ------------: | ------: | --------------------------------- | -------------------------------- |
| +150.0% |    +3 | 28.6% → 50.0% |   2 → 5 | `ParseReadString(char, ReadType)` | `Newtonsoft.Json.JsonTextReader` |
| +100.0% |    +1 | 14.3% → 20.0% |   1 → 2 | `ReadStringValue(ReadType)`       | `Newtonsoft.Json.JsonTextReader` |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `ReadNumberValue(ReadType)`       | `Newtonsoft.Json.JsonTextReader` |

##### `Concat(string, string)` (`System.String`)

| Change | Delta |              % | Samples | Caller                                              | Location                         |
| -----: | ----: | -------------: | ------: | --------------------------------------------------- | -------------------------------- |
| +66.7% |    +2 | 100.0% → 83.3% |   3 → 5 | `WriteValue(float64)`                               | `Newtonsoft.Json.JsonTextWriter` |
|    new |    +1 |   0.0% → 16.7% |   0 → 1 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter`     |

##### `StelemRef(object[], native int, object)` (`System.Runtime.CompilerServices.CastHelpers`)

|  Change | Delta |             % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| +300.0% |    +3 | 25.0% → 57.1% |   1 → 4 | `AddWithResize(!0)`                                                                                          | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  -50.0% |    -1 | 50.0% → 14.3% |   2 → 1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +100.0% |    +1 | 25.0% → 28.6% |   1 → 2 | `System.Collections.IList.Add(object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|  Change | Delta |      % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +100.0% |    +2 | 100.0% |   2 → 4 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `IndexOf(char, StringComparison)` (`System.String`)

| Change | Delta |             % | Samples | Caller                | Location                         |
| -----: | ----: | ------------: | ------: | --------------------- | -------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `WriteValue(float64)` | `Newtonsoft.Json.JsonTextWriter` |

##### `GetEnumerator()` (`System.Array`)

| Change | Delta |            % | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `IndexOf(!0[], !0, int32, int32)` (``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]``)

| Change | Delta |            % | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ----: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `GetFloatingPointMaxDigitsAndPrecision(char, int32&, NumberFormatInfo, bool&)` (`System.Number`)

| Change | Delta |             % | Samples | Caller                                                                                 | Location        |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------- | --------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number` |

##### `SetName(object, object)` (`dynamicClass`)

| Change | Delta |            % | Samples | Caller                                                                         | Location                                                     |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `SetValue(object, object)`                                                     | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SetCount(object, object)` (`dynamicClass`)

| Change | Delta |             % | Samples | Caller                     | Location                                             |
| -----: | ----: | ------------: | ------: | -------------------------- | ---------------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `SetValue(object, object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `0x5b010c` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0xe098` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                         | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x64` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                   | Location                                                |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ------------------------------------------------------- |
| removed |    -2 |  15.4% → 0.0% |   2 → 0 | `ParseValue()`                           | `Newtonsoft.Json.JsonTextReader`                        |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `SetValue(object, object)`               | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |
|  +50.0% |    +1 | 15.4% → 20.0% |   2 → 3 | `ReadNumberValue(ReadType)`              | `Newtonsoft.Json.JsonTextReader`                        |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader`                        |
| +100.0% |    +1 |  7.7% → 13.3% |   1 → 2 | `System.Collections.IList.Add(object)`   | ``System.Collections.Generic.List`1[System.__Canon]``   |

##### `0x4c` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                | Location                                                     |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ReadNumberValue(ReadType)`                           | `Newtonsoft.Json.JsonTextReader`                             |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `ParseProperty()`                                     | `Newtonsoft.Json.JsonTextReader`                             |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `Serialize(JsonWriter, object, Type)`                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `CreateNewList(JsonReader, JsonArrayContract, bool&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x43a5d8` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                         | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0xe178` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                         | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x40` (`/memfd:doublemapper`)

| Change | Delta |            % | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ParsePostValue(bool)`                                                                                       | `Newtonsoft.Json.JsonTextReader`                             |

##### `0x43a5f0` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                         | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5afff4` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Serialize(JsonWriter, object, Type)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x43a518` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Deserialize(JsonReader, Type, bool)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5b0100` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0xe170` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x5affe8` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `GetRatio(object)` (`dynamicClass`)

| Change | Delta |             % | Samples | Caller             | Location                                             |
| -----: | ----: | ------------: | ------: | ------------------ | ---------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `GetValue(object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `0xe2548` (`/memfd:doublemapper`)

|  Change | Delta |      % | Samples | Caller                      | Location                         |
| ------: | ----: | -----: | ------: | --------------------------- | -------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `0xe25f0` (`/memfd:doublemapper`)

|  Change | Delta |      % | Samples | Caller                | Location                         |
| ------: | ----: | -----: | ------: | --------------------- | -------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `WriteValue(float64)` | `Newtonsoft.Json.JsonTextWriter` |

##### `0xe010` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +100.0% |    +1 | 50.0% → 66.7% |   1 → 2 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `vsnprintf` (`vmlinux`)

| Change | Delta |             % | Samples | Caller       | Location  |
| -----: | ----: | ------------: | ------: | ------------ | --------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `seq_printf` | `vmlinux` |

##### `fput` (`vmlinux`)

| Change | Delta |            % | Samples | Caller                 | Location  |
| -----: | ----: | -----------: | ------: | ---------------------- | --------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `__arm64_sys_recvfrom` | `vmlinux` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `vfs_fstat`            | `vmlinux` |

##### `__kmalloc_cache_noprof` (`vmlinux`)

| Change | Delta |            % | Samples | Caller             | Location  |
| -----: | ----: | -----------: | ------: | ------------------ | --------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `proc_single_open` | `vmlinux` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `single_open`      | `vmlinux` |

##### `el0_svc` (`vmlinux`)

|  Change | Delta |      % | Samples | Caller                       | Location  |
| ------: | ----: | -----: | ------: | ---------------------------- | --------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `[selfowner] selfowner_init` | `vmlinux` |

##### `nr_blockdev_pages` (`vmlinux`)

| Change | Delta |      % | Samples | Caller       | Location  |
| -----: | ----: | -----: | ------: | ------------ | --------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `si_meminfo` | `vmlinux` |

##### `hugetlb_report_meminfo` (`vmlinux`)

| Change | Delta |             % | Samples | Caller          | Location  |
| -----: | ----: | ------------: | ------: | --------------- | --------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `seq_read_iter` | `vmlinux` |

##### `__arm64_sys_membarrier` (`vmlinux`)

| Change | Delta |             % | Samples | Caller       | Location  |
| -----: | ----: | ------------: | ------: | ------------ | --------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `do_el0_svc` | `vmlinux` |

##### `hook_file_alloc_security` (`vmlinux`)

| Change | Delta |             % | Samples | Caller      | Location  |
| -----: | ----: | ------------: | ------: | ----------- | --------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `init_file` | `vmlinux` |

##### `init_file` (`vmlinux`)

| Change | Delta |             % | Samples | Caller        | Location  |
| -----: | ----: | ------------: | ------: | ------------- | --------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `path_openat` | `vmlinux` |

##### `__do_sys_newfstat` (`vmlinux`)

| Change | Delta |             % | Samples | Caller                       | Location  |
| -----: | ----: | ------------: | ------: | ---------------------------- | --------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `invoke_syscall.constprop.0` | `vmlinux` |

##### `inode_to_bdi` (`vmlinux`)

| Change | Delta |             % | Samples | Caller           | Location  |
| -----: | ----: | ------------: | ------: | ---------------- | --------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `do_dentry_open` | `vmlinux` |

##### `0x3e0` (`[vdso]`)

| Change | Delta |             % | Samples | Caller     | Location                                                               |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `0x6347c0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `percpu_counter_add_batch` (`vmlinux`)

| Change | Delta |             % | Samples | Caller        | Location  |
| -----: | ----: | ------------: | ------: | ------------- | --------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `path_openat` | `vmlinux` |

##### `alloc_fd` (`vmlinux`)

| Change | Delta |             % | Samples | Caller                | Location  |
| -----: | ----: | ------------: | ------: | --------------------- | --------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `get_unused_fd_flags` | `vmlinux` |

##### `0x478` (`[vdso]`)

| Change | Delta |             % | Samples | Caller     | Location                                                               |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `0x6347c0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `proc_misc_d_revalidate` (`vmlinux`)

| Change | Delta |             % | Samples | Caller        | Location  |
| -----: | ----: | ------------: | ------: | ------------- | --------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `path_openat` | `vmlinux` |

##### `format_decode` (`vmlinux`)

| Change | Delta |             % | Samples | Caller      | Location  |
| -----: | ----: | ------------: | ------: | ----------- | --------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `vsnprintf` | `vmlinux` |

##### `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

| Change | Delta |      % | Samples | Caller                            | Location                     |
| -----: | ----: | -----: | ------: | --------------------------------- | ---------------------------- |
| -44.1% |   -15 | 100.0% | 34 → 19 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `SetValue(object, object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`)

|  Change | Delta |            % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |   -14 | 93.3% → 0.0% |  14 → 0 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -1 |  6.7% → 0.0% |   1 → 0 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|  Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -37.5% |    -9 | 50.0% → 44.1% | 24 → 15 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -11.8% |    -2 | 35.4% → 44.1% | 17 → 15 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -66.7% |    -2 |   6.3% → 2.9% |   3 → 1 | `Deserialize(JsonReader, Type, bool)`                                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -1 |   2.1% → 0.0% |   1 → 0 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `GetValue(object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`)

|  Change | Delta |            % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -9 | 64.3% → 0.0% |   9 → 0 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| removed |    -5 | 35.7% → 0.0% |   5 → 0 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|  Change | Delta |              % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | -------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -36.0% |    -9 | 92.6% → 100.0% | 25 → 16 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -2 |    7.4% → 0.0% |   2 → 0 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change | Delta |             % | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| -60.9% |   -14 | 65.7% → 37.5% |  23 → 9 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +25.0% |    +3 | 34.3% → 62.5% | 12 → 15 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x3c` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                                         | Location                                                               |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| removed |    -4 |  13.8% → 0.0% |   4 → 0 | `ReadNumberValue(ReadType)`                                                    | `Newtonsoft.Json.JsonTextReader`                                       |
| removed |    -3 |  10.3% → 0.0% |   3 → 0 | `System.Collections.IList.Add(object)`                                         | ``System.Collections.Generic.List`1[System.__Canon]``                  |
|     new |    +3 |  0.0% → 15.8% |   0 → 3 | `0x5be2bc`                                                                     | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  -50.0% |    -2 | 13.8% → 10.5% |   4 → 2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|  -50.0% |    -2 | 13.8% → 10.5% |   4 → 2 | `ReadStringValue(ReadType)`                                                    | `Newtonsoft.Json.JsonTextReader`                                       |

##### `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)` (`System.Number`)

| Change | Delta |             % | Samples | Caller                                                                       | Location                         |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------- | -------------------------------- |
| -20.5% |    -8 | 95.1% → 96.9% | 39 → 31 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number`                  |
| -50.0% |    -1 |   4.9% → 3.1% |   2 → 1 | `ParseReadNumber(ReadType, char, int32)`                                     | `Newtonsoft.Json.JsonTextReader` |

##### `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change | Delta |      % |   Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -6.3% |    -8 | 100.0% | 127 → 119 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ParseObject()` (`Newtonsoft.Json.JsonTextReader`)

| Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| -31.6% |    -6 | 79.2% → 81.3% | 19 → 13 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| -40.0% |    -2 | 20.8% → 18.8% |   5 → 3 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`)

|  Change | Delta |              % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|  -42.9% |    -6 | 93.3% → 100.0% |  14 → 8 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                          | `Newtonsoft.Json.JsonWriter`                                 |
| removed |    -1 |    6.7% → 0.0% |   1 → 0 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ParsePostValue(bool)` (`Newtonsoft.Json.JsonTextReader`)

| Change | Delta |             % | Samples | Caller                                                                         | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| -28.6% |    -6 | 70.0% → 65.2% | 21 → 15 | `Read()`                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
| -22.2% |    -2 | 30.0% → 30.4% |   9 → 7 | `ReadStringValue(ReadType)`                                                    | `Newtonsoft.Json.JsonTextReader`                             |
|    new |    +1 |   0.0% → 4.3% |   0 → 1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5ad7e8` (`/memfd:doublemapper`)

|  Change | Delta |            % | Samples | Caller                                                                                                         | Location                                                     |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -4 | 57.1% → 0.0% |   4 → 0 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| removed |    -3 | 42.9% → 0.0% |   3 → 0 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ReadStringIntoBuffer(char)` (`Newtonsoft.Json.JsonTextReader`)

|  Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -16.7% |   -10 | 58.8% → 52.1% | 60 → 50 | `ParseProperty()`                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
|   +9.8% |    +4 | 40.2% → 46.9% | 41 → 45 | `ReadStringValue(ReadType)`                                                                               | `Newtonsoft.Json.JsonTextReader`                             |
| removed |    -1 |   1.0% → 0.0% |   1 → 0 | `ReadForType(JsonContract, bool)`                                                                         | `Newtonsoft.Json.JsonReader`                                 |
|     new |    +1 |   0.0% → 1.0% |   0 → 1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `MatchValueWithTrailingSeparator(string)` (`Newtonsoft.Json.JsonTextReader`)

| Change | Delta |      % | Samples | Caller        | Location                         |
| -----: | ----: | -----: | ------: | ------------- | -------------------------------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `ParseNull()` | `Newtonsoft.Json.JsonTextReader` |

##### `GetTypeForCloseToken(JsonToken)` (`Newtonsoft.Json.JsonReader`)

| Change | Delta |             % | Samples | Caller                   | Location                         |
| -----: | ----: | ------------: | ------: | ------------------------ | -------------------------------- |
| -62.5% |    -5 | 72.7% → 60.0% |   8 → 3 | `ValidateEnd(JsonToken)` | `Newtonsoft.Json.JsonReader`     |
| -33.3% |    -1 | 27.3% → 40.0% |   3 → 2 | `ParsePostValue(bool)`   | `Newtonsoft.Json.JsonTextReader` |

##### `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|  Change | Delta |              % | Samples | Caller                                                                         | Location                                                     |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|  -15.8% |    -3 | 90.5% → 100.0% | 19 → 16 | `ReadForType(JsonContract, bool)`                                              | `Newtonsoft.Json.JsonReader`                                 |
| removed |    -1 |    4.8% → 0.0% |   1 → 0 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -1 |    4.8% → 0.0% |   1 → 0 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateNewList(JsonReader, JsonArrayContract, bool&)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change | Delta |              % | Samples | Caller                                                                         | Location                                                     |
| -----: | ----: | -------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| -85.7% |    -6 | 100.0% → 50.0% |   7 → 1 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|    new |    +1 |   0.0% → 50.0% |   0 → 1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `AppendWithExpansion(char&, int32)` (`System.Text.StringBuilder`)

|  Change | Delta |             % | Samples | Caller        | Location                         |
| ------: | ----: | ------------: | ------: | ------------- | -------------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `WriteNull()` | `Newtonsoft.Json.JsonTextWriter` |

##### `System.Collections.IList.Add(object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|  Change | Delta |              % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -25.0% |    -4 | 94.1% → 100.0% | 16 → 12 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -1 |    5.9% → 0.0% |   1 → 0 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change | Delta |              % | Samples | Caller                                                                         | Location                                                     |
| -----: | ----: | -------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| -11.4% |    -5 | 100.0% → 97.5% | 44 → 39 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|    new |    +1 |    0.0% → 2.5% |   0 → 1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `WriteNumberToBuffer(uint32, bool)` (`Newtonsoft.Json.JsonTextWriter`)

|  Change | Delta |              % | Samples | Caller                                              | Location                         |
| ------: | ----: | -------------: | ------: | --------------------------------------------------- | -------------------------------- |
|  -75.0% |    -3 | 80.0% → 100.0% |   4 → 1 | `WriteIntegerValue(int32)`                          | `Newtonsoft.Json.JsonTextWriter` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter`     |

##### `AutoComplete(JsonToken)` (`Newtonsoft.Json.JsonWriter`)

| Change | Delta |      % | Samples | Caller                                              | Location                     |
| -----: | ----: | -----: | ------: | --------------------------------------------------- | ---------------------------- |
| -66.7% |    -4 | 100.0% |   6 → 2 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

| Change | Delta |      % | Samples | Caller   | Location          |
| -----: | ----: | -----: | ------: | -------- | ----------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `Main()` | `Profile.Program` |

##### `SetStateBasedOnCurrent()` (`Newtonsoft.Json.JsonReader`)

|  Change | Delta |             % | Samples | Caller                      | Location                         |
| ------: | ----: | ------------: | ------: | --------------------------- | -------------------------------- |
|  -30.0% |    -3 | 90.9% → 87.5% |  10 → 7 | `ParsePostValue(bool)`      | `Newtonsoft.Json.JsonTextReader` |
| removed |    -1 |   9.1% → 0.0% |   1 → 0 | `Read()`                    | `Newtonsoft.Json.JsonTextReader` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `0x4f1b04` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |              % | Samples | Caller     | Location                                                               |
| ------: | ----: | -------------: | ------: | ---------- | ---------------------------------------------------------------------- |
| removed |    -2 |   40.0% → 0.0% |   2 → 0 | `0x47311c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `0x47013c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  -50.0% |    -1 | 40.0% → 100.0% |   2 → 1 | `0x472f78` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x2f0368` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Caller                                                                         | Location                                                     |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x44d628` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x2f0e64` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |            % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `SerializeInternal(JsonWriter, object, Type)`                                                                | `Newtonsoft.Json.JsonSerializer`                             |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `DeserializeInternal(JsonReader, Type)`                                                                      | `Newtonsoft.Json.JsonSerializer`                             |

##### `0x4f2ce0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |            % | Samples | Caller     | Location                                                               |
| ------: | ----: | -----------: | ------: | ---------- | ---------------------------------------------------------------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `0x472f94` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `0x472c9c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x593ce0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Caller     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `0x58da8c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x3c2998` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |              % | Samples | Caller                                                                     | Location                                                               |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|  -50.0% |    -1 | 66.7% → 100.0% |   2 → 1 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `0x4127ec`                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `__pthread_mutex_lock` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change | Delta |            % | Samples | Caller     | Location                                                               |
| ------: | ----: | -----------: | ------: | ---------- | ---------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `0x5dfaec` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `0x2f9b20` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0xa2e04` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |      % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| -14.3% |    -2 | 100.0% | 14 → 12 | `0x5885e0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x2faeb8` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Caller     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `0x474ec4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5bd958` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |            % | Samples | Caller                                                                                                         | Location                                                     |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `System.Collections.IList.Add(object)`                                                                         | ``System.Collections.Generic.List`1[System.__Canon]``        |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x472fa4` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Caller     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `0x2f06f4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x2f03c4` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x2efbec` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Caller                                                | Location                                              |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------- | ----------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `System.Collections.ICollection.CopyTo(Array, int32)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `0x58ada8` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Caller     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `0x5b5194` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x2efa54` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x474e70` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |            % | Samples | Caller     | Location                                                               |
| ------: | ----: | -----------: | ------: | ---------- | ---------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `0x472c7c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `0x472f78` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x2f04a4` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5a11ac` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Caller     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `0x5910a4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x2f03d0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `FormatFloat(!!0, string, NumberFormatInfo)` (`System.Number`)

|  Change | Delta |             % | Samples | Caller                                              | Location                         |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | -------------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `WriteValue(float64)`                               | `Newtonsoft.Json.JsonTextWriter` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter`     |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

| Change | Delta |             % | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| -75.0% |    -3 | 28.6% → 10.0% |   4 → 1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| -10.0% |    -1 | 71.4% → 90.0% |  10 → 9 | `System.Collections.IList.Add(object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |

##### `Write(string)` (`System.IO.StringWriter`)

|  Change | Delta |            % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                          | `Newtonsoft.Json.JsonWriter`                                 |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `TryRun(!!0, int32, Number/NumberBuffer&)` (`System.Number+Grisu3`)

| Change | Delta |      % | Samples | Caller                                                                                 | Location        |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------- | --------------- |
| -25.0% |    -3 | 100.0% |  12 → 9 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number` |

##### ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` (`System.Number`)

| Change | Delta |              % | Samples | Caller                                                                                 | Location        |
| -----: | ----: | -------------: | ------: | -------------------------------------------------------------------------------------- | --------------- |
| -25.0% |    -4 | 100.0% → 92.3% | 16 → 12 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number` |
|    new |    +1 |    0.0% → 7.7% |   0 → 1 | `FormatFloat(!!0, string, NumberFormatInfo)`                                           | `System.Number` |

##### ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` (`System.Number`)

| Change | Delta |      % | Samples | Caller                                       | Location        |
| -----: | ----: | -----: | ------: | -------------------------------------------- | --------------- |
| -15.4% |    -2 | 100.0% | 13 → 11 | `FormatFloat(!!0, string, NumberFormatInfo)` | `System.Number` |

##### `DigitsToUInt64(uint8*, int32)` (`System.Number`)

|  Change | Delta |            % | Samples | Caller                                                                       | Location        |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------- | --------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `NumberToFloatingPointBits(Number/NumberBuffer&)`                            | `System.Number` |

##### `NumberToFloatingPointBits(Number/NumberBuffer&)` (`System.Number`)

| Change | Delta |      % | Samples | Caller                                                                       | Location        |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------- | --------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number` |

##### `GetType()` (`System.Object`)

| Change | Delta |             % | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| -37.5% |    -3 | 80.0% → 55.6% |   8 → 5 | `EnsureType(JsonReader, object, CultureInfo, JsonContract, Type)`                                              | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| -50.0% |    -1 | 20.0% → 11.1% |   2 → 1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|    new |    +1 |  0.0% → 11.1% |   0 → 1 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|    new |    +1 |  0.0% → 11.1% |   0 → 1 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|    new |    +1 |  0.0% → 11.1% |   0 → 1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Read(char[], int32, int32)` (`System.IO.StringReader`)

|  Change | Delta |             % | Samples | Caller                            | Location                         |
| ------: | ----: | ------------: | ------: | --------------------------------- | -------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ParseValue()`                    | `Newtonsoft.Json.JsonTextReader` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader`     |

##### `ChkCastInterface(void*, object)` (`System.Runtime.CompilerServices.CastHelpers`)

|  Change | Delta |            % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ToString()` (`System.Text.StringBuilder`)

|  Change | Delta |             % | Samples | Caller   | Location          |
| ------: | ----: | ------------: | ------: | -------- | ----------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Main()` | `Profile.Program` |

##### `get_Count()` (``System.Collections.Generic.List`1[System.__Canon]``)

|  Change | Delta |             % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `System.Collections.IList.get_IsFixedSize()` (``System.Collections.Generic.List`1[System.__Canon]``)

|  Change | Delta |             % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Equals(object)` (`System.Object`)

|  Change | Delta |             % | Samples | Caller                                                                                                           | Location                                                     |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `lambda_method3(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|  Change | Delta |            % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -3 | 60.0% → 0.0% |   3 → 0 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| removed |    -2 | 40.0% → 0.0% |   2 → 0 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |

##### `lambda_method7(Closure /* MT: 0xffff4418d308 */, object, object)` (`dynamicClass`)

|  Change | Delta |            % | Samples | Caller                                                                         | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `SetValue(object, object)`                                                     | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x50` (`/memfd:doublemapper`)

|  Change | Delta |            % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x14` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| -66.7% |    -2 | 60.0% → 50.0% |   3 → 1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| -50.0% |    -1 | 40.0% → 50.0% |   2 → 1 | `ParsePostValue(bool)`                                                                                       | `Newtonsoft.Json.JsonTextReader`                             |

##### ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=10.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` (`dynamicClass`)

|  Change | Delta |             % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `lambda_method5(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|  Change | Delta |             % | Samples | Caller             | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `GetValue(object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### `lambda_method4(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|  Change | Delta |            % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `lambda_method2(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|  Change | Delta |            % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |

##### `0xbc` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| +400.0% |    +4 |  3.7% → 20.0% |   1 → 5 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  -66.7% |    -2 |  11.1% → 4.0% |   3 → 1 | `Main()`                                                                                                     | `Profile.Program`                                            |
|     new |    +2 |   0.0% → 8.0% |   0 → 2 | `SetValue(object, object)`                                                                                   | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
| removed |    -1 |   3.7% → 0.0% |   1 → 0 | `Push(JsonContainerType)`                                                                                    | `Newtonsoft.Json.JsonReader`                                 |
|  -20.0% |    -1 | 18.5% → 16.0% |   5 → 4 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0xc0` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `lambda_method10(Closure /* MT: 0xffff4418d308 */, object, object)` (`dynamicClass`)

|  Change | Delta |            % | Samples | Caller                                                                         | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `SetValue(object, object)`                                                     | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x43a608` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5c9cf8` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5c9d00` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `lambda_method6(Closure /* MT: 0xffff4418d308 */, object, object)` (`dynamicClass`)

|  Change | Delta |            % | Samples | Caller                                                                         | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `SetValue(object, object)`                                                     | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |

##### `lambda_method9(Closure /* MT: 0xffff4418d308 */, object, object)` (`dynamicClass`)

|  Change | Delta |             % | Samples | Caller                     | Location                                                |
| ------: | ----: | ------------: | ------: | -------------------------- | ------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SetValue(object, object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### `lambda_method1(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|  Change | Delta |             % | Samples | Caller             | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GetValue(object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### `0x5ad7f4` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                                                                         | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `__arm64_sys_prlimit64` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller                       | Location  |
| ------: | ----: | ------------: | ------: | ---------------------------- | --------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `invoke_syscall.constprop.0` | `vmlinux` |

##### `__account_obj_stock` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller             | Location  |
| ------: | ----: | ------------: | ------: | ------------------ | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `refill_obj_stock` | `vmlinux` |

##### `call_rcu` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller                | Location  |
| ------: | ----: | ------------: | ------: | --------------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `security_inode_free` | `vmlinux` |

##### `__arm64_sys_mmap` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller       | Location  |
| ------: | ----: | ------------: | ------: | ------------ | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `do_el0_svc` | `vmlinux` |

##### `link_path_walk` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller        | Location  |
| ------: | ----: | ------------: | ------: | ------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `path_openat` | `vmlinux` |

##### `lookup_fast` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller        | Location  |
| ------: | ----: | ------------: | ------: | ------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `path_openat` | `vmlinux` |

##### `__arch_copy_to_user` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller          | Location  |
| ------: | ----: | ------------: | ------: | --------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `seq_read_iter` | `vmlinux` |

##### `set_root` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller         | Location  |
| ------: | ----: | ------------: | ------: | -------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `nd_jump_root` | `vmlinux` |

##### `kfree` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller   | Location  |
| ------: | ----: | ------------: | ------: | -------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `kvfree` | `vmlinux` |

##### `__mmap_region` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller        | Location  |
| ------: | ----: | ------------: | ------: | ------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `mmap_region` | `vmlinux` |

##### `putname` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller               | Location  |
| ------: | ----: | ------------: | ------: | -------------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__arm64_sys_openat` | `vmlinux` |

##### `number` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller      | Location  |
| ------: | ----: | ------------: | ------: | ----------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `vsnprintf` | `vmlinux` |

##### `dnotify_flush` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller              | Location  |
| ------: | ----: | ------------: | ------: | ------------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__arm64_sys_close` | `vmlinux` |

##### `__d_lookup_rcu` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller           | Location  |
| ------: | ----: | ------------: | ------: | ---------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `link_path_walk` | `vmlinux` |

##### `__call_rcu_common.constprop.0` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller     | Location  |
| ------: | ----: | ------------: | ------: | ---------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `call_rcu` | `vmlinux` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|   Change | Delta |           % |   Samples | Function                               | Location                                                               |
| -------: | ----: | ----------: | --------: | -------------------------------------- | ---------------------------------------------------------------------- |
|  +614.3% |   +43 | 0.4% → 2.5% |    7 → 50 | `ToString()`                           | `System.Text.StringBuilder`                                            |
| +4100.0% |   +41 | 0.1% → 2.1% |    1 → 42 | `CreateProfile.Node()`                 | `dynamicClass`                                                         |
|      new |   +33 | 0.0% → 1.7% |    0 → 33 | `GetValue(object)`                     | `Newtonsoft.Json.Serialization.DynamicValueProvider`                   |
|      new |   +26 | 0.0% → 1.3% |    0 → 26 | `SetValue(object, object)`             | `Newtonsoft.Json.Serialization.DynamicValueProvider`                   |
|   +56.8% |   +21 | 1.9% → 3.0% |   37 → 58 | `0x5befbc`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|   +57.1% |   +20 | 1.8% → 2.8% |   35 → 55 | `0x472914`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|   +20.0% |   +19 | 4.8% → 5.8% |  95 → 114 | `0x5b5194`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|   +18.2% |   +18 | 5.0% → 6.0% |  99 → 117 | `0x474fd0`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|   +16.8% |   +17 | 5.1% → 6.0% | 101 → 118 | `Read()`                               | `Newtonsoft.Json.JsonTextReader`                                       |
|   +51.6% |   +16 | 1.6% → 2.4% |   31 → 47 | `Memmove(uint8&, uint8&, native uint)` | `System.SpanHelpers`                                                   |
|   +47.1% |   +16 | 1.7% → 2.5% |   34 → 50 | `0x47311c`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|   +62.5% |   +15 | 1.2% → 2.0% |   24 → 39 | `0x58b034`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|   +18.5% |   +12 | 3.3% → 3.9% |   65 → 77 | `0x5bf174`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|   +92.3% |   +12 | 0.7% → 1.3% |   13 → 25 | `0x2f06ac`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|   +66.7% |   +12 | 0.9% → 1.5% |   18 → 30 | `0x5885e0`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|   +52.2% |   +12 | 1.2% → 1.8% |   23 → 35 | `0x5897cc`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +142.9% |   +10 | 0.4% → 0.9% |    7 → 17 | `0x12900`                              | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|   +47.6% |   +10 | 1.1% → 1.6% |   21 → 31 | `0x58952c`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|   +47.4% |    +9 | 1.0% → 1.4% |   19 → 28 | `0x2f9588`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +112.5% |    +9 | 0.4% → 0.9% |    8 → 17 | `0x3f4d34`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### Third-party

|  Change | Delta |           % |   Samples | Function                                                                                                         | Location                                                     |
| ------: | ----: | ----------: | --------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|     new |   +33 | 0.0% → 1.7% |    0 → 33 | `GetValue(object)`                                                                                               | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
|     new |   +26 | 0.0% → 1.3% |    0 → 26 | `SetValue(object, object)`                                                                                       | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
|  +16.8% |   +17 | 5.1% → 6.0% | 101 → 118 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
|  +21.2% |    +7 | 1.7% → 2.0% |   33 → 40 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +150.0% |    +6 | 0.2% → 0.5% |    4 → 10 | `WriteEnd(JsonToken)`                                                                                            | `Newtonsoft.Json.JsonTextWriter`                             |
|  +75.0% |    +6 | 0.4% → 0.7% |    8 → 14 | `SetToken(JsonToken, object, bool)`                                                                              | `Newtonsoft.Json.JsonReader`                                 |
|   +3.4% |    +5 | 7.5% → 7.7% | 147 → 152 | `ParseProperty()`                                                                                                | `Newtonsoft.Json.JsonTextReader`                             |
|  +16.7% |    +4 | 1.2% → 1.4% |   24 → 28 | `Push(JsonContainerType)`                                                                                        | `Newtonsoft.Json.JsonReader`                                 |
|     new |    +4 | 0.0% → 0.2% |     0 → 4 | `EnsureFloatFormat(float64, string, FloatFormatHandling, char, bool)`                                            | `Newtonsoft.Json.JsonConvert`                                |
| +300.0% |    +3 | 0.1% → 0.2% |     1 → 4 | `IsSeparator(char)`                                                                                              | `Newtonsoft.Json.JsonTextReader`                             |
|     new |    +3 | 0.0% → 0.2% |     0 → 3 | `WriteValueInternal(string, JsonToken)`                                                                          | `Newtonsoft.Json.JsonTextWriter`                             |
|  +40.0% |    +2 | 0.3% → 0.4% |     5 → 7 | `Get(int32)`                                                                                                     | `Newtonsoft.Json.Utilities.BoxedPrimitives`                  |
|  +18.2% |    +2 | 0.6% → 0.7% |   11 → 13 | `ReadNumberCharIntoBuffer(char, int32)`                                                                          | `Newtonsoft.Json.JsonTextReader`                             |
|  +66.7% |    +2 | 0.2% → 0.3% |     3 → 5 | `FinishReadQuotedStringValue(ReadType)`                                                                          | `Newtonsoft.Json.JsonTextReader`                             |
|   +3.0% |    +2 | 3.4% → 3.5% |   67 → 69 | `ParseValue()`                                                                                                   | `Newtonsoft.Json.JsonTextReader`                             |
|  +10.0% |    +2 | 1.0% → 1.1% |   20 → 22 | `WriteNull()`                                                                                                    | `Newtonsoft.Json.JsonTextWriter`                             |
|   +9.1% |    +2 | 1.1% → 1.2% |   22 → 24 | `ValidateEnd(JsonToken)`                                                                                         | `Newtonsoft.Json.JsonReader`                                 |
| +100.0% |    +2 | 0.1% → 0.2% |     2 → 4 | `MoveToContent()`                                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| +100.0% |    +1 |        0.1% |     1 → 2 | `.ctor()`                                                                                                        | `Newtonsoft.Json.JsonSerializer`                             |
| +100.0% |    +1 |        0.1% |     1 → 2 | `Get(float64)`                                                                                                   | `Newtonsoft.Json.Utilities.BoxedPrimitives`                  |

##### Native

|  Change | Delta |           % |  Samples | Function   | Location                                                               |
| ------: | ----: | ----------: | -------: | ---------- | ---------------------------------------------------------------------- |
|  +56.8% |   +21 | 1.9% → 3.0% |  37 → 58 | `0x5befbc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +57.1% |   +20 | 1.8% → 2.8% |  35 → 55 | `0x472914` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +20.0% |   +19 | 4.8% → 5.8% | 95 → 114 | `0x5b5194` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +18.2% |   +18 | 5.0% → 6.0% | 99 → 117 | `0x474fd0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +47.1% |   +16 | 1.7% → 2.5% |  34 → 50 | `0x47311c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +62.5% |   +15 | 1.2% → 2.0% |  24 → 39 | `0x58b034` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +18.5% |   +12 | 3.3% → 3.9% |  65 → 77 | `0x5bf174` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +92.3% |   +12 | 0.7% → 1.3% |  13 → 25 | `0x2f06ac` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +66.7% |   +12 | 0.9% → 1.5% |  18 → 30 | `0x5885e0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +52.2% |   +12 | 1.2% → 1.8% |  23 → 35 | `0x5897cc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +142.9% |   +10 | 0.4% → 0.9% |   7 → 17 | `0x12900`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|  +47.6% |   +10 | 1.1% → 1.6% |  21 → 31 | `0x58952c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +47.4% |    +9 | 1.0% → 1.4% |  19 → 28 | `0x2f9588` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +112.5% |    +9 | 0.4% → 0.9% |   8 → 17 | `0x3f4d34` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +88.9% |    +8 | 0.5% → 0.9% |   9 → 17 | `0x46e8b0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +88.9% |    +8 | 0.5% → 0.9% |   9 → 17 | `0x46e6d0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +33.3% |    +7 | 1.1% → 1.4% |  21 → 28 | `0x58c390` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +20.0% |    +7 | 1.8% → 2.1% |  35 → 42 | `0x472950` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +7 | 0.0% → 0.4% |    0 → 7 | `0xa2e00`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                 |
|  +27.3% |    +6 | 1.1% → 1.4% |  22 → 28 | `0x5987cc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### Standard library

|  Change | Delta |           % | Samples | Function                                                                       | Location                                                                |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| +614.3% |   +43 | 0.4% → 2.5% |  7 → 50 | `ToString()`                                                                   | `System.Text.StringBuilder`                                             |
|  +51.6% |   +16 | 1.6% → 2.4% | 31 → 47 | `Memmove(uint8&, uint8&, native uint)`                                         | `System.SpanHelpers`                                                    |
| +400.0% |    +4 | 0.1% → 0.3% |   1 → 5 | ``Ctor(ReadOnlySpan`1<char>)``                                                 | `System.String`                                                         |
|  +75.0% |    +3 | 0.2% → 0.4% |   4 → 7 | `AddWithResize(!0)`                                                            | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``     |
| +100.0% |    +3 | 0.2% → 0.3% |   3 → 6 | `Concat(string, string)`                                                       | `System.String`                                                         |
|  +75.0% |    +3 | 0.2% → 0.4% |   4 → 7 | `StelemRef(object[], native int, object)`                                      | `System.Runtime.CompilerServices.CastHelpers`                           |
|  +13.3% |    +2 | 0.8% → 0.9% | 15 → 17 | `Read(char[], int32, int32)`                                                   | `System.IO.StringReader`                                                |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `IndexOf(char, StringComparison)`                                              | `System.String`                                                         |
| +100.0% |    +1 |        0.1% |   1 → 2 | `GetEnumerator()`                                                              | `System.Array`                                                          |
|  +25.0% |    +1 | 0.2% → 0.3% |   4 → 5 | `IndexOf(!0[], !0, int32, int32)`                                              | ``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]`` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `GetFloatingPointMaxDigitsAndPrecision(char, int32&, NumberFormatInfo, bool&)` | `System.Number`                                                         |

##### JIT

|   Change | Delta |           % | Samples | Function                   | Location              |
| -------: | ----: | ----------: | ------: | -------------------------- | --------------------- |
| +4100.0% |   +41 | 0.1% → 2.1% |  1 → 42 | `CreateProfile.Node()`     | `dynamicClass`        |
|      new |    +4 | 0.0% → 0.2% |   0 → 4 | `GetTags(object)`          | `dynamicClass`        |
|      new |    +3 | 0.0% → 0.2% |   0 → 3 | `SetName(object, object)`  | `dynamicClass`        |
|      new |    +3 | 0.0% → 0.2% |   0 → 3 | `SetCount(object, object)` | `dynamicClass`        |
|      new |    +3 | 0.0% → 0.2% |   0 → 3 | `0x5b010c`                 | `/memfd:doublemapper` |
|      new |    +3 | 0.0% → 0.2% |   0 → 3 | `0xe098`                   | `/memfd:doublemapper` |
|   +15.4% |    +2 | 0.7% → 0.8% | 13 → 15 | `0x64`                     | `/memfd:doublemapper` |
|  +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `0x4c`                     | `/memfd:doublemapper` |
|      new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x43a5d8`                 | `/memfd:doublemapper` |
|      new |    +2 | 0.0% → 0.1% |   0 → 2 | `0xe178`                   | `/memfd:doublemapper` |
|      new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x40`                     | `/memfd:doublemapper` |
|      new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x43a5f0`                 | `/memfd:doublemapper` |
|      new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x5afff4`                 | `/memfd:doublemapper` |
|      new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x43a518`                 | `/memfd:doublemapper` |
|      new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x5b0100`                 | `/memfd:doublemapper` |
|      new |    +2 | 0.0% → 0.1% |   0 → 2 | `0xe170`                   | `/memfd:doublemapper` |
|      new |    +2 | 0.0% → 0.1% |   0 → 2 | `0x5affe8`                 | `/memfd:doublemapper` |
|      new |    +2 | 0.0% → 0.1% |   0 → 2 | `GetRatio(object)`         | `dynamicClass`        |
|      new |    +2 | 0.0% → 0.1% |   0 → 2 | `GetCount(object)`         | `dynamicClass`        |
|  +100.0% |    +1 |        0.1% |   1 → 2 | `0xe2548`                  | `/memfd:doublemapper` |

##### Kernel

|  Change | Delta |           % | Samples | Function                     | Location  |
| ------: | ----: | ----------: | ------: | ---------------------------- | --------- |
|  +57.1% |    +4 | 0.4% → 0.6% |  7 → 11 | `do_sys_openat2`             | `vmlinux` |
|  +42.9% |    +3 | 0.4% → 0.5% |  7 → 10 | `path_openat`                | `vmlinux` |
|  +42.9% |    +3 | 0.4% → 0.5% |  7 → 10 | `do_file_open`               | `vmlinux` |
|  +37.5% |    +3 | 0.4% → 0.6% |  8 → 11 | `__arm64_sys_openat`         | `vmlinux` |
| +100.0% |    +3 | 0.2% → 0.3% |   3 → 6 | `meminfo_proc_show`          | `vmlinux` |
|  +66.7% |    +2 | 0.2% → 0.3% |   3 → 5 | `do_dentry_open`             | `vmlinux` |
|   +8.7% |    +2 | 1.2% → 1.3% | 23 → 25 | `el0_svc`                    | `vmlinux` |
|   +8.7% |    +2 | 1.2% → 1.3% | 23 → 25 | `[selfowner] selfowner_init` | `vmlinux` |
|   +8.7% |    +2 | 1.2% → 1.3% | 23 → 25 | `el0t_64_sync`               | `vmlinux` |
|  +40.0% |    +2 | 0.3% → 0.4% |   5 → 7 | `seq_read_iter`              | `vmlinux` |
|  +40.0% |    +2 | 0.3% → 0.4% |   5 → 7 | `proc_reg_read_iter`         | `vmlinux` |
|  +40.0% |    +2 | 0.3% → 0.4% |   5 → 7 | `vfs_read`                   | `vmlinux` |
|  +40.0% |    +2 | 0.3% → 0.4% |   5 → 7 | `ksys_read`                  | `vmlinux` |
|  +40.0% |    +2 | 0.3% → 0.4% |   5 → 7 | `__arm64_sys_read`           | `vmlinux` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `vsnprintf`                  | `vmlinux` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `seq_printf`                 | `vmlinux` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `fput`                       | `vmlinux` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `init_file`                  | `vmlinux` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `alloc_empty_file`           | `vmlinux` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `__do_sys_newfstat`          | `vmlinux` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |       Samples | Function                                                                                                     | Location                                                               |
| ------: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
|  -11.3% |  -102 | 45.8% → 40.8% |     903 → 801 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|  -11.1% |   -89 | 40.8% → 36.5% |     805 → 716 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|   -7.5% |   -83 | 56.3% → 52.3% | 1,110 → 1,027 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|   -4.7% |   -55 | 59.7% → 57.2% | 1,178 → 1,123 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`    | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|   -3.5% |   -44 | 64.7% → 62.7% | 1,275 → 1,231 | `DeserializeInternal(JsonReader, Type)`                                                                      | `Newtonsoft.Json.JsonSerializer`                                       |
|   -3.3% |   -40 | 62.0% → 60.3% | 1,223 → 1,183 | `Deserialize(JsonReader, Type, bool)`                                                                        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| removed |   -37 |   1.9% → 0.0% |        37 → 0 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.ExpressionValueProvider`                |
|   -6.3% |   -28 | 22.5% → 21.2% |     443 → 415 | `ReadForType(JsonContract, bool)`                                                                            | `Newtonsoft.Json.JsonReader`                                           |
|   -1.4% |   -27 | 98.6% → 97.8% | 1,945 → 1,918 | `Main()`                                                                                                     | `Profile.Program`                                                      |
|  -43.9% |   -25 |   2.9% → 1.6% |       57 → 32 | `0x2f06f4`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|   -3.9% |   -24 | 31.4% → 30.3% |     619 → 595 | `SerializeInternal(JsonWriter, object, Type)`                                                                | `Newtonsoft.Json.JsonSerializer`                                       |
| removed |   -24 |   1.2% → 0.0% |        24 → 0 | `SetValue(object, object)`                                                                                   | `Newtonsoft.Json.Serialization.ExpressionValueProvider`                |
|  -54.8% |   -23 |   2.1% → 1.0% |       42 → 19 | `Ctor(char[], int32, int32)`                                                                                 | `System.String`                                                        |
|  -41.2% |   -21 |   2.6% → 1.5% |       51 → 30 | `ParseReadString(char, ReadType)`                                                                            | `Newtonsoft.Json.JsonTextReader`                                       |
|  -14.4% |   -21 |   7.4% → 6.4% |     146 → 125 | `ReadStringValue(ReadType)`                                                                                  | `Newtonsoft.Json.JsonTextReader`                                       |
|  -13.4% |   -20 |   7.6% → 6.6% |     149 → 129 | `ReadNumberValue(ReadType)`                                                                                  | `Newtonsoft.Json.JsonTextReader`                                       |
|   -8.7% |   -17 |   9.9% → 9.1% |     195 → 178 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                          | `Newtonsoft.Json.JsonWriter`                                           |
|  -27.1% |   -16 |   3.0% → 2.2% |       59 → 43 | `0x472f78`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|   -2.5% |   -15 | 29.9% → 29.3% |     590 → 575 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
|   -2.2% |   -13 | 30.6% → 30.1% |     604 → 591 | `Serialize(JsonWriter, object, Type)`                                                                        | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |

##### Third-party

|  Change | Delta |             % |       Samples | Function                                                                                                         | Location                                                     |
| ------: | ----: | ------------: | ------------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -11.3% |  -102 | 45.8% → 40.8% |     903 → 801 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -11.1% |   -89 | 40.8% → 36.5% |     805 → 716 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   -7.5% |   -83 | 56.3% → 52.3% | 1,110 → 1,027 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   -4.7% |   -55 | 59.7% → 57.2% | 1,178 → 1,123 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   -3.5% |   -44 | 64.7% → 62.7% | 1,275 → 1,231 | `DeserializeInternal(JsonReader, Type)`                                                                          | `Newtonsoft.Json.JsonSerializer`                             |
|   -3.3% |   -40 | 62.0% → 60.3% | 1,223 → 1,183 | `Deserialize(JsonReader, Type, bool)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |   -37 |   1.9% → 0.0% |        37 → 0 | `GetValue(object)`                                                                                               | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
|   -6.3% |   -28 | 22.5% → 21.2% |     443 → 415 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|   -3.9% |   -24 | 31.4% → 30.3% |     619 → 595 | `SerializeInternal(JsonWriter, object, Type)`                                                                    | `Newtonsoft.Json.JsonSerializer`                             |
| removed |   -24 |   1.2% → 0.0% |        24 → 0 | `SetValue(object, object)`                                                                                       | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
|  -41.2% |   -21 |   2.6% → 1.5% |       51 → 30 | `ParseReadString(char, ReadType)`                                                                                | `Newtonsoft.Json.JsonTextReader`                             |
|  -14.4% |   -21 |   7.4% → 6.4% |     146 → 125 | `ReadStringValue(ReadType)`                                                                                      | `Newtonsoft.Json.JsonTextReader`                             |
|  -13.4% |   -20 |   7.6% → 6.6% |     149 → 129 | `ReadNumberValue(ReadType)`                                                                                      | `Newtonsoft.Json.JsonTextReader`                             |
|   -8.7% |   -17 |   9.9% → 9.1% |     195 → 178 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                              | `Newtonsoft.Json.JsonWriter`                                 |
|   -2.5% |   -15 | 29.9% → 29.3% |     590 → 575 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|   -2.2% |   -13 | 30.6% → 30.1% |     604 → 591 | `Serialize(JsonWriter, object, Type)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  -30.0% |   -12 |   2.0% → 1.4% |       40 → 28 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|   -2.3% |   -10 | 21.8% → 21.4% |     430 → 420 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  -13.3% |   -10 |   3.8% → 3.3% |       75 → 65 | `WriteValue(float64)`                                                                                            | `Newtonsoft.Json.JsonTextWriter`                             |
|  -42.9% |    -9 |   1.1% → 0.6% |       21 → 12 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### Native

|  Change | Delta |           % |       Samples | Function                   | Location                                                                  |
| ------: | ----: | ----------: | ------------: | -------------------------- | ------------------------------------------------------------------------- |
|  -43.9% |   -25 | 2.9% → 1.6% |       57 → 32 | `0x2f06f4`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
|  -27.1% |   -16 | 3.0% → 2.2% |       59 → 43 | `0x472f78`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `0x5be2bc`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `0x438354`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `0x32e5d4`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `0x32e930`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `0x3549dc`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `coreclr_execute_assembly` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `0x2b948`                  | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `corehost_main`            | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `0x2026c`                  | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`                        |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `0x1f198`                  | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`                        |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `hostfxr_main_startupinfo` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`                        |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `0x6c4c`                   | `/usr/share/dotnet/dotnet`                                                |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `0x6f08`                   | `/usr/share/dotnet/dotnet`                                                |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `0x284c4`                  | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                    |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `__libc_start_main`        | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                    |
|   -0.6% |   -11 |       99.2% | 1,957 → 1,946 | `0x607c`                   | `/usr/share/dotnet/dotnet`                                                |
|  -17.1% |    -6 | 1.8% → 1.5% |       35 → 29 | `0x598ce0`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| removed |    -4 | 0.2% → 0.0% |         4 → 0 | `0x4147f0`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |

##### Standard library

|  Change | Delta |           % | Samples | Function                                                                                          | Location                                              |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
|  -54.8% |   -23 | 2.1% → 1.0% | 42 → 19 | `Ctor(char[], int32, int32)`                                                                      | `System.String`                                       |
|  -22.0% |    -9 | 2.1% → 1.6% | 41 → 32 | `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)`               | `System.Number`                                       |
|  -19.5% |    -8 | 2.1% → 1.7% | 41 → 33 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)``            | `System.Number`                                       |
|  -11.1% |    -6 | 2.7% → 2.4% | 54 → 48 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)``                      | `System.Number`                                       |
|   -9.8% |    -5 | 2.6% → 2.3% | 51 → 46 | `FormatFloat(!!0, string, NumberFormatInfo)`                                                      | `System.Number`                                       |
|  -83.3% |    -5 | 0.3% → 0.1% |   6 → 1 | `Write(string)`                                                                                   | `System.IO.StringWriter`                              |
|   -9.8% |    -4 | 2.1% → 1.9% | 41 → 37 | `System.Collections.IList.Add(object)`                                                            | ``System.Collections.Generic.List`1[System.__Canon]`` |
|  -25.0% |    -3 | 0.6% → 0.5% |  12 → 9 | `TryRun(!!0, int32, Number/NumberBuffer&)`                                                        | `System.Number+Grisu3`                                |
|  -18.8% |    -3 | 0.8% → 0.7% | 16 → 13 | ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` | `System.Number`                                       |
|  -75.0% |    -3 | 0.2% → 0.1% |   4 → 1 | `NumberToFloatingPointBits(Number/NumberBuffer&)`                                                 | `System.Number`                                       |
|  -12.5% |    -2 | 0.8% → 0.7% | 16 → 14 | `AddWithResize(!0)`                                                                               | ``System.Collections.Generic.List`1[System.__Canon]`` |
|  -14.3% |    -2 | 0.7% → 0.6% | 14 → 12 | `System.Collections.ICollection.CopyTo(Array, int32)`                                             | ``System.Collections.Generic.List`1[System.__Canon]`` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `DigitsToUInt64(uint8*, int32)`                                                                   | `System.Number`                                       |
|  -10.0% |    -1 |        0.5% |  10 → 9 | `GetType()`                                                                                       | `System.Object`                                       |
|  -33.3% |    -1 | 0.2% → 0.1% |   3 → 2 | `ChkCastInterface(void*, object)`                                                                 | `System.Runtime.CompilerServices.CastHelpers`         |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `get_Count()`                                                                                     | ``System.Collections.Generic.List`1[System.__Canon]`` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `System.Collections.IList.get_IsFixedSize()`                                                      | ``System.Collections.Generic.List`1[System.__Canon]`` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Equals(object)`                                                                                  | `System.Object`                                       |

##### JIT

|  Change | Delta |           % | Samples | Function                                                                                                                                                   | Location              |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
|  -34.5% |   -10 | 1.5% → 1.0% | 29 → 19 | `0x3c`                                                                                                                                                     | `/memfd:doublemapper` |
| removed |    -7 | 0.4% → 0.0% |   7 → 0 | `0x5ad7e8`                                                                                                                                                 | `/memfd:doublemapper` |
| removed |    -6 | 0.3% → 0.0% |   6 → 0 | `lambda_method3(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
| removed |    -6 | 0.3% → 0.0% |   6 → 0 | `lambda_method2(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=10.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass`        |
| removed |    -4 | 0.2% → 0.0% |   4 → 0 | `lambda_method7(Closure /* MT: 0xffff4418d308 */, object, object)`                                                                                         | `dynamicClass`        |
|  -75.0% |    -3 | 0.2% → 0.1% |   4 → 1 | `0x50`                                                                                                                                                     | `/memfd:doublemapper` |
|  -60.0% |    -3 | 0.3% → 0.1% |   5 → 2 | `0x14`                                                                                                                                                     | `/memfd:doublemapper` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `lambda_method5(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `lambda_method4(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
|   -7.4% |    -2 | 1.4% → 1.3% | 27 → 25 | `0xbc`                                                                                                                                                     | `/memfd:doublemapper` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0xc0`                                                                                                                                                     | `/memfd:doublemapper` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `lambda_method10(Closure /* MT: 0xffff4418d308 */, object, object)`                                                                                        | `dynamicClass`        |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x43a608`                                                                                                                                                 | `/memfd:doublemapper` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x5c9cf8`                                                                                                                                                 | `/memfd:doublemapper` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `0x5c9d00`                                                                                                                                                 | `/memfd:doublemapper` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `lambda_method6(Closure /* MT: 0xffff4418d308 */, object, object)`                                                                                         | `dynamicClass`        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `lambda_method9(Closure /* MT: 0xffff4418d308 */, object, object)`                                                                                         | `dynamicClass`        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `lambda_method1(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `0x5ad7f4`                                                                                                                                                 | `/memfd:doublemapper` |

##### Kernel

|  Change | Delta |           % | Samples | Function                       | Location  |
| ------: | ----: | ----------: | ------: | ------------------------------ | --------- |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `__arm64_sys_close`            | `vmlinux` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `__memcg_slab_post_alloc_hook` | `vmlinux` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `call_rcu`                     | `vmlinux` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `__fput`                       | `vmlinux` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `fput_close_sync`              | `vmlinux` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `__arm64_sys_mmap`             | `vmlinux` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `link_path_walk`               | `vmlinux` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `__arm64_sys_prlimit64`        | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `__account_obj_stock`          | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `refill_obj_stock`             | `vmlinux` |
|  -50.0% |    -1 |        0.1% |   2 → 1 | `obj_cgroup_charge_account`    | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `__kvmalloc_node_noprof`       | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `security_inode_free`          | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `__destroy_inode`              | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `destroy_inode`                | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `evict`                        | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `iput.part.0`                  | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `iput`                         | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `dentry_unlink_inode`          | `vmlinux` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `__dentry_kill`                | `vmlinux` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ToString()` (`System.Text.StringBuilder`)

|  Change | Delta |      % | Samples | Caller   | Location          |
| ------: | ----: | -----: | ------: | -------- | ----------------- |
| +614.3% |   +43 | 100.0% |  7 → 50 | `Main()` | `Profile.Program` |

##### `CreateProfile.Node()` (`dynamicClass`)

|   Change | Delta |      % | Samples | Caller                                                                                                    | Location                                                     |
| -------: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +4100.0% |   +41 | 100.0% |  1 → 42 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `GetValue(object)` (`Newtonsoft.Json.Serialization.DynamicValueProvider`)

| Change | Delta |            % | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ----: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new |   +27 | 0.0% → 81.8% |  0 → 27 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|    new |    +5 | 0.0% → 15.2% |   0 → 5 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|    new |    +1 |  0.0% → 3.0% |   0 → 1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SetValue(object, object)` (`Newtonsoft.Json.Serialization.DynamicValueProvider`)

| Change | Delta |            % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new |   +25 | 0.0% → 96.2% |  0 → 25 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|    new |    +1 |  0.0% → 3.8% |   0 → 1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5befbc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|   Change | Delta |             % | Samples | Caller                                                     | Location                         |
| -------: | ----: | ------------: | ------: | ---------------------------------------------------------- | -------------------------------- |
| +4100.0% |   +41 |  2.7% → 72.4% |  1 → 42 | `CreateProfile.Node()`                                     | `dynamicClass`                   |
|   -52.6% |   -10 | 51.4% → 15.5% |  19 → 9 | `Main()`                                                   | `Profile.Program`                |
|   -81.8% |    -9 |  29.7% → 3.4% |  11 → 2 | `SerializeInternal(JsonWriter, object, Type)`              | `Newtonsoft.Json.JsonSerializer` |
|  removed |    -3 |   8.1% → 0.0% |   3 → 0 | `lambda_method2(Closure /* MT: 0xffff4418d308 */, object)` | `dynamicClass`                   |
|  removed |    -1 |   2.7% → 0.0% |   1 → 0 | `lambda_method3(Closure /* MT: 0xffff4418d308 */, object)` | `dynamicClass`                   |

##### `0x472914` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +57.1% |   +20 | 100.0% | 35 → 55 | `0x5befbc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5b5194` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % |  Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | -------: | ---------- | ---------------------------------------------------------------------- |
| +20.0% |   +19 | 100.0% | 95 → 114 | `0x474fd0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x474fd0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |             % | Samples | Caller     | Location                                                               |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
| +63.3% |   +19 | 30.3% → 41.9% | 30 → 49 | `0x47311c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| -25.6% |   -10 | 39.4% → 24.8% | 39 → 29 | `0x472f78` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +30.0% |    +9 | 30.3% → 33.3% | 30 → 39 | `0x472c7c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

| Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +79.2% |   +19 | 23.8% → 36.4% | 24 → 43 | `ReadForType(JsonContract, bool)`                                                                         | `Newtonsoft.Json.JsonReader`                                 |
| -10.3% |    -6 | 57.4% → 44.1% | 58 → 52 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +31.3% |    +5 | 15.8% → 17.8% | 16 → 21 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| -33.3% |    -1 |   3.0% → 1.7% |   3 → 2 | `Deserialize(JsonReader, Type, bool)`                                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Memmove(uint8&, uint8&, native uint)` (`System.SpanHelpers`)

|  Change | Delta |             % | Samples | Caller                                                                                                                      | Location                                                     |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +266.7% |    +8 |  9.7% → 23.4% |  3 → 11 | `ToString()`                                                                                                                | `System.Text.StringBuilder`                                  |
| +150.0% |    +3 |  6.5% → 10.6% |   2 → 5 | `Ctor(char[], int32, int32)`                                                                                                | `System.String`                                              |
|  +23.1% |    +3 | 41.9% → 34.0% | 13 → 16 | `Read(char[], int32, int32)`                                                                                                | `System.IO.StringReader`                                     |
|  +50.0% |    +2 | 12.9% → 12.8% |   4 → 6 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`                | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  -20.0% |    -1 |  16.1% → 8.5% |   5 → 4 | ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |

##### `0x47311c` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +47.1% |   +16 | 100.0% | 34 → 50 | `0x472914` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x58b034` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +62.5% |   +15 | 100.0% | 24 → 39 | `0x5b5194` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5bf174` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|   Change | Delta |             % | Samples | Caller                                              | Location                         |
| -------: | ----: | ------------: | ------: | --------------------------------------------------- | -------------------------------- |
| +1200.0% |   +36 |  4.6% → 50.6% |  3 → 39 | `ToString()`                                        | `System.Text.StringBuilder`      |
|   -87.5% |   -28 |  49.2% → 5.2% |  32 → 4 | `Ctor(char[], int32, int32)`                        | `System.String`                  |
|   -90.0% |    -9 |  15.4% → 1.3% |  10 → 1 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter`     |
|   +88.9% |    +8 | 13.8% → 22.1% |  9 → 17 | `Read()`                                            | `Newtonsoft.Json.JsonTextReader` |
|  +166.7% |    +5 |  4.6% → 10.4% |   3 → 8 | `AppendWithExpansion(char&, int32)`                 | `System.Text.StringBuilder`      |

##### `0x2f06ac` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +92.3% |   +12 | 100.0% | 13 → 25 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5885e0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +66.7% |   +12 | 100.0% | 18 → 30 | `0x58952c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5897cc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +52.2% |   +12 | 100.0% | 23 → 35 | `0x58b034` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x12900` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|  Change | Delta |             % | Samples | Caller                                                                                                       | Location                                                               |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
|     new |    +5 |  0.0% → 29.4% |   0 → 5 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.DynamicValueProvider`                   |
|     new |    +4 |  0.0% → 23.5% |   0 → 4 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| +200.0% |    +2 | 14.3% → 17.6% |   1 → 3 | `0x5be2bc`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 |  0.0% → 11.8% |   0 → 2 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `0x5bf174`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x58952c` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +47.6% |   +10 | 100.0% | 21 → 31 | `0x5897cc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x2f9588` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +47.4% |    +9 | 100.0% | 19 → 28 | `0x58c390` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x3f4d34` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |      % | Samples | Caller     | Location                                                               |
| ------: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +112.5% |    +9 | 100.0% |  8 → 17 | `0x46e8b0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|  Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +28.6% |    +4 | 42.4% → 45.0% | 14 → 18 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -12.5% |    -2 | 48.5% → 35.0% | 16 → 14 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|     new |    +2 |   0.0% → 5.0% |   0 → 2 | `Deserialize(JsonReader, Type, bool)`                                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +50.0% |    +1 |   6.1% → 7.5% |   2 → 3 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +100.0% |    +1 |   3.0% → 5.0% |   1 → 2 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `WriteEnd(JsonToken)` (`Newtonsoft.Json.JsonTextWriter`)

|  Change | Delta |             % | Samples | Caller                                                                                                         | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +500.0% |    +5 | 25.0% → 60.0% |   1 → 6 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +33.3% |    +1 | 75.0% → 40.0% |   3 → 4 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SetToken(JsonToken, object, bool)` (`Newtonsoft.Json.JsonReader`)

|  Change | Delta |             % | Samples | Caller                                   | Location                         |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | -------------------------------- |
| +400.0% |    +4 | 12.5% → 35.7% |   1 → 5 | `ParseValue()`                           | `Newtonsoft.Json.JsonTextReader` |
|  +16.7% |    +1 | 75.0% → 50.0% |   6 → 7 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |
| +100.0% |    +1 | 12.5% → 14.3% |   1 → 2 | `ParsePostValue(bool)`                   | `Newtonsoft.Json.JsonTextReader` |

##### `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`)

| Change | Delta |             % |  Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | ------------: | -------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +10.1% |   +10 | 67.3% → 71.7% | 99 → 109 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| -10.4% |    -5 | 32.7% → 28.3% |  48 → 43 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Push(JsonContainerType)` (`Newtonsoft.Json.JsonReader`)

| Change | Delta |              % | Samples | Caller                            | Location                         |
| -----: | ----: | -------------: | ------: | --------------------------------- | -------------------------------- |
| +12.5% |    +3 | 100.0% → 96.4% | 24 → 27 | `ParseValue()`                    | `Newtonsoft.Json.JsonTextReader` |
|    new |    +1 |    0.0% → 3.6% |   0 → 1 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader`     |

##### `EnsureFloatFormat(float64, string, FloatFormatHandling, char, bool)` (`Newtonsoft.Json.JsonConvert`)

| Change | Delta |            % | Samples | Caller                                              | Location                         |
| -----: | ----: | -----------: | ------: | --------------------------------------------------- | -------------------------------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter`     |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `WriteValue(float64)`                               | `Newtonsoft.Json.JsonTextWriter` |

##### `IsSeparator(char)` (`Newtonsoft.Json.JsonTextReader`)

|  Change | Delta |      % | Samples | Caller                                    | Location                         |
| ------: | ----: | -----: | ------: | ----------------------------------------- | -------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `MatchValueWithTrailingSeparator(string)` | `Newtonsoft.Json.JsonTextReader` |

##### `WriteValueInternal(string, JsonToken)` (`Newtonsoft.Json.JsonTextWriter`)

| Change | Delta |             % | Samples | Caller                                              | Location                     |
| -----: | ----: | ------------: | ------: | --------------------------------------------------- | ---------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter` |

##### `Get(int32)` (`Newtonsoft.Json.Utilities.BoxedPrimitives`)

| Change | Delta |      % | Samples | Caller                                   | Location                         |
| -----: | ----: | -----: | ------: | ---------------------------------------- | -------------------------------- |
| +40.0% |    +2 | 100.0% |   5 → 7 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadNumberCharIntoBuffer(char, int32)` (`Newtonsoft.Json.JsonTextReader`)

| Change | Delta |             % | Samples | Caller                      | Location                         |
| -----: | ----: | ------------: | ------: | --------------------------- | -------------------------------- |
| +22.2% |    +2 | 81.8% → 84.6% |  9 → 11 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `FinishReadQuotedStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|  Change | Delta |              % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +150.0% |    +3 | 66.7% → 100.0% |   2 → 5 | `ReadForType(JsonContract, bool)`                                          | `Newtonsoft.Json.JsonReader`                                 |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ParseValue()` (`Newtonsoft.Json.JsonTextReader`)

|  Change | Delta |             % | Samples | Caller                                                                         | Location                                                     |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|   +3.0% |    +2 | 98.5% → 98.6% | 66 → 68 | `ReadForType(JsonContract, bool)`                                              | `Newtonsoft.Json.JsonReader`                                 |
| removed |    -1 |   1.5% → 0.0% |   1 → 0 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|     new |    +1 |   0.0% → 1.4% |   0 → 1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `WriteNull()` (`Newtonsoft.Json.JsonTextWriter`)

| Change | Delta |      % | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| +10.0% |    +2 | 100.0% | 20 → 22 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ValidateEnd(JsonToken)` (`Newtonsoft.Json.JsonReader`)

| Change | Delta |              % | Samples | Caller                      | Location                         |
| -----: | ----: | -------------: | ------: | --------------------------- | -------------------------------- |
|  +4.5% |    +1 | 100.0% → 95.8% | 22 → 23 | `ParsePostValue(bool)`      | `Newtonsoft.Json.JsonTextReader` |
|    new |    +1 |    0.0% → 4.2% |   0 → 1 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `MoveToContent()` (`Newtonsoft.Json.JsonReader`)

|  Change | Delta |      % | Samples | Caller                            | Location                     |
| ------: | ----: | -----: | ------: | --------------------------------- | ---------------------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `.ctor()` (`Newtonsoft.Json.JsonSerializer`)

|  Change | Delta |      % | Samples | Caller   | Location          |
| ------: | ----: | -----: | ------: | -------- | ----------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `Main()` | `Profile.Program` |

##### `Get(float64)` (`Newtonsoft.Json.Utilities.BoxedPrimitives`)

|  Change | Delta |      % | Samples | Caller                                   | Location                         |
| ------: | ----: | -----: | ------: | ---------------------------------------- | -------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `0x46e8b0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +88.9% |    +8 | 100.0% |  9 → 17 | `0x46e6d0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x46e6d0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Caller     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  +62.5% |    +5 | 88.9% → 76.5% |  8 → 13 | `0x590b74` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +300.0% |    +3 | 11.1% → 23.5% |   1 → 4 | `0x5a6438` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x58c390` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +33.3% |    +7 | 100.0% | 21 → 28 | `0x5987cc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x472950` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +20.0% |    +7 | 100.0% | 35 → 42 | `0x5bf174` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0xa2e00` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |             % | Samples | Caller     | Location                                                               |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|    new |    +7 | 0.0% → 100.0% |   0 → 7 | `0x5885e0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5987cc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +27.3% |    +6 | 100.0% | 22 → 28 | `0x588ddc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### ``Ctor(ReadOnlySpan`1<char>)`` (`System.String`)

|  Change | Delta |      % | Samples | Caller                                       | Location        |
| ------: | ----: | -----: | ------: | -------------------------------------------- | --------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `FormatFloat(!!0, string, NumberFormatInfo)` | `System.Number` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|  Change | Delta |             % | Samples | Caller                    | Location                     |
| ------: | ----: | ------------: | ------: | ------------------------- | ---------------------------- |
| +100.0% |    +3 | 75.0% → 85.7% |   3 → 6 | `Push(JsonContainerType)` | `Newtonsoft.Json.JsonReader` |

##### `Concat(string, string)` (`System.String`)

| Change | Delta |              % | Samples | Caller                                              | Location                         |
| -----: | ----: | -------------: | ------: | --------------------------------------------------- | -------------------------------- |
| +66.7% |    +2 | 100.0% → 83.3% |   3 → 5 | `WriteValue(float64)`                               | `Newtonsoft.Json.JsonTextWriter` |
|    new |    +1 |   0.0% → 16.7% |   0 → 1 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter`     |

##### `StelemRef(object[], native int, object)` (`System.Runtime.CompilerServices.CastHelpers`)

|  Change | Delta |             % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| +300.0% |    +3 | 25.0% → 57.1% |   1 → 4 | `AddWithResize(!0)`                                                                                          | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  -50.0% |    -1 | 50.0% → 14.3% |   2 → 1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +100.0% |    +1 | 25.0% → 28.6% |   1 → 2 | `System.Collections.IList.Add(object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |

##### `Read(char[], int32, int32)` (`System.IO.StringReader`)

| Change | Delta |              % | Samples | Caller                            | Location                         |
| -----: | ----: | -------------: | ------: | --------------------------------- | -------------------------------- |
|  +6.7% |    +1 | 100.0% → 94.1% | 15 → 16 | `ParseValue()`                    | `Newtonsoft.Json.JsonTextReader` |
|    new |    +1 |    0.0% → 5.9% |   0 → 1 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader`     |

##### `IndexOf(char, StringComparison)` (`System.String`)

| Change | Delta |             % | Samples | Caller                | Location                         |
| -----: | ----: | ------------: | ------: | --------------------- | -------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `WriteValue(float64)` | `Newtonsoft.Json.JsonTextWriter` |

##### `GetEnumerator()` (`System.Array`)

| Change | Delta |            % | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `IndexOf(!0[], !0, int32, int32)` (``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]``)

| Change | Delta |            % | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ----: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `GetFloatingPointMaxDigitsAndPrecision(char, int32&, NumberFormatInfo, bool&)` (`System.Number`)

| Change | Delta |             % | Samples | Caller                                                                                 | Location        |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------- | --------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number` |

##### `GetTags(object)` (`dynamicClass`)

| Change | Delta |             % | Samples | Caller             | Location                                             |
| -----: | ----: | ------------: | ------: | ------------------ | ---------------------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `GetValue(object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `SetName(object, object)` (`dynamicClass`)

| Change | Delta |            % | Samples | Caller                                                                         | Location                                                     |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `SetValue(object, object)`                                                     | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SetCount(object, object)` (`dynamicClass`)

| Change | Delta |             % | Samples | Caller                     | Location                                             |
| -----: | ----: | ------------: | ------: | -------------------------- | ---------------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `SetValue(object, object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `0x5b010c` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0xe098` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                         | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x64` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                   | Location                                                |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ------------------------------------------------------- |
| removed |    -2 |  15.4% → 0.0% |   2 → 0 | `ParseValue()`                           | `Newtonsoft.Json.JsonTextReader`                        |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `SetValue(object, object)`               | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |
|  +50.0% |    +1 | 15.4% → 20.0% |   2 → 3 | `ReadNumberValue(ReadType)`              | `Newtonsoft.Json.JsonTextReader`                        |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader`                        |
| +100.0% |    +1 |  7.7% → 13.3% |   1 → 2 | `System.Collections.IList.Add(object)`   | ``System.Collections.Generic.List`1[System.__Canon]``   |

##### `0x4c` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                | Location                                                     |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ReadNumberValue(ReadType)`                           | `Newtonsoft.Json.JsonTextReader`                             |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `ParseProperty()`                                     | `Newtonsoft.Json.JsonTextReader`                             |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `Serialize(JsonWriter, object, Type)`                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `CreateNewList(JsonReader, JsonArrayContract, bool&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x43a5d8` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                         | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0xe178` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                         | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x40` (`/memfd:doublemapper`)

| Change | Delta |            % | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ParsePostValue(bool)`                                                                                       | `Newtonsoft.Json.JsonTextReader`                             |

##### `0x43a5f0` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                         | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5afff4` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Serialize(JsonWriter, object, Type)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x43a518` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Deserialize(JsonReader, Type, bool)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5b0100` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0xe170` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x5affe8` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `GetRatio(object)` (`dynamicClass`)

| Change | Delta |             % | Samples | Caller             | Location                                             |
| -----: | ----: | ------------: | ------: | ------------------ | ---------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `GetValue(object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `GetCount(object)` (`dynamicClass`)

| Change | Delta |             % | Samples | Caller             | Location                                             |
| -----: | ----: | ------------: | ------: | ------------------ | ---------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `GetValue(object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `0xe2548` (`/memfd:doublemapper`)

|  Change | Delta |      % | Samples | Caller                      | Location                         |
| ------: | ----: | -----: | ------: | --------------------------- | -------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `do_sys_openat2` (`vmlinux`)

| Change | Delta |      % | Samples | Caller               | Location  |
| -----: | ----: | -----: | ------: | -------------------- | --------- |
| +57.1% |    +4 | 100.0% |  7 → 11 | `__arm64_sys_openat` | `vmlinux` |

##### `path_openat` (`vmlinux`)

| Change | Delta |      % | Samples | Caller         | Location  |
| -----: | ----: | -----: | ------: | -------------- | --------- |
| +42.9% |    +3 | 100.0% |  7 → 10 | `do_file_open` | `vmlinux` |

##### `do_file_open` (`vmlinux`)

| Change | Delta |      % | Samples | Caller           | Location  |
| -----: | ----: | -----: | ------: | ---------------- | --------- |
| +42.9% |    +3 | 100.0% |  7 → 10 | `do_sys_openat2` | `vmlinux` |

##### `__arm64_sys_openat` (`vmlinux`)

| Change | Delta |      % | Samples | Caller                       | Location  |
| -----: | ----: | -----: | ------: | ---------------------------- | --------- |
| +37.5% |    +3 | 100.0% |  8 → 11 | `invoke_syscall.constprop.0` | `vmlinux` |

##### `meminfo_proc_show` (`vmlinux`)

|  Change | Delta |      % | Samples | Caller          | Location  |
| ------: | ----: | -----: | ------: | --------------- | --------- |
| +100.0% |    +3 | 100.0% |   3 → 6 | `seq_read_iter` | `vmlinux` |

##### `do_dentry_open` (`vmlinux`)

| Change | Delta |              % | Samples | Caller        | Location  |
| -----: | ----: | -------------: | ------: | ------------- | --------- |
| +33.3% |    +1 | 100.0% → 80.0% |   3 → 4 | `vfs_open`    | `vmlinux` |
|    new |    +1 |   0.0% → 20.0% |   0 → 1 | `path_openat` | `vmlinux` |

##### `el0_svc` (`vmlinux`)

| Change | Delta |      % | Samples | Caller                       | Location  |
| -----: | ----: | -----: | ------: | ---------------------------- | --------- |
|  +8.7% |    +2 | 100.0% | 23 → 25 | `[selfowner] selfowner_init` | `vmlinux` |

##### `[selfowner] selfowner_init` (`vmlinux`)

| Change | Delta |      % | Samples | Caller         | Location  |
| -----: | ----: | -----: | ------: | -------------- | --------- |
|  +8.7% |    +2 | 100.0% | 23 → 25 | `el0t_64_sync` | `vmlinux` |

##### `el0t_64_sync` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller             | Location                               |
| ------: | ----: | ------------: | ------: | ------------------ | -------------------------------------- |
|  +37.5% |    +3 | 34.8% → 44.0% |  8 → 11 | `__open`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  +40.0% |    +2 | 21.7% → 28.0% |   5 → 7 | `__read`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| removed |    -2 |   8.7% → 0.0% |   2 → 0 | `mmap`             | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| removed |    -2 |   8.7% → 0.0% |   2 → 0 | `__close_nocancel` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| removed |    -2 |   8.7% → 0.0% |   2 → 0 | `__getrlimit`      | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `seq_read_iter` (`vmlinux`)

| Change | Delta |      % | Samples | Caller               | Location  |
| -----: | ----: | -----: | ------: | -------------------- | --------- |
| +40.0% |    +2 | 100.0% |   5 → 7 | `proc_reg_read_iter` | `vmlinux` |

##### `proc_reg_read_iter` (`vmlinux`)

| Change | Delta |      % | Samples | Caller     | Location  |
| -----: | ----: | -----: | ------: | ---------- | --------- |
| +40.0% |    +2 | 100.0% |   5 → 7 | `vfs_read` | `vmlinux` |

##### `vfs_read` (`vmlinux`)

| Change | Delta |      % | Samples | Caller      | Location  |
| -----: | ----: | -----: | ------: | ----------- | --------- |
| +40.0% |    +2 | 100.0% |   5 → 7 | `ksys_read` | `vmlinux` |

##### `ksys_read` (`vmlinux`)

| Change | Delta |      % | Samples | Caller             | Location  |
| -----: | ----: | -----: | ------: | ------------------ | --------- |
| +40.0% |    +2 | 100.0% |   5 → 7 | `__arm64_sys_read` | `vmlinux` |

##### `__arm64_sys_read` (`vmlinux`)

| Change | Delta |      % | Samples | Caller                       | Location  |
| -----: | ----: | -----: | ------: | ---------------------------- | --------- |
| +40.0% |    +2 | 100.0% |   5 → 7 | `invoke_syscall.constprop.0` | `vmlinux` |

##### `vsnprintf` (`vmlinux`)

|  Change | Delta |      % | Samples | Caller       | Location  |
| ------: | ----: | -----: | ------: | ------------ | --------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `seq_printf` | `vmlinux` |

##### `seq_printf` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller                   | Location  |
| ------: | ----: | ------------: | ------: | ------------------------ | --------- |
|     new |    +3 | 0.0% → 100.0% |   0 → 3 | `meminfo_proc_show`      | `vmlinux` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `hugetlb_report_meminfo` | `vmlinux` |

##### `fput` (`vmlinux`)

| Change | Delta |            % | Samples | Caller                 | Location  |
| -----: | ----: | -----------: | ------: | ---------------------- | --------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `__arm64_sys_recvfrom` | `vmlinux` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `vfs_fstat`            | `vmlinux` |

##### `init_file` (`vmlinux`)

| Change | Delta |            % | Samples | Caller             | Location  |
| -----: | ----: | -----------: | ------: | ------------------ | --------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `alloc_empty_file` | `vmlinux` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `path_openat`      | `vmlinux` |

##### `alloc_empty_file` (`vmlinux`)

| Change | Delta |             % | Samples | Caller        | Location  |
| -----: | ----: | ------------: | ------: | ------------- | --------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `path_openat` | `vmlinux` |

##### `__do_sys_newfstat` (`vmlinux`)

| Change | Delta |            % | Samples | Caller                       | Location  |
| -----: | ----: | -----------: | ------: | ---------------------------- | --------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `invoke_syscall.constprop.0` | `vmlinux` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `__arm64_sys_newfstat`       | `vmlinux` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|  Change | Delta |           % |   Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | ----------: | --------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -11.3% |  -102 |      100.0% | 903 → 801 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -2 | 0.2% → 0.0% |     2 → 0 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change | Delta |           % |   Samples | Caller                                                                         | Location                                                     |
| -----: | ----: | ----------: | --------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| -11.1% |   -89 |      100.0% | 805 → 716 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|    new |    +1 | 0.0% → 0.1% |     0 → 1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change | Delta |      % |       Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | -----: | ------------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -7.5% |   -83 | 100.0% | 1,110 → 1,027 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change | Delta |             % |       Samples | Caller                                                                     | Location                                                     |
| -----: | ----: | ------------: | ------------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| -12.0% |   -78 | 55.3% → 51.1% |     652 → 574 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -4.7% |   -55 |        100.0% | 1,178 → 1,123 | `Deserialize(JsonReader, Type, bool)`                                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

| Change | Delta |      % |       Samples | Caller   | Location          |
| -----: | ----: | -----: | ------------: | -------- | ----------------- |
|  -3.5% |   -44 | 100.0% | 1,275 → 1,231 | `Main()` | `Profile.Program` |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change | Delta |      % |       Samples | Caller                                  | Location                         |
| -----: | ----: | -----: | ------------: | --------------------------------------- | -------------------------------- |
|  -3.3% |   -40 | 100.0% | 1,223 → 1,183 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `GetValue(object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`)

|  Change | Delta |            % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |   -30 | 81.1% → 0.0% |  30 → 0 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| removed |    -7 | 18.9% → 0.0% |   7 → 0 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|  Change | Delta |             % |   Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | ------------: | --------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -10.5% |   -28 | 60.0% → 57.3% | 266 → 238 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +30.6% |   +11 |  8.1% → 11.3% |   36 → 47 | `Deserialize(JsonReader, Type, bool)`                                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   -7.3% |   -10 | 30.9% → 30.6% | 137 → 127 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Main()` (`Profile.Program`)

| Change | Delta |      % |       Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------------: | ---------- | ---------------------------------------------------------------------- |
|  -1.4% |   -27 | 100.0% | 1,945 → 1,918 | `0x5be2bc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x2f06f4` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| -43.9% |   -25 | 100.0% | 57 → 32 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)

| Change | Delta |      % |   Samples | Caller   | Location          |
| -----: | ----: | -----: | --------: | -------- | ----------------- |
|  -3.9% |   -24 | 100.0% | 619 → 595 | `Main()` | `Profile.Program` |

##### `SetValue(object, object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`)

|  Change | Delta |            % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |   -23 | 95.8% → 0.0% |  23 → 0 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -1 |  4.2% → 0.0% |   1 → 0 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Ctor(char[], int32, int32)` (`System.String`)

|  Change | Delta |             % | Samples | Caller                                   | Location                         |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | -------------------------------- |
|  -63.6% |   -21 | 78.6% → 63.2% | 33 → 12 | `ParseReadString(char, ReadType)`        | `Newtonsoft.Json.JsonTextReader` |
|  -28.6% |    -2 | 16.7% → 26.3% |   7 → 5 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |
| +100.0% |    +1 |  2.4% → 10.5% |   1 → 2 | `ReadStringValue(ReadType)`              | `Newtonsoft.Json.JsonTextReader` |
| removed |    -1 |   2.4% → 0.0% |   1 → 0 | `ReadNumberValue(ReadType)`              | `Newtonsoft.Json.JsonTextReader` |

##### `ParseReadString(char, ReadType)` (`Newtonsoft.Json.JsonTextReader`)

| Change | Delta |      % | Samples | Caller                      | Location                         |
| -----: | ----: | -----: | ------: | --------------------------- | -------------------------------- |
| -41.2% |   -21 | 100.0% | 51 → 30 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|  Change | Delta |              % |   Samples | Caller                                                                         | Location                                                     |
| ------: | ----: | -------------: | --------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|  -13.2% |   -19 | 98.6% → 100.0% | 144 → 125 | `ReadForType(JsonContract, bool)`                                              | `Newtonsoft.Json.JsonReader`                                 |
| removed |    -1 |    0.7% → 0.0% |     1 → 0 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -1 |    0.7% → 0.0% |     1 → 0 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

| Change | Delta |      % |   Samples | Caller                            | Location                     |
| -----: | ----: | -----: | --------: | --------------------------------- | ---------------------------- |
| -13.4% |   -20 | 100.0% | 149 → 129 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `WriteValue(JsonWriter, PrimitiveTypeCode, object)` (`Newtonsoft.Json.JsonWriter`)

| Change | Delta |             % |   Samples | Caller                                                                                                         | Location                                                     |
| -----: | ----: | ------------: | --------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| -16.5% |   -23 | 71.3% → 65.2% | 139 → 116 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +10.7% |    +6 | 28.7% → 34.8% |   56 → 62 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x472f78` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |             % | Samples | Caller     | Location                                                               |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
| -54.5% |   -18 | 55.9% → 34.9% | 33 → 15 | `0x2f06f4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +7.7% |    +2 | 44.1% → 65.1% | 26 → 28 | `0x472944` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change | Delta |             % |   Samples | Caller                                                                                                         | Location                                                     |
| -----: | ----: | ------------: | --------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -2.5% |   -15 |        100.0% | 590 → 575 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  -4.3% |   -13 | 51.4% → 50.4% | 303 → 290 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Serialize(JsonWriter, object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change | Delta |      % |   Samples | Caller                                        | Location                         |
| -----: | ----: | -----: | --------: | --------------------------------------------- | -------------------------------- |
|  -2.2% |   -13 | 100.0% | 604 → 591 | `SerializeInternal(JsonWriter, object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change | Delta |             % | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| -61.5% |   -16 | 65.0% → 35.7% | 26 → 10 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +28.6% |    +4 | 35.0% → 64.3% | 14 → 18 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change | Delta |              % |   Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | -------------: | --------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|   -2.1% |    -9 | 99.8% → 100.0% | 429 → 420 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `Serialize(JsonWriter, object, Type)`                                                                        | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`)

|  Change | Delta |              % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|  -12.2% |    -9 | 98.7% → 100.0% | 74 → 65 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                          | `Newtonsoft.Json.JsonWriter`                                 |
| removed |    -1 |    1.3% → 0.0% |   1 → 0 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `CreateNewList(JsonReader, JsonArrayContract, bool&)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change | Delta |              % | Samples | Caller                                                                         | Location                                                     |
| -----: | ----: | -------------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| -47.6% |   -10 | 100.0% → 91.7% | 21 → 11 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|    new |    +1 |    0.0% → 8.3% |   0 → 1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5be2bc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % |       Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------------: | ---------- | ---------------------------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x438354` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x438354` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % |       Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------------: | ---------- | ---------------------------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x32e5d4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x32e5d4` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % |       Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------------: | ---------- | ---------------------------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x32e930` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x32e930` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % |       Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------------: | ---------- | ---------------------------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x3549dc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x3549dc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % |       Samples | Caller                     | Location                                                               |
| -----: | ----: | -----: | ------------: | -------------------------- | ---------------------------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `coreclr_execute_assembly` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `coreclr_execute_assembly` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % |       Samples | Caller    | Location                                                                  |
| -----: | ----: | -----: | ------------: | --------- | ------------------------------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x2b948` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |

##### `0x2b948` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`)

| Change | Delta |      % |       Samples | Caller          | Location                                                                  |
| -----: | ----: | -----: | ------------: | --------------- | ------------------------------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `corehost_main` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |

##### `corehost_main` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`)

| Change | Delta |      % |       Samples | Caller    | Location                                           |
| -----: | ----: | -----: | ------------: | --------- | -------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x2026c` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `0x2026c` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

| Change | Delta |      % |       Samples | Caller    | Location                                           |
| -----: | ----: | -----: | ------------: | --------- | -------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x1f198` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `0x1f198` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

| Change | Delta |      % |       Samples | Caller                     | Location                                           |
| -----: | ----: | -----: | ------------: | -------------------------- | -------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `hostfxr_main_startupinfo` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `hostfxr_main_startupinfo` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

| Change | Delta |      % |       Samples | Caller   | Location                   |
| -----: | ----: | -----: | ------------: | -------- | -------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x6c4c` | `/usr/share/dotnet/dotnet` |

##### `0x6c4c` (`/usr/share/dotnet/dotnet`)

| Change | Delta |      % |       Samples | Caller   | Location                   |
| -----: | ----: | -----: | ------------: | -------- | -------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x6f08` | `/usr/share/dotnet/dotnet` |

##### `0x6f08` (`/usr/share/dotnet/dotnet`)

| Change | Delta |      % |       Samples | Caller    | Location                               |
| -----: | ----: | -----: | ------------: | --------- | -------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x284c4` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x284c4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |      % |       Samples | Caller              | Location                               |
| -----: | ----: | -----: | ------------: | ------------------- | -------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `__libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |      % |       Samples | Caller   | Location                   |
| -----: | ----: | -----: | ------------: | -------- | -------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x607c` | `/usr/share/dotnet/dotnet` |

##### `0x598ce0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| -17.1% |    -6 | 100.0% | 35 → 29 | `0x588ddc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x4147f0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Caller     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `0x415240` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)` (`System.Number`)

| Change | Delta |             % | Samples | Caller                                                                       | Location                         |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------- | -------------------------------- |
| -20.5% |    -8 | 95.1% → 96.9% | 39 → 31 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number`                  |
| -50.0% |    -1 |   4.9% → 3.1% |   2 → 1 | `ParseReadNumber(ReadType, char, int32)`                                     | `Newtonsoft.Json.JsonTextReader` |

##### ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` (`System.Number`)

| Change | Delta |      % | Samples | Caller                                       | Location        |
| -----: | ----: | -----: | ------: | -------------------------------------------- | --------------- |
| -19.5% |    -8 | 100.0% | 41 → 33 | `FormatFloat(!!0, string, NumberFormatInfo)` | `System.Number` |

##### ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

| Change | Delta |      % | Samples | Caller                                   | Location                         |
| -----: | ----: | -----: | ------: | ---------------------------------------- | -------------------------------- |
| -11.1% |    -6 | 100.0% | 54 → 48 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `FormatFloat(!!0, string, NumberFormatInfo)` (`System.Number`)

| Change | Delta |              % | Samples | Caller                                              | Location                         |
| -----: | ----: | -------------: | ------: | --------------------------------------------------- | -------------------------------- |
| -11.8% |    -6 | 100.0% → 97.8% | 51 → 45 | `WriteValue(float64)`                               | `Newtonsoft.Json.JsonTextWriter` |
|    new |    +1 |    0.0% → 2.2% |   0 → 1 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter`     |

##### `Write(string)` (`System.IO.StringWriter`)

|  Change | Delta |              % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|  -80.0% |    -4 | 83.3% → 100.0% |   5 → 1 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                          | `Newtonsoft.Json.JsonWriter`                                 |
| removed |    -1 |   16.7% → 0.0% |   1 → 0 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `System.Collections.IList.Add(object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|  Change | Delta |              % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
|   -7.5% |    -3 | 97.6% → 100.0% | 40 → 37 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -1 |    2.4% → 0.0% |   1 → 0 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `TryRun(!!0, int32, Number/NumberBuffer&)` (`System.Number+Grisu3`)

| Change | Delta |      % | Samples | Caller                                                                                 | Location        |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------- | --------------- |
| -25.0% |    -3 | 100.0% |  12 → 9 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number` |

##### ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` (`System.Number`)

| Change | Delta |              % | Samples | Caller                                                                                 | Location        |
| -----: | ----: | -------------: | ------: | -------------------------------------------------------------------------------------- | --------------- |
| -25.0% |    -4 | 100.0% → 92.3% | 16 → 12 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number` |
|    new |    +1 |    0.0% → 7.7% |   0 → 1 | `FormatFloat(!!0, string, NumberFormatInfo)`                                           | `System.Number` |

##### `NumberToFloatingPointBits(Number/NumberBuffer&)` (`System.Number`)

| Change | Delta |      % | Samples | Caller                                                                       | Location        |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------- | --------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

| Change | Delta |             % | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| -50.0% |    -3 | 37.5% → 21.4% |   6 → 3 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +10.0% |    +1 | 62.5% → 78.6% | 10 → 11 | `System.Collections.IList.Add(object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

| Change | Delta |      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| -14.3% |    -2 | 100.0% | 14 → 12 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `DigitsToUInt64(uint8*, int32)` (`System.Number`)

|  Change | Delta |            % | Samples | Caller                                                                       | Location        |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------- | --------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `NumberToFloatingPointBits(Number/NumberBuffer&)`                            | `System.Number` |

##### `GetType()` (`System.Object`)

| Change | Delta |             % | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| -37.5% |    -3 | 80.0% → 55.6% |   8 → 5 | `EnsureType(JsonReader, object, CultureInfo, JsonContract, Type)`                                              | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| -50.0% |    -1 | 20.0% → 11.1% |   2 → 1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|    new |    +1 |  0.0% → 11.1% |   0 → 1 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|    new |    +1 |  0.0% → 11.1% |   0 → 1 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|    new |    +1 |  0.0% → 11.1% |   0 → 1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ChkCastInterface(void*, object)` (`System.Runtime.CompilerServices.CastHelpers`)

|  Change | Delta |            % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `get_Count()` (``System.Collections.Generic.List`1[System.__Canon]``)

|  Change | Delta |             % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `System.Collections.IList.get_IsFixedSize()` (``System.Collections.Generic.List`1[System.__Canon]``)

|  Change | Delta |             % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Equals(object)` (`System.Object`)

|  Change | Delta |             % | Samples | Caller                                                                                                           | Location                                                     |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x3c` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                                         | Location                                                               |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| removed |    -4 |  13.8% → 0.0% |   4 → 0 | `ReadNumberValue(ReadType)`                                                    | `Newtonsoft.Json.JsonTextReader`                                       |
| removed |    -3 |  10.3% → 0.0% |   3 → 0 | `System.Collections.IList.Add(object)`                                         | ``System.Collections.Generic.List`1[System.__Canon]``                  |
|     new |    +3 |  0.0% → 15.8% |   0 → 3 | `0x5be2bc`                                                                     | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  -50.0% |    -2 | 13.8% → 10.5% |   4 → 2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|  -50.0% |    -2 | 13.8% → 10.5% |   4 → 2 | `ReadStringValue(ReadType)`                                                    | `Newtonsoft.Json.JsonTextReader`                                       |

##### `0x5ad7e8` (`/memfd:doublemapper`)

|  Change | Delta |            % | Samples | Caller                                                                                                         | Location                                                     |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -4 | 57.1% → 0.0% |   4 → 0 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| removed |    -3 | 42.9% → 0.0% |   3 → 0 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `lambda_method3(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|  Change | Delta |            % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `lambda_method2(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|  Change | Delta |            % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -4 | 66.7% → 0.0% |   4 → 0 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| removed |    -2 | 33.3% → 0.0% |   2 → 0 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=10.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` (`dynamicClass`)

|  Change | Delta |             % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `lambda_method7(Closure /* MT: 0xffff4418d308 */, object, object)` (`dynamicClass`)

|  Change | Delta |            % | Samples | Caller                                                                         | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `SetValue(object, object)`                                                     | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x50` (`/memfd:doublemapper`)

|  Change | Delta |            % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x14` (`/memfd:doublemapper`)

| Change | Delta |             % | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| -66.7% |    -2 | 60.0% → 50.0% |   3 → 1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| -50.0% |    -1 | 40.0% → 50.0% |   2 → 1 | `ParsePostValue(bool)`                                                                                       | `Newtonsoft.Json.JsonTextReader`                             |

##### `lambda_method5(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|  Change | Delta |             % | Samples | Caller             | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `GetValue(object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### `lambda_method4(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|  Change | Delta |            % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0xbc` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                                                                       | Location                                                     |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| +400.0% |    +4 |  3.7% → 20.0% |   1 → 5 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  -66.7% |    -2 |  11.1% → 4.0% |   3 → 1 | `Main()`                                                                                                     | `Profile.Program`                                            |
|     new |    +2 |   0.0% → 8.0% |   0 → 2 | `SetValue(object, object)`                                                                                   | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
| removed |    -1 |   3.7% → 0.0% |   1 → 0 | `Push(JsonContainerType)`                                                                                    | `Newtonsoft.Json.JsonReader`                                 |
|  -20.0% |    -1 | 18.5% → 16.0% |   5 → 4 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0xc0` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `lambda_method10(Closure /* MT: 0xffff4418d308 */, object, object)` (`dynamicClass`)

|  Change | Delta |            % | Samples | Caller                                                                         | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `SetValue(object, object)`                                                     | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x43a608` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                                     | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5c9cf8` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5c9d00` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                                                                    | Location                                                     |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `lambda_method6(Closure /* MT: 0xffff4418d308 */, object, object)` (`dynamicClass`)

|  Change | Delta |            % | Samples | Caller                                                                         | Location                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `SetValue(object, object)`                                                     | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |

##### `lambda_method9(Closure /* MT: 0xffff4418d308 */, object, object)` (`dynamicClass`)

|  Change | Delta |             % | Samples | Caller                     | Location                                                |
| ------: | ----: | ------------: | ------: | -------------------------- | ------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SetValue(object, object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### `lambda_method1(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|  Change | Delta |             % | Samples | Caller             | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GetValue(object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### `0x5ad7f4` (`/memfd:doublemapper`)

|  Change | Delta |             % | Samples | Caller                                                                                                         | Location                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `__arm64_sys_close` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller                       | Location  |
| ------: | ----: | ------------: | ------: | ---------------------------- | --------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `invoke_syscall.constprop.0` | `vmlinux` |

##### `__memcg_slab_post_alloc_hook` (`vmlinux`)

|  Change | Delta |            % | Samples | Caller                    | Location  |
| ------: | ----: | -----------: | ------: | ------------------------- | --------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `__kvmalloc_node_noprof`  | `vmlinux` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `kmem_cache_alloc_noprof` | `vmlinux` |

##### `call_rcu` (`vmlinux`)

|  Change | Delta |            % | Samples | Caller                | Location  |
| ------: | ----: | -----------: | ------: | --------------------- | --------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `security_inode_free` | `vmlinux` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `__kfree_rcu_sheaf`   | `vmlinux` |

##### `__fput` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller            | Location  |
| ------: | ----: | ------------: | ------: | ----------------- | --------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `fput_close_sync` | `vmlinux` |

##### `fput_close_sync` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller              | Location  |
| ------: | ----: | ------------: | ------: | ------------------- | --------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `__arm64_sys_close` | `vmlinux` |

##### `__arm64_sys_mmap` (`vmlinux`)

|  Change | Delta |            % | Samples | Caller                       | Location  |
| ------: | ----: | -----------: | ------: | ---------------------------- | --------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `do_el0_svc`                 | `vmlinux` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `invoke_syscall.constprop.0` | `vmlinux` |

##### `link_path_walk` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller        | Location  |
| ------: | ----: | ------------: | ------: | ------------- | --------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `path_openat` | `vmlinux` |

##### `__arm64_sys_prlimit64` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller                       | Location  |
| ------: | ----: | ------------: | ------: | ---------------------------- | --------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `invoke_syscall.constprop.0` | `vmlinux` |

##### `__account_obj_stock` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller             | Location  |
| ------: | ----: | ------------: | ------: | ------------------ | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `refill_obj_stock` | `vmlinux` |

##### `refill_obj_stock` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller                      | Location  |
| ------: | ----: | ------------: | ------: | --------------------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `obj_cgroup_charge_account` | `vmlinux` |

##### `obj_cgroup_charge_account` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller                         | Location  |
| ------: | ----: | ------------: | ------: | ------------------------------ | --------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `__memcg_slab_post_alloc_hook` | `vmlinux` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `kmem_cache_alloc_noprof`      | `vmlinux` |

##### `__kvmalloc_node_noprof` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller          | Location  |
| ------: | ----: | ------------: | ------: | --------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `seq_read_iter` | `vmlinux` |

##### `security_inode_free` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller            | Location  |
| ------: | ----: | ------------: | ------: | ----------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__destroy_inode` | `vmlinux` |

##### `__destroy_inode` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller          | Location  |
| ------: | ----: | ------------: | ------: | --------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `destroy_inode` | `vmlinux` |

##### `destroy_inode` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller  | Location  |
| ------: | ----: | ------------: | ------: | ------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `evict` | `vmlinux` |

##### `evict` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller        | Location  |
| ------: | ----: | ------------: | ------: | ------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `iput.part.0` | `vmlinux` |

##### `iput.part.0` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller | Location  |
| ------: | ----: | ------------: | ------: | ------ | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `iput` | `vmlinux` |

##### `iput` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller                | Location  |
| ------: | ----: | ------------: | ------: | --------------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `dentry_unlink_inode` | `vmlinux` |

##### `dentry_unlink_inode` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller          | Location  |
| ------: | ----: | ------------: | ------: | --------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__dentry_kill` | `vmlinux` |

##### `__dentry_kill` (`vmlinux`)

|  Change | Delta |             % | Samples | Caller        | Location  |
| ------: | ----: | ------------: | ------: | ------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `finish_dput` | `vmlinux` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ToString()` (`System.Text.StringBuilder`)

|   Change | Delta |             % | Samples | Callee                                 | Location                                                               |
| -------: | ----: | ------------: | ------: | -------------------------------------- | ---------------------------------------------------------------------- |
| +1200.0% |   +36 | 42.9% → 78.0% |  3 → 39 | `0x5bf174`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +266.7% |    +8 | 42.9% → 22.0% |  3 → 11 | `Memmove(uint8&, uint8&, native uint)` | `System.SpanHelpers`                                                   |

##### `CreateProfile.Node()` (`dynamicClass`)

|   Change | Delta |      % | Samples | Callee     | Location                                                               |
| -------: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +4100.0% |   +41 | 100.0% |  1 → 42 | `0x5befbc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `GetValue(object)` (`Newtonsoft.Json.Serialization.DynamicValueProvider`)

| Change | Delta |            % | Samples | Callee             | Location                                                               |
| -----: | ----: | -----------: | ------: | ------------------ | ---------------------------------------------------------------------- |
|    new |    +8 | 0.0% → 24.2% |   0 → 8 | `0x128c4`          | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|    new |    +5 | 0.0% → 15.2% |   0 → 5 | `0x12900`          | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|    new |    +4 | 0.0% → 12.1% |   0 → 4 | `GetTags(object)`  | `dynamicClass`                                                         |
|    new |    +3 |  0.0% → 9.1% |   0 → 3 | `0x5bef48`         | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|    new |    +2 |  0.0% → 6.1% |   0 → 2 | `GetRatio(object)` | `dynamicClass`                                                         |

##### `SetValue(object, object)` (`Newtonsoft.Json.Serialization.DynamicValueProvider`)

| Change | Delta |            % | Samples | Callee                     | Location              |
| -----: | ----: | -----------: | ------: | -------------------------- | --------------------- |
|    new |    +3 | 0.0% → 11.5% |   0 → 3 | `SetCount(object, object)` | `dynamicClass`        |
|    new |    +2 |  0.0% → 7.7% |   0 → 2 | `0xbc`                     | `/memfd:doublemapper` |
|    new |    +2 |  0.0% → 7.7% |   0 → 2 | `SetName(object, object)`  | `dynamicClass`        |
|    new |    +1 |  0.0% → 3.8% |   0 → 1 | `0x34`                     | `/memfd:doublemapper` |
|    new |    +1 |  0.0% → 3.8% |   0 → 1 | `0x64`                     | `/memfd:doublemapper` |

##### `0x5befbc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |             % | Samples | Callee     | Location                                                               |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
| +57.1% |   +20 | 94.6% → 94.8% | 35 → 55 | `0x472914` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|    new |    +1 |   0.0% → 1.7% |   0 → 1 | `0x128b8`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |

##### `0x472914` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  +47.1% |   +16 | 97.1% → 90.9% | 34 → 50 | `0x47311c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +300.0% |    +3 |   2.9% → 7.3% |   1 → 4 | `0x4731fc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +1 |   0.0% → 1.8% |   0 → 1 | `0x473224` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5b5194` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  +62.5% |   +15 | 25.3% → 34.2% | 24 → 39 | `0x58b034` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|   +7.5% |    +5 | 70.5% → 63.2% | 67 → 72 | `0x58afdc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 |   2.1% → 0.0% |   2 → 0 | `0x58ada8` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   1.1% → 0.0% |   1 → 0 | `0x58adf4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +1 |   0.0% → 0.9% |   0 → 1 | `0x58ad7c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x474fd0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % |  Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | -------: | ---------- | ---------------------------------------------------------------------- |
|  +20.0% |   +19 | 96.0% → 97.4% | 95 → 114 | `0x5b5194` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   1.0% → 0.0% |    1 → 0 | `0x5b5174` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   1.0% → 0.0% |    1 → 0 | `0x5b51e4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   1.0% → 0.0% |    1 → 0 | `0x5b5214` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +100.0% |    +1 |   1.0% → 1.7% |    1 → 2 | `0x5b50c4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

|  Change | Delta |             % | Samples | Callee                     | Location                                                               |
| ------: | ----: | ------------: | ------: | -------------------------- | ---------------------------------------------------------------------- |
|  -17.0% |    -8 | 46.5% → 33.1% | 47 → 39 | `ParsePostValue(bool)`     | `Newtonsoft.Json.JsonTextReader`                                       |
|  +88.9% |    +8 |  8.9% → 14.4% |  9 → 17 | `0x5bf174`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   1.0% → 0.0% |   1 → 0 | `ReadChars(int32, bool)`   | `Newtonsoft.Json.JsonTextReader`                                       |
| removed |    -1 |   1.0% → 0.0% |   1 → 0 | `SetStateBasedOnCurrent()` | `Newtonsoft.Json.JsonReader`                                           |
| removed |    -1 |   1.0% → 0.0% |   1 → 0 | `0x3c`                     | `/memfd:doublemapper`                                                  |

##### `0x47311c` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  +63.3% |   +19 | 88.2% → 98.0% | 30 → 49 | `0x474fd0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 |   5.9% → 0.0% |   2 → 0 | `0x4f1b04` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `0x474ec4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `0x5b5238` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +1 |   0.0% → 2.0% |   0 → 1 | `0x4f1b44` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x58b034` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  +52.2% |   +12 | 95.8% → 89.7% | 23 → 35 | `0x5897cc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   4.2% → 0.0% |   1 → 0 | `0x5897c4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +1 |   0.0% → 2.6% |   0 → 1 | `0x5897f4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +1 |   0.0% → 2.6% |   0 → 1 | `0x589aac` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +1 |   0.0% → 2.6% |   0 → 1 | `0x588fb8` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5bf174` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  +20.0% |    +7 | 53.8% → 54.5% | 35 → 42 | `0x472950` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +300.0% |    +3 |   1.5% → 5.2% |   1 → 4 | `0x472980` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|   +7.4% |    +2 | 41.5% → 37.7% | 27 → 29 | `0x472944` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 |   0.0% → 2.6% |   0 → 2 | `0x472978` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   1.5% → 0.0% |   1 → 0 | `0x12900`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |

##### `0x2f06ac` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  +50.0% |    +4 | 61.5% → 48.0% |  8 → 12 | `0x34e2b4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 |   0.0% → 8.0% |   0 → 2 | `0x34e23c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +100.0% |    +1 |   7.7% → 8.0% |   1 → 2 | `0x34e36c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `0x3c29c0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `0x34e340` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5885e0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|     new |    +7 |  0.0% → 23.3% |   0 → 7 | `0xa2e00`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                 |
|  -14.3% |    -2 | 77.8% → 40.0% | 14 → 12 | `0xa2e04`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                 |
| +100.0% |    +1 |   5.6% → 6.7% |   1 → 2 | `0xa2e10`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                 |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `0x585e88` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `0xa2d9c`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                 |

##### `0x5897cc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  +47.6% |   +10 | 91.3% → 88.6% | 21 → 31 | `0x58952c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 |   0.0% → 5.7% |   0 → 2 | `0x471b80` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   4.3% → 0.0% |   1 → 0 | `0x589088` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +1 |   0.0% → 2.9% |   0 → 1 | `0x588fe0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x58952c` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  +66.7% |   +12 | 85.7% → 96.8% | 18 → 30 | `0x5885e0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   4.8% → 0.0% |   1 → 0 | `0x588610` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   4.8% → 0.0% |   1 → 0 | `0x5885ec` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x2f9588` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |             % | Samples | Callee     | Location                                                               |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|    new |    +5 |  0.0% → 17.9% |   0 → 5 | `0x2f938c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +44.4% |    +4 | 47.4% → 46.4% |  9 → 13 | `0x2f9340` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +50.0% |    +3 | 31.6% → 32.1% |   6 → 9 | `0x2f9364` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| -75.0% |    -3 |  21.1% → 3.6% |   4 → 1 | `0x2f9454` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x3f4d34` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  +83.3% |    +5 | 75.0% → 64.7% |  6 → 11 | `0x3f4a70` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +100.0% |    +2 | 25.0% → 23.5% |   2 → 4 | `0x3f4a28` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 |  0.0% → 11.8% |   0 → 2 | `0x3f4a34` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`)

| Change | Delta |             % | Samples | Callee                       | Location                         |
| -----: | ----: | ------------: | ------: | ---------------------------- | -------------------------------- |
| -16.7% |   -10 | 40.8% → 32.9% | 60 → 50 | `ReadStringIntoBuffer(char)` | `Newtonsoft.Json.JsonTextReader` |
|    new |    +1 |   0.0% → 0.7% |   0 → 1 | `0x4c`                       | `/memfd:doublemapper`            |

##### `Push(JsonContainerType)` (`Newtonsoft.Json.JsonReader`)

|  Change | Delta |             % | Samples | Callee              | Location                                                               |
| ------: | ----: | ------------: | ------: | ------------------- | ---------------------------------------------------------------------- |
| +100.0% |    +3 | 12.5% → 21.4% |   3 → 6 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``    |
| removed |    -1 |   4.2% → 0.0% |   1 → 0 | `0xbc`              | `/memfd:doublemapper`                                                  |
|  -50.0% |    -1 |   8.3% → 3.6% |   2 → 1 | `0x128c4`           | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|     new |    +1 |   0.0% → 3.6% |   0 → 1 | `0x5bf144`          | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `ParseValue()` (`Newtonsoft.Json.JsonTextReader`)

|  Change | Delta |             % | Samples | Callee                              | Location                         |
| ------: | ----: | ------------: | ------: | ----------------------------------- | -------------------------------- |
| +400.0% |    +4 |   1.5% → 7.2% |   1 → 5 | `SetToken(JsonToken, object, bool)` | `Newtonsoft.Json.JsonReader`     |
|  +12.5% |    +3 | 35.8% → 39.1% | 24 → 27 | `Push(JsonContainerType)`           | `Newtonsoft.Json.JsonReader`     |
| removed |    -2 |   3.0% → 0.0% |   2 → 0 | `0x64`                              | `/memfd:doublemapper`            |
|  -12.5% |    -1 | 11.9% → 10.1% |   8 → 7 | `ParseNull()`                       | `Newtonsoft.Json.JsonTextReader` |
|  -50.0% |    -1 |   3.0% → 1.4% |   2 → 1 | `0x10`                              | `/memfd:doublemapper`            |

##### `WriteNull()` (`Newtonsoft.Json.JsonTextWriter`)

|  Change | Delta |            % | Samples | Callee     | Location                                                               |
| ------: | ----: | -----------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  -33.3% |    -1 | 15.0% → 9.1% |   3 → 2 | `0x128c4`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| removed |    -1 |  5.0% → 0.0% |   1 → 0 | `0x5bef48` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +1 |  0.0% → 4.5% |   0 → 1 | `0x12900`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|     new |    +1 |  0.0% → 4.5% |   0 → 1 | `0xbc`     | `/memfd:doublemapper`                                                  |

##### `ValidateEnd(JsonToken)` (`Newtonsoft.Json.JsonReader`)

| Change | Delta |             % | Samples | Callee                            | Location                     |
| -----: | ----: | ------------: | ------: | --------------------------------- | ---------------------------- |
| -62.5% |    -5 | 36.4% → 12.5% |   8 → 3 | `GetTypeForCloseToken(JsonToken)` | `Newtonsoft.Json.JsonReader` |

##### `Get(float64)` (`Newtonsoft.Json.Utilities.BoxedPrimitives`)

| Change | Delta |            % | Samples | Callee     | Location                                                               |
| -----: | ----: | -----------: | ------: | ---------- | ---------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `0x5befbc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x46e8b0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |              % | Samples | Callee     | Location                                                               |
| ------: | ----: | -------------: | ------: | ---------- | ---------------------------------------------------------------------- |
| +112.5% |    +9 | 88.9% → 100.0% |  8 → 17 | `0x3f4d34` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   11.1% → 0.0% |   1 → 0 | `0x3f4d18` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x46e6d0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % | Samples | Callee     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| +88.9% |    +8 | 100.0% |  9 → 17 | `0x46e8b0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x58c390` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |              % | Samples | Callee     | Location                                                               |
| ------: | ----: | -------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  +47.4% |    +9 | 90.5% → 100.0% | 19 → 28 | `0x2f9588` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 |    9.5% → 0.0% |   2 → 0 | `0x2f95cc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x472950` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  +18.2% |    +6 | 94.3% → 92.9% | 33 → 39 | `0x472c7c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `0x472c9c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `0x472ca4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +1 |   0.0% → 2.4% |   0 → 1 | `0x474a54` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +1 |   0.0% → 2.4% |   0 → 1 | `0x472cac` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5987cc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |              % | Samples | Callee     | Location                                                               |
| ------: | ----: | -------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  +33.3% |    +7 | 95.5% → 100.0% | 21 → 28 | `0x58c390` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |    4.5% → 0.0% |   1 → 0 | `0x58c898` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
| +300.0% |    +3 | 25.0% → 57.1% |   1 → 4 | `0x5bf174` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `Read(char[], int32, int32)` (`System.IO.StringReader`)

| Change | Delta |             % | Samples | Callee                                 | Location             |
| -----: | ----: | ------------: | ------: | -------------------------------------- | -------------------- |
| +23.1% |    +3 | 86.7% → 94.1% | 13 → 16 | `Memmove(uint8&, uint8&, native uint)` | `System.SpanHelpers` |

##### `GetCount(object)` (`dynamicClass`)

| Change | Delta |            % | Samples | Callee     | Location                                                               |
| -----: | ----: | -----------: | ------: | ---------- | ---------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `0x5befbc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `do_sys_openat2` (`vmlinux`)

| Change | Delta |              % | Samples | Callee                | Location  |
| -----: | ----: | -------------: | ------: | --------------------- | --------- |
| +42.9% |    +3 | 100.0% → 90.9% |  7 → 10 | `do_file_open`        | `vmlinux` |
|    new |    +1 |    0.0% → 9.1% |   0 → 1 | `get_unused_fd_flags` | `vmlinux` |

##### `path_openat` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee             | Location  |
| ------: | ----: | ------------: | ------: | ------------------ | --------- |
| removed |    -2 |  28.6% → 0.0% |   2 → 0 | `link_path_walk`   | `vmlinux` |
|     new |    +2 |  0.0% → 20.0% |   0 → 2 | `alloc_empty_file` | `vmlinux` |
|  +33.3% |    +1 | 42.9% → 40.0% |   3 → 4 | `vfs_open`         | `vmlinux` |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `lookup_fast`      | `vmlinux` |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `path_init`        | `vmlinux` |

##### `do_file_open` (`vmlinux`)

| Change | Delta |      % | Samples | Callee        | Location  |
| -----: | ----: | -----: | ------: | ------------- | --------- |
| +42.9% |    +3 | 100.0% |  7 → 10 | `path_openat` | `vmlinux` |

##### `__arm64_sys_openat` (`vmlinux`)

|  Change | Delta |              % | Samples | Callee           | Location  |
| ------: | ----: | -------------: | ------: | ---------------- | --------- |
|  +57.1% |    +4 | 87.5% → 100.0% |  7 → 11 | `do_sys_openat2` | `vmlinux` |
| removed |    -1 |   12.5% → 0.0% |   1 → 0 | `putname`        | `vmlinux` |

##### `meminfo_proc_show` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee                   | Location  |
| ------: | ----: | ------------: | ------: | ------------------------ | --------- |
|     new |    +3 |  0.0% → 50.0% |   0 → 3 | `seq_printf`             | `vmlinux` |
|  +50.0% |    +1 | 66.7% → 50.0% |   2 → 3 | `si_meminfo`             | `vmlinux` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `hugetlb_report_meminfo` | `vmlinux` |

##### `do_dentry_open` (`vmlinux`)

| Change | Delta |             % | Samples | Callee          | Location  |
| -----: | ----: | ------------: | ------: | --------------- | --------- |
| +50.0% |    +1 | 66.7% → 60.0% |   2 → 3 | `proc_reg_open` | `vmlinux` |
|    new |    +1 |  0.0% → 20.0% |   0 → 1 | `inode_to_bdi`  | `vmlinux` |

##### `el0_svc` (`vmlinux`)

| Change | Delta |             % | Samples | Callee       | Location  |
| -----: | ----: | ------------: | ------: | ------------ | --------- |
|  +4.5% |    +1 | 95.7% → 92.0% | 22 → 23 | `do_el0_svc` | `vmlinux` |

##### `[selfowner] selfowner_init` (`vmlinux`)

| Change | Delta |      % | Samples | Callee    | Location  |
| -----: | ----: | -----: | ------: | --------- | --------- |
|  +8.7% |    +2 | 100.0% | 23 → 25 | `el0_svc` | `vmlinux` |

##### `el0t_64_sync` (`vmlinux`)

| Change | Delta |      % | Samples | Callee                       | Location  |
| -----: | ----: | -----: | ------: | ---------------------------- | --------- |
|  +8.7% |    +2 | 100.0% | 23 → 25 | `[selfowner] selfowner_init` | `vmlinux` |

##### `seq_read_iter` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee                   | Location  |
| ------: | ----: | ------------: | ------: | ------------------------ | --------- |
| +100.0% |    +3 | 60.0% → 85.7% |   3 → 6 | `meminfo_proc_show`      | `vmlinux` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `__kvmalloc_node_noprof` | `vmlinux` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `__arch_copy_to_user`    | `vmlinux` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `hugetlb_report_meminfo` | `vmlinux` |

##### `proc_reg_read_iter` (`vmlinux`)

| Change | Delta |      % | Samples | Callee          | Location  |
| -----: | ----: | -----: | ------: | --------------- | --------- |
| +40.0% |    +2 | 100.0% |   5 → 7 | `seq_read_iter` | `vmlinux` |

##### `vfs_read` (`vmlinux`)

| Change | Delta |      % | Samples | Callee               | Location  |
| -----: | ----: | -----: | ------: | -------------------- | --------- |
| +40.0% |    +2 | 100.0% |   5 → 7 | `proc_reg_read_iter` | `vmlinux` |

##### `ksys_read` (`vmlinux`)

| Change | Delta |      % | Samples | Callee     | Location  |
| -----: | ----: | -----: | ------: | ---------- | --------- |
| +40.0% |    +2 | 100.0% |   5 → 7 | `vfs_read` | `vmlinux` |

##### `__arm64_sys_read` (`vmlinux`)

| Change | Delta |      % | Samples | Callee      | Location  |
| -----: | ----: | -----: | ------: | ----------- | --------- |
| +40.0% |    +2 | 100.0% |   5 → 7 | `ksys_read` | `vmlinux` |

##### `vsnprintf` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee          | Location  |
| ------: | ----: | ------------: | ------: | --------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `number`        | `vmlinux` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `format_decode` | `vmlinux` |

##### `seq_printf` (`vmlinux`)

|  Change | Delta |      % | Samples | Callee      | Location  |
| ------: | ----: | -----: | ------: | ----------- | --------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `vsnprintf` | `vmlinux` |

##### `init_file` (`vmlinux`)

| Change | Delta |            % | Samples | Callee                     | Location  |
| -----: | ----: | -----------: | ------: | -------------------------- | --------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `hook_file_alloc_security` | `vmlinux` |

##### `alloc_empty_file` (`vmlinux`)

| Change | Delta |            % | Samples | Callee                    | Location  |
| -----: | ----: | -----------: | ------: | ------------------------- | --------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `init_file`               | `vmlinux` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `kmem_cache_alloc_noprof` | `vmlinux` |

##### `__do_sys_newfstat` (`vmlinux`)

| Change | Delta |            % | Samples | Callee      | Location  |
| -----: | ----: | -----------: | ------: | ----------- | --------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `vfs_fstat` | `vmlinux` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|  Change | Delta |             % |   Samples | Callee                                                                     | Location                                                               |
| ------: | ----: | ------------: | --------: | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|  -11.1% |   -89 | 89.1% → 89.4% | 805 → 716 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|  -43.9% |   -25 |   6.3% → 4.0% |   57 → 32 | `0x2f06f4`                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  +92.3% |   +12 |   1.4% → 3.1% |   13 → 25 | `0x2f06ac`                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  -47.6% |   -10 |   2.3% → 1.4% |   21 → 11 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| +250.0% |    +5 |   0.2% → 0.9% |     2 → 7 | `0x128c4`                                                                  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change | Delta |             % |   Samples | Callee                                                                                                           | Location                                                     |
| -----: | ----: | ------------: | --------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| -12.0% |   -78 | 81.0% → 80.2% | 652 → 574 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -7.3% |   -10 | 17.0% → 17.7% | 137 → 127 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| +28.6% |    +4 |   1.7% → 2.5% |   14 → 18 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -7.5% |    -3 |   5.0% → 5.2% |   40 → 37 | `System.Collections.IList.Add(object)`                                                                           | ``System.Collections.Generic.List`1[System.__Canon]``        |
| +28.6% |    +2 |   0.9% → 1.3% |     7 → 9 | `EnsureType(JsonReader, object, CultureInfo, JsonContract, Type)`                                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|  Change | Delta |             % |   Samples | Callee                                                                     | Location                                                     |
| ------: | ----: | ------------: | --------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -11.3% |  -102 | 81.4% → 78.0% | 903 → 801 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -10.5% |   -28 | 24.0% → 23.2% | 266 → 238 | `ReadForType(JsonContract, bool)`                                          | `Newtonsoft.Json.JsonReader`                                 |
|     new |   +25 |   0.0% → 2.4% |    0 → 25 | `SetValue(object, object)`                                                 | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
| removed |   -23 |   2.1% → 0.0% |    23 → 0 | `SetValue(object, object)`                                                 | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
|  +10.1% |   +10 |  8.9% → 10.6% |  99 → 109 | `ParseProperty()`                                                          | `Newtonsoft.Json.JsonTextReader`                             |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|   Change | Delta |             % |       Samples | Callee                                                                         | Location                                                     |
| -------: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    -7.5% |   -83 | 94.2% → 91.5% | 1,110 → 1,027 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +4100.0% |   +41 |   0.1% → 3.7% |        1 → 42 | `CreateProfile.Node()`                                                         | `dynamicClass`                                               |
|   -10.4% |    -5 |   4.1% → 3.8% |       48 → 43 | `ParseProperty()`                                                              | `Newtonsoft.Json.JsonTextReader`                             |
|   +31.3% |    +5 |   1.4% → 1.9% |       16 → 21 | `Read()`                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
|      new |    +3 |   0.0% → 0.3% |         0 → 3 | `0x5b010c`                                                                     | `/memfd:doublemapper`                                        |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|  Change | Delta |             % |       Samples | Callee                                                                                                                                                                     | Location                                                               |
| ------: | ----: | ------------: | ------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|   -3.3% |   -40 | 95.9% → 96.1% | 1,223 → 1,183 | `Deserialize(JsonReader, Type, bool)`                                                                                                                                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|   -4.3% |    -2 |          3.6% |       46 → 44 | ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, string&)`` | `Newtonsoft.Json.JsonSerializer`                                       |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `0x2f0e64`                                                                                                                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `0xbc`                                                                                                                                                                     | `/memfd:doublemapper`                                                  |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`                                                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change | Delta |             % |       Samples | Callee                                                                                                           | Location                                                     |
| -----: | ----: | ------------: | ------------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -4.7% |   -55 | 96.3% → 94.9% | 1,178 → 1,123 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +30.6% |   +11 |   2.9% → 4.0% |       36 → 47 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|    new |    +2 |   0.0% → 0.2% |         0 → 2 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|    new |    +2 |   0.0% → 0.2% |         0 → 2 | `0x43a518`                                                                                                       | `/memfd:doublemapper`                                        |
| -33.3% |    -1 |          0.2% |         3 → 2 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |

##### `GetValue(object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`)

|  Change | Delta |            % | Samples | Callee                                                     | Location                                                               |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------- | ---------------------------------------------------------------------- |
| removed |    -7 | 18.9% → 0.0% |   7 → 0 | `0x128c4`                                                  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| removed |    -4 | 10.8% → 0.0% |   4 → 0 | `lambda_method2(Closure /* MT: 0xffff4418d308 */, object)` | `dynamicClass`                                                         |
| removed |    -3 |  8.1% → 0.0% |   3 → 0 | `lambda_method3(Closure /* MT: 0xffff4418d308 */, object)` | `dynamicClass`                                                         |
| removed |    -3 |  8.1% → 0.0% |   3 → 0 | `lambda_method5(Closure /* MT: 0xffff4418d308 */, object)` | `dynamicClass`                                                         |
| removed |    -1 |  2.7% → 0.0% |   1 → 0 | `0x5bef3c`                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|  Change | Delta |             % |   Samples | Callee                                  | Location                         |
| ------: | ----: | ------------: | --------: | --------------------------------------- | -------------------------------- |
|  -13.4% |   -20 | 33.6% → 31.1% | 149 → 129 | `ReadNumberValue(ReadType)`             | `Newtonsoft.Json.JsonTextReader` |
|  -13.2% |   -19 | 32.5% → 30.1% | 144 → 125 | `ReadStringValue(ReadType)`             | `Newtonsoft.Json.JsonTextReader` |
|  +79.2% |   +19 |  5.4% → 10.4% |   24 → 43 | `Read()`                                | `Newtonsoft.Json.JsonTextReader` |
| +150.0% |    +3 |   0.5% → 1.2% |     2 → 5 | `FinishReadQuotedStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |
|   +3.0% |    +2 | 14.9% → 16.4% |   66 → 68 | `ParseValue()`                          | `Newtonsoft.Json.JsonTextReader` |

##### `Main()` (`Profile.Program`)

|  Change | Delta |             % |       Samples | Callee                                        | Location                                                               |
| ------: | ----: | ------------: | ------------: | --------------------------------------------- | ---------------------------------------------------------------------- |
|   -3.5% |   -44 | 65.6% → 64.2% | 1,275 → 1,231 | `DeserializeInternal(JsonReader, Type)`       | `Newtonsoft.Json.JsonSerializer`                                       |
| +614.3% |   +43 |   0.4% → 2.6% |        7 → 50 | `ToString()`                                  | `System.Text.StringBuilder`                                            |
|   -3.9% |   -24 | 31.8% → 31.0% |     619 → 595 | `SerializeInternal(JsonWriter, object, Type)` | `Newtonsoft.Json.JsonSerializer`                                       |
|  -52.6% |   -10 |   1.0% → 0.5% |        19 → 9 | `0x5befbc`                                    | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +200.0% |    +4 |   0.1% → 0.3% |         2 → 6 | `0x128c4`                                     | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |

##### `0x2f06f4` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  -54.5% |   -18 | 57.9% → 46.9% | 33 → 15 | `0x472f78` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  -44.4% |    -4 | 15.8% → 15.6% |   9 → 5 | `0x128c4`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|  -28.6% |    -2 | 12.3% → 15.6% |   7 → 5 | `0x472f94` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 |   3.5% → 0.0% |   2 → 0 | `0x472fa4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  -50.0% |    -1 |   3.5% → 3.1% |   2 → 1 | `0x12900`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |

##### `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|  Change | Delta |             % |   Samples | Callee                                                                                                | Location                                                               |
| ------: | ----: | ------------: | --------: | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|   -2.2% |   -13 | 97.6% → 99.3% | 604 → 591 | `Serialize(JsonWriter, object, Type)`                                                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
|  -81.8% |    -9 |   1.8% → 0.3% |    11 → 2 | `0x5befbc`                                                                                            | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `0x2f0e64`                                                                                            | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `SetValue(object, object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`)

|  Change | Delta |           % | Samples | Callee                                                              | Location              |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------- | --------------------- |
| removed |    -2 | 8.3% → 0.0% |   2 → 0 | `lambda_method7(Closure /* MT: 0xffff4418d308 */, object, object)`  | `dynamicClass`        |
| removed |    -1 | 4.2% → 0.0% |   1 → 0 | `lambda_method9(Closure /* MT: 0xffff4418d308 */, object, object)`  | `dynamicClass`        |
| removed |    -1 | 4.2% → 0.0% |   1 → 0 | `0x64`                                                              | `/memfd:doublemapper` |
| removed |    -1 | 4.2% → 0.0% |   1 → 0 | `lambda_method10(Closure /* MT: 0xffff4418d308 */, object, object)` | `dynamicClass`        |
| removed |    -1 | 4.2% → 0.0% |   1 → 0 | `lambda_method8(Closure /* MT: 0xffff4418d308 */, object, object)`  | `dynamicClass`        |

##### `Ctor(char[], int32, int32)` (`System.String`)

|  Change | Delta |             % | Samples | Callee                                 | Location                                                               |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ---------------------------------------------------------------------- |
|  -87.5% |   -28 | 76.2% → 21.1% |  32 → 4 | `0x5bf174`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +150.0% |    +3 |  4.8% → 26.3% |   2 → 5 | `Memmove(uint8&, uint8&, native uint)` | `System.SpanHelpers`                                                   |
| removed |    -1 |   2.4% → 0.0% |   1 → 0 | `0x5bf15c`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `ParseReadString(char, ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|  Change | Delta |             % | Samples | Callee                       | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------------------------- | ---------------------------------------------------------------------- |
|  -63.6% |   -21 | 64.7% → 40.0% | 33 → 12 | `Ctor(char[], int32, int32)` | `System.String`                                                        |
|  -62.5% |    -5 | 15.7% → 10.0% |   8 → 3 | `0x128c4`                    | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| +200.0% |    +2 |  2.0% → 10.0% |   1 → 3 | `0x5bf034`                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 |   0.0% → 6.7% |   0 → 2 | `0x5bf054`                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  -50.0% |    -1 |   3.9% → 3.3% |   2 → 1 | `0x5bf028`                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|  Change | Delta |             % | Samples | Callee                            | Location                         |
| ------: | ----: | ------------: | ------: | --------------------------------- | -------------------------------- |
|  -41.2% |   -21 | 34.9% → 24.0% | 51 → 30 | `ParseReadString(char, ReadType)` | `Newtonsoft.Json.JsonTextReader` |
|   +9.8% |    +4 | 28.1% → 36.0% | 41 → 45 | `ReadStringIntoBuffer(char)`      | `Newtonsoft.Json.JsonTextReader` |
|  -50.0% |    -2 |   2.7% → 1.6% |   4 → 2 | `0x3c`                            | `/memfd:doublemapper`            |
|   -4.5% |    -1 | 15.1% → 16.8% | 22 → 21 | `ParsePostValue(bool)`            | `Newtonsoft.Json.JsonTextReader` |
| +100.0% |    +1 |   0.7% → 1.6% |   1 → 2 | `0xe2548`                         | `/memfd:doublemapper`            |

##### `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|  Change | Delta |             % | Samples | Callee                                   | Location                         |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | -------------------------------- |
| removed |    -4 |   2.7% → 0.0% |   4 → 0 | `0x3c`                                   | `/memfd:doublemapper`            |
|  +22.2% |    +2 |   6.0% → 8.5% |  9 → 11 | `ReadNumberCharIntoBuffer(char, int32)`  | `Newtonsoft.Json.JsonTextReader` |
|   -1.0% |    -1 | 65.1% → 74.4% | 97 → 96 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |
|  +50.0% |    +1 |   1.3% → 2.3% |   2 → 3 | `0x64`                                   | `/memfd:doublemapper`            |
| removed |    -1 |   0.7% → 0.0% |   1 → 0 | `Ctor(char[], int32, int32)`             | `System.String`                  |

##### `WriteValue(JsonWriter, PrimitiveTypeCode, object)` (`Newtonsoft.Json.JsonWriter`)

| Change | Delta |             % | Samples | Callee                                                                                                                      | Location                                                               |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| -12.2% |    -9 | 37.9% → 36.5% | 74 → 65 | `WriteValue(float64)`                                                                                                       | `Newtonsoft.Json.JsonTextWriter`                                       |
| -90.0% |    -9 |   5.1% → 0.6% |  10 → 1 | `0x5bf174`                                                                                                                  | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| -77.8% |    -7 |   4.6% → 1.1% |   9 → 2 | `WriteIntegerValue(int32)`                                                                                                  | `Newtonsoft.Json.JsonTextWriter`                                       |
|  -7.4% |    -4 | 27.7% → 28.1% | 54 → 50 | ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                            |
| -80.0% |    -4 |   2.6% → 0.6% |   5 → 1 | `Write(string)`                                                                                                             | `System.IO.StringWriter`                                               |

##### `0x472f78` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  -25.6% |   -10 | 66.1% → 67.4% | 39 → 29 | `0x474fd0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +300.0% |    +3 |   1.7% → 9.3% |   1 → 4 | `0x474f88` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  -50.0% |    -1 |   3.4% → 2.3% |   2 → 1 | `0x474fc8` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  -50.0% |    -1 |   3.4% → 2.3% |   2 → 1 | `0x474ec4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  -50.0% |    -1 |   3.4% → 2.3% |   2 → 1 | `0x2faf40` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change | Delta |             % |   Samples | Callee                                                                                                           | Location                                                     |
| ------: | ----: | ------------: | --------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |   -30 |   5.1% → 0.0% |    30 → 0 | `GetValue(object)`                                                                                               | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
|     new |   +27 |   0.0% → 4.7% |    0 → 27 | `GetValue(object)`                                                                                               | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
|  -16.5% |   -23 | 23.6% → 20.2% | 139 → 116 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                              | `Newtonsoft.Json.JsonWriter`                                 |
|  -61.5% |   -16 |   4.4% → 1.7% |   26 → 10 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|   -2.1% |    -9 | 72.7% → 73.0% | 429 → 420 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Serialize(JsonWriter, object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change | Delta |             % |   Samples | Callee                                                                                                       | Location                                                     |
| ------: | ----: | ------------: | --------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|   -2.5% |   -15 | 97.7% → 97.3% | 590 → 575 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| removed |    -3 |   0.5% → 0.0% |     3 → 0 | `0x5ad7e8`                                                                                                   | `/memfd:doublemapper`                                        |
|  +50.0% |    +2 |   0.7% → 1.0% |     4 → 6 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|     new |    +2 |   0.0% → 0.3% |     0 → 2 | `0x5afff4`                                                                                                   | `/memfd:doublemapper`                                        |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `GetCloseTokenForType(JsonContainerType)`                                                                    | `Newtonsoft.Json.JsonWriter`                                 |

##### `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change | Delta |           % | Samples | Callee           | Location        |
| ------: | ----: | ----------: | ------: | ---------------- | --------------- |
| removed |    -1 | 2.5% → 0.0% |   1 → 0 | `Equals(object)` | `System.Object` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change | Delta |             % |   Samples | Callee                                                                                                           | Location                                                     |
| ------: | ----: | ------------: | --------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|   -4.3% |   -13 | 70.5% → 69.0% | 303 → 290 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +10.7% |    +6 | 13.0% → 14.8% |   56 → 62 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                              | `Newtonsoft.Json.JsonWriter`                                 |
| removed |    -4 |   0.9% → 0.0% |     4 → 0 | `0x5ad7e8`                                                                                                       | `/memfd:doublemapper`                                        |
|  +28.6% |    +4 |   3.3% → 4.3% |   14 → 18 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  -14.3% |    -3 |   4.9% → 4.3% |   21 → 18 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`)

|  Change | Delta |             % | Samples | Callee                                                                | Location                                                               |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|  -11.8% |    -6 | 68.0% → 69.2% | 51 → 45 | `FormatFloat(!!0, string, NumberFormatInfo)`                          | `System.Number`                                                        |
|  +66.7% |    +2 |   4.0% → 7.7% |   3 → 5 | `Concat(string, string)`                                              | `System.String`                                                        |
|     new |    +2 |   0.0% → 3.1% |   0 → 2 | `EnsureFloatFormat(float64, string, FloatFormatHandling, char, bool)` | `Newtonsoft.Json.JsonConvert`                                          |
|     new |    +2 |   0.0% → 3.1% |   0 → 2 | `IndexOf(char, StringComparison)`                                     | `System.String`                                                        |
| removed |    -1 |   1.3% → 0.0% |   1 → 0 | `0x5bf034`                                                            | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `CreateNewList(JsonReader, JsonArrayContract, bool&)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|  Change | Delta |            % | Samples | Callee                                                                                                                                                     | Location                                                               |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| removed |    -5 | 23.8% → 0.0% |   5 → 0 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=10.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass`                                                         |
| removed |    -2 |  9.5% → 0.0% |   2 → 0 | `0x50`                                                                                                                                                     | `/memfd:doublemapper`                                                  |
|  -50.0% |    -1 |  9.5% → 8.3% |   2 → 1 | `0x128c4`                                                                                                                                                  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| removed |    -1 |  4.8% → 0.0% |   1 → 0 | `0x5bef48`                                                                                                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  -50.0% |    -1 |  9.5% → 8.3% |   2 → 1 | `0x5bef6c`                                                                                                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5be2bc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % |       Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------------: | ---------- | ---------------------------------------------------------------------- |
|   -1.4% |   -27 | 99.4% → 98.6% | 1,945 → 1,918 | `Main()`   | `Profile.Program`                                                      |
| +600.0% |    +6 |   0.1% → 0.4% |         1 → 7 | `0x128c4`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|     new |    +3 |   0.0% → 0.2% |         0 → 3 | `0x3c`     | `/memfd:doublemapper`                                                  |
| +200.0% |    +2 |   0.1% → 0.2% |         1 → 3 | `0x12900`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| removed |    -2 |   0.1% → 0.0% |         2 → 0 | `0x5bef80` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x438354` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % |       Samples | Callee     | Location                                                               |
| -----: | ----: | -----: | ------------: | ---------- | ---------------------------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x5be2bc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x32e5d4` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % |       Samples | Callee     | Location                                                               |
| -----: | ----: | -----: | ------------: | ---------- | ---------------------------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x438354` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x32e930` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % |       Samples | Callee     | Location                                                               |
| -----: | ----: | -----: | ------------: | ---------- | ---------------------------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x32e5d4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x3549dc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % |       Samples | Callee     | Location                                                               |
| -----: | ----: | -----: | ------------: | ---------- | ---------------------------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x32e930` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `coreclr_execute_assembly` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

| Change | Delta |      % |       Samples | Callee     | Location                                                               |
| -----: | ----: | -----: | ------------: | ---------- | ---------------------------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x3549dc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x2b948` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`)

| Change | Delta |      % |       Samples | Callee                     | Location                                                               |
| -----: | ----: | -----: | ------------: | -------------------------- | ---------------------------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `coreclr_execute_assembly` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `corehost_main` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`)

| Change | Delta |      % |       Samples | Callee    | Location                                                                  |
| -----: | ----: | -----: | ------------: | --------- | ------------------------------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x2b948` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |

##### `0x2026c` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

| Change | Delta |      % |       Samples | Callee          | Location                                                                  |
| -----: | ----: | -----: | ------------: | --------------- | ------------------------------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `corehost_main` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |

##### `0x1f198` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

| Change | Delta |      % |       Samples | Callee    | Location                                           |
| -----: | ----: | -----: | ------------: | --------- | -------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x2026c` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `hostfxr_main_startupinfo` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

| Change | Delta |      % |       Samples | Callee    | Location                                           |
| -----: | ----: | -----: | ------------: | --------- | -------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x1f198` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `0x6c4c` (`/usr/share/dotnet/dotnet`)

| Change | Delta |      % |       Samples | Callee                     | Location                                           |
| -----: | ----: | -----: | ------------: | -------------------------- | -------------------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `hostfxr_main_startupinfo` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `0x6f08` (`/usr/share/dotnet/dotnet`)

| Change | Delta |      % |       Samples | Callee   | Location                   |
| -----: | ----: | -----: | ------------: | -------- | -------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x6c4c` | `/usr/share/dotnet/dotnet` |

##### `0x284c4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |      % |       Samples | Callee   | Location                   |
| -----: | ----: | -----: | ------------: | -------- | -------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x6f08` | `/usr/share/dotnet/dotnet` |

##### `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |      % |       Samples | Callee    | Location                               |
| -----: | ----: | -----: | ------------: | --------- | -------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `0x284c4` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x607c` (`/usr/share/dotnet/dotnet`)

| Change | Delta |      % |       Samples | Callee              | Location                               |
| -----: | ----: | -----: | ------------: | ------------------- | -------------------------------------- |
|  -0.6% |   -11 | 100.0% | 1,957 → 1,946 | `__libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x598ce0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
|  -25.0% |    -3 | 34.3% → 31.0% |  12 → 9 | `0x58da8c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 |   5.7% → 0.0% |   2 → 0 | `0x58e28c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|   +5.9% |    +1 | 48.6% → 62.1% | 17 → 18 | `0x58da04` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `0x58d940` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  -50.0% |    -1 |   5.7% → 3.4% |   2 → 1 | `0x58e3e4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x4147f0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|  Change | Delta |            % | Samples | Callee     | Location                                                               |
| ------: | ----: | -----------: | ------: | ---------- | ---------------------------------------------------------------------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `0x414560` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `0x414578` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `0x414500` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `0x4144c8` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` (`System.Number`)

| Change | Delta |             % | Samples | Callee                                                                                            | Location               |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------- | ---------------------- |
| -25.0% |    -4 | 39.0% → 36.4% | 16 → 12 | ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` | `System.Number`        |
| -25.0% |    -3 | 29.3% → 27.3% |  12 → 9 | `TryRun(!!0, int32, Number/NumberBuffer&)`                                                        | `System.Number+Grisu3` |
|    new |    +1 |   0.0% → 3.0% |   0 → 1 | `GetFloatingPointMaxDigitsAndPrecision(char, int32&, NumberFormatInfo, bool&)`                    | `System.Number`        |

##### ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

|  Change | Delta |             % | Samples | Callee                                                                              | Location        |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------- | --------------- |
|  -20.5% |    -8 | 72.2% → 64.6% | 39 → 31 | `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)` | `System.Number` |
|  -75.0% |    -3 |   7.4% → 2.1% |   4 → 1 | `NumberToFloatingPointBits(Number/NumberBuffer&)`                                   | `System.Number` |
| removed |    -1 |   1.9% → 0.0% |   1 → 0 | `DigitsToUInt64(uint8*, int32)`                                                     | `System.Number` |

##### `FormatFloat(!!0, string, NumberFormatInfo)` (`System.Number`)

|  Change | Delta |             % | Samples | Callee                                                                                 | Location                                                               |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|  -19.5% |    -8 | 80.4% → 71.7% | 41 → 33 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number`                                                        |
| +400.0% |    +4 |  2.0% → 10.9% |   1 → 5 | ``Ctor(ReadOnlySpan`1<char>)``                                                         | `System.String`                                                        |
| removed |    -3 |   5.9% → 0.0% |   3 → 0 | `0x128c4`                                                                              | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|     new |    +2 |   0.0% → 4.3% |   0 → 2 | `0x5bf038`                                                                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +1 |   0.0% → 2.2% |   0 → 1 | `0x5bf000`                                                                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `Write(string)` (`System.IO.StringWriter`)

| Change | Delta |              % | Samples | Callee                                 | Location             |
| -----: | ----: | -------------: | ------: | -------------------------------------- | -------------------- |
| -50.0% |    -1 | 33.3% → 100.0% |   2 → 1 | `Memmove(uint8&, uint8&, native uint)` | `System.SpanHelpers` |

##### `System.Collections.IList.Add(object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|  Change | Delta |             % | Samples | Callee              | Location                                                               |
| ------: | ----: | ------------: | ------: | ------------------- | ---------------------------------------------------------------------- |
| removed |    -3 |   7.3% → 0.0% |   3 → 0 | `0x3c`              | `/memfd:doublemapper`                                                  |
| removed |    -2 |   4.9% → 0.0% |   2 → 0 | `0x5bd958`          | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| +100.0% |    +2 |  4.9% → 10.8% |   2 → 4 | `0x128c4`           | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|  +10.0% |    +1 | 24.4% → 29.7% | 10 → 11 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[System.__Canon]``                  |
| +100.0% |    +1 |   2.4% → 5.4% |   1 → 2 | `0x5bf12c`          | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `NumberToFloatingPointBits(Number/NumberBuffer&)` (`System.Number`)

|  Change | Delta |            % | Samples | Callee                          | Location        |
| ------: | ----: | -----------: | ------: | ------------------------------- | --------------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `DigitsToUInt64(uint8*, int32)` | `System.Number` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

|  Change | Delta |            % | Samples | Callee                                    | Location                                                               |
| ------: | ----: | -----------: | ------: | ----------------------------------------- | ---------------------------------------------------------------------- |
| +300.0% |    +3 | 6.3% → 28.6% |   1 → 4 | `StelemRef(object[], native int, object)` | `System.Runtime.CompilerServices.CastHelpers`                          |
| removed |    -1 |  6.3% → 0.0% |   1 → 0 | `0x5bf174`                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|  Change | Delta |             % | Samples | Callee     | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------- |
| removed |    -2 |  14.3% → 0.0% |   2 → 0 | `0x2efbec` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -2 |  14.3% → 0.0% |   2 → 0 | `0x2f0318` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|     new |    +2 |  0.0% → 16.7% |   0 → 2 | `0x2efb70` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  -33.3% |    -1 | 21.4% → 16.7% |   3 → 2 | `0x2efaa8` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| removed |    -1 |   7.1% → 0.0% |   1 → 0 | `0x2efb88` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `lambda_method3(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|  Change | Delta |            % | Samples | Callee     | Location                                                               |
| ------: | ----: | -----------: | ------: | ---------- | ---------------------------------------------------------------------- |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `0x5befbc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `lambda_method2(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|  Change | Delta |            % | Samples | Callee     | Location                                                               |
| ------: | ----: | -----------: | ------: | ---------- | ---------------------------------------------------------------------- |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `0x5befbc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=10.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` (`dynamicClass`)

|  Change | Delta |            % | Samples | Callee     | Location                                                               |
| ------: | ----: | -----------: | ------: | ---------- | ---------------------------------------------------------------------- |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `0x5befbc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `__arm64_sys_close` (`vmlinux`)

|  Change | Delta |            % | Samples | Callee            | Location  |
| ------: | ----: | -----------: | ------: | ----------------- | --------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `fput_close_sync` | `vmlinux` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `dnotify_flush`   | `vmlinux` |

##### `__memcg_slab_post_alloc_hook` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee                      | Location  |
| ------: | ----: | ------------: | ------: | --------------------------- | --------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `obj_cgroup_charge_account` | `vmlinux` |

##### `call_rcu` (`vmlinux`)

|  Change | Delta |            % | Samples | Callee                          | Location  |
| ------: | ----: | -----------: | ------: | ------------------------------- | --------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `__call_rcu_common.constprop.0` | `vmlinux` |

##### `__fput` (`vmlinux`)

|  Change | Delta |            % | Samples | Callee             | Location  |
| ------: | ----: | -----------: | ------: | ------------------ | --------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `dput`             | `vmlinux` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `proc_reg_release` | `vmlinux` |

##### `fput_close_sync` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee   | Location  |
| ------: | ----: | ------------: | ------: | -------- | --------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `__fput` | `vmlinux` |

##### `__arm64_sys_mmap` (`vmlinux`)

|  Change | Delta |            % | Samples | Callee            | Location  |
| ------: | ----: | -----------: | ------: | ----------------- | --------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ksys_mmap_pgoff` | `vmlinux` |

##### `link_path_walk` (`vmlinux`)

|  Change | Delta |            % | Samples | Callee           | Location  |
| ------: | ----: | -----------: | ------: | ---------------- | --------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `__d_lookup_rcu` | `vmlinux` |

##### `refill_obj_stock` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee                | Location  |
| ------: | ----: | ------------: | ------: | --------------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__account_obj_stock` | `vmlinux` |

##### `obj_cgroup_charge_account` (`vmlinux`)

|  Change | Delta |            % | Samples | Callee             | Location  |
| ------: | ----: | -----------: | ------: | ------------------ | --------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `refill_obj_stock` | `vmlinux` |

##### `__kvmalloc_node_noprof` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee                         | Location  |
| ------: | ----: | ------------: | ------: | ------------------------------ | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__memcg_slab_post_alloc_hook` | `vmlinux` |

##### `security_inode_free` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee     | Location  |
| ------: | ----: | ------------: | ------: | ---------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `call_rcu` | `vmlinux` |

##### `__destroy_inode` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee                | Location  |
| ------: | ----: | ------------: | ------: | --------------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `security_inode_free` | `vmlinux` |

##### `destroy_inode` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee            | Location  |
| ------: | ----: | ------------: | ------: | ----------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__destroy_inode` | `vmlinux` |

##### `evict` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee          | Location  |
| ------: | ----: | ------------: | ------: | --------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `destroy_inode` | `vmlinux` |

##### `iput.part.0` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee  | Location  |
| ------: | ----: | ------------: | ------: | ------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `evict` | `vmlinux` |

##### `iput` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee        | Location  |
| ------: | ----: | ------------: | ------: | ------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `iput.part.0` | `vmlinux` |

##### `dentry_unlink_inode` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee | Location  |
| ------: | ----: | ------------: | ------: | ------ | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `iput` | `vmlinux` |

##### `__dentry_kill` (`vmlinux`)

|  Change | Delta |             % | Samples | Callee                | Location  |
| ------: | ----: | ------------: | ------: | --------------------- | --------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `dentry_unlink_inode` | `vmlinux` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `0x5be2bc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`) ← `0x438354` ← `0x32e5d4` ← `0x32e930` ← `0x3549dc` ← `coreclr_execute_assembly` ← `0x2b948` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`) ← `corehost_main` ← `0x2026c` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`) ← `0x1f198` ← `hostfxr_main_startupinfo` ← `0x6c4c` (`/usr/share/dotnet/dotnet`) ← `0x6f08` ← `0x284c4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `0x607c` (`/usr/share/dotnet/dotnet`)

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------: | ----: | ----------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +133.3% |   +12 | 0.5% → 1.1% |  9 → 21 | `Read()` (`Newtonsoft.Json.JsonTextReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                    |
|  +33.3% |   +12 | 1.8% → 2.4% | 36 → 48 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| +128.6% |    +9 | 0.4% → 0.8% |  7 → 16 | `ParseReadNumber(ReadType, char, int32)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadNumberValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                   |
|     new |    +9 | 0.0% → 0.5% |   0 → 9 | `SetValue(object, object)` (`Newtonsoft.Json.Serialization.DynamicValueProvider`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                              |
|  +61.5% |    +8 | 0.7% → 1.1% | 13 → 21 | `Read()` (`Newtonsoft.Json.JsonTextReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  +72.7% |    +8 | 0.6% → 1.0% | 11 → 19 | `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  +53.3% |    +8 | 0.8% → 1.2% | 15 → 23 | `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| +266.7% |    +8 | 0.2% → 0.6% |  3 → 11 | `Memmove(uint8&, uint8&, native uint)` (`System.SpanHelpers`) ← `ToString()` (`System.Text.StringBuilder`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  +29.2% |    +7 | 1.2% → 1.6% | 24 → 31 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| +600.0% |    +6 | 0.1% → 0.4% |   1 → 7 | `0x128c4` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| +600.0% |    +6 | 0.1% → 0.4% |   1 → 7 | `Read()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                 |
|  +38.5% |    +5 | 0.7% → 0.9% | 13 → 18 | `ReadStringIntoBuffer(char)` (`Newtonsoft.Json.JsonTextReader`) ← `ParseProperty()` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| +500.0% |    +5 | 0.1% → 0.3% |   1 → 6 | `WriteEnd(JsonToken)` (`Newtonsoft.Json.JsonTextWriter`) ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| +166.7% |    +5 | 0.2% → 0.4% |   3 → 8 | `ValidateEnd(JsonToken)` (`Newtonsoft.Json.JsonReader`) ← `ParsePostValue(bool)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadStringValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`) |
|  +50.0% |    +5 | 0.5% → 0.8% | 10 → 15 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` (`Newtonsoft.Json.JsonWriter`) ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|     new |    +5 | 0.0% → 0.3% |   0 → 5 | `SetToken(JsonToken, object, bool)` (`Newtonsoft.Json.JsonReader`) ← `ParseReadNumber(ReadType, char, int32)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadNumberValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|     new |    +5 | 0.0% → 0.3% |   0 → 5 | `0x4116c0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`) ← `0x34e2b4` ← `0x2f06ac` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|     new |    +5 | 0.0% → 0.3% |   0 → 5 | `0x128c4` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|     new |    +5 | 0.0% → 0.3% |   0 → 5 | `SetValue(object, object)` (`Newtonsoft.Json.Serialization.DynamicValueProvider`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +57.1% |    +4 | 0.4% → 0.6% |  7 → 11 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`) ← `ParseReadNumber(ReadType, char, int32)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadNumberValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Main()` (`Profile.Program`)                                                                                                  |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `Main()` (`Profile.Program`) ← `0x5be2bc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`) ← `0x438354` ← `0x32e5d4` ← `0x32e930` ← `0x3549dc` ← `coreclr_execute_assembly` ← `0x2b948` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`) ← `corehost_main` ← `0x2026c` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`) ← `0x1f198` ← `hostfxr_main_startupinfo` ← `0x6c4c` (`/usr/share/dotnet/dotnet`) ← `0x6f08` ← `0x284c4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `0x607c` (`/usr/share/dotnet/dotnet`)

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------: | ----: | ----------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -66.7% |   -12 | 0.9% → 0.3% |  18 → 6 | `ReadStringIntoBuffer(char)` (`Newtonsoft.Json.JsonTextReader`) ← `ParseProperty()` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -63.2% |   -12 | 1.0% → 0.4% |  19 → 7 | `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                    |
|  -37.9% |   -11 | 1.5% → 0.9% | 29 → 18 | `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)` (`System.Number`) ← ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` ← `ParseReadNumber(ReadType, char, int32)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadNumberValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) |
|  -50.0% |   -11 | 1.1% → 0.6% | 22 → 11 | `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                   |
|  -12.5% |   -11 | 4.5% → 3.9% | 88 → 77 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |   -10 | 0.5% → 0.0% |  10 → 0 | `SetValue(object, object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                |
|  -56.3% |    -9 | 0.8% → 0.4% |  16 → 7 | `ParsePostValue(bool)` (`Newtonsoft.Json.JsonTextReader`) ← `Read()` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                |
|  -52.9% |    -9 | 0.9% → 0.4% |  17 → 8 | `ParseObject()` (`Newtonsoft.Json.JsonTextReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                  |
| removed |    -8 | 0.4% → 0.0% |   8 → 0 | `GetValue(object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`) ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  -53.3% |    -8 | 0.8% → 0.4% |  15 → 7 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                          |
|  -66.7% |    -8 | 0.6% → 0.2% |  12 → 4 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -38.1% |    -8 | 1.1% → 0.7% | 21 → 13 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                             |
|   -7.1% |    -6 | 4.3% → 4.0% | 85 → 79 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                       |
|  -46.2% |    -6 | 0.7% → 0.4% |  13 → 7 | `System.Collections.IList.Add(object)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -66.7% |    -6 | 0.5% → 0.2% |   9 → 3 | ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` (`System.Number`) ← ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` ← `FormatFloat(!!0, string, NumberFormatInfo)` ← `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`) ← `WriteValue(JsonWriter, PrimitiveTypeCode, object)` (`Newtonsoft.Json.JsonWriter`) ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                        |
|  -85.7% |    -6 | 0.4% → 0.1% |   7 → 1 | `MatchValueWithTrailingSeparator(string)` (`Newtonsoft.Json.JsonTextReader`) ← `ParseNull()` ← `ParseValue()` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                    |
|  -54.5% |    -6 | 0.6% → 0.3% |  11 → 5 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -83.3% |    -5 | 0.3% → 0.1% |   6 → 1 | `SetStateBasedOnCurrent()` (`Newtonsoft.Json.JsonReader`) ← `ParsePostValue(bool)` (`Newtonsoft.Json.JsonTextReader`) ← `Read()` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                    |
| removed |    -5 | 0.3% → 0.0% |   5 → 0 | `AppendWithExpansion(char&, int32)` (`System.Text.StringBuilder`) ← `WriteNull()` (`Newtonsoft.Json.JsonTextWriter`) ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  -83.3% |    -5 | 0.3% → 0.1% |   6 → 1 | `AutoComplete(JsonToken)` (`Newtonsoft.Json.JsonWriter`) ← `WriteValue(JsonWriter, PrimitiveTypeCode, object)` ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
