# Sampling profile

Collected 1,972 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Third-party      | 64.8% |   1,278 |
| Native           | 15.4% |     304 |
| Standard library | 11.1% |     219 |
| JIT              |  7.2% |     141 |
| Kernel           |  1.2% |      23 |
| Ours             |  0.4% |       7 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── … 1,957 samples (99.2%) 0x5be2bc at /usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so
│   ├── 1,945 samples (98.6%) Main() at Profile.Program
│   │   ├── 1,275 samples (64.7%) DeserializeInternal(JsonReader, Type) at Newtonsoft.Json.JsonSerializer
│   │   │   ├── 1,223 samples (62.0%) Deserialize(JsonReader, Type, bool) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
│   │   │   │   ├── 1,178 samples (59.7%, self 0.7%) CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)
│   │   │   │   │   ├── … 1,074 samples (54.5%, self 6.4%) PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
│   │   │   │   │   │   ├── 423 samples (21.5%, self 1.3%) CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)
│   │   │   │   │   │   │   ├── 254 samples (12.9%, self 2.2%) PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)
│   │   │   │   │   │   │   │   └── 210 samples (10.6%) 13 more callees, led by (6.9%) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
│   │   │   │   │   │   │   ├── 57 samples (2.9%) 0x2f06f4 at /usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so
│   │   │   │   │   │   │   │   ├── 9 samples (0.5%, self 2.5% globally) 0x128c4 at /usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1
│   │   │   │   │   │   │   │   └── 46 samples (2.3%) 6 more callees, led by (1.7%) 0x472f78
│   │   │   │   │   │   │   └── 87 samples (4.4%) 29 more callees, led by (1.1%) CreateNewList(JsonReader, JsonArrayContract, bool&)
│   │   │   │   │   │   ├── 266 samples (13.5%, self 1.2%, self 2.4% globally) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
│   │   │   │   │   │   │   └── 242 samples (12.3%) 8 more callees, led by (7.6%) ReadNumberValue(ReadType) at Newtonsoft.Json.JsonTextReader
│   │   │   │   │   │   ├── 99 samples (5.0%, self 3.0%, self 4.1% globally) ParseProperty() at Newtonsoft.Json.JsonTextReader
│   │   │   │   │   │   │   └── 35 samples (1.8%, self 5.2% globally) ReadStringIntoBuffer(char)
│   │   │   │   │   │   ├── 58 samples (2.9%, self 0.8%, self 2.1% globally) Read() at Newtonsoft.Json.JsonTextReader
│   │   │   │   │   │   │   └── 42 samples (2.1%) 2 more callees, led by (2.1%) ParsePostValue(bool)
│   │   │   │   │   │   └── 101 samples (5.1%) 16 more callees, led by (1.2%) SetValue(object, object) at Newtonsoft.Json.Serialization.ExpressionValueProvider
│   │   │   │   │   └── 91 samples (4.6%) 18 more callees, led by (2.4%) ParseProperty() at Newtonsoft.Json.JsonTextReader
│   │   │   │   └── 36 samples (1.8%) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
│   │   │   │       └── 33 samples (1.7%) 5 more callees, led by (0.9%) ParseValue() at Newtonsoft.Json.JsonTextReader
│   │   │   └── 46 samples (2.3%) SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, string&)
│   │   ├── 619 samples (31.4%) SerializeInternal(JsonWriter, object, Type) at Newtonsoft.Json.JsonSerializer
│   │   │   ├── 604 samples (30.6%) Serialize(JsonWriter, object, Type) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
│   │   │   │   ├── 590 samples (29.9%, self 6.3%) SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)
│   │   │   │   │   ├── … 188 samples (9.5%, self 3.6%) SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
│   │   │   │   │   │   ├── 56 samples (2.8%, self 1.0%, self 1.8% globally) WriteValue(JsonWriter, PrimitiveTypeCode, object) at Newtonsoft.Json.JsonWriter
│   │   │   │   │   │   │   └── 37 samples (1.9%, self 1.7%, self 2.5% globally) WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&) at Newtonsoft.Json.Utilities.JavaScriptUtils
│   │   │   │   │   │   └── 61 samples (3.1%) 20 more callees, led by (1.1%) SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)
│   │   │   │   │   ├── … 139 samples (7.0%, self 0.9%) WriteValue(JsonWriter, PrimitiveTypeCode, object) at Newtonsoft.Json.JsonWriter
│   │   │   │   │   │   └── 122 samples (6.2%) 7 more callees, led by (3.8%) WriteValue(float64) at Newtonsoft.Json.JsonTextWriter
│   │   │   │   │   ├── … 24 samples (1.2%, self 1.2%, self 2.5% globally) SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
│   │   │   │   │   └── 115 samples (5.8%) 23 more callees, led by (1.5%) GetValue(object) at Newtonsoft.Json.Serialization.ExpressionValueProvider
│   │   │   │   └── 4 samples (0.2%) SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)
│   │   │   └── 13 samples (0.7%) 3 more callees, led by (0.6%) 0x5befbc at /usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so
│   │   └── 44 samples (2.2%) 11 more callees, led by (1.0%) 0x5befbc at /usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so
│   └── 12 samples (0.6%) 11 more callees, led by (0.1%) 0x5bef80
└── 15 samples (0.8%) 0xeba8c at /usr/lib/aarch64-linux-gnu/libc.so.6 …
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                                                                                                                                   | Location                                                     |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 6.4% |     127 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                                                                                             | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 6.3% |     124 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`                                                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 5.2% |     102 | `ReadStringIntoBuffer(char)`                                                                                                                                               | `Newtonsoft.Json.JsonTextReader`                             |
| 4.1% |      81 | `ParseProperty()`                                                                                                                                                          | `Newtonsoft.Json.JsonTextReader`                             |
| 3.7% |      72 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`                                                             | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 2.5% |      50 | `0x128c4`                                                                                                                                                                  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`           |
| 2.5% |      49 | ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)``                                                | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |
| 2.5% |      49 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`                                                                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 2.4% |      48 | `ReadForType(JsonContract, bool)`                                                                                                                                          | `Newtonsoft.Json.JsonReader`                                 |
| 2.3% |      46 | ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, string&)`` | `Newtonsoft.Json.JsonSerializer`                             |
| 2.2% |      44 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                                                                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 2.1% |      41 | `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)`                                                                                        | `System.Number`                                              |
| 2.1% |      41 | `Read()`                                                                                                                                                                   | `Newtonsoft.Json.JsonTextReader`                             |
| 1.8% |      36 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                                                                                        | `Newtonsoft.Json.JsonWriter`                                 |
| 1.8% |      35 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)`                                                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 1.7% |      34 | `ReadNumberValue(ReadType)`                                                                                                                                                | `Newtonsoft.Json.JsonTextReader`                             |
| 1.7% |      33 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`                                                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 1.6% |      31 | `Memmove(uint8&, uint8&, native uint)`                                                                                                                                     | `System.SpanHelpers`                                         |
| 1.5% |      30 | `ParsePostValue(bool)`                                                                                                                                                     | `Newtonsoft.Json.JsonTextReader`                             |
| 1.5% |      29 | `0x3c`                                                                                                                                                                     | `/memfd:doublemapper`                                        |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|    % | Samples | Function                                                                                                                                                                   | Location                                                     |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 6.4% |     127 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                                                                                             | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 6.3% |     124 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`                                                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 5.2% |     102 | `ReadStringIntoBuffer(char)`                                                                                                                                               | `Newtonsoft.Json.JsonTextReader`                             |
| 4.1% |      81 | `ParseProperty()`                                                                                                                                                          | `Newtonsoft.Json.JsonTextReader`                             |
| 3.7% |      72 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`                                                             | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 2.5% |      49 | ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)``                                                | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |
| 2.5% |      49 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`                                                                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 2.4% |      48 | `ReadForType(JsonContract, bool)`                                                                                                                                          | `Newtonsoft.Json.JsonReader`                                 |
| 2.3% |      46 | ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, string&)`` | `Newtonsoft.Json.JsonSerializer`                             |
| 2.2% |      44 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                                                                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 2.1% |      41 | `Read()`                                                                                                                                                                   | `Newtonsoft.Json.JsonTextReader`                             |
| 1.8% |      36 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                                                                                        | `Newtonsoft.Json.JsonWriter`                                 |
| 1.8% |      35 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)`                                                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 1.7% |      34 | `ReadNumberValue(ReadType)`                                                                                                                                                | `Newtonsoft.Json.JsonTextReader`                             |
| 1.7% |      33 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`                                                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 1.5% |      30 | `ParsePostValue(bool)`                                                                                                                                                     | `Newtonsoft.Json.JsonTextReader`                             |
| 1.4% |      27 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                                                                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 1.2% |      24 | `ParseObject()`                                                                                                                                                            | `Newtonsoft.Json.JsonTextReader`                             |
| 1.1% |      21 | `ReadStringValue(ReadType)`                                                                                                                                                | `Newtonsoft.Json.JsonTextReader`                             |
| 0.9% |      18 | `Push(JsonContainerType)`                                                                                                                                                  | `Newtonsoft.Json.JsonReader`                                 |

##### Native

|    % | Samples | Function   | Location                                                               |
| ---: | ------: | ---------- | ---------------------------------------------------------------------- |
| 2.5% |      50 | `0x128c4`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| 0.7% |      14 | `0xa2e04`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                 |
| 0.4% |       7 | `0x12900`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| 0.4% |       7 | `0x5bef48` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.3% |       5 | `0x5bf144` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.3% |       5 | `0x4f1b04` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       4 | `0x5bf034` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       4 | `0x5bf028` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       4 | `0x5bef3c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       4 | `0x5bd958` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       4 | `0x2f0368` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       4 | `0x5bef6c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       3 | `0x3c2998` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       3 | `0x44d628` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       3 | `0x2f0e64` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       3 | `0x2efaa8` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       3 | `0x41144c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       3 | `0x4f2ce0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       3 | `0x593ce0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.1% |       2 | `0x474fc8` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### Standard library

|    % | Samples | Function                                                                                          | Location                                                                |
| ---: | ------: | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 2.1% |      41 | `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)`               | `System.Number`                                                         |
| 1.6% |      31 | `Memmove(uint8&, uint8&, native uint)`                                                            | `System.SpanHelpers`                                                    |
| 0.9% |      17 | `System.Collections.IList.Add(object)`                                                            | ``System.Collections.Generic.List`1[System.__Canon]``                   |
| 0.8% |      16 | ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` | `System.Number`                                                         |
| 0.7% |      14 | `AddWithResize(!0)`                                                                               | ``System.Collections.Generic.List`1[System.__Canon]``                   |
| 0.7% |      13 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)``            | `System.Number`                                                         |
| 0.6% |      12 | `TryRun(!!0, int32, Number/NumberBuffer&)`                                                        | `System.Number+Grisu3`                                                  |
| 0.5% |      10 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)``                      | `System.Number`                                                         |
| 0.5% |      10 | `GetType()`                                                                                       | `System.Object`                                                         |
| 0.4% |       7 | `Ctor(char[], int32, int32)`                                                                      | `System.String`                                                         |
| 0.3% |       5 | `FormatFloat(!!0, string, NumberFormatInfo)`                                                      | `System.Number`                                                         |
| 0.3% |       5 | `AppendWithExpansion(char&, int32)`                                                               | `System.Text.StringBuilder`                                             |
| 0.2% |       4 | `Write(string)`                                                                                   | `System.IO.StringWriter`                                                |
| 0.2% |       4 | `IndexOf(!0[], !0, int32, int32)`                                                                 | ``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]`` |
| 0.2% |       4 | `StelemRef(object[], native int, object)`                                                         | `System.Runtime.CompilerServices.CastHelpers`                           |
| 0.2% |       3 | `AddWithResize(!0)`                                                                               | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``     |
| 0.2% |       3 | `Concat(string, string)`                                                                          | `System.String`                                                         |
| 0.2% |       3 | `ChkCastInterface(void*, object)`                                                                 | `System.Runtime.CompilerServices.CastHelpers`                           |
| 0.2% |       3 | `NumberToFloatingPointBits(Number/NumberBuffer&)`                                                 | `System.Number`                                                         |
| 0.1% |       2 | `System.Collections.ICollection.CopyTo(Array, int32)`                                             | ``System.Collections.Generic.List`1[System.__Canon]``                   |

##### JIT

|    % | Samples | Function                                                                                                                                                   | Location              |
| ---: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| 1.5% |      29 | `0x3c`                                                                                                                                                     | `/memfd:doublemapper` |
| 1.4% |      27 | `0xbc`                                                                                                                                                     | `/memfd:doublemapper` |
| 0.7% |      13 | `0x64`                                                                                                                                                     | `/memfd:doublemapper` |
| 0.4% |       7 | `0x5ad7e8`                                                                                                                                                 | `/memfd:doublemapper` |
| 0.3% |       5 | `lambda_method3(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
| 0.3% |       5 | `0x14`                                                                                                                                                     | `/memfd:doublemapper` |
| 0.2% |       4 | `0x50`                                                                                                                                                     | `/memfd:doublemapper` |
| 0.2% |       4 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=10.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass`        |
| 0.2% |       4 | `0x1312b8`                                                                                                                                                 | `/memfd:doublemapper` |
| 0.2% |       4 | `lambda_method7(Closure /* MT: 0xffff4418d308 */, object, object)`                                                                                         | `dynamicClass`        |
| 0.2% |       3 | `lambda_method5(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
| 0.2% |       3 | `lambda_method4(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
| 0.2% |       3 | `lambda_method2(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
| 0.1% |       2 | `0xc0`                                                                                                                                                     | `/memfd:doublemapper` |
| 0.1% |       2 | `0x10`                                                                                                                                                     | `/memfd:doublemapper` |
| 0.1% |       2 | `lambda_method10(Closure /* MT: 0xffff4418d308 */, object, object)`                                                                                        | `dynamicClass`        |
| 0.1% |       2 | `0x43a608`                                                                                                                                                 | `/memfd:doublemapper` |
| 0.1% |       2 | `0x131198`                                                                                                                                                 | `/memfd:doublemapper` |
| 0.1% |       2 | `0x5c9cf8`                                                                                                                                                 | `/memfd:doublemapper` |
| 0.1% |       2 | `0x5c9d00`                                                                                                                                                 | `/memfd:doublemapper` |

##### Kernel

|    % | Samples | Function                       | Location  |
| ---: | ------: | ------------------------------ | --------- |
| 0.1% |       2 | `nr_blockdev_pages`            | `vmlinux` |
| 0.1% |       2 | `__arm64_sys_prlimit64`        | `vmlinux` |
| 0.1% |       1 | `do_dentry_open`               | `vmlinux` |
| 0.1% |       1 | `el0_svc`                      | `vmlinux` |
| 0.1% |       1 | `__account_obj_stock`          | `vmlinux` |
| 0.1% |       1 | `obj_cgroup_charge_account`    | `vmlinux` |
| 0.1% |       1 | `call_rcu`                     | `vmlinux` |
| 0.1% |       1 | `kmem_cache_alloc_noprof`      | `vmlinux` |
| 0.1% |       1 | `__arm64_sys_mmap`             | `vmlinux` |
| 0.1% |       1 | `link_path_walk`               | `vmlinux` |
| 0.1% |       1 | `lookup_fast`                  | `vmlinux` |
| 0.1% |       1 | `__arch_copy_to_user`          | `vmlinux` |
| 0.1% |       1 | `set_root`                     | `vmlinux` |
| 0.1% |       1 | `kfree`                        | `vmlinux` |
| 0.1% |       1 | `__mmap_region`                | `vmlinux` |
| 0.1% |       1 | `putname`                      | `vmlinux` |
| 0.1% |       1 | `number`                       | `vmlinux` |
| 0.1% |       1 | `dnotify_flush`                | `vmlinux` |
| 0.1% |       1 | `__d_lookup_rcu`               | `vmlinux` |
| 0.1% |       1 | `membarrier_private_expedited` | `vmlinux` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |     127 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 71.0% |      88 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 29.0% |      36 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ReadStringIntoBuffer(char)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                            | Location                         |
| ----: | ------: | --------------------------------- | -------------------------------- |
| 58.8% |      60 | `ParseProperty()`                 | `Newtonsoft.Json.JsonTextReader` |
| 40.2% |      41 | `ReadStringValue(ReadType)`       | `Newtonsoft.Json.JsonTextReader` |
|  1.0% |       1 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader`     |

##### `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 72.8% |      59 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 27.2% |      22 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 98.6% |      71 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  1.4% |       1 | `Serialize(JsonWriter, object, Type)`                                                                        | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x128c4` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|     % | Samples | Caller                                       | Location                                                               |
| ----: | ------: | -------------------------------------------- | ---------------------------------------------------------------------- |
| 18.0% |       9 | `0x2f06f4`                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 16.0% |       8 | `ParseReadString(char, ReadType)`            | `Newtonsoft.Json.JsonTextReader`                                       |
| 14.0% |       7 | `GetValue(object)`                           | `Newtonsoft.Json.Serialization.ExpressionValueProvider`                |
|  6.0% |       3 | `FormatFloat(!!0, string, NumberFormatInfo)` | `System.Number`                                                        |
|  6.0% |       3 | `WriteNull()`                                | `Newtonsoft.Json.JsonTextWriter`                                       |

##### ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)`` (`Newtonsoft.Json.Utilities.JavaScriptUtils`)

|      % | Samples | Caller                                              | Location                     |
| -----: | ------: | --------------------------------------------------- | ---------------------------- |
| 100.0% |      49 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter` |

##### `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 46.9% |      23 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 42.9% |      21 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  8.2% |       4 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  2.0% |       1 | `SerializeInternal(JsonWriter, object, Type)`                                                                  | `Newtonsoft.Json.JsonSerializer`                             |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 50.0% |      24 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 35.4% |      17 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  6.3% |       3 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  6.3% |       3 | `Deserialize(JsonReader, Type, bool)`                                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  2.1% |       1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, string&)`` (`Newtonsoft.Json.JsonSerializer`)

|      % | Samples | Caller                                  | Location                         |
| -----: | ------: | --------------------------------------- | -------------------------------- |
| 100.0% |      46 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |      44 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)` (`System.Number`)

|     % | Samples | Caller                                                                       | Location                         |
| ----: | ------: | ---------------------------------------------------------------------------- | -------------------------------- |
| 95.1% |      39 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number`                  |
|  4.9% |       2 | `ParseReadNumber(ReadType, char, int32)`                                     | `Newtonsoft.Json.JsonTextReader` |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 39.0% |      16 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 39.0% |      16 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 22.0% |       9 | `ReadForType(JsonContract, bool)`                                                                         | `Newtonsoft.Json.JsonReader`                                 |

##### `WriteValue(JsonWriter, PrimitiveTypeCode, object)` (`Newtonsoft.Json.JsonWriter`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 52.8% |      19 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 47.2% |      17 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 65.7% |      23 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 34.3% |      12 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|      % | Samples | Caller                            | Location                     |
| -----: | ------: | --------------------------------- | ---------------------------- |
| 100.0% |      34 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 48.5% |      16 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 42.4% |      14 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  6.1% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  3.0% |       1 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Memmove(uint8&, uint8&, native uint)` (`System.SpanHelpers`)

|     % | Samples | Caller                                                                                                                      | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 41.9% |      13 | `Read(char[], int32, int32)`                                                                                                | `System.IO.StringReader`                                     |
| 16.1% |       5 | ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |
| 12.9% |       4 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`                | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  9.7% |       3 | `ToString()`                                                                                                                | `System.Text.StringBuilder`                                  |
|  6.5% |       2 | `Ctor(char[], int32, int32)`                                                                                                | `System.String`                                              |

##### `ParsePostValue(bool)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                      | Location                         |
| ----: | ------: | --------------------------- | -------------------------------- |
| 70.0% |      21 | `Read()`                    | `Newtonsoft.Json.JsonTextReader` |
| 30.0% |       9 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `0x3c` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 13.8% |       4 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 13.8% |       4 | `ReadNumberValue(ReadType)`                                                    | `Newtonsoft.Json.JsonTextReader`                             |
| 13.8% |       4 | `ReadStringValue(ReadType)`                                                    | `Newtonsoft.Json.JsonTextReader`                             |
| 10.3% |       3 | `System.Collections.IList.Add(object)`                                         | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 10.3% |       3 | `ParseProperty()`                                                              | `Newtonsoft.Json.JsonTextReader`                             |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 92.6% |      25 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  7.4% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0xbc` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 18.5% |       5 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 14.8% |       4 | `ReadStringValue(ReadType)`                                                                               | `Newtonsoft.Json.JsonTextReader`                             |
| 11.1% |       3 | `Main()`                                                                                                  | `Profile.Program`                                            |
|  7.4% |       2 | `ParseProperty()`                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
|  7.4% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ParseObject()` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 79.2% |      19 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 20.8% |       5 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 90.5% |      19 | `ReadForType(JsonContract, bool)`                                              | `Newtonsoft.Json.JsonReader`                                 |
|  4.8% |       1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  4.8% |       1 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Push(JsonContainerType)` (`Newtonsoft.Json.JsonReader`)

|      % | Samples | Caller         | Location                         |
| -----: | ------: | -------------- | -------------------------------- |
| 100.0% |      18 | `ParseValue()` | `Newtonsoft.Json.JsonTextReader` |

##### `System.Collections.IList.Add(object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|     % | Samples | Caller                                                                     | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 94.1% |      16 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  5.9% |       1 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` (`System.Number`)

|      % | Samples | Caller                                                                                 | Location        |
| -----: | ------: | -------------------------------------------------------------------------------------- | --------------- |
| 100.0% |      16 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number` |

##### `0xa2e04` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |      14 | `0x5885e0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 71.4% |      10 | `System.Collections.IList.Add(object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 28.6% |       4 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` (`System.Number`)

|      % | Samples | Caller                                       | Location        |
| -----: | ------: | -------------------------------------------- | --------------- |
| 100.0% |      13 | `FormatFloat(!!0, string, NumberFormatInfo)` | `System.Number` |

##### `0x64` (`/memfd:doublemapper`)

|     % | Samples | Caller                                   | Location                                                |
| ----: | ------: | ---------------------------------------- | ------------------------------------------------------- |
| 15.4% |       2 | `ReadNumberValue(ReadType)`              | `Newtonsoft.Json.JsonTextReader`                        |
| 15.4% |       2 | `ParseValue()`                           | `Newtonsoft.Json.JsonTextReader`                        |
|  7.7% |       1 | `SetValue(object, object)`               | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |
|  7.7% |       1 | `Main()`                                 | `Profile.Program`                                       |
|  7.7% |       1 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader`                        |

##### `TryRun(!!0, int32, Number/NumberBuffer&)` (`System.Number+Grisu3`)

|      % | Samples | Caller                                                                                 | Location        |
| -----: | ------: | -------------------------------------------------------------------------------------- | --------------- |
| 100.0% |      12 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number` |

##### ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

|      % | Samples | Caller                                   | Location                         |
| -----: | ------: | ---------------------------------------- | -------------------------------- |
| 100.0% |      10 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `GetType()` (`System.Object`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 80.0% |       8 | `EnsureType(JsonReader, object, CultureInfo, JsonContract, Type)`                                              | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 20.0% |       2 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x12900` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|     % | Samples | Caller                | Location                                                               |
| ----: | ------: | --------------------- | ---------------------------------------------------------------------- |
| 28.6% |       2 | `0x2f06f4`            | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 14.3% |       1 | `0x5bf174`            | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 14.3% |       1 | `WriteValue(float64)` | `Newtonsoft.Json.JsonTextWriter`                                       |
| 14.3% |       1 | `0x5be2bc`            | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 14.3% |       1 | `GetValue(object)`    | `Newtonsoft.Json.Serialization.ExpressionValueProvider`                |

##### `0x5bef48` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                                                                                    | Location                                                               |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 28.6% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 14.3% |       1 | `0x5be2bc`                                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 14.3% |       1 | `GetValue(object)`                                                                                        | `Newtonsoft.Json.Serialization.ExpressionValueProvider`                |
| 14.3% |       1 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 14.3% |       1 | `Main()`                                                                                                  | `Profile.Program`                                                      |

##### `Ctor(char[], int32, int32)` (`System.String`)

|     % | Samples | Caller                                   | Location                         |
| ----: | ------: | ---------------------------------------- | -------------------------------- |
| 42.9% |       3 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |
| 28.6% |       2 | `ParseReadString(char, ReadType)`        | `Newtonsoft.Json.JsonTextReader` |
| 14.3% |       1 | `ReadStringValue(ReadType)`              | `Newtonsoft.Json.JsonTextReader` |
| 14.3% |       1 | `ReadNumberValue(ReadType)`              | `Newtonsoft.Json.JsonTextReader` |

##### `0x5ad7e8` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 57.1% |       4 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 42.9% |       3 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x5bf144` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                                                                                         | Location                                                               |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 40.0% |       2 | `ReadForType(JsonContract, bool)`                                                                              | `Newtonsoft.Json.JsonReader`                                           |
| 20.0% |       1 | `Main()`                                                                                                       | `Profile.Program`                                                      |
| 20.0% |       1 | `0x5be2bc`                                                                                                     | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 20.0% |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |

##### `0x4f1b04` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 40.0% |       2 | `0x47311c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 40.0% |       2 | `0x472f78` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 20.0% |       1 | `0x47013c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `FormatFloat(!!0, string, NumberFormatInfo)` (`System.Number`)

|      % | Samples | Caller                | Location                         |
| -----: | ------: | --------------------- | -------------------------------- |
| 100.0% |       5 | `WriteValue(float64)` | `Newtonsoft.Json.JsonTextWriter` |

##### `AppendWithExpansion(char&, int32)` (`System.Text.StringBuilder`)

|      % | Samples | Caller        | Location                         |
| -----: | ------: | ------------- | -------------------------------- |
| 100.0% |       5 | `WriteNull()` | `Newtonsoft.Json.JsonTextWriter` |

##### `lambda_method3(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 60.0% |       3 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 40.0% |       2 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |

##### `0x14` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 60.0% |       3 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 40.0% |       2 | `ParsePostValue(bool)`                                                                                       | `Newtonsoft.Json.JsonTextReader`                             |

##### `0x5bf034` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                       | Location                         |
| ----: | ------: | -------------------------------------------- | -------------------------------- |
| 25.0% |       1 | `WriteValue(float64)`                        | `Newtonsoft.Json.JsonTextWriter` |
| 25.0% |       1 | `ParseReadString(char, ReadType)`            | `Newtonsoft.Json.JsonTextReader` |
| 25.0% |       1 | `FormatFloat(!!0, string, NumberFormatInfo)` | `System.Number`                  |
| 25.0% |       1 | `ParseReadNumber(ReadType, char, int32)`     | `Newtonsoft.Json.JsonTextReader` |

##### `0x5bf028` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                   | Location                         |
| ----: | ------: | ---------------------------------------- | -------------------------------- |
| 50.0% |       2 | `ParseReadString(char, ReadType)`        | `Newtonsoft.Json.JsonTextReader` |
| 50.0% |       2 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `0x5bef3c` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                                                                                    | Location                                                               |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 25.0% |       1 | `GetValue(object)`                                                                                        | `Newtonsoft.Json.Serialization.ExpressionValueProvider`                |
| 25.0% |       1 | `0x5be2bc`                                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 25.0% |       1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 25.0% |       1 | `Main()`                                                                                                  | `Profile.Program`                                                      |

##### `0x5bd958` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 50.0% |       2 | `System.Collections.IList.Add(object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 25.0% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 25.0% |       1 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x2f0368` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller                                                                         | Location                                                     |
| -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% |       4 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5bef6c` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                                                                                       | Location                                                               |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| 50.0% |       2 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                                                        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 25.0% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
| 25.0% |       1 | `0x5be2bc`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `Write(string)` (`System.IO.StringWriter`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 75.0% |       3 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                          | `Newtonsoft.Json.JsonWriter`                                 |
| 25.0% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `IndexOf(!0[], !0, int32, int32)` (``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]``)

|      % | Samples | Caller                                                                                                           | Location                                                     |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       4 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `StelemRef(object[], native int, object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 50.0% |       2 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 25.0% |       1 | `AddWithResize(!0)`                                                                                          | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 25.0% |       1 | `System.Collections.IList.Add(object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |

##### `0x50` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                    | Location                                                               |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 50.0% |       2 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 25.0% |       1 | `0x5be2bc`                                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 25.0% |       1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |

##### ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=10.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` (`dynamicClass`)

|      % | Samples | Caller                                                | Location                                                     |
| -----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       4 | `CreateNewList(JsonReader, JsonArrayContract, bool&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x1312b8` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 50.0% |       2 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 25.0% |       1 | `System.Collections.IList.Add(object)`                                                                         | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 25.0% |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `lambda_method7(Closure /* MT: 0xffff4418d308 */, object, object)` (`dynamicClass`)

|     % | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 50.0% |       2 | `SetValue(object, object)`                                                     | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| 50.0% |       2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x3c2998` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                                                     | Location                                                               |
| ----: | ------: | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 66.7% |       2 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 33.3% |       1 | `0x4127ec`                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x44d628` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       3 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x2f0e64` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 33.3% |       1 | `SerializeInternal(JsonWriter, object, Type)`                                                                | `Newtonsoft.Json.JsonSerializer`                             |
| 33.3% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 33.3% |       1 | `DeserializeInternal(JsonReader, Type)`                                                                      | `Newtonsoft.Json.JsonSerializer`                             |

##### `0x2efaa8` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller                                                | Location                                              |
| -----: | ------: | ----------------------------------------------------- | ----------------------------------------------------- |
| 100.0% |       3 | `System.Collections.ICollection.CopyTo(Array, int32)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `0x41144c` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       3 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x4f2ce0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 66.7% |       2 | `0x472f94` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 33.3% |       1 | `0x472c9c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x593ce0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |       3 | `0x58da8c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|      % | Samples | Caller                    | Location                     |
| -----: | ------: | ------------------------- | ---------------------------- |
| 100.0% |       3 | `Push(JsonContainerType)` | `Newtonsoft.Json.JsonReader` |

##### `Concat(string, string)` (`System.String`)

|      % | Samples | Caller                | Location                         |
| -----: | ------: | --------------------- | -------------------------------- |
| 100.0% |       3 | `WriteValue(float64)` | `Newtonsoft.Json.JsonTextWriter` |

##### `ChkCastInterface(void*, object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % | Samples | Caller                                                                                                | Location                                                     |
| ----: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 33.3% |       1 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 33.3% |       1 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 33.3% |       1 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `NumberToFloatingPointBits(Number/NumberBuffer&)` (`System.Number`)

|      % | Samples | Caller                                                                       | Location        |
| -----: | ------: | ---------------------------------------------------------------------------- | --------------- |
| 100.0% |       3 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number` |

##### `lambda_method5(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|      % | Samples | Caller             | Location                                                |
| -----: | ------: | ------------------ | ------------------------------------------------------- |
| 100.0% |       3 | `GetValue(object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### `lambda_method4(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 33.3% |       1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 33.3% |       1 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| 33.3% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `lambda_method2(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 66.7% |       2 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 33.3% |       1 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |

##### `0x474fc8` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |       2 | `0x472f78` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       2 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0xc0` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x10` (`/memfd:doublemapper`)

|      % | Samples | Caller         | Location                         |
| -----: | ------: | -------------- | -------------------------------- |
| 100.0% |       2 | `ParseValue()` | `Newtonsoft.Json.JsonTextReader` |

##### `lambda_method10(Closure /* MT: 0xffff4418d308 */, object, object)` (`dynamicClass`)

|     % | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 50.0% |       1 | `SetValue(object, object)`                                                     | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| 50.0% |       1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x43a608` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       2 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x131198` (`/memfd:doublemapper`)

|     % | Samples | Caller                                   | Location                                                               |
| ----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------- |
| 50.0% |       1 | `0x5be2bc`                               | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 50.0% |       1 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader`                                       |

##### `0x5c9cf8` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5c9d00` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `nr_blockdev_pages` (`vmlinux`)

|      % | Samples | Caller       | Location  |
| -----: | ------: | ------------ | --------- |
| 100.0% |       2 | `si_meminfo` | `vmlinux` |

##### `__arm64_sys_prlimit64` (`vmlinux`)

|      % | Samples | Caller                       | Location  |
| -----: | ------: | ---------------------------- | --------- |
| 100.0% |       2 | `invoke_syscall.constprop.0` | `vmlinux` |

##### `do_dentry_open` (`vmlinux`)

|      % | Samples | Caller     | Location  |
| -----: | ------: | ---------- | --------- |
| 100.0% |       1 | `vfs_open` | `vmlinux` |

##### `el0_svc` (`vmlinux`)

|      % | Samples | Caller                       | Location  |
| -----: | ------: | ---------------------------- | --------- |
| 100.0% |       1 | `[selfowner] selfowner_init` | `vmlinux` |

##### `__account_obj_stock` (`vmlinux`)

|      % | Samples | Caller             | Location  |
| -----: | ------: | ------------------ | --------- |
| 100.0% |       1 | `refill_obj_stock` | `vmlinux` |

##### `obj_cgroup_charge_account` (`vmlinux`)

|      % | Samples | Caller                         | Location  |
| -----: | ------: | ------------------------------ | --------- |
| 100.0% |       1 | `__memcg_slab_post_alloc_hook` | `vmlinux` |

##### `call_rcu` (`vmlinux`)

|      % | Samples | Caller                | Location  |
| -----: | ------: | --------------------- | --------- |
| 100.0% |       1 | `security_inode_free` | `vmlinux` |

##### `kmem_cache_alloc_noprof` (`vmlinux`)

|      % | Samples | Caller        | Location  |
| -----: | ------: | ------------- | --------- |
| 100.0% |       1 | `single_open` | `vmlinux` |

##### `__arm64_sys_mmap` (`vmlinux`)

|      % | Samples | Caller       | Location  |
| -----: | ------: | ------------ | --------- |
| 100.0% |       1 | `do_el0_svc` | `vmlinux` |

##### `link_path_walk` (`vmlinux`)

|      % | Samples | Caller        | Location  |
| -----: | ------: | ------------- | --------- |
| 100.0% |       1 | `path_openat` | `vmlinux` |

##### `lookup_fast` (`vmlinux`)

|      % | Samples | Caller        | Location  |
| -----: | ------: | ------------- | --------- |
| 100.0% |       1 | `path_openat` | `vmlinux` |

##### `__arch_copy_to_user` (`vmlinux`)

|      % | Samples | Caller          | Location  |
| -----: | ------: | --------------- | --------- |
| 100.0% |       1 | `seq_read_iter` | `vmlinux` |

##### `set_root` (`vmlinux`)

|      % | Samples | Caller         | Location  |
| -----: | ------: | -------------- | --------- |
| 100.0% |       1 | `nd_jump_root` | `vmlinux` |

##### `kfree` (`vmlinux`)

|      % | Samples | Caller   | Location  |
| -----: | ------: | -------- | --------- |
| 100.0% |       1 | `kvfree` | `vmlinux` |

##### `__mmap_region` (`vmlinux`)

|      % | Samples | Caller        | Location  |
| -----: | ------: | ------------- | --------- |
| 100.0% |       1 | `mmap_region` | `vmlinux` |

##### `putname` (`vmlinux`)

|      % | Samples | Caller               | Location  |
| -----: | ------: | -------------------- | --------- |
| 100.0% |       1 | `__arm64_sys_openat` | `vmlinux` |

##### `number` (`vmlinux`)

|      % | Samples | Caller      | Location  |
| -----: | ------: | ----------- | --------- |
| 100.0% |       1 | `vsnprintf` | `vmlinux` |

##### `dnotify_flush` (`vmlinux`)

|      % | Samples | Caller              | Location  |
| -----: | ------: | ------------------- | --------- |
| 100.0% |       1 | `__arm64_sys_close` | `vmlinux` |

##### `__d_lookup_rcu` (`vmlinux`)

|      % | Samples | Caller           | Location  |
| -----: | ------: | ---------------- | --------- |
| 100.0% |       1 | `link_path_walk` | `vmlinux` |

##### `membarrier_private_expedited` (`vmlinux`)

|      % | Samples | Caller                   | Location  |
| -----: | ------: | ------------------------ | --------- |
| 100.0% |       1 | `__arm64_sys_membarrier` | `vmlinux` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                                                                                  | Location                                                                  |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 99.2% |   1,957 | `0x5be2bc`                                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,957 | `0x438354`                                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,957 | `0x32e5d4`                                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,957 | `0x32e930`                                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,957 | `0x3549dc`                                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,957 | `coreclr_execute_assembly`                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,957 | `0x2b948`                                                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |
| 99.2% |   1,957 | `corehost_main`                                                                                           | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |
| 99.2% |   1,957 | `0x2026c`                                                                                                 | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`                        |
| 99.2% |   1,957 | `0x1f198`                                                                                                 | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`                        |
| 99.2% |   1,957 | `hostfxr_main_startupinfo`                                                                                | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`                        |
| 99.2% |   1,957 | `0x6c4c`                                                                                                  | `/usr/share/dotnet/dotnet`                                                |
| 99.2% |   1,957 | `0x6f08`                                                                                                  | `/usr/share/dotnet/dotnet`                                                |
| 99.2% |   1,957 | `0x284c4`                                                                                                 | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                    |
| 99.2% |   1,957 | `__libc_start_main`                                                                                       | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                    |
| 99.2% |   1,957 | `0x607c`                                                                                                  | `/usr/share/dotnet/dotnet`                                                |
| 98.6% |   1,945 | `Main()`                                                                                                  | `Profile.Program`                                                         |
| 64.7% |   1,275 | `DeserializeInternal(JsonReader, Type)`                                                                   | `Newtonsoft.Json.JsonSerializer`                                          |
| 62.0% |   1,223 | `Deserialize(JsonReader, Type, bool)`                                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`              |
| 59.7% |   1,178 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`              |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|     % | Samples | Function                                                                                                       | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 64.7% |   1,275 | `DeserializeInternal(JsonReader, Type)`                                                                        | `Newtonsoft.Json.JsonSerializer`                             |
| 62.0% |   1,223 | `Deserialize(JsonReader, Type, bool)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 59.7% |   1,178 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 56.3% |   1,110 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 45.8% |     903 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 40.8% |     805 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 31.4% |     619 | `SerializeInternal(JsonWriter, object, Type)`                                                                  | `Newtonsoft.Json.JsonSerializer`                             |
| 30.6% |     604 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 29.9% |     590 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 22.5% |     443 | `ReadForType(JsonContract, bool)`                                                                              | `Newtonsoft.Json.JsonReader`                                 |
| 21.8% |     430 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  9.9% |     195 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                            | `Newtonsoft.Json.JsonWriter`                                 |
|  7.6% |     149 | `ReadNumberValue(ReadType)`                                                                                    | `Newtonsoft.Json.JsonTextReader`                             |
|  7.5% |     147 | `ParseProperty()`                                                                                              | `Newtonsoft.Json.JsonTextReader`                             |
|  7.4% |     146 | `ReadStringValue(ReadType)`                                                                                    | `Newtonsoft.Json.JsonTextReader`                             |
|  5.2% |     102 | `ReadStringIntoBuffer(char)`                                                                                   | `Newtonsoft.Json.JsonTextReader`                             |
|  5.1% |     101 | `Read()`                                                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
|  4.9% |      97 | `ParseReadNumber(ReadType, char, int32)`                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
|  3.8% |      75 | `WriteValue(float64)`                                                                                          | `Newtonsoft.Json.JsonTextWriter`                             |
|  3.5% |      69 | `ParsePostValue(bool)`                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |

##### Native

|     % | Samples | Function                   | Location                                                                  |
| ----: | ------: | -------------------------- | ------------------------------------------------------------------------- |
| 99.2% |   1,957 | `0x5be2bc`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,957 | `0x438354`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,957 | `0x32e5d4`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,957 | `0x32e930`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,957 | `0x3549dc`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,957 | `coreclr_execute_assembly` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,957 | `0x2b948`                  | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |
| 99.2% |   1,957 | `corehost_main`            | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |
| 99.2% |   1,957 | `0x2026c`                  | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`                        |
| 99.2% |   1,957 | `0x1f198`                  | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`                        |
| 99.2% |   1,957 | `hostfxr_main_startupinfo` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`                        |
| 99.2% |   1,957 | `0x6c4c`                   | `/usr/share/dotnet/dotnet`                                                |
| 99.2% |   1,957 | `0x6f08`                   | `/usr/share/dotnet/dotnet`                                                |
| 99.2% |   1,957 | `0x284c4`                  | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                    |
| 99.2% |   1,957 | `__libc_start_main`        | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                    |
| 99.2% |   1,957 | `0x607c`                   | `/usr/share/dotnet/dotnet`                                                |
|  5.0% |      99 | `0x474fd0`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
|  4.8% |      95 | `0x5b5194`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
|  3.4% |      67 | `0x58a318`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
|  3.4% |      67 | `0x58afdc`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |

##### Standard library

|    % | Samples | Function                                                                                          | Location                                                                |
| ---: | ------: | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 2.7% |      54 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)``                      | `System.Number`                                                         |
| 2.6% |      51 | `FormatFloat(!!0, string, NumberFormatInfo)`                                                      | `System.Number`                                                         |
| 2.1% |      42 | `Ctor(char[], int32, int32)`                                                                      | `System.String`                                                         |
| 2.1% |      41 | `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)`               | `System.Number`                                                         |
| 2.1% |      41 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)``            | `System.Number`                                                         |
| 2.1% |      41 | `System.Collections.IList.Add(object)`                                                            | ``System.Collections.Generic.List`1[System.__Canon]``                   |
| 1.6% |      31 | `Memmove(uint8&, uint8&, native uint)`                                                            | `System.SpanHelpers`                                                    |
| 0.8% |      16 | `AddWithResize(!0)`                                                                               | ``System.Collections.Generic.List`1[System.__Canon]``                   |
| 0.8% |      16 | ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` | `System.Number`                                                         |
| 0.8% |      15 | `Read(char[], int32, int32)`                                                                      | `System.IO.StringReader`                                                |
| 0.7% |      14 | `System.Collections.ICollection.CopyTo(Array, int32)`                                             | ``System.Collections.Generic.List`1[System.__Canon]``                   |
| 0.6% |      12 | `TryRun(!!0, int32, Number/NumberBuffer&)`                                                        | `System.Number+Grisu3`                                                  |
| 0.5% |      10 | `GetType()`                                                                                       | `System.Object`                                                         |
| 0.4% |       8 | `AppendWithExpansion(char&, int32)`                                                               | `System.Text.StringBuilder`                                             |
| 0.4% |       7 | `ToString()`                                                                                      | `System.Text.StringBuilder`                                             |
| 0.3% |       6 | `Write(string)`                                                                                   | `System.IO.StringWriter`                                                |
| 0.2% |       4 | `AddWithResize(!0)`                                                                               | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``     |
| 0.2% |       4 | `NumberToFloatingPointBits(Number/NumberBuffer&)`                                                 | `System.Number`                                                         |
| 0.2% |       4 | `IndexOf(!0[], !0, int32, int32)`                                                                 | ``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]`` |
| 0.2% |       4 | `StelemRef(object[], native int, object)`                                                         | `System.Runtime.CompilerServices.CastHelpers`                           |

##### JIT

|    % | Samples | Function                                                                                                                                                   | Location              |
| ---: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| 1.5% |      29 | `0x3c`                                                                                                                                                     | `/memfd:doublemapper` |
| 1.4% |      27 | `0xbc`                                                                                                                                                     | `/memfd:doublemapper` |
| 0.7% |      13 | `0x64`                                                                                                                                                     | `/memfd:doublemapper` |
| 0.4% |       7 | `0x5ad7e8`                                                                                                                                                 | `/memfd:doublemapper` |
| 0.3% |       6 | `lambda_method3(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
| 0.3% |       6 | `lambda_method2(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
| 0.3% |       5 | `0x14`                                                                                                                                                     | `/memfd:doublemapper` |
| 0.3% |       5 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=10.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass`        |
| 0.2% |       4 | `0x50`                                                                                                                                                     | `/memfd:doublemapper` |
| 0.2% |       4 | `0x1312b8`                                                                                                                                                 | `/memfd:doublemapper` |
| 0.2% |       4 | `lambda_method7(Closure /* MT: 0xffff4418d308 */, object, object)`                                                                                         | `dynamicClass`        |
| 0.2% |       3 | `lambda_method5(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
| 0.2% |       3 | `lambda_method4(Closure /* MT: 0xffff4418d308 */, object)`                                                                                                 | `dynamicClass`        |
| 0.1% |       2 | `0xc0`                                                                                                                                                     | `/memfd:doublemapper` |
| 0.1% |       2 | `0x10`                                                                                                                                                     | `/memfd:doublemapper` |
| 0.1% |       2 | `lambda_method10(Closure /* MT: 0xffff4418d308 */, object, object)`                                                                                        | `dynamicClass`        |
| 0.1% |       2 | `0x43a608`                                                                                                                                                 | `/memfd:doublemapper` |
| 0.1% |       2 | `0x131198`                                                                                                                                                 | `/memfd:doublemapper` |
| 0.1% |       2 | `0x5c9cf8`                                                                                                                                                 | `/memfd:doublemapper` |
| 0.1% |       2 | `0x5c9d00`                                                                                                                                                 | `/memfd:doublemapper` |

##### Kernel

|    % | Samples | Function                       | Location  |
| ---: | ------: | ------------------------------ | --------- |
| 1.2% |      23 | `el0_svc`                      | `vmlinux` |
| 1.2% |      23 | `[selfowner] selfowner_init`   | `vmlinux` |
| 1.2% |      23 | `el0t_64_sync`                 | `vmlinux` |
| 1.1% |      22 | `do_el0_svc`                   | `vmlinux` |
| 1.1% |      21 | `invoke_syscall.constprop.0`   | `vmlinux` |
| 0.4% |       8 | `__arm64_sys_openat`           | `vmlinux` |
| 0.4% |       7 | `path_openat`                  | `vmlinux` |
| 0.4% |       7 | `do_file_open`                 | `vmlinux` |
| 0.4% |       7 | `do_sys_openat2`               | `vmlinux` |
| 0.3% |       5 | `seq_read_iter`                | `vmlinux` |
| 0.3% |       5 | `proc_reg_read_iter`           | `vmlinux` |
| 0.3% |       5 | `vfs_read`                     | `vmlinux` |
| 0.3% |       5 | `ksys_read`                    | `vmlinux` |
| 0.3% |       5 | `__arm64_sys_read`             | `vmlinux` |
| 0.2% |       3 | `do_dentry_open`               | `vmlinux` |
| 0.2% |       3 | `vfs_open`                     | `vmlinux` |
| 0.2% |       3 | `__arm64_sys_close`            | `vmlinux` |
| 0.2% |       3 | `meminfo_proc_show`            | `vmlinux` |
| 0.1% |       2 | `obj_cgroup_charge_account`    | `vmlinux` |
| 0.1% |       2 | `__memcg_slab_post_alloc_hook` | `vmlinux` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `0x5be2bc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,957 | `0x438354` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x438354` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,957 | `0x32e5d4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x32e5d4` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,957 | `0x32e930` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x32e930` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,957 | `0x3549dc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x3549dc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller                     | Location                                                               |
| -----: | ------: | -------------------------- | ---------------------------------------------------------------------- |
| 100.0% |   1,957 | `coreclr_execute_assembly` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `coreclr_execute_assembly` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller    | Location                                                                  |
| -----: | ------: | --------- | ------------------------------------------------------------------------- |
| 100.0% |   1,957 | `0x2b948` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |

##### `0x2b948` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`)

|      % | Samples | Caller          | Location                                                                  |
| -----: | ------: | --------------- | ------------------------------------------------------------------------- |
| 100.0% |   1,957 | `corehost_main` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |

##### `corehost_main` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`)

|      % | Samples | Caller    | Location                                           |
| -----: | ------: | --------- | -------------------------------------------------- |
| 100.0% |   1,957 | `0x2026c` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `0x2026c` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

|      % | Samples | Caller    | Location                                           |
| -----: | ------: | --------- | -------------------------------------------------- |
| 100.0% |   1,957 | `0x1f198` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `0x1f198` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

|      % | Samples | Caller                     | Location                                           |
| -----: | ------: | -------------------------- | -------------------------------------------------- |
| 100.0% |   1,957 | `hostfxr_main_startupinfo` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `hostfxr_main_startupinfo` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

|      % | Samples | Caller   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |   1,957 | `0x6c4c` | `/usr/share/dotnet/dotnet` |

##### `0x6c4c` (`/usr/share/dotnet/dotnet`)

|      % | Samples | Caller   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |   1,957 | `0x6f08` | `/usr/share/dotnet/dotnet` |

##### `0x6f08` (`/usr/share/dotnet/dotnet`)

|      % | Samples | Caller    | Location                               |
| -----: | ------: | --------- | -------------------------------------- |
| 100.0% |   1,957 | `0x284c4` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x284c4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |   1,957 | `__libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |   1,957 | `0x607c` | `/usr/share/dotnet/dotnet` |

##### `Main()` (`Profile.Program`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,945 | `0x5be2bc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|      % | Samples | Caller   | Location          |
| -----: | ------: | -------- | ----------------- |
| 100.0% |   1,275 | `Main()` | `Profile.Program` |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % | Samples | Caller                                  | Location                         |
| -----: | ------: | --------------------------------------- | -------------------------------- |
| 100.0% |   1,223 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |   1,178 | `Deserialize(JsonReader, Type, bool)`                                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  55.3% |     652 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |   1,110 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |     903 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   0.2% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |     805 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|      % | Samples | Caller   | Location          |
| -----: | ------: | -------- | ----------------- |
| 100.0% |     619 | `Main()` | `Profile.Program` |

##### `Serialize(JsonWriter, object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % | Samples | Caller                                        | Location                         |
| -----: | ------: | --------------------------------------------- | -------------------------------- |
| 100.0% |     604 | `SerializeInternal(JsonWriter, object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |     590 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  51.4% |     303 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 60.0% |     266 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 30.9% |     137 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  8.1% |      36 | `Deserialize(JsonReader, Type, bool)`                                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.7% |       3 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.2% |       1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 99.8% |     429 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.2% |       1 | `Serialize(JsonWriter, object, Type)`                                                                        | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `WriteValue(JsonWriter, PrimitiveTypeCode, object)` (`Newtonsoft.Json.JsonWriter`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 71.3% |     139 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 28.7% |      56 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|      % | Samples | Caller                            | Location                     |
| -----: | ------: | --------------------------------- | ---------------------------- |
| 100.0% |     149 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 67.3% |      99 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 32.7% |      48 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 98.6% |     144 | `ReadForType(JsonContract, bool)`                                              | `Newtonsoft.Json.JsonReader`                                 |
|  0.7% |       1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.7% |       1 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadStringIntoBuffer(char)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                            | Location                         |
| ----: | ------: | --------------------------------- | -------------------------------- |
| 58.8% |      60 | `ParseProperty()`                 | `Newtonsoft.Json.JsonTextReader` |
| 40.2% |      41 | `ReadStringValue(ReadType)`       | `Newtonsoft.Json.JsonTextReader` |
|  1.0% |       1 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader`     |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 57.4% |      58 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 23.8% |      24 | `ReadForType(JsonContract, bool)`                                                                         | `Newtonsoft.Json.JsonReader`                                 |
| 15.8% |      16 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  3.0% |       3 | `Deserialize(JsonReader, Type, bool)`                                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x474fd0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 39.4% |      39 | `0x472f78` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 30.3% |      30 | `0x47311c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 30.3% |      30 | `0x472c7c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `ParseReadNumber(ReadType, char, int32)` (`Newtonsoft.Json.JsonTextReader`)

|      % | Samples | Caller                      | Location                         |
| -----: | ------: | --------------------------- | -------------------------------- |
| 100.0% |      97 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `0x5b5194` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |      95 | `0x474fd0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 98.7% |      74 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                          | `Newtonsoft.Json.JsonWriter`                                 |
|  1.3% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ParsePostValue(bool)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                      | Location                         |
| ----: | ------: | --------------------------- | -------------------------------- |
| 68.1% |      47 | `Read()`                    | `Newtonsoft.Json.JsonTextReader` |
| 31.9% |      22 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `0x58a318` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |      67 | `0x58afdc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x58afdc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |      67 | `0x5b5194` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

|      % | Samples | Caller                                   | Location                         |
| -----: | ------: | ---------------------------------------- | -------------------------------- |
| 100.0% |      54 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `FormatFloat(!!0, string, NumberFormatInfo)` (`System.Number`)

|      % | Samples | Caller                | Location                         |
| -----: | ------: | --------------------- | -------------------------------- |
| 100.0% |      51 | `WriteValue(float64)` | `Newtonsoft.Json.JsonTextWriter` |

##### `Ctor(char[], int32, int32)` (`System.String`)

|     % | Samples | Caller                                   | Location                         |
| ----: | ------: | ---------------------------------------- | -------------------------------- |
| 78.6% |      33 | `ParseReadString(char, ReadType)`        | `Newtonsoft.Json.JsonTextReader` |
| 16.7% |       7 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |
|  2.4% |       1 | `ReadStringValue(ReadType)`              | `Newtonsoft.Json.JsonTextReader` |
|  2.4% |       1 | `ReadNumberValue(ReadType)`              | `Newtonsoft.Json.JsonTextReader` |

##### `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)` (`System.Number`)

|     % | Samples | Caller                                                                       | Location                         |
| ----: | ------: | ---------------------------------------------------------------------------- | -------------------------------- |
| 95.1% |      39 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number`                  |
|  4.9% |       2 | `ParseReadNumber(ReadType, char, int32)`                                     | `Newtonsoft.Json.JsonTextReader` |

##### ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` (`System.Number`)

|      % | Samples | Caller                                       | Location        |
| -----: | ------: | -------------------------------------------- | --------------- |
| 100.0% |      41 | `FormatFloat(!!0, string, NumberFormatInfo)` | `System.Number` |

##### `System.Collections.IList.Add(object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|     % | Samples | Caller                                                                     | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 97.6% |      40 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  2.4% |       1 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Memmove(uint8&, uint8&, native uint)` (`System.SpanHelpers`)

|     % | Samples | Caller                                                                                                                      | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 41.9% |      13 | `Read(char[], int32, int32)`                                                                                                | `System.IO.StringReader`                                     |
| 16.1% |       5 | ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |
| 12.9% |       4 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`                | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  9.7% |       3 | `ToString()`                                                                                                                | `System.Text.StringBuilder`                                  |
|  6.5% |       2 | `Ctor(char[], int32, int32)`                                                                                                | `System.String`                                              |

##### `0x3c` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 13.8% |       4 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 13.8% |       4 | `ReadNumberValue(ReadType)`                                                    | `Newtonsoft.Json.JsonTextReader`                             |
| 13.8% |       4 | `ReadStringValue(ReadType)`                                                    | `Newtonsoft.Json.JsonTextReader`                             |
| 10.3% |       3 | `System.Collections.IList.Add(object)`                                         | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 10.3% |       3 | `ParseProperty()`                                                              | `Newtonsoft.Json.JsonTextReader`                             |

##### `0xbc` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 18.5% |       5 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 14.8% |       4 | `ReadStringValue(ReadType)`                                                                               | `Newtonsoft.Json.JsonTextReader`                             |
| 11.1% |       3 | `Main()`                                                                                                  | `Profile.Program`                                            |
|  7.4% |       2 | `ParseProperty()`                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
|  7.4% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `el0_svc` (`vmlinux`)

|      % | Samples | Caller                       | Location  |
| -----: | ------: | ---------------------------- | --------- |
| 100.0% |      23 | `[selfowner] selfowner_init` | `vmlinux` |

##### `[selfowner] selfowner_init` (`vmlinux`)

|      % | Samples | Caller         | Location  |
| -----: | ------: | -------------- | --------- |
| 100.0% |      23 | `el0t_64_sync` | `vmlinux` |

##### `el0t_64_sync` (`vmlinux`)

|     % | Samples | Caller             | Location                               |
| ----: | ------: | ------------------ | -------------------------------------- |
| 34.8% |       8 | `__open`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 21.7% |       5 | `__read`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  8.7% |       2 | `syscall`          | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  8.7% |       2 | `mmap`             | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  8.7% |       2 | `__close_nocancel` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `do_el0_svc` (`vmlinux`)

|      % | Samples | Caller    | Location  |
| -----: | ------: | --------- | --------- |
| 100.0% |      22 | `el0_svc` | `vmlinux` |

##### `invoke_syscall.constprop.0` (`vmlinux`)

|      % | Samples | Caller       | Location  |
| -----: | ------: | ------------ | --------- |
| 100.0% |      21 | `do_el0_svc` | `vmlinux` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 62.5% |      10 | `System.Collections.IList.Add(object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 37.5% |       6 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` (`System.Number`)

|      % | Samples | Caller                                                                                 | Location        |
| -----: | ------: | -------------------------------------------------------------------------------------- | --------------- |
| 100.0% |      16 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number` |

##### `Read(char[], int32, int32)` (`System.IO.StringReader`)

|      % | Samples | Caller         | Location                         |
| -----: | ------: | -------------- | -------------------------------- |
| 100.0% |      15 | `ParseValue()` | `Newtonsoft.Json.JsonTextReader` |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |      14 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x64` (`/memfd:doublemapper`)

|     % | Samples | Caller                                   | Location                                                |
| ----: | ------: | ---------------------------------------- | ------------------------------------------------------- |
| 15.4% |       2 | `ReadNumberValue(ReadType)`              | `Newtonsoft.Json.JsonTextReader`                        |
| 15.4% |       2 | `ParseValue()`                           | `Newtonsoft.Json.JsonTextReader`                        |
|  7.7% |       1 | `SetValue(object, object)`               | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |
|  7.7% |       1 | `Main()`                                 | `Profile.Program`                                       |
|  7.7% |       1 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader`                        |

##### `TryRun(!!0, int32, Number/NumberBuffer&)` (`System.Number+Grisu3`)

|      % | Samples | Caller                                                                                 | Location        |
| -----: | ------: | -------------------------------------------------------------------------------------- | --------------- |
| 100.0% |      12 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number` |

##### `GetType()` (`System.Object`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 80.0% |       8 | `EnsureType(JsonReader, object, CultureInfo, JsonContract, Type)`                                              | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 20.0% |       2 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `AppendWithExpansion(char&, int32)` (`System.Text.StringBuilder`)

|      % | Samples | Caller        | Location                         |
| -----: | ------: | ------------- | -------------------------------- |
| 100.0% |       8 | `WriteNull()` | `Newtonsoft.Json.JsonTextWriter` |

##### `__arm64_sys_openat` (`vmlinux`)

|      % | Samples | Caller                       | Location  |
| -----: | ------: | ---------------------------- | --------- |
| 100.0% |       8 | `invoke_syscall.constprop.0` | `vmlinux` |

##### `ToString()` (`System.Text.StringBuilder`)

|      % | Samples | Caller   | Location          |
| -----: | ------: | -------- | ----------------- |
| 100.0% |       7 | `Main()` | `Profile.Program` |

##### `0x5ad7e8` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 57.1% |       4 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 42.9% |       3 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `path_openat` (`vmlinux`)

|      % | Samples | Caller         | Location  |
| -----: | ------: | -------------- | --------- |
| 100.0% |       7 | `do_file_open` | `vmlinux` |

##### `do_file_open` (`vmlinux`)

|      % | Samples | Caller           | Location  |
| -----: | ------: | ---------------- | --------- |
| 100.0% |       7 | `do_sys_openat2` | `vmlinux` |

##### `do_sys_openat2` (`vmlinux`)

|      % | Samples | Caller               | Location  |
| -----: | ------: | -------------------- | --------- |
| 100.0% |       7 | `__arm64_sys_openat` | `vmlinux` |

##### `Write(string)` (`System.IO.StringWriter`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 83.3% |       5 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                          | `Newtonsoft.Json.JsonWriter`                                 |
| 16.7% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `lambda_method3(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 50.0% |       3 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| 50.0% |       3 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `lambda_method2(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 66.7% |       4 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| 33.3% |       2 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x14` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 60.0% |       3 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 40.0% |       2 | `ParsePostValue(bool)`                                                                                       | `Newtonsoft.Json.JsonTextReader`                             |

##### ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=10.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` (`dynamicClass`)

|      % | Samples | Caller                                                | Location                                                     |
| -----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       5 | `CreateNewList(JsonReader, JsonArrayContract, bool&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `seq_read_iter` (`vmlinux`)

|      % | Samples | Caller               | Location  |
| -----: | ------: | -------------------- | --------- |
| 100.0% |       5 | `proc_reg_read_iter` | `vmlinux` |

##### `proc_reg_read_iter` (`vmlinux`)

|      % | Samples | Caller     | Location  |
| -----: | ------: | ---------- | --------- |
| 100.0% |       5 | `vfs_read` | `vmlinux` |

##### `vfs_read` (`vmlinux`)

|      % | Samples | Caller      | Location  |
| -----: | ------: | ----------- | --------- |
| 100.0% |       5 | `ksys_read` | `vmlinux` |

##### `ksys_read` (`vmlinux`)

|      % | Samples | Caller             | Location  |
| -----: | ------: | ------------------ | --------- |
| 100.0% |       5 | `__arm64_sys_read` | `vmlinux` |

##### `__arm64_sys_read` (`vmlinux`)

|      % | Samples | Caller                       | Location  |
| -----: | ------: | ---------------------------- | --------- |
| 100.0% |       5 | `invoke_syscall.constprop.0` | `vmlinux` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 75.0% |       3 | `Push(JsonContainerType)`                                                                                      | `Newtonsoft.Json.JsonReader`                                 |
| 25.0% |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `NumberToFloatingPointBits(Number/NumberBuffer&)` (`System.Number`)

|      % | Samples | Caller                                                                       | Location        |
| -----: | ------: | ---------------------------------------------------------------------------- | --------------- |
| 100.0% |       4 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number` |

##### `IndexOf(!0[], !0, int32, int32)` (``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]``)

|      % | Samples | Caller                                                                                                           | Location                                                     |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       4 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `StelemRef(object[], native int, object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 50.0% |       2 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 25.0% |       1 | `AddWithResize(!0)`                                                                                          | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 25.0% |       1 | `System.Collections.IList.Add(object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |

##### `0x50` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                    | Location                                                               |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 50.0% |       2 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 25.0% |       1 | `0x5be2bc`                                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 25.0% |       1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |

##### `0x1312b8` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 50.0% |       2 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 25.0% |       1 | `System.Collections.IList.Add(object)`                                                                         | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 25.0% |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `lambda_method7(Closure /* MT: 0xffff4418d308 */, object, object)` (`dynamicClass`)

|     % | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 50.0% |       2 | `SetValue(object, object)`                                                     | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| 50.0% |       2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `lambda_method5(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|      % | Samples | Caller             | Location                                                |
| -----: | ------: | ------------------ | ------------------------------------------------------- |
| 100.0% |       3 | `GetValue(object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### `lambda_method4(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 33.3% |       1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 33.3% |       1 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| 33.3% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `do_dentry_open` (`vmlinux`)

|      % | Samples | Caller     | Location  |
| -----: | ------: | ---------- | --------- |
| 100.0% |       3 | `vfs_open` | `vmlinux` |

##### `vfs_open` (`vmlinux`)

|      % | Samples | Caller        | Location  |
| -----: | ------: | ------------- | --------- |
| 100.0% |       3 | `path_openat` | `vmlinux` |

##### `__arm64_sys_close` (`vmlinux`)

|      % | Samples | Caller                       | Location  |
| -----: | ------: | ---------------------------- | --------- |
| 100.0% |       3 | `invoke_syscall.constprop.0` | `vmlinux` |

##### `meminfo_proc_show` (`vmlinux`)

|      % | Samples | Caller          | Location  |
| -----: | ------: | --------------- | --------- |
| 100.0% |       3 | `seq_read_iter` | `vmlinux` |

##### `0xc0` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x10` (`/memfd:doublemapper`)

|      % | Samples | Caller         | Location                         |
| -----: | ------: | -------------- | -------------------------------- |
| 100.0% |       2 | `ParseValue()` | `Newtonsoft.Json.JsonTextReader` |

##### `lambda_method10(Closure /* MT: 0xffff4418d308 */, object, object)` (`dynamicClass`)

|     % | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 50.0% |       1 | `SetValue(object, object)`                                                     | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| 50.0% |       1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x43a608` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       2 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x131198` (`/memfd:doublemapper`)

|     % | Samples | Caller                                   | Location                                                               |
| ----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------- |
| 50.0% |       1 | `0x5be2bc`                               | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 50.0% |       1 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader`                                       |

##### `0x5c9cf8` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5c9d00` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `obj_cgroup_charge_account` (`vmlinux`)

|      % | Samples | Caller                         | Location  |
| -----: | ------: | ------------------------------ | --------- |
| 100.0% |       2 | `__memcg_slab_post_alloc_hook` | `vmlinux` |

##### `__memcg_slab_post_alloc_hook` (`vmlinux`)

|     % | Samples | Caller                    | Location  |
| ----: | ------: | ------------------------- | --------- |
| 50.0% |       1 | `__kvmalloc_node_noprof`  | `vmlinux` |
| 50.0% |       1 | `kmem_cache_alloc_noprof` | `vmlinux` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `0x5be2bc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 99.4% |   1,945 | `Main()`   | `Profile.Program`                                                      |
|  0.1% |       2 | `0x5bef80` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  0.1% |       1 | `0x5bef48` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  0.1% |       1 | `0xbc`     | `/memfd:doublemapper`                                                  |
|  0.1% |       1 | `0x50`     | `/memfd:doublemapper`                                                  |

##### `0x438354` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Callee     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,957 | `0x5be2bc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x32e5d4` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Callee     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,957 | `0x438354` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x32e930` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Callee     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,957 | `0x32e5d4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x3549dc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Callee     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,957 | `0x32e930` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `coreclr_execute_assembly` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Callee     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,957 | `0x3549dc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x2b948` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`)

|      % | Samples | Callee                     | Location                                                               |
| -----: | ------: | -------------------------- | ---------------------------------------------------------------------- |
| 100.0% |   1,957 | `coreclr_execute_assembly` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `corehost_main` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`)

|      % | Samples | Callee    | Location                                                                  |
| -----: | ------: | --------- | ------------------------------------------------------------------------- |
| 100.0% |   1,957 | `0x2b948` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |

##### `0x2026c` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

|      % | Samples | Callee          | Location                                                                  |
| -----: | ------: | --------------- | ------------------------------------------------------------------------- |
| 100.0% |   1,957 | `corehost_main` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |

##### `0x1f198` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

|      % | Samples | Callee    | Location                                           |
| -----: | ------: | --------- | -------------------------------------------------- |
| 100.0% |   1,957 | `0x2026c` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `hostfxr_main_startupinfo` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

|      % | Samples | Callee    | Location                                           |
| -----: | ------: | --------- | -------------------------------------------------- |
| 100.0% |   1,957 | `0x1f198` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `0x6c4c` (`/usr/share/dotnet/dotnet`)

|      % | Samples | Callee                     | Location                                           |
| -----: | ------: | -------------------------- | -------------------------------------------------- |
| 100.0% |   1,957 | `hostfxr_main_startupinfo` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `0x6f08` (`/usr/share/dotnet/dotnet`)

|      % | Samples | Callee   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |   1,957 | `0x6c4c` | `/usr/share/dotnet/dotnet` |

##### `0x284c4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |   1,957 | `0x6f08` | `/usr/share/dotnet/dotnet` |

##### `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee    | Location                               |
| -----: | ------: | --------- | -------------------------------------- |
| 100.0% |   1,957 | `0x284c4` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x607c` (`/usr/share/dotnet/dotnet`)

|      % | Samples | Callee              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |   1,957 | `__libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `Main()` (`Profile.Program`)

|     % | Samples | Callee                                        | Location                                                               |
| ----: | ------: | --------------------------------------------- | ---------------------------------------------------------------------- |
| 65.6% |   1,275 | `DeserializeInternal(JsonReader, Type)`       | `Newtonsoft.Json.JsonSerializer`                                       |
| 31.8% |     619 | `SerializeInternal(JsonWriter, object, Type)` | `Newtonsoft.Json.JsonSerializer`                                       |
|  1.0% |      19 | `0x5befbc`                                    | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  0.4% |       7 | `ToString()`                                  | `System.Text.StringBuilder`                                            |
|  0.3% |       6 | `0x5bf174`                                    | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % | Samples | Callee                                                                                                                                                                     | Location                                                               |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 95.9% |   1,223 | `Deserialize(JsonReader, Type, bool)`                                                                                                                                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|  3.6% |      46 | ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, string&)`` | `Newtonsoft.Json.JsonSerializer`                                       |
|  0.1% |       1 | `0x2f0e64`                                                                                                                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  0.1% |       1 | `0xbc`                                                                                                                                                                     | `/memfd:doublemapper`                                                  |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % | Samples | Callee                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 96.3% |   1,178 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  2.9% |      36 | `ReadForType(JsonContract, bool)`                                                                         | `Newtonsoft.Json.JsonReader`                                 |
|  0.2% |       3 | `Read()`                                                                                                  | `Newtonsoft.Json.JsonTextReader`                             |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % | Samples | Callee                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 94.2% |   1,110 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  4.1% |      48 | `ParseProperty()`                                                              | `Newtonsoft.Json.JsonTextReader`                             |
|  1.4% |      16 | `Read()`                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
|  0.4% |       5 | `ParseObject()`                                                                | `Newtonsoft.Json.JsonTextReader`                             |
|  0.2% |       2 | `0xc0`                                                                         | `/memfd:doublemapper`                                        |

##### `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % | Samples | Callee                                                                     | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 81.4% |     903 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 24.0% |     266 | `ReadForType(JsonContract, bool)`                                          | `Newtonsoft.Json.JsonReader`                                 |
|  8.9% |      99 | `ParseProperty()`                                                          | `Newtonsoft.Json.JsonTextReader`                             |
|  5.2% |      58 | `Read()`                                                                   | `Newtonsoft.Json.JsonTextReader`                             |
|  2.1% |      23 | `SetValue(object, object)`                                                 | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % | Samples | Callee                                                                     | Location                                                               |
| ----: | ------: | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 89.1% |     805 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|  6.3% |      57 | `0x2f06f4`                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  2.3% |      21 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|  1.6% |      14 | `System.Collections.ICollection.CopyTo(Array, int32)`                      | ``System.Collections.Generic.List`1[System.__Canon]``                  |
|  1.4% |      13 | `0x2f06ac`                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % | Samples | Callee                                                                                                           | Location                                                     |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 81.0% |     652 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 17.0% |     137 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  5.0% |      40 | `System.Collections.IList.Add(object)`                                                                           | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  1.7% |      14 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.9% |       7 | `EnsureType(JsonReader, object, CultureInfo, JsonContract, Type)`                                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % | Samples | Callee                                                                                                | Location                                                               |
| ----: | ------: | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 97.6% |     604 | `Serialize(JsonWriter, object, Type)`                                                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
|  1.8% |      11 | `0x5befbc`                                                                                            | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  0.2% |       1 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
|  0.2% |       1 | `0x2f0e64`                                                                                            | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `Serialize(JsonWriter, object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % | Samples | Callee                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 97.7% |     590 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.7% |       4 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.5% |       3 | `0x5ad7e8`                                                                                                   | `/memfd:doublemapper`                                        |
|  0.2% |       1 | `GetCloseTokenForType(JsonContainerType)`                                                                    | `Newtonsoft.Json.JsonWriter`                                 |
|  0.2% |       1 | `0x3c`                                                                                                       | `/memfd:doublemapper`                                        |

##### `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % | Samples | Callee                                                                                                           | Location                                                     |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 72.7% |     429 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 23.6% |     139 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                              | `Newtonsoft.Json.JsonWriter`                                 |
|  5.1% |      30 | `GetValue(object)`                                                                                               | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
|  4.4% |      26 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  4.1% |      24 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|     % | Samples | Callee                                  | Location                         |
| ----: | ------: | --------------------------------------- | -------------------------------- |
| 33.6% |     149 | `ReadNumberValue(ReadType)`             | `Newtonsoft.Json.JsonTextReader` |
| 32.5% |     144 | `ReadStringValue(ReadType)`             | `Newtonsoft.Json.JsonTextReader` |
| 14.9% |      66 | `ParseValue()`                          | `Newtonsoft.Json.JsonTextReader` |
|  5.4% |      24 | `Read()`                                | `Newtonsoft.Json.JsonTextReader` |
|  0.5% |       2 | `FinishReadQuotedStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % | Samples | Callee                                                                                                           | Location                                                     |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 70.5% |     303 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 13.0% |      56 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                              | `Newtonsoft.Json.JsonWriter`                                 |
|  4.9% |      21 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  3.3% |      14 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.9% |       4 | `0x5ad7e8`                                                                                                       | `/memfd:doublemapper`                                        |

##### `WriteValue(JsonWriter, PrimitiveTypeCode, object)` (`Newtonsoft.Json.JsonWriter`)

|     % | Samples | Callee                                                                                                                      | Location                                                               |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 37.9% |      74 | `WriteValue(float64)`                                                                                                       | `Newtonsoft.Json.JsonTextWriter`                                       |
| 27.7% |      54 | ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                            |
|  5.1% |      10 | `0x5bf174`                                                                                                                  | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  4.6% |       9 | `WriteIntegerValue(int32)`                                                                                                  | `Newtonsoft.Json.JsonTextWriter`                                       |
|  3.1% |       6 | `AutoComplete(JsonToken)`                                                                                                   | `Newtonsoft.Json.JsonWriter`                                           |

##### `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Callee                                   | Location                         |
| ----: | ------: | ---------------------------------------- | -------------------------------- |
| 65.1% |      97 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |
|  6.0% |       9 | `ReadNumberCharIntoBuffer(char, int32)`  | `Newtonsoft.Json.JsonTextReader` |
|  2.7% |       4 | `0x3c`                                   | `/memfd:doublemapper`            |
|  1.3% |       2 | `0x64`                                   | `/memfd:doublemapper`            |
|  0.7% |       1 | `Ctor(char[], int32, int32)`             | `System.String`                  |

##### `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Callee                       | Location                         |
| ----: | ------: | ---------------------------- | -------------------------------- |
| 40.8% |      60 | `ReadStringIntoBuffer(char)` | `Newtonsoft.Json.JsonTextReader` |
|  2.0% |       3 | `0x3c`                       | `/memfd:doublemapper`            |
|  1.4% |       2 | `0xbc`                       | `/memfd:doublemapper`            |
|  0.7% |       1 | `0x64`                       | `/memfd:doublemapper`            |

##### `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Callee                            | Location                         |
| ----: | ------: | --------------------------------- | -------------------------------- |
| 34.9% |      51 | `ParseReadString(char, ReadType)` | `Newtonsoft.Json.JsonTextReader` |
| 28.1% |      41 | `ReadStringIntoBuffer(char)`      | `Newtonsoft.Json.JsonTextReader` |
| 15.1% |      22 | `ParsePostValue(bool)`            | `Newtonsoft.Json.JsonTextReader` |
|  2.7% |       4 | `0xbc`                            | `/memfd:doublemapper`            |
|  2.7% |       4 | `0x3c`                            | `/memfd:doublemapper`            |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Callee                     | Location                                                               |
| ----: | ------: | -------------------------- | ---------------------------------------------------------------------- |
| 46.5% |      47 | `ParsePostValue(bool)`     | `Newtonsoft.Json.JsonTextReader`                                       |
|  8.9% |       9 | `0x5bf174`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  1.0% |       1 | `ReadChars(int32, bool)`   | `Newtonsoft.Json.JsonTextReader`                                       |
|  1.0% |       1 | `SetStateBasedOnCurrent()` | `Newtonsoft.Json.JsonReader`                                           |
|  1.0% |       1 | `0x3c`                     | `/memfd:doublemapper`                                                  |

##### `0x474fd0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 96.0% |      95 | `0x5b5194` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  1.0% |       1 | `0x5b5174` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  1.0% |       1 | `0x5b51e4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  1.0% |       1 | `0x5b5214` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  1.0% |       1 | `0x5b50c4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `ParseReadNumber(ReadType, char, int32)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Callee                                                                       | Location                                           |
| ----: | ------: | ---------------------------------------------------------------------------- | -------------------------------------------------- |
| 55.7% |      54 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number`                                    |
|  7.2% |       7 | `Ctor(char[], int32, int32)`                                                 | `System.String`                                    |
|  6.2% |       6 | `SetToken(JsonToken, object, bool)`                                          | `Newtonsoft.Json.JsonReader`                       |
|  5.2% |       5 | `Get(int32)`                                                                 | `Newtonsoft.Json.Utilities.BoxedPrimitives`        |
|  2.1% |       2 | `0x128c4`                                                                    | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x5b5194` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 70.5% |      67 | `0x58afdc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 25.3% |      24 | `0x58b034` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  2.1% |       2 | `0x58ada8` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  1.1% |       1 | `0x58adf4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  1.1% |       1 | `0x58ad70` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`)

|     % | Samples | Callee                                       | Location                                                               |
| ----: | ------: | -------------------------------------------- | ---------------------------------------------------------------------- |
| 68.0% |      51 | `FormatFloat(!!0, string, NumberFormatInfo)` | `System.Number`                                                        |
|  4.0% |       3 | `Concat(string, string)`                     | `System.String`                                                        |
|  2.7% |       2 | `0x128c4`                                    | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|  1.3% |       1 | `0x5bf034`                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  1.3% |       1 | `0x5bf000`                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `ParsePostValue(bool)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Callee                              | Location                     |
| ----: | ------: | ----------------------------------- | ---------------------------- |
| 31.9% |      22 | `ValidateEnd(JsonToken)`            | `Newtonsoft.Json.JsonReader` |
| 14.5% |      10 | `SetStateBasedOnCurrent()`          | `Newtonsoft.Json.JsonReader` |
|  4.3% |       3 | `GetTypeForCloseToken(JsonToken)`   | `Newtonsoft.Json.JsonReader` |
|  2.9% |       2 | `0x14`                              | `/memfd:doublemapper`        |
|  1.4% |       1 | `SetToken(JsonToken, object, bool)` | `Newtonsoft.Json.JsonReader` |

##### `0x58a318` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 91.0% |      61 | `0x588ddc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  6.0% |       4 | `0x588ce0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  1.5% |       1 | `0x588cac` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  1.5% |       1 | `0x588e78` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x58afdc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Callee     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |      67 | `0x58a318` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

|     % | Samples | Callee                                                                              | Location        |
| ----: | ------: | ----------------------------------------------------------------------------------- | --------------- |
| 72.2% |      39 | `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)` | `System.Number` |
|  7.4% |       4 | `NumberToFloatingPointBits(Number/NumberBuffer&)`                                   | `System.Number` |
|  1.9% |       1 | `DigitsToUInt64(uint8*, int32)`                                                     | `System.Number` |

##### `FormatFloat(!!0, string, NumberFormatInfo)` (`System.Number`)

|     % | Samples | Callee                                                                                 | Location                                                               |
| ----: | ------: | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 80.4% |      41 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number`                                                        |
|  5.9% |       3 | `0x128c4`                                                                              | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|  2.0% |       1 | `0x5bf034`                                                                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  2.0% |       1 | ``Ctor(ReadOnlySpan`1<char>)``                                                         | `System.String`                                                        |

##### `Ctor(char[], int32, int32)` (`System.String`)

|     % | Samples | Callee                                 | Location                                                               |
| ----: | ------: | -------------------------------------- | ---------------------------------------------------------------------- |
| 76.2% |      32 | `0x5bf174`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  4.8% |       2 | `Memmove(uint8&, uint8&, native uint)` | `System.SpanHelpers`                                                   |
|  2.4% |       1 | `0x5bf15c`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` (`System.Number`)

|     % | Samples | Callee                                                                                            | Location               |
| ----: | ------: | ------------------------------------------------------------------------------------------------- | ---------------------- |
| 39.0% |      16 | ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` | `System.Number`        |
| 29.3% |      12 | `TryRun(!!0, int32, Number/NumberBuffer&)`                                                        | `System.Number+Grisu3` |

##### `System.Collections.IList.Add(object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|     % | Samples | Callee              | Location                                                               |
| ----: | ------: | ------------------- | ---------------------------------------------------------------------- |
| 24.4% |      10 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[System.__Canon]``                  |
|  7.3% |       3 | `0x3c`              | `/memfd:doublemapper`                                                  |
|  4.9% |       2 | `0x5bd958`          | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  4.9% |       2 | `0x128c4`           | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|  2.4% |       1 | `0x5bf12c`          | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `el0_svc` (`vmlinux`)

|     % | Samples | Callee       | Location  |
| ----: | ------: | ------------ | --------- |
| 95.7% |      22 | `do_el0_svc` | `vmlinux` |

##### `[selfowner] selfowner_init` (`vmlinux`)

|      % | Samples | Callee    | Location  |
| -----: | ------: | --------- | --------- |
| 100.0% |      23 | `el0_svc` | `vmlinux` |

##### `el0t_64_sync` (`vmlinux`)

|      % | Samples | Callee                       | Location  |
| -----: | ------: | ---------------------------- | --------- |
| 100.0% |      23 | `[selfowner] selfowner_init` | `vmlinux` |

##### `do_el0_svc` (`vmlinux`)

|     % | Samples | Callee                       | Location  |
| ----: | ------: | ---------------------------- | --------- |
| 95.5% |      21 | `invoke_syscall.constprop.0` | `vmlinux` |
|  4.5% |       1 | `__arm64_sys_mmap`           | `vmlinux` |

##### `invoke_syscall.constprop.0` (`vmlinux`)

|     % | Samples | Callee                  | Location  |
| ----: | ------: | ----------------------- | --------- |
| 38.1% |       8 | `__arm64_sys_openat`    | `vmlinux` |
| 23.8% |       5 | `__arm64_sys_read`      | `vmlinux` |
| 14.3% |       3 | `__arm64_sys_close`     | `vmlinux` |
|  9.5% |       2 | `__arm64_sys_prlimit64` | `vmlinux` |
|  4.8% |       1 | `__arm64_sys_mmap`      | `vmlinux` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

|    % | Samples | Callee                                    | Location                                                               |
| ---: | ------: | ----------------------------------------- | ---------------------------------------------------------------------- |
| 6.3% |       1 | `StelemRef(object[], native int, object)` | `System.Runtime.CompilerServices.CastHelpers`                          |
| 6.3% |       1 | `0x5bf174`                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `Read(char[], int32, int32)` (`System.IO.StringReader`)

|     % | Samples | Callee                                 | Location             |
| ----: | ------: | -------------------------------------- | -------------------- |
| 86.7% |      13 | `Memmove(uint8&, uint8&, native uint)` | `System.SpanHelpers` |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 21.4% |       3 | `0x2efaa8` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 14.3% |       2 | `0x2efbec` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 14.3% |       2 | `0x2f0318` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  7.1% |       1 | `0x2efbd4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  7.1% |       1 | `0x2efb88` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `AppendWithExpansion(char&, int32)` (`System.Text.StringBuilder`)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 37.5% |       3 | `0x5bf174` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `__arm64_sys_openat` (`vmlinux`)

|     % | Samples | Callee           | Location  |
| ----: | ------: | ---------------- | --------- |
| 87.5% |       7 | `do_sys_openat2` | `vmlinux` |
| 12.5% |       1 | `putname`        | `vmlinux` |

##### `ToString()` (`System.Text.StringBuilder`)

|     % | Samples | Callee                                 | Location                                                               |
| ----: | ------: | -------------------------------------- | ---------------------------------------------------------------------- |
| 42.9% |       3 | `Memmove(uint8&, uint8&, native uint)` | `System.SpanHelpers`                                                   |
| 42.9% |       3 | `0x5bf174`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `path_openat` (`vmlinux`)

|     % | Samples | Callee           | Location  |
| ----: | ------: | ---------------- | --------- |
| 42.9% |       3 | `vfs_open`       | `vmlinux` |
| 28.6% |       2 | `link_path_walk` | `vmlinux` |
| 14.3% |       1 | `lookup_fast`    | `vmlinux` |
| 14.3% |       1 | `path_init`      | `vmlinux` |

##### `do_file_open` (`vmlinux`)

|      % | Samples | Callee        | Location  |
| -----: | ------: | ------------- | --------- |
| 100.0% |       7 | `path_openat` | `vmlinux` |

##### `do_sys_openat2` (`vmlinux`)

|      % | Samples | Callee         | Location  |
| -----: | ------: | -------------- | --------- |
| 100.0% |       7 | `do_file_open` | `vmlinux` |

##### `Write(string)` (`System.IO.StringWriter`)

|     % | Samples | Callee                                 | Location             |
| ----: | ------: | -------------------------------------- | -------------------- |
| 33.3% |       2 | `Memmove(uint8&, uint8&, native uint)` | `System.SpanHelpers` |

##### `lambda_method3(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 16.7% |       1 | `0x5befbc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `lambda_method2(Closure /* MT: 0xffff4418d308 */, object)` (`dynamicClass`)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 50.0% |       3 | `0x5befbc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=10.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` (`dynamicClass`)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 20.0% |       1 | `0x5befbc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `seq_read_iter` (`vmlinux`)

|     % | Samples | Callee                   | Location  |
| ----: | ------: | ------------------------ | --------- |
| 60.0% |       3 | `meminfo_proc_show`      | `vmlinux` |
| 20.0% |       1 | `__kvmalloc_node_noprof` | `vmlinux` |
| 20.0% |       1 | `__arch_copy_to_user`    | `vmlinux` |

##### `proc_reg_read_iter` (`vmlinux`)

|      % | Samples | Callee          | Location  |
| -----: | ------: | --------------- | --------- |
| 100.0% |       5 | `seq_read_iter` | `vmlinux` |

##### `vfs_read` (`vmlinux`)

|      % | Samples | Callee               | Location  |
| -----: | ------: | -------------------- | --------- |
| 100.0% |       5 | `proc_reg_read_iter` | `vmlinux` |

##### `ksys_read` (`vmlinux`)

|      % | Samples | Callee     | Location  |
| -----: | ------: | ---------- | --------- |
| 100.0% |       5 | `vfs_read` | `vmlinux` |

##### `__arm64_sys_read` (`vmlinux`)

|      % | Samples | Callee      | Location  |
| -----: | ------: | ----------- | --------- |
| 100.0% |       5 | `ksys_read` | `vmlinux` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 25.0% |       1 | `0x5bf174` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `NumberToFloatingPointBits(Number/NumberBuffer&)` (`System.Number`)

|     % | Samples | Callee                          | Location        |
| ----: | ------: | ------------------------------- | --------------- |
| 25.0% |       1 | `DigitsToUInt64(uint8*, int32)` | `System.Number` |

##### `do_dentry_open` (`vmlinux`)

|     % | Samples | Callee          | Location  |
| ----: | ------: | --------------- | --------- |
| 66.7% |       2 | `proc_reg_open` | `vmlinux` |

##### `vfs_open` (`vmlinux`)

|      % | Samples | Callee           | Location  |
| -----: | ------: | ---------------- | --------- |
| 100.0% |       3 | `do_dentry_open` | `vmlinux` |

##### `__arm64_sys_close` (`vmlinux`)

|     % | Samples | Callee            | Location  |
| ----: | ------: | ----------------- | --------- |
| 66.7% |       2 | `fput_close_sync` | `vmlinux` |
| 33.3% |       1 | `dnotify_flush`   | `vmlinux` |

##### `meminfo_proc_show` (`vmlinux`)

|     % | Samples | Callee                   | Location  |
| ----: | ------: | ------------------------ | --------- |
| 66.7% |       2 | `si_meminfo`             | `vmlinux` |
| 33.3% |       1 | `hugetlb_report_meminfo` | `vmlinux` |

##### `obj_cgroup_charge_account` (`vmlinux`)

|     % | Samples | Callee             | Location  |
| ----: | ------: | ------------------ | --------- |
| 50.0% |       1 | `refill_obj_stock` | `vmlinux` |

##### `__memcg_slab_post_alloc_hook` (`vmlinux`)

|      % | Samples | Callee                      | Location  |
| -----: | ------: | --------------------------- | --------- |
| 100.0% |       2 | `obj_cgroup_charge_account` | `vmlinux` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `Main()` (`Profile.Program`) ← `0x5be2bc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`) ← `0x438354` ← `0x32e5d4` ← `0x32e930` ← `0x3549dc` ← `coreclr_execute_assembly` ← `0x2b948` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`) ← `corehost_main` ← `0x2026c` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`) ← `0x1f198` ← `hostfxr_main_startupinfo` ← `0x6c4c` (`/usr/share/dotnet/dotnet`) ← `0x6f08` ← `0x284c4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `0x607c` (`/usr/share/dotnet/dotnet`)

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ---: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.5% |      88 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 4.3% |      85 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                       |
| 2.4% |      47 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 2.3% |      46 | ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, string&)`` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeInternal(JsonReader, Type)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 2.2% |      44 | `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                |
| 2.1% |      42 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.8% |      36 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 1.5% |      29 | `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)` (`System.Number`) ← ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` ← `ParseReadNumber(ReadType, char, int32)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadNumberValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) |
| 1.2% |      24 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.2% |      23 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 1.1% |      22 | `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                   |
| 1.1% |      22 | `ReadStringIntoBuffer(char)` (`Newtonsoft.Json.JsonTextReader`) ← `ParseProperty()` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                 |
| 1.1% |      21 | ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)`` (`Newtonsoft.Json.Utilities.JavaScriptUtils`) ← `WriteValue(JsonWriter, PrimitiveTypeCode, object)` (`Newtonsoft.Json.JsonWriter`) ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 1.1% |      21 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                             |
| 1.0% |      19 | `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                    |
| 0.9% |      18 | `ReadStringIntoBuffer(char)` (`Newtonsoft.Json.JsonTextReader`) ← `ParseProperty()` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 0.9% |      17 | `ParseObject()` (`Newtonsoft.Json.JsonTextReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                  |
| 0.8% |      16 | `ParsePostValue(bool)` (`Newtonsoft.Json.JsonTextReader`) ← `Read()` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                |
| 0.8% |      15 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                          |
| 0.8% |      15 | `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
