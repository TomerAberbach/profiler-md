# Sampling profile

Collected 1,962 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Third-party      | 63.6% |   1,247 |
| Native           | 17.0% |     334 |
| Standard library | 10.8% |     211 |
| JIT              |  6.7% |     132 |
| Kernel           |  1.4% |      27 |
| Ours             |  0.6% |      11 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── … 1,946 samples (99.2%) 0x5be2bc at /usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so
│   ├── 1,918 samples (97.8%, self 0.6%) Main() at Profile.Program
│   │   ├── 1,231 samples (62.7%) DeserializeInternal(JsonReader, Type) at Newtonsoft.Json.JsonSerializer
│   │   │   ├── 1,183 samples (60.3%) Deserialize(JsonReader, Type, bool) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
│   │   │   │   ├── 1,123 samples (57.2%, self 0.7%) CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)
│   │   │   │   │   ├── … 982 samples (50.1%, self 6.1%) PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
│   │   │   │   │   │   ├── 370 samples (18.9%, self 0.8%) CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)
│   │   │   │   │   │   │   ├── 236 samples (12.0%, self 2.0%) PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)
│   │   │   │   │   │   │   │   ├── 18 samples (0.9%, self 2.0% globally) CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)
│   │   │   │   │   │   │   │   └── 179 samples (9.1%) 8 more callees, led by (6.5%) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
│   │   │   │   │   │   │   └── 118 samples (6.0%) 25 more callees, led by (1.6%) 0x2f06f4 at /usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so
│   │   │   │   │   │   ├── 109 samples (5.6%, self 3.4%, self 4.8% globally) ParseProperty() at Newtonsoft.Json.JsonTextReader
│   │   │   │   │   │   │   └── 38 samples (1.9%, self 4.9% globally) ReadStringIntoBuffer(char)
│   │   │   │   │   │   ├── 52 samples (2.7%, self 1.2%, self 3.1% globally) Read() at Newtonsoft.Json.JsonTextReader
│   │   │   │   │   │   │   └── 28 samples (1.4%) ParsePostValue(bool) …
│   │   │   │   │   │   └── 332 samples (16.9%) 22 more callees, led by (12.1%) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
│   │   │   │   │   └── 128 samples (6.5%) 16 more callees, led by (2.2%) ParseProperty() at Newtonsoft.Json.JsonTextReader
│   │   │   │   └── 47 samples (2.4%, self 1.7% globally) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
│   │   │   │       ├── … 16 samples (0.8%, self 2.4% globally) Memmove(uint8&, uint8&, native uint) at System.SpanHelpers
│   │   │   │       └── 26 samples (1.3%) 7 more callees, led by (1.0%) Read() at Newtonsoft.Json.JsonTextReader
│   │   │   └── 44 samples (2.2%) SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, string&)
│   │   ├── 595 samples (30.3%) SerializeInternal(JsonWriter, object, Type) at Newtonsoft.Json.JsonSerializer
│   │   │   └── 591 samples (30.1%) Serialize(JsonWriter, object, Type) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
│   │   │       ├── 575 samples (29.3%, self 6.4%) SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)
│   │   │       │   ├── … 199 samples (10.1%, self 4.0%) SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
│   │   │       │   │   ├── 62 samples (3.2%, self 1.4%, self 2.5% globally) WriteValue(JsonWriter, PrimitiveTypeCode, object) at Newtonsoft.Json.JsonWriter
│   │   │       │   │   │   └── 35 samples (1.8%, self 1.6%, self 2.4% globally) WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&) at Newtonsoft.Json.Utilities.JavaScriptUtils
│   │   │       │   │   └── 59 samples (3.0%) 19 more callees, led by (0.9%) CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)
│   │   │       │   ├── … 116 samples (5.9%, self 1.1%) WriteValue(JsonWriter, PrimitiveTypeCode, object) at Newtonsoft.Json.JsonWriter
│   │   │       │   │   └── 94 samples (4.8%) 11 more callees, led by (3.3%) WriteValue(float64) at Newtonsoft.Json.JsonTextWriter
│   │   │       │   ├── … 27 samples (1.4%) GetValue(object) at Newtonsoft.Json.Serialization.DynamicValueProvider
│   │   │       │   │   ├── 8 samples (0.4%, self 2.9% globally) 0x128c4 at /usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1
│   │   │       │   │   └── 5 samples (0.3%, self 0.9% globally) 0x12900 at /usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1
│   │   │       │   ├── … 25 samples (1.3%, self 1.2%, self 2.4% globally) SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
│   │   │       │   ├── 5 samples (0.3%, self 1.3% globally) 0xbc at /memfd:doublemapper
│   │   │       │   └── 78 samples (4.0%) 25 more callees, led by (1.1%) WriteNull() at Newtonsoft.Json.JsonTextWriter
│   │   │       └── 6 samples (0.3%) SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)
│   │   └── 81 samples (4.1%) 14 more callees, led by (2.5%) ToString() at System.Text.StringBuilder
│   └── 28 samples (1.4%) 15 more callees, led by (0.4%) 0x128c4 at /usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1
└── 16 samples (0.8%) 0xeba8c at /usr/lib/aarch64-linux-gnu/libc.so.6 …
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                                                                                                                                   | Location                                                     |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 6.4% |     125 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`                                                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 6.1% |     119 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                                                                                             | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 4.9% |      96 | `ReadStringIntoBuffer(char)`                                                                                                                                               | `Newtonsoft.Json.JsonTextReader`                             |
| 4.8% |      95 | `ParseProperty()`                                                                                                                                                          | `Newtonsoft.Json.JsonTextReader`                             |
| 4.0% |      78 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`                                                             | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 3.1% |      61 | `Read()`                                                                                                                                                                   | `Newtonsoft.Json.JsonTextReader`                             |
| 2.9% |      56 | `0x128c4`                                                                                                                                                                  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`           |
| 2.5% |      49 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                                                                                        | `Newtonsoft.Json.JsonWriter`                                 |
| 2.4% |      48 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`                                                                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 2.4% |      48 | ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)``                                                | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |
| 2.4% |      47 | `Memmove(uint8&, uint8&, native uint)`                                                                                                                                     | `System.SpanHelpers`                                         |
| 2.2% |      44 | ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, string&)`` | `Newtonsoft.Json.JsonSerializer`                             |
| 2.0% |      40 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`                                                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 2.0% |      40 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                                                                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 1.7% |      34 | `ReadForType(JsonContract, bool)`                                                                                                                                          | `Newtonsoft.Json.JsonReader`                                 |
| 1.6% |      32 | `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)`                                                                                        | `System.Number`                                              |
| 1.3% |      25 | `0xbc`                                                                                                                                                                     | `/memfd:doublemapper`                                        |
| 1.2% |      24 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)`                                                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 1.2% |      23 | `ParsePostValue(bool)`                                                                                                                                                     | `Newtonsoft.Json.JsonTextReader`                             |
| 1.1% |      21 | `ValidateEnd(JsonToken)`                                                                                                                                                   | `Newtonsoft.Json.JsonReader`                                 |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|    % | Samples | Function                                                                                                                                                                   | Location                                                     |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 6.4% |     125 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`                                                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 6.1% |     119 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                                                                                             | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 4.9% |      96 | `ReadStringIntoBuffer(char)`                                                                                                                                               | `Newtonsoft.Json.JsonTextReader`                             |
| 4.8% |      95 | `ParseProperty()`                                                                                                                                                          | `Newtonsoft.Json.JsonTextReader`                             |
| 4.0% |      78 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`                                                             | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 3.1% |      61 | `Read()`                                                                                                                                                                   | `Newtonsoft.Json.JsonTextReader`                             |
| 2.5% |      49 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                                                                                        | `Newtonsoft.Json.JsonWriter`                                 |
| 2.4% |      48 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`                                                                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 2.4% |      48 | ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)``                                                | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |
| 2.2% |      44 | ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, string&)`` | `Newtonsoft.Json.JsonSerializer`                             |
| 2.0% |      40 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`                                                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 2.0% |      40 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                                                                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 1.7% |      34 | `ReadForType(JsonContract, bool)`                                                                                                                                          | `Newtonsoft.Json.JsonReader`                                 |
| 1.2% |      24 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)`                                                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 1.2% |      23 | `ParsePostValue(bool)`                                                                                                                                                     | `Newtonsoft.Json.JsonTextReader`                             |
| 1.1% |      21 | `ValidateEnd(JsonToken)`                                                                                                                                                   | `Newtonsoft.Json.JsonReader`                                 |
| 1.0% |      20 | `Push(JsonContainerType)`                                                                                                                                                  | `Newtonsoft.Json.JsonReader`                                 |
| 1.0% |      19 | `ParseReadNumber(ReadType, char, int32)`                                                                                                                                   | `Newtonsoft.Json.JsonTextReader`                             |
| 1.0% |      19 | `ReadNumberValue(ReadType)`                                                                                                                                                | `Newtonsoft.Json.JsonTextReader`                             |
| 0.8% |      16 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                                                                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### Native

|    % | Samples | Function   | Location                                                               |
| ---: | ------: | ---------- | ---------------------------------------------------------------------- |
| 2.9% |      56 | `0x128c4`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| 0.9% |      17 | `0x12900`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| 0.6% |      12 | `0xa2e04`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                 |
| 0.4% |       7 | `0xa2e00`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                 |
| 0.3% |       6 | `0x5bef48` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.3% |       6 | `0x5bf034` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.3% |       5 | `0x4116c0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       4 | `0x128e0`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| 0.2% |       4 | `0x128fc`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| 0.2% |       4 | `0x37b074` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       4 | `0x474f88` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       4 | `0x5bef3c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       4 | `0x5bef6c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       4 | `0x5bf028` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       4 | `0x5bf144` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       3 | `0x128f4`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| 0.2% |       3 | `0x3c2960` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.2% |       3 | `0x5bef50` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 0.1% |       2 | `0x128b8`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
| 0.1% |       2 | `0x2efaa8` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### Standard library

|    % | Samples | Function                                                                                          | Location                                                                |
| ---: | ------: | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 2.4% |      47 | `Memmove(uint8&, uint8&, native uint)`                                                            | `System.SpanHelpers`                                                    |
| 1.6% |      32 | `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)`               | `System.Number`                                                         |
| 0.8% |      16 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)``                      | `System.Number`                                                         |
| 0.7% |      13 | ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` | `System.Number`                                                         |
| 0.6% |      12 | `System.Collections.IList.Add(object)`                                                            | ``System.Collections.Generic.List`1[System.__Canon]``                   |
| 0.6% |      11 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)``            | `System.Number`                                                         |
| 0.5% |      10 | `AddWithResize(!0)`                                                                               | ``System.Collections.Generic.List`1[System.__Canon]``                   |
| 0.5% |      10 | `Ctor(char[], int32, int32)`                                                                      | `System.String`                                                         |
| 0.5% |       9 | `GetType()`                                                                                       | `System.Object`                                                         |
| 0.5% |       9 | `TryRun(!!0, int32, Number/NumberBuffer&)`                                                        | `System.Number+Grisu3`                                                  |
| 0.4% |       7 | `StelemRef(object[], native int, object)`                                                         | `System.Runtime.CompilerServices.CastHelpers`                           |
| 0.3% |       6 | `Concat(string, string)`                                                                          | `System.String`                                                         |
| 0.3% |       5 | `IndexOf(!0[], !0, int32, int32)`                                                                 | ``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]`` |
| 0.2% |       4 | ``Ctor(ReadOnlySpan`1<char>)``                                                                    | `System.String`                                                         |
| 0.2% |       4 | `System.Collections.ICollection.CopyTo(Array, int32)`                                             | ``System.Collections.Generic.List`1[System.__Canon]``                   |
| 0.2% |       3 | `AddWithResize(!0)`                                                                               | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``     |
| 0.1% |       2 | `ChkCastInterface(void*, object)`                                                                 | `System.Runtime.CompilerServices.CastHelpers`                           |
| 0.1% |       2 | `GetEnumerator()`                                                                                 | `System.Array`                                                          |
| 0.1% |       2 | `IndexOf(char, StringComparison)`                                                                 | `System.String`                                                         |
| 0.1% |       2 | `IsInstanceOfInterface(void*, object)`                                                            | `System.Runtime.CompilerServices.CastHelpers`                           |

##### JIT

|    % | Samples | Function                   | Location              |
| ---: | ------: | -------------------------- | --------------------- |
| 1.3% |      25 | `0xbc`                     | `/memfd:doublemapper` |
| 1.0% |      19 | `0x3c`                     | `/memfd:doublemapper` |
| 0.8% |      15 | `0x64`                     | `/memfd:doublemapper` |
| 0.2% |       4 | `GetTags(object)`          | `dynamicClass`        |
| 0.2% |       3 | `0x1312b8`                 | `/memfd:doublemapper` |
| 0.2% |       3 | `0x4c`                     | `/memfd:doublemapper` |
| 0.2% |       3 | `0x5b010c`                 | `/memfd:doublemapper` |
| 0.2% |       3 | `0xe010`                   | `/memfd:doublemapper` |
| 0.2% |       3 | `0xe098`                   | `/memfd:doublemapper` |
| 0.2% |       3 | `SetCount(object, object)` | `dynamicClass`        |
| 0.2% |       3 | `SetName(object, object)`  | `dynamicClass`        |
| 0.1% |       2 | `0x10`                     | `/memfd:doublemapper` |
| 0.1% |       2 | `0x131198`                 | `/memfd:doublemapper` |
| 0.1% |       2 | `0x14`                     | `/memfd:doublemapper` |
| 0.1% |       2 | `0x40`                     | `/memfd:doublemapper` |
| 0.1% |       2 | `0x43a518`                 | `/memfd:doublemapper` |
| 0.1% |       2 | `0x43a5d8`                 | `/memfd:doublemapper` |
| 0.1% |       2 | `0x43a5f0`                 | `/memfd:doublemapper` |
| 0.1% |       2 | `0x5affe8`                 | `/memfd:doublemapper` |
| 0.1% |       2 | `0x5afff4`                 | `/memfd:doublemapper` |

##### Kernel

|    % | Samples | Function                       | Location  |
| ---: | ------: | ------------------------------ | --------- |
| 0.2% |       3 | `nr_blockdev_pages`            | `vmlinux` |
| 0.1% |       2 | `__kmalloc_cache_noprof`       | `vmlinux` |
| 0.1% |       2 | `el0_svc`                      | `vmlinux` |
| 0.1% |       2 | `fput`                         | `vmlinux` |
| 0.1% |       2 | `vsnprintf`                    | `vmlinux` |
| 0.1% |       1 | `0x3e0`                        | `[vdso]`  |
| 0.1% |       1 | `0x478`                        | `[vdso]`  |
| 0.1% |       1 | `__arm64_sys_membarrier`       | `vmlinux` |
| 0.1% |       1 | `__do_sys_newfstat`            | `vmlinux` |
| 0.1% |       1 | `alloc_fd`                     | `vmlinux` |
| 0.1% |       1 | `do_dentry_open`               | `vmlinux` |
| 0.1% |       1 | `format_decode`                | `vmlinux` |
| 0.1% |       1 | `hook_file_alloc_security`     | `vmlinux` |
| 0.1% |       1 | `hugetlb_report_meminfo`       | `vmlinux` |
| 0.1% |       1 | `init_file`                    | `vmlinux` |
| 0.1% |       1 | `inode_to_bdi`                 | `vmlinux` |
| 0.1% |       1 | `kmem_cache_alloc_noprof`      | `vmlinux` |
| 0.1% |       1 | `membarrier_private_expedited` | `vmlinux` |
| 0.1% |       1 | `obj_cgroup_charge_account`    | `vmlinux` |
| 0.1% |       1 | `percpu_counter_add_batch`     | `vmlinux` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 61.6% |      77 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 38.4% |      48 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |     119 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadStringIntoBuffer(char)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 52.1% |      50 | `ParseProperty()`                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
| 46.9% |      45 | `ReadStringValue(ReadType)`                                                                               | `Newtonsoft.Json.JsonTextReader`                             |
|  1.0% |       1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 69.5% |      66 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 30.5% |      29 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% |      78 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 39.3% |      24 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 34.4% |      21 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 23.0% |      14 | `ReadForType(JsonContract, bool)`                                                                         | `Newtonsoft.Json.JsonReader`                                 |
|  3.3% |       2 | `Deserialize(JsonReader, Type, bool)`                                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x128c4` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|     % | Samples | Caller                                                                                                       | Location                                                               |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| 14.3% |       8 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.DynamicValueProvider`                   |
| 12.5% |       7 | `0x5be2bc`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 12.5% |       7 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 10.7% |       6 | `Main()`                                                                                                     | `Profile.Program`                                                      |
| 10.7% |       6 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |

##### `WriteValue(JsonWriter, PrimitiveTypeCode, object)` (`Newtonsoft.Json.JsonWriter`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 55.1% |      27 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 44.9% |      22 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 50.0% |      24 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 37.5% |      18 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 12.5% |       6 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)`` (`Newtonsoft.Json.Utilities.JavaScriptUtils`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 95.8% |      46 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                          | `Newtonsoft.Json.JsonWriter`                                 |
|  4.2% |       2 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Memmove(uint8&, uint8&, native uint)` (`System.SpanHelpers`)

|     % | Samples | Caller                                                                                                                      | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 34.0% |      16 | `Read(char[], int32, int32)`                                                                                                | `System.IO.StringReader`                                     |
| 23.4% |      11 | `ToString()`                                                                                                                | `System.Text.StringBuilder`                                  |
| 12.8% |       6 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`                | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 10.6% |       5 | `Ctor(char[], int32, int32)`                                                                                                | `System.String`                                              |
|  8.5% |       4 | ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |

##### ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, string&)`` (`Newtonsoft.Json.JsonSerializer`)

|      % | Samples | Caller                                  | Location                         |
| -----: | ------: | --------------------------------------- | -------------------------------- |
| 100.0% |      44 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 45.0% |      18 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 35.0% |      14 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  7.5% |       3 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  5.0% |       2 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  5.0% |       2 | `Deserialize(JsonReader, Type, bool)`                                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 97.5% |      39 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  2.5% |       1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|     % | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 44.1% |      15 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 44.1% |      15 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  8.8% |       3 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  2.9% |       1 | `Deserialize(JsonReader, Type, bool)`                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)` (`System.Number`)

|     % | Samples | Caller                                                                       | Location                         |
| ----: | ------: | ---------------------------------------------------------------------------- | -------------------------------- |
| 96.9% |      31 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number`                  |
|  3.1% |       1 | `ParseReadNumber(ReadType, char, int32)`                                     | `Newtonsoft.Json.JsonTextReader` |

##### `0xbc` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 20.0% |       5 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 16.0% |       4 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 12.0% |       3 | `ReadStringValue(ReadType)`                                                                                  | `Newtonsoft.Json.JsonTextReader`                             |
|  8.0% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`    | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  8.0% |       2 | `ParseProperty()`                                                                                            | `Newtonsoft.Json.JsonTextReader`                             |

##### `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 62.5% |      15 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 37.5% |       9 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ParsePostValue(bool)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 65.2% |      15 | `Read()`                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
| 30.4% |       7 | `ReadStringValue(ReadType)`                                                    | `Newtonsoft.Json.JsonTextReader`                             |
|  4.3% |       1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ValidateEnd(JsonToken)` (`Newtonsoft.Json.JsonReader`)

|     % | Samples | Caller                      | Location                         |
| ----: | ------: | --------------------------- | -------------------------------- |
| 95.2% |      20 | `ParsePostValue(bool)`      | `Newtonsoft.Json.JsonTextReader` |
|  4.8% |       1 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `Push(JsonContainerType)` (`Newtonsoft.Json.JsonReader`)

|     % | Samples | Caller                            | Location                         |
| ----: | ------: | --------------------------------- | -------------------------------- |
| 95.0% |      19 | `ParseValue()`                    | `Newtonsoft.Json.JsonTextReader` |
|  5.0% |       1 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader`     |

##### `ParseReadNumber(ReadType, char, int32)` (`Newtonsoft.Json.JsonTextReader`)

|      % | Samples | Caller                      | Location                         |
| -----: | ------: | --------------------------- | -------------------------------- |
| 100.0% |      19 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|      % | Samples | Caller                            | Location                     |
| -----: | ------: | --------------------------------- | ---------------------------- |
| 100.0% |      19 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `0x3c` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                       | Location                                                               |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| 15.8% |       3 | `0x5be2bc`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 15.8% |       3 | `ParseProperty()`                                                                                            | `Newtonsoft.Json.JsonTextReader`                                       |
| 15.8% |       3 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
| 10.5% |       2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 10.5% |       2 | `ReadStringValue(ReadType)`                                                                                  | `Newtonsoft.Json.JsonTextReader`                                       |

##### `0x12900` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|     % | Samples | Caller                                                                                                       | Location                                                               |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| 29.4% |       5 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.DynamicValueProvider`                   |
| 23.5% |       4 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 17.6% |       3 | `0x5be2bc`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 11.8% |       2 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
|  5.9% |       1 | `0x2f06f4`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % | Samples | Caller                                                                         | Location                                                     |
| -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% |      16 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

|      % | Samples | Caller                                   | Location                         |
| -----: | ------: | ---------------------------------------- | -------------------------------- |
| 100.0% |      16 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `0x64` (`/memfd:doublemapper`)

|     % | Samples | Caller                                 | Location                                                               |
| ----: | ------: | -------------------------------------- | ---------------------------------------------------------------------- |
| 20.0% |       3 | `ReadNumberValue(ReadType)`            | `Newtonsoft.Json.JsonTextReader`                                       |
| 13.3% |       2 | `Serialize(JsonWriter, object, Type)`  | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
| 13.3% |       2 | `System.Collections.IList.Add(object)` | ``System.Collections.Generic.List`1[System.__Canon]``                  |
|  6.7% |       1 | `0x5be2bc`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  6.7% |       1 | `Main()`                               | `Profile.Program`                                                      |

##### ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` (`System.Number`)

|     % | Samples | Caller                                                                                 | Location        |
| ----: | ------: | -------------------------------------------------------------------------------------- | --------------- |
| 92.3% |      12 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number` |
|  7.7% |       1 | `FormatFloat(!!0, string, NumberFormatInfo)`                                           | `System.Number` |

##### `0xa2e04` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |      12 | `0x5885e0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `System.Collections.IList.Add(object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |      12 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` (`System.Number`)

|      % | Samples | Caller                                       | Location        |
| -----: | ------: | -------------------------------------------- | --------------- |
| 100.0% |      11 | `FormatFloat(!!0, string, NumberFormatInfo)` | `System.Number` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 90.0% |       9 | `System.Collections.IList.Add(object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 10.0% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Ctor(char[], int32, int32)` (`System.String`)

|     % | Samples | Caller                                   | Location                         |
| ----: | ------: | ---------------------------------------- | -------------------------------- |
| 50.0% |       5 | `ParseReadString(char, ReadType)`        | `Newtonsoft.Json.JsonTextReader` |
| 30.0% |       3 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |
| 20.0% |       2 | `ReadStringValue(ReadType)`              | `Newtonsoft.Json.JsonTextReader` |

##### `GetType()` (`System.Object`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 55.6% |       5 | `EnsureType(JsonReader, object, CultureInfo, JsonContract, Type)`                                              | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 11.1% |       1 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 11.1% |       1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 11.1% |       1 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 11.1% |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `TryRun(!!0, int32, Number/NumberBuffer&)` (`System.Number+Grisu3`)

|      % | Samples | Caller                                                                                 | Location        |
| -----: | ------: | -------------------------------------------------------------------------------------- | --------------- |
| 100.0% |       9 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number` |

##### `0xa2e00` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |       7 | `0x5885e0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `StelemRef(object[], native int, object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 57.1% |       4 | `AddWithResize(!0)`                                                                                          | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 28.6% |       2 | `System.Collections.IList.Add(object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 14.3% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x5bef48` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                                                                                       | Location                                                               |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| 50.0% |       3 | `GetValue(object)`                                                                                           | `Newtonsoft.Json.Serialization.DynamicValueProvider`                   |
| 33.3% |       2 | `0x5be2bc`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 16.7% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |

##### `0x5bf034` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                       | Location                         |
| ----: | ------: | -------------------------------------------- | -------------------------------- |
| 50.0% |       3 | `ParseReadString(char, ReadType)`            | `Newtonsoft.Json.JsonTextReader` |
| 16.7% |       1 | `FormatFloat(!!0, string, NumberFormatInfo)` | `System.Number`                  |
| 16.7% |       1 | `Main()`                                     | `Profile.Program`                |
| 16.7% |       1 | `ParseReadNumber(ReadType, char, int32)`     | `Newtonsoft.Json.JsonTextReader` |

##### `Concat(string, string)` (`System.String`)

|     % | Samples | Caller                                              | Location                         |
| ----: | ------: | --------------------------------------------------- | -------------------------------- |
| 83.3% |       5 | `WriteValue(float64)`                               | `Newtonsoft.Json.JsonTextWriter` |
| 16.7% |       1 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter`     |

##### `0x4116c0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |       5 | `0x34e2b4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `IndexOf(!0[], !0, int32, int32)` (``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]``)

|     % | Samples | Caller                                                                                                           | Location                                                     |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 80.0% |       4 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 20.0% |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x128e0` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|     % | Samples | Caller                                                                                                       | Location                                                               |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| 25.0% |       1 | `0x2f06f4`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 25.0% |       1 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                                                        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 25.0% |       1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`    | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 25.0% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |

##### `0x128fc` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|     % | Samples | Caller                                                                     | Location                                                               |
| ----: | ------: | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 25.0% |       1 | `0x2f06f4`                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 25.0% |       1 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 25.0% |       1 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 25.0% |       1 | `Main()`                                                                   | `Profile.Program`                                                      |

##### `0x37b074` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |       4 | `0x472980` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x474f88` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |       4 | `0x472f78` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5bef3c` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                                                                                       | Location                                                               |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| 50.0% |       2 | `0x5be2bc`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 25.0% |       1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`    | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 25.0% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |

##### `0x5bef6c` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                                | Location                                                               |
| ----: | ------: | ----------------------------------------------------- | ---------------------------------------------------------------------- |
| 50.0% |       2 | `0x5be2bc`                                            | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 25.0% |       1 | `CreateNewList(JsonReader, JsonArrayContract, bool&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 25.0% |       1 | `Main()`                                              | `Profile.Program`                                                      |

##### `0x5bf028` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                       | Location                         |
| ----: | ------: | -------------------------------------------- | -------------------------------- |
| 25.0% |       1 | `FormatFloat(!!0, string, NumberFormatInfo)` | `System.Number`                  |
| 25.0% |       1 | `Main()`                                     | `Profile.Program`                |
| 25.0% |       1 | `ParseReadNumber(ReadType, char, int32)`     | `Newtonsoft.Json.JsonTextReader` |
| 25.0% |       1 | `ParseReadString(char, ReadType)`            | `Newtonsoft.Json.JsonTextReader` |

##### `0x5bf144` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 25.0% |       1 | `ParseReadNumber(ReadType, char, int32)`                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
| 25.0% |       1 | `Push(JsonContainerType)`                                                                                      | `Newtonsoft.Json.JsonReader`                                 |
| 25.0% |       1 | `ReadForType(JsonContract, bool)`                                                                              | `Newtonsoft.Json.JsonReader`                                 |
| 25.0% |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### ``Ctor(ReadOnlySpan`1<char>)`` (`System.String`)

|      % | Samples | Caller                                       | Location        |
| -----: | ------: | -------------------------------------------- | --------------- |
| 100.0% |       4 | `FormatFloat(!!0, string, NumberFormatInfo)` | `System.Number` |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       4 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `GetTags(object)` (`dynamicClass`)

|      % | Samples | Caller             | Location                                             |
| -----: | ------: | ------------------ | ---------------------------------------------------- |
| 100.0% |       4 | `GetValue(object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `0x128f4` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|     % | Samples | Caller                                                | Location                                                               |
| ----: | ------: | ----------------------------------------------------- | ---------------------------------------------------------------------- |
| 33.3% |       1 | `0x472950`                                            | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 33.3% |       1 | `CreateNewList(JsonReader, JsonArrayContract, bool&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 33.3% |       1 | `ParseReadString(char, ReadType)`                     | `Newtonsoft.Json.JsonTextReader`                                       |

##### `0x3c2960` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                                                                     | Location                                                               |
| ----: | ------: | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 66.7% |       2 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 33.3% |       1 | `0x2f06ac`                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5bef50` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 66.7% |       2 | `Main()`   | `Profile.Program`                                                      |
| 33.3% |       1 | `0x5be2bc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|      % | Samples | Caller                    | Location                     |
| -----: | ------: | ------------------------- | ---------------------------- |
| 100.0% |       3 | `Push(JsonContainerType)` | `Newtonsoft.Json.JsonReader` |

##### `0x1312b8` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 33.3% |       1 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 33.3% |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 33.3% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x4c` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                | Location                                                     |
| ----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------ |
| 33.3% |       1 | `CreateNewList(JsonReader, JsonArrayContract, bool&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 33.3% |       1 | `ParseProperty()`                                     | `Newtonsoft.Json.JsonTextReader`                             |
| 33.3% |       1 | `Serialize(JsonWriter, object, Type)`                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x5b010c` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       3 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0xe010` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                     | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 66.7% |       2 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 33.3% |       1 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0xe098` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                         | Location                                                     |
| -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% |       3 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SetCount(object, object)` (`dynamicClass`)

|      % | Samples | Caller                     | Location                                             |
| -----: | ------: | -------------------------- | ---------------------------------------------------- |
| 100.0% |       3 | `SetValue(object, object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `SetName(object, object)` (`dynamicClass`)

|     % | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 66.7% |       2 | `SetValue(object, object)`                                                     | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
| 33.3% |       1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `nr_blockdev_pages` (`vmlinux`)

|      % | Samples | Caller       | Location  |
| -----: | ------: | ------------ | --------- |
| 100.0% |       3 | `si_meminfo` | `vmlinux` |

##### `0x128b8` (`/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|     % | Samples | Caller                                                                     | Location                                                               |
| ----: | ------: | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 50.0% |       1 | `0x5befbc`                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 50.0% |       1 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |

##### `0x2efaa8` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller                                                | Location                                              |
| -----: | ------: | ----------------------------------------------------- | ----------------------------------------------------- |
| 100.0% |       2 | `System.Collections.ICollection.CopyTo(Array, int32)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `ChkCastInterface(void*, object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % | Samples | Caller                                                                                                | Location                                                     |
| ----: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 50.0% |       1 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 50.0% |       1 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `GetEnumerator()` (`System.Array`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 50.0% |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 50.0% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `IndexOf(char, StringComparison)` (`System.String`)

|      % | Samples | Caller                | Location                         |
| -----: | ------: | --------------------- | -------------------------------- |
| 100.0% |       2 | `WriteValue(float64)` | `Newtonsoft.Json.JsonTextWriter` |

##### `IsInstanceOfInterface(void*, object)` (`System.Runtime.CompilerServices.CastHelpers`)

|      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       2 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x10` (`/memfd:doublemapper`)

|     % | Samples | Caller                 | Location                         |
| ----: | ------: | ---------------------- | -------------------------------- |
| 50.0% |       1 | `ParsePostValue(bool)` | `Newtonsoft.Json.JsonTextReader` |
| 50.0% |       1 | `ParseValue()`         | `Newtonsoft.Json.JsonTextReader` |

##### `0x131198` (`/memfd:doublemapper`)

|     % | Samples | Caller                                   | Location                                                               |
| ----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------- |
| 50.0% |       1 | `0x5be2bc`                               | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 50.0% |       1 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader`                                       |

##### `0x14` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 50.0% |       1 | `ParsePostValue(bool)`                                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
| 50.0% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x40` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 50.0% |       1 | `ParsePostValue(bool)`                                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
| 50.0% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x43a518` (`/memfd:doublemapper`)

|      % | Samples | Caller                                | Location                                                     |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       2 | `Deserialize(JsonReader, Type, bool)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x43a5d8` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                         | Location                                                     |
| -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% |       2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x43a5f0` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                         | Location                                                     |
| -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% |       2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5affe8` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5afff4` (`/memfd:doublemapper`)

|      % | Samples | Caller                                | Location                                                     |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       2 | `Serialize(JsonWriter, object, Type)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `__kmalloc_cache_noprof` (`vmlinux`)

|     % | Samples | Caller             | Location  |
| ----: | ------: | ------------------ | --------- |
| 50.0% |       1 | `proc_single_open` | `vmlinux` |
| 50.0% |       1 | `single_open`      | `vmlinux` |

##### `el0_svc` (`vmlinux`)

|      % | Samples | Caller                       | Location  |
| -----: | ------: | ---------------------------- | --------- |
| 100.0% |       2 | `[selfowner] selfowner_init` | `vmlinux` |

##### `fput` (`vmlinux`)

|     % | Samples | Caller                 | Location  |
| ----: | ------: | ---------------------- | --------- |
| 50.0% |       1 | `__arm64_sys_recvfrom` | `vmlinux` |
| 50.0% |       1 | `vfs_fstat`            | `vmlinux` |

##### `vsnprintf` (`vmlinux`)

|      % | Samples | Caller       | Location  |
| -----: | ------: | ------------ | --------- |
| 100.0% |       2 | `seq_printf` | `vmlinux` |

##### `0x3e0` (`[vdso]`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |       1 | `0x6347c0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x478` (`[vdso]`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |       1 | `0x6347c0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `__arm64_sys_membarrier` (`vmlinux`)

|      % | Samples | Caller       | Location  |
| -----: | ------: | ------------ | --------- |
| 100.0% |       1 | `do_el0_svc` | `vmlinux` |

##### `__do_sys_newfstat` (`vmlinux`)

|      % | Samples | Caller                       | Location  |
| -----: | ------: | ---------------------------- | --------- |
| 100.0% |       1 | `invoke_syscall.constprop.0` | `vmlinux` |

##### `alloc_fd` (`vmlinux`)

|      % | Samples | Caller                | Location  |
| -----: | ------: | --------------------- | --------- |
| 100.0% |       1 | `get_unused_fd_flags` | `vmlinux` |

##### `do_dentry_open` (`vmlinux`)

|      % | Samples | Caller        | Location  |
| -----: | ------: | ------------- | --------- |
| 100.0% |       1 | `path_openat` | `vmlinux` |

##### `format_decode` (`vmlinux`)

|      % | Samples | Caller      | Location  |
| -----: | ------: | ----------- | --------- |
| 100.0% |       1 | `vsnprintf` | `vmlinux` |

##### `hook_file_alloc_security` (`vmlinux`)

|      % | Samples | Caller      | Location  |
| -----: | ------: | ----------- | --------- |
| 100.0% |       1 | `init_file` | `vmlinux` |

##### `hugetlb_report_meminfo` (`vmlinux`)

|      % | Samples | Caller          | Location  |
| -----: | ------: | --------------- | --------- |
| 100.0% |       1 | `seq_read_iter` | `vmlinux` |

##### `init_file` (`vmlinux`)

|      % | Samples | Caller        | Location  |
| -----: | ------: | ------------- | --------- |
| 100.0% |       1 | `path_openat` | `vmlinux` |

##### `inode_to_bdi` (`vmlinux`)

|      % | Samples | Caller           | Location  |
| -----: | ------: | ---------------- | --------- |
| 100.0% |       1 | `do_dentry_open` | `vmlinux` |

##### `kmem_cache_alloc_noprof` (`vmlinux`)

|      % | Samples | Caller     | Location  |
| -----: | ------: | ---------- | --------- |
| 100.0% |       1 | `seq_open` | `vmlinux` |

##### `membarrier_private_expedited` (`vmlinux`)

|      % | Samples | Caller                   | Location  |
| -----: | ------: | ------------------------ | --------- |
| 100.0% |       1 | `__arm64_sys_membarrier` | `vmlinux` |

##### `obj_cgroup_charge_account` (`vmlinux`)

|      % | Samples | Caller                    | Location  |
| -----: | ------: | ------------------------- | --------- |
| 100.0% |       1 | `kmem_cache_alloc_noprof` | `vmlinux` |

##### `percpu_counter_add_batch` (`vmlinux`)

|      % | Samples | Caller        | Location  |
| -----: | ------: | ------------- | --------- |
| 100.0% |       1 | `path_openat` | `vmlinux` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                                                                                  | Location                                                                  |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 99.2% |   1,946 | `0x1f198`                                                                                                 | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`                        |
| 99.2% |   1,946 | `0x2026c`                                                                                                 | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`                        |
| 99.2% |   1,946 | `0x284c4`                                                                                                 | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                    |
| 99.2% |   1,946 | `0x2b948`                                                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |
| 99.2% |   1,946 | `0x32e5d4`                                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,946 | `0x32e930`                                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,946 | `0x3549dc`                                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,946 | `0x438354`                                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,946 | `0x5be2bc`                                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,946 | `0x607c`                                                                                                  | `/usr/share/dotnet/dotnet`                                                |
| 99.2% |   1,946 | `0x6c4c`                                                                                                  | `/usr/share/dotnet/dotnet`                                                |
| 99.2% |   1,946 | `0x6f08`                                                                                                  | `/usr/share/dotnet/dotnet`                                                |
| 99.2% |   1,946 | `__libc_start_main`                                                                                       | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                    |
| 99.2% |   1,946 | `coreclr_execute_assembly`                                                                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,946 | `corehost_main`                                                                                           | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |
| 99.2% |   1,946 | `hostfxr_main_startupinfo`                                                                                | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`                        |
| 97.8% |   1,918 | `Main()`                                                                                                  | `Profile.Program`                                                         |
| 62.7% |   1,231 | `DeserializeInternal(JsonReader, Type)`                                                                   | `Newtonsoft.Json.JsonSerializer`                                          |
| 60.3% |   1,183 | `Deserialize(JsonReader, Type, bool)`                                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`              |
| 57.2% |   1,123 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`              |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Third-party

|     % | Samples | Function                                                                                                       | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 62.7% |   1,231 | `DeserializeInternal(JsonReader, Type)`                                                                        | `Newtonsoft.Json.JsonSerializer`                             |
| 60.3% |   1,183 | `Deserialize(JsonReader, Type, bool)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 57.2% |   1,123 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 52.3% |   1,027 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 40.8% |     801 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 36.5% |     716 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 30.3% |     595 | `SerializeInternal(JsonWriter, object, Type)`                                                                  | `Newtonsoft.Json.JsonSerializer`                             |
| 30.1% |     591 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 29.3% |     575 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 21.4% |     420 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 21.2% |     415 | `ReadForType(JsonContract, bool)`                                                                              | `Newtonsoft.Json.JsonReader`                                 |
|  9.1% |     178 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                            | `Newtonsoft.Json.JsonWriter`                                 |
|  7.7% |     152 | `ParseProperty()`                                                                                              | `Newtonsoft.Json.JsonTextReader`                             |
|  6.6% |     129 | `ReadNumberValue(ReadType)`                                                                                    | `Newtonsoft.Json.JsonTextReader`                             |
|  6.4% |     125 | `ReadStringValue(ReadType)`                                                                                    | `Newtonsoft.Json.JsonTextReader`                             |
|  6.0% |     118 | `Read()`                                                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
|  4.9% |      96 | `ParseReadNumber(ReadType, char, int32)`                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
|  4.9% |      96 | `ReadStringIntoBuffer(char)`                                                                                   | `Newtonsoft.Json.JsonTextReader`                             |
|  3.5% |      69 | `ParseValue()`                                                                                                 | `Newtonsoft.Json.JsonTextReader`                             |
|  3.3% |      65 | `WriteValue(float64)`                                                                                          | `Newtonsoft.Json.JsonTextWriter`                             |

##### Native

|     % | Samples | Function                   | Location                                                                  |
| ----: | ------: | -------------------------- | ------------------------------------------------------------------------- |
| 99.2% |   1,946 | `0x1f198`                  | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`                        |
| 99.2% |   1,946 | `0x2026c`                  | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`                        |
| 99.2% |   1,946 | `0x284c4`                  | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                    |
| 99.2% |   1,946 | `0x2b948`                  | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |
| 99.2% |   1,946 | `0x32e5d4`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,946 | `0x32e930`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,946 | `0x3549dc`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,946 | `0x438354`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,946 | `0x5be2bc`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,946 | `0x607c`                   | `/usr/share/dotnet/dotnet`                                                |
| 99.2% |   1,946 | `0x6c4c`                   | `/usr/share/dotnet/dotnet`                                                |
| 99.2% |   1,946 | `0x6f08`                   | `/usr/share/dotnet/dotnet`                                                |
| 99.2% |   1,946 | `__libc_start_main`        | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                    |
| 99.2% |   1,946 | `coreclr_execute_assembly` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
| 99.2% |   1,946 | `corehost_main`            | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |
| 99.2% |   1,946 | `hostfxr_main_startupinfo` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`                        |
|  6.0% |     117 | `0x474fd0`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
|  5.8% |     114 | `0x5b5194`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
|  3.9% |      77 | `0x5bf174`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |
|  3.7% |      72 | `0x58a318`                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`    |

##### Standard library

|    % | Samples | Function                                                                                          | Location                                                                |
| ---: | ------: | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 2.5% |      50 | `ToString()`                                                                                      | `System.Text.StringBuilder`                                             |
| 2.4% |      48 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)``                      | `System.Number`                                                         |
| 2.4% |      47 | `Memmove(uint8&, uint8&, native uint)`                                                            | `System.SpanHelpers`                                                    |
| 2.3% |      46 | `FormatFloat(!!0, string, NumberFormatInfo)`                                                      | `System.Number`                                                         |
| 1.9% |      37 | `System.Collections.IList.Add(object)`                                                            | ``System.Collections.Generic.List`1[System.__Canon]``                   |
| 1.7% |      33 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)``            | `System.Number`                                                         |
| 1.6% |      32 | `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)`               | `System.Number`                                                         |
| 1.0% |      19 | `Ctor(char[], int32, int32)`                                                                      | `System.String`                                                         |
| 0.9% |      17 | `Read(char[], int32, int32)`                                                                      | `System.IO.StringReader`                                                |
| 0.7% |      14 | `AddWithResize(!0)`                                                                               | ``System.Collections.Generic.List`1[System.__Canon]``                   |
| 0.7% |      13 | ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` | `System.Number`                                                         |
| 0.6% |      12 | `System.Collections.ICollection.CopyTo(Array, int32)`                                             | ``System.Collections.Generic.List`1[System.__Canon]``                   |
| 0.5% |       9 | `GetType()`                                                                                       | `System.Object`                                                         |
| 0.5% |       9 | `TryRun(!!0, int32, Number/NumberBuffer&)`                                                        | `System.Number+Grisu3`                                                  |
| 0.4% |       8 | `AppendWithExpansion(char&, int32)`                                                               | `System.Text.StringBuilder`                                             |
| 0.4% |       7 | `AddWithResize(!0)`                                                                               | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``     |
| 0.4% |       7 | `StelemRef(object[], native int, object)`                                                         | `System.Runtime.CompilerServices.CastHelpers`                           |
| 0.3% |       6 | `Concat(string, string)`                                                                          | `System.String`                                                         |
| 0.3% |       5 | ``Ctor(ReadOnlySpan`1<char>)``                                                                    | `System.String`                                                         |
| 0.3% |       5 | `IndexOf(!0[], !0, int32, int32)`                                                                 | ``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]`` |

##### JIT

|    % | Samples | Function                   | Location              |
| ---: | ------: | -------------------------- | --------------------- |
| 2.1% |      42 | `CreateProfile.Node()`     | `dynamicClass`        |
| 1.3% |      25 | `0xbc`                     | `/memfd:doublemapper` |
| 1.0% |      19 | `0x3c`                     | `/memfd:doublemapper` |
| 0.8% |      15 | `0x64`                     | `/memfd:doublemapper` |
| 0.2% |       4 | `GetTags(object)`          | `dynamicClass`        |
| 0.2% |       3 | `0x1312b8`                 | `/memfd:doublemapper` |
| 0.2% |       3 | `0x4c`                     | `/memfd:doublemapper` |
| 0.2% |       3 | `0x5b010c`                 | `/memfd:doublemapper` |
| 0.2% |       3 | `0xe010`                   | `/memfd:doublemapper` |
| 0.2% |       3 | `0xe098`                   | `/memfd:doublemapper` |
| 0.2% |       3 | `SetCount(object, object)` | `dynamicClass`        |
| 0.2% |       3 | `SetName(object, object)`  | `dynamicClass`        |
| 0.1% |       2 | `0x10`                     | `/memfd:doublemapper` |
| 0.1% |       2 | `0x131198`                 | `/memfd:doublemapper` |
| 0.1% |       2 | `0x14`                     | `/memfd:doublemapper` |
| 0.1% |       2 | `0x40`                     | `/memfd:doublemapper` |
| 0.1% |       2 | `0x43a518`                 | `/memfd:doublemapper` |
| 0.1% |       2 | `0x43a5d8`                 | `/memfd:doublemapper` |
| 0.1% |       2 | `0x43a5f0`                 | `/memfd:doublemapper` |
| 0.1% |       2 | `0x5affe8`                 | `/memfd:doublemapper` |

##### Kernel

|    % | Samples | Function                     | Location  |
| ---: | ------: | ---------------------------- | --------- |
| 1.3% |      25 | `[selfowner] selfowner_init` | `vmlinux` |
| 1.3% |      25 | `el0_svc`                    | `vmlinux` |
| 1.3% |      25 | `el0t_64_sync`               | `vmlinux` |
| 1.2% |      23 | `do_el0_svc`                 | `vmlinux` |
| 1.1% |      22 | `invoke_syscall.constprop.0` | `vmlinux` |
| 0.6% |      11 | `__arm64_sys_openat`         | `vmlinux` |
| 0.6% |      11 | `do_sys_openat2`             | `vmlinux` |
| 0.5% |      10 | `do_file_open`               | `vmlinux` |
| 0.5% |      10 | `path_openat`                | `vmlinux` |
| 0.4% |       7 | `__arm64_sys_read`           | `vmlinux` |
| 0.4% |       7 | `ksys_read`                  | `vmlinux` |
| 0.4% |       7 | `proc_reg_read_iter`         | `vmlinux` |
| 0.4% |       7 | `seq_read_iter`              | `vmlinux` |
| 0.4% |       7 | `vfs_read`                   | `vmlinux` |
| 0.3% |       6 | `meminfo_proc_show`          | `vmlinux` |
| 0.3% |       5 | `do_dentry_open`             | `vmlinux` |
| 0.2% |       4 | `vfs_open`                   | `vmlinux` |
| 0.2% |       3 | `nr_blockdev_pages`          | `vmlinux` |
| 0.2% |       3 | `proc_reg_open`              | `vmlinux` |
| 0.2% |       3 | `proc_single_open`           | `vmlinux` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `0x1f198` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

|      % | Samples | Caller                     | Location                                           |
| -----: | ------: | -------------------------- | -------------------------------------------------- |
| 100.0% |   1,946 | `hostfxr_main_startupinfo` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `0x2026c` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

|      % | Samples | Caller    | Location                                           |
| -----: | ------: | --------- | -------------------------------------------------- |
| 100.0% |   1,946 | `0x1f198` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `0x284c4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |   1,946 | `__libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x2b948` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`)

|      % | Samples | Caller          | Location                                                                  |
| -----: | ------: | --------------- | ------------------------------------------------------------------------- |
| 100.0% |   1,946 | `corehost_main` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |

##### `0x32e5d4` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,946 | `0x32e930` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x32e930` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,946 | `0x3549dc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x3549dc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller                     | Location                                                               |
| -----: | ------: | -------------------------- | ---------------------------------------------------------------------- |
| 100.0% |   1,946 | `coreclr_execute_assembly` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x438354` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,946 | `0x32e5d4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5be2bc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,946 | `0x438354` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x6c4c` (`/usr/share/dotnet/dotnet`)

|      % | Samples | Caller   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |   1,946 | `0x6f08` | `/usr/share/dotnet/dotnet` |

##### `0x6f08` (`/usr/share/dotnet/dotnet`)

|      % | Samples | Caller    | Location                               |
| -----: | ------: | --------- | -------------------------------------- |
| 100.0% |   1,946 | `0x284c4` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |   1,946 | `0x607c` | `/usr/share/dotnet/dotnet` |

##### `coreclr_execute_assembly` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller    | Location                                                                  |
| -----: | ------: | --------- | ------------------------------------------------------------------------- |
| 100.0% |   1,946 | `0x2b948` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |

##### `corehost_main` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`)

|      % | Samples | Caller    | Location                                           |
| -----: | ------: | --------- | -------------------------------------------------- |
| 100.0% |   1,946 | `0x2026c` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `hostfxr_main_startupinfo` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

|      % | Samples | Caller   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |   1,946 | `0x6c4c` | `/usr/share/dotnet/dotnet` |

##### `Main()` (`Profile.Program`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,918 | `0x5be2bc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|      % | Samples | Caller   | Location          |
| -----: | ------: | -------- | ----------------- |
| 100.0% |   1,231 | `Main()` | `Profile.Program` |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % | Samples | Caller                                  | Location                         |
| -----: | ------: | --------------------------------------- | -------------------------------- |
| 100.0% |   1,183 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |   1,123 | `Deserialize(JsonReader, Type, bool)`                                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  51.1% |     574 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |   1,027 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % | Samples | Caller                                                                         | Location                                                     |
| -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% |     801 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % | Samples | Caller                                                                         | Location                                                     |
| -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% |     716 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   0.1% |       1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|      % | Samples | Caller   | Location          |
| -----: | ------: | -------- | ----------------- |
| 100.0% |     595 | `Main()` | `Profile.Program` |

##### `Serialize(JsonWriter, object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % | Samples | Caller                                        | Location                         |
| -----: | ------: | --------------------------------------------- | -------------------------------- |
| 100.0% |     591 | `SerializeInternal(JsonWriter, object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |     575 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  50.4% |     290 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % | Samples | Caller                                                                                                       | Location                                                     |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% |     420 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|     % | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 57.3% |     238 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 30.6% |     127 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 11.3% |      47 | `Deserialize(JsonReader, Type, bool)`                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.7% |       3 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `WriteValue(JsonWriter, PrimitiveTypeCode, object)` (`Newtonsoft.Json.JsonWriter`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 65.2% |     116 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 34.8% |      62 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 71.7% |     109 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 28.3% |      43 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|      % | Samples | Caller                            | Location                     |
| -----: | ------: | --------------------------------- | ---------------------------- |
| 100.0% |     129 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|      % | Samples | Caller                            | Location                     |
| -----: | ------: | --------------------------------- | ---------------------------- |
| 100.0% |     125 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 44.1% |      52 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 36.4% |      43 | `ReadForType(JsonContract, bool)`                                                                         | `Newtonsoft.Json.JsonReader`                                 |
| 17.8% |      21 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  1.7% |       2 | `Deserialize(JsonReader, Type, bool)`                                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x474fd0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 41.9% |      49 | `0x47311c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 33.3% |      39 | `0x472c7c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 24.8% |      29 | `0x472f78` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5b5194` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |     114 | `0x474fd0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `ParseReadNumber(ReadType, char, int32)` (`Newtonsoft.Json.JsonTextReader`)

|      % | Samples | Caller                      | Location                         |
| -----: | ------: | --------------------------- | -------------------------------- |
| 100.0% |      96 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadStringIntoBuffer(char)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 52.1% |      50 | `ParseProperty()`                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
| 46.9% |      45 | `ReadStringValue(ReadType)`                                                                               | `Newtonsoft.Json.JsonTextReader`                             |
|  1.0% |       1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5bf174` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Caller                              | Location                                                            |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------------------- |
| 50.6% |      39 | `ToString()`                        | `System.Text.StringBuilder`                                         |
| 22.1% |      17 | `Read()`                            | `Newtonsoft.Json.JsonTextReader`                                    |
| 10.4% |       8 | `AppendWithExpansion(char&, int32)` | `System.Text.StringBuilder`                                         |
|  5.2% |       4 | `AddWithResize(!0)`                 | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  5.2% |       4 | `Ctor(char[], int32, int32)`        | `System.String`                                                     |

##### `0x58a318` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Caller     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |      72 | `0x58afdc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `ParseValue()` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 98.6% |      68 | `ReadForType(JsonContract, bool)`                                              | `Newtonsoft.Json.JsonReader`                                 |
|  1.4% |       1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`)

|      % | Samples | Caller                                              | Location                     |
| -----: | ------: | --------------------------------------------------- | ---------------------------- |
| 100.0% |      65 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter` |

##### `ToString()` (`System.Text.StringBuilder`)

|      % | Samples | Caller   | Location          |
| -----: | ------: | -------- | ----------------- |
| 100.0% |      50 | `Main()` | `Profile.Program` |

##### ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

|      % | Samples | Caller                                   | Location                         |
| -----: | ------: | ---------------------------------------- | -------------------------------- |
| 100.0% |      48 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `Memmove(uint8&, uint8&, native uint)` (`System.SpanHelpers`)

|     % | Samples | Caller                                                                                                                      | Location                                                     |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 34.0% |      16 | `Read(char[], int32, int32)`                                                                                                | `System.IO.StringReader`                                     |
| 23.4% |      11 | `ToString()`                                                                                                                | `System.Text.StringBuilder`                                  |
| 12.8% |       6 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`                | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 10.6% |       5 | `Ctor(char[], int32, int32)`                                                                                                | `System.String`                                              |
|  8.5% |       4 | ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |

##### `FormatFloat(!!0, string, NumberFormatInfo)` (`System.Number`)

|     % | Samples | Caller                                              | Location                         |
| ----: | ------: | --------------------------------------------------- | -------------------------------- |
| 97.8% |      45 | `WriteValue(float64)`                               | `Newtonsoft.Json.JsonTextWriter` |
|  2.2% |       1 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter`     |

##### `CreateProfile.Node()` (`dynamicClass`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |      42 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `System.Collections.IList.Add(object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |      37 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` (`System.Number`)

|      % | Samples | Caller                                       | Location        |
| -----: | ------: | -------------------------------------------- | --------------- |
| 100.0% |      33 | `FormatFloat(!!0, string, NumberFormatInfo)` | `System.Number` |

##### `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)` (`System.Number`)

|     % | Samples | Caller                                                                       | Location                         |
| ----: | ------: | ---------------------------------------------------------------------------- | -------------------------------- |
| 96.9% |      31 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number`                  |
|  3.1% |       1 | `ParseReadNumber(ReadType, char, int32)`                                     | `Newtonsoft.Json.JsonTextReader` |

##### `0xbc` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 20.0% |       5 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 16.0% |       4 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 12.0% |       3 | `ReadStringValue(ReadType)`                                                                                  | `Newtonsoft.Json.JsonTextReader`                             |
|  8.0% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`    | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  8.0% |       2 | `ParseProperty()`                                                                                            | `Newtonsoft.Json.JsonTextReader`                             |

##### `[selfowner] selfowner_init` (`vmlinux`)

|      % | Samples | Caller         | Location  |
| -----: | ------: | -------------- | --------- |
| 100.0% |      25 | `el0t_64_sync` | `vmlinux` |

##### `el0_svc` (`vmlinux`)

|      % | Samples | Caller                       | Location  |
| -----: | ------: | ---------------------------- | --------- |
| 100.0% |      25 | `[selfowner] selfowner_init` | `vmlinux` |

##### `el0t_64_sync` (`vmlinux`)

|     % | Samples | Caller    | Location                               |
| ----: | ------: | --------- | -------------------------------------- |
| 44.0% |      11 | `__open`  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 28.0% |       7 | `__read`  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 12.0% |       3 | `syscall` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  8.0% |       2 | `fstat`   | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  4.0% |       1 | `__recv`  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `do_el0_svc` (`vmlinux`)

|      % | Samples | Caller    | Location  |
| -----: | ------: | --------- | --------- |
| 100.0% |      23 | `el0_svc` | `vmlinux` |

##### `invoke_syscall.constprop.0` (`vmlinux`)

|      % | Samples | Caller       | Location  |
| -----: | ------: | ------------ | --------- |
| 100.0% |      22 | `do_el0_svc` | `vmlinux` |

##### `Ctor(char[], int32, int32)` (`System.String`)

|     % | Samples | Caller                                   | Location                         |
| ----: | ------: | ---------------------------------------- | -------------------------------- |
| 63.2% |      12 | `ParseReadString(char, ReadType)`        | `Newtonsoft.Json.JsonTextReader` |
| 26.3% |       5 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |
| 10.5% |       2 | `ReadStringValue(ReadType)`              | `Newtonsoft.Json.JsonTextReader` |

##### `0x3c` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                       | Location                                                               |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| 15.8% |       3 | `0x5be2bc`                                                                                                   | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 15.8% |       3 | `ParseProperty()`                                                                                            | `Newtonsoft.Json.JsonTextReader`                                       |
| 15.8% |       3 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
| 10.5% |       2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
| 10.5% |       2 | `ReadStringValue(ReadType)`                                                                                  | `Newtonsoft.Json.JsonTextReader`                                       |

##### `Read(char[], int32, int32)` (`System.IO.StringReader`)

|     % | Samples | Caller                            | Location                         |
| ----: | ------: | --------------------------------- | -------------------------------- |
| 94.1% |      16 | `ParseValue()`                    | `Newtonsoft.Json.JsonTextReader` |
|  5.9% |       1 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader`     |

##### `0x64` (`/memfd:doublemapper`)

|     % | Samples | Caller                                 | Location                                                               |
| ----: | ------: | -------------------------------------- | ---------------------------------------------------------------------- |
| 20.0% |       3 | `ReadNumberValue(ReadType)`            | `Newtonsoft.Json.JsonTextReader`                                       |
| 13.3% |       2 | `Serialize(JsonWriter, object, Type)`  | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
| 13.3% |       2 | `System.Collections.IList.Add(object)` | ``System.Collections.Generic.List`1[System.__Canon]``                  |
|  6.7% |       1 | `0x5be2bc`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  6.7% |       1 | `Main()`                               | `Profile.Program`                                                      |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 78.6% |      11 | `System.Collections.IList.Add(object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 21.4% |       3 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` (`System.Number`)

|     % | Samples | Caller                                                                                 | Location        |
| ----: | ------: | -------------------------------------------------------------------------------------- | --------------- |
| 92.3% |      12 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number` |
|  7.7% |       1 | `FormatFloat(!!0, string, NumberFormatInfo)`                                           | `System.Number` |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |      12 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `__arm64_sys_openat` (`vmlinux`)

|      % | Samples | Caller                       | Location  |
| -----: | ------: | ---------------------------- | --------- |
| 100.0% |      11 | `invoke_syscall.constprop.0` | `vmlinux` |

##### `do_sys_openat2` (`vmlinux`)

|      % | Samples | Caller               | Location  |
| -----: | ------: | -------------------- | --------- |
| 100.0% |      11 | `__arm64_sys_openat` | `vmlinux` |

##### `do_file_open` (`vmlinux`)

|      % | Samples | Caller           | Location  |
| -----: | ------: | ---------------- | --------- |
| 100.0% |      10 | `do_sys_openat2` | `vmlinux` |

##### `path_openat` (`vmlinux`)

|      % | Samples | Caller         | Location  |
| -----: | ------: | -------------- | --------- |
| 100.0% |      10 | `do_file_open` | `vmlinux` |

##### `GetType()` (`System.Object`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 55.6% |       5 | `EnsureType(JsonReader, object, CultureInfo, JsonContract, Type)`                                              | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 11.1% |       1 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 11.1% |       1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)`                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 11.1% |       1 | `Serialize(JsonWriter, object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 11.1% |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `TryRun(!!0, int32, Number/NumberBuffer&)` (`System.Number+Grisu3`)

|      % | Samples | Caller                                                                                 | Location        |
| -----: | ------: | -------------------------------------------------------------------------------------- | --------------- |
| 100.0% |       9 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number` |

##### `AppendWithExpansion(char&, int32)` (`System.Text.StringBuilder`)

|      % | Samples | Caller        | Location                         |
| -----: | ------: | ------------- | -------------------------------- |
| 100.0% |       8 | `WriteNull()` | `Newtonsoft.Json.JsonTextWriter` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 85.7% |       6 | `Push(JsonContainerType)`                                                                                      | `Newtonsoft.Json.JsonReader`                                 |
| 14.3% |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `StelemRef(object[], native int, object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 57.1% |       4 | `AddWithResize(!0)`                                                                                          | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 28.6% |       2 | `System.Collections.IList.Add(object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 14.3% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `__arm64_sys_read` (`vmlinux`)

|      % | Samples | Caller                       | Location  |
| -----: | ------: | ---------------------------- | --------- |
| 100.0% |       7 | `invoke_syscall.constprop.0` | `vmlinux` |

##### `ksys_read` (`vmlinux`)

|      % | Samples | Caller             | Location  |
| -----: | ------: | ------------------ | --------- |
| 100.0% |       7 | `__arm64_sys_read` | `vmlinux` |

##### `proc_reg_read_iter` (`vmlinux`)

|      % | Samples | Caller     | Location  |
| -----: | ------: | ---------- | --------- |
| 100.0% |       7 | `vfs_read` | `vmlinux` |

##### `seq_read_iter` (`vmlinux`)

|      % | Samples | Caller               | Location  |
| -----: | ------: | -------------------- | --------- |
| 100.0% |       7 | `proc_reg_read_iter` | `vmlinux` |

##### `vfs_read` (`vmlinux`)

|      % | Samples | Caller      | Location  |
| -----: | ------: | ----------- | --------- |
| 100.0% |       7 | `ksys_read` | `vmlinux` |

##### `Concat(string, string)` (`System.String`)

|     % | Samples | Caller                                              | Location                         |
| ----: | ------: | --------------------------------------------------- | -------------------------------- |
| 83.3% |       5 | `WriteValue(float64)`                               | `Newtonsoft.Json.JsonTextWriter` |
| 16.7% |       1 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)` | `Newtonsoft.Json.JsonWriter`     |

##### `meminfo_proc_show` (`vmlinux`)

|      % | Samples | Caller          | Location  |
| -----: | ------: | --------------- | --------- |
| 100.0% |       6 | `seq_read_iter` | `vmlinux` |

##### ``Ctor(ReadOnlySpan`1<char>)`` (`System.String`)

|      % | Samples | Caller                                       | Location        |
| -----: | ------: | -------------------------------------------- | --------------- |
| 100.0% |       5 | `FormatFloat(!!0, string, NumberFormatInfo)` | `System.Number` |

##### `IndexOf(!0[], !0, int32, int32)` (``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]``)

|     % | Samples | Caller                                                                                                           | Location                                                     |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 80.0% |       4 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 20.0% |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `do_dentry_open` (`vmlinux`)

|     % | Samples | Caller        | Location  |
| ----: | ------: | ------------- | --------- |
| 80.0% |       4 | `vfs_open`    | `vmlinux` |
| 20.0% |       1 | `path_openat` | `vmlinux` |

##### `GetTags(object)` (`dynamicClass`)

|      % | Samples | Caller             | Location                                             |
| -----: | ------: | ------------------ | ---------------------------------------------------- |
| 100.0% |       4 | `GetValue(object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `vfs_open` (`vmlinux`)

|      % | Samples | Caller        | Location  |
| -----: | ------: | ------------- | --------- |
| 100.0% |       4 | `path_openat` | `vmlinux` |

##### `0x1312b8` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 33.3% |       1 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 33.3% |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 33.3% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x4c` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                | Location                                                     |
| ----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------ |
| 33.3% |       1 | `CreateNewList(JsonReader, JsonArrayContract, bool&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 33.3% |       1 | `ParseProperty()`                                     | `Newtonsoft.Json.JsonTextReader`                             |
| 33.3% |       1 | `Serialize(JsonWriter, object, Type)`                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x5b010c` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       3 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0xe010` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                     | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 66.7% |       2 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 33.3% |       1 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0xe098` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                         | Location                                                     |
| -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% |       3 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SetCount(object, object)` (`dynamicClass`)

|      % | Samples | Caller                     | Location                                             |
| -----: | ------: | -------------------------- | ---------------------------------------------------- |
| 100.0% |       3 | `SetValue(object, object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `SetName(object, object)` (`dynamicClass`)

|     % | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 66.7% |       2 | `SetValue(object, object)`                                                     | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
| 33.3% |       1 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `nr_blockdev_pages` (`vmlinux`)

|      % | Samples | Caller       | Location  |
| -----: | ------: | ------------ | --------- |
| 100.0% |       3 | `si_meminfo` | `vmlinux` |

##### `proc_reg_open` (`vmlinux`)

|      % | Samples | Caller           | Location  |
| -----: | ------: | ---------------- | --------- |
| 100.0% |       3 | `do_dentry_open` | `vmlinux` |

##### `proc_single_open` (`vmlinux`)

|      % | Samples | Caller          | Location  |
| -----: | ------: | --------------- | --------- |
| 100.0% |       3 | `proc_reg_open` | `vmlinux` |

##### `0x10` (`/memfd:doublemapper`)

|     % | Samples | Caller                 | Location                         |
| ----: | ------: | ---------------------- | -------------------------------- |
| 50.0% |       1 | `ParsePostValue(bool)` | `Newtonsoft.Json.JsonTextReader` |
| 50.0% |       1 | `ParseValue()`         | `Newtonsoft.Json.JsonTextReader` |

##### `0x131198` (`/memfd:doublemapper`)

|     % | Samples | Caller                                   | Location                                                               |
| ----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------- |
| 50.0% |       1 | `0x5be2bc`                               | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 50.0% |       1 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader`                                       |

##### `0x14` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 50.0% |       1 | `ParsePostValue(bool)`                                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
| 50.0% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x40` (`/memfd:doublemapper`)

|     % | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 50.0% |       1 | `ParsePostValue(bool)`                                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
| 50.0% |       1 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `0x43a518` (`/memfd:doublemapper`)

|      % | Samples | Caller                                | Location                                                     |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       2 | `Deserialize(JsonReader, Type, bool)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x43a5d8` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                         | Location                                                     |
| -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% |       2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x43a5f0` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                         | Location                                                     |
| -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% |       2 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `0x5affe8` (`/memfd:doublemapper`)

|      % | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       2 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `0x1f198` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

|      % | Samples | Callee    | Location                                           |
| -----: | ------: | --------- | -------------------------------------------------- |
| 100.0% |   1,946 | `0x2026c` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `0x2026c` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

|      % | Samples | Callee          | Location                                                                  |
| -----: | ------: | --------------- | ------------------------------------------------------------------------- |
| 100.0% |   1,946 | `corehost_main` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |

##### `0x284c4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |   1,946 | `0x6f08` | `/usr/share/dotnet/dotnet` |

##### `0x2b948` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`)

|      % | Samples | Callee                     | Location                                                               |
| -----: | ------: | -------------------------- | ---------------------------------------------------------------------- |
| 100.0% |   1,946 | `coreclr_execute_assembly` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x32e5d4` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Callee     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,946 | `0x438354` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x32e930` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Callee     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,946 | `0x32e5d4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x3549dc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Callee     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,946 | `0x32e930` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x438354` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Callee     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,946 | `0x5be2bc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5be2bc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 98.6% |   1,918 | `Main()`   | `Profile.Program`                                                      |
|  0.4% |       7 | `0x128c4`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|  0.2% |       3 | `0x12900`  | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|  0.2% |       3 | `0x3c`     | `/memfd:doublemapper`                                                  |
|  0.1% |       2 | `0x5bef3c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x607c` (`/usr/share/dotnet/dotnet`)

|      % | Samples | Callee              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |   1,946 | `__libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x6c4c` (`/usr/share/dotnet/dotnet`)

|      % | Samples | Callee                     | Location                                           |
| -----: | ------: | -------------------------- | -------------------------------------------------- |
| 100.0% |   1,946 | `hostfxr_main_startupinfo` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `0x6f08` (`/usr/share/dotnet/dotnet`)

|      % | Samples | Callee   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |   1,946 | `0x6c4c` | `/usr/share/dotnet/dotnet` |

##### `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee    | Location                               |
| -----: | ------: | --------- | -------------------------------------- |
| 100.0% |   1,946 | `0x284c4` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `coreclr_execute_assembly` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|      % | Samples | Callee     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |   1,946 | `0x3549dc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `corehost_main` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`)

|      % | Samples | Callee    | Location                                                                  |
| -----: | ------: | --------- | ------------------------------------------------------------------------- |
| 100.0% |   1,946 | `0x2b948` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so` |

##### `hostfxr_main_startupinfo` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`)

|      % | Samples | Callee    | Location                                           |
| -----: | ------: | --------- | -------------------------------------------------- |
| 100.0% |   1,946 | `0x1f198` | `/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so` |

##### `Main()` (`Profile.Program`)

|     % | Samples | Callee                                        | Location                                                               |
| ----: | ------: | --------------------------------------------- | ---------------------------------------------------------------------- |
| 64.2% |   1,231 | `DeserializeInternal(JsonReader, Type)`       | `Newtonsoft.Json.JsonSerializer`                                       |
| 31.0% |     595 | `SerializeInternal(JsonWriter, object, Type)` | `Newtonsoft.Json.JsonSerializer`                                       |
|  2.6% |      50 | `ToString()`                                  | `System.Text.StringBuilder`                                            |
|  0.5% |       9 | `0x5befbc`                                    | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  0.3% |       6 | `0x128c4`                                     | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % | Samples | Callee                                                                                                                                                                     | Location                                                               |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 96.1% |   1,183 | `Deserialize(JsonReader, Type, bool)`                                                                                                                                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|  3.6% |      44 | ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, string&)`` | `Newtonsoft.Json.JsonSerializer`                                       |
|  0.1% |       1 | `0x131318`                                                                                                                                                                 | `/memfd:doublemapper`                                                  |
|  0.1% |       1 | `0x5befbc`                                                                                                                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  0.1% |       1 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`                                                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % | Samples | Callee                                                                                                           | Location                                                     |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 94.9% |   1,123 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  4.0% |      47 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  0.2% |       2 | `0x43a518`                                                                                                       | `/memfd:doublemapper`                                        |
|  0.2% |       2 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.2% |       2 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % | Samples | Callee                                                                         | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 91.5% |   1,027 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  3.8% |      43 | `ParseProperty()`                                                              | `Newtonsoft.Json.JsonTextReader`                             |
|  3.7% |      42 | `CreateProfile.Node()`                                                         | `dynamicClass`                                               |
|  1.9% |      21 | `Read()`                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
|  0.3% |       3 | `0x5b010c`                                                                     | `/memfd:doublemapper`                                        |

##### `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % | Samples | Callee                                                                     | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 78.0% |     801 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 23.2% |     238 | `ReadForType(JsonContract, bool)`                                          | `Newtonsoft.Json.JsonReader`                                 |
| 10.6% |     109 | `ParseProperty()`                                                          | `Newtonsoft.Json.JsonTextReader`                             |
|  5.1% |      52 | `Read()`                                                                   | `Newtonsoft.Json.JsonTextReader`                             |
|  2.4% |      25 | `SetValue(object, object)`                                                 | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % | Samples | Callee                                                                     | Location                                                               |
| ----: | ------: | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 89.4% |     716 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |
|  4.0% |      32 | `0x2f06f4`                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  3.1% |      25 | `0x2f06ac`                                                                 | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  1.5% |      12 | `System.Collections.ICollection.CopyTo(Array, int32)`                      | ``System.Collections.Generic.List`1[System.__Canon]``                  |
|  1.4% |      11 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`           |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % | Samples | Callee                                                                                                           | Location                                                     |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 80.2% |     574 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 17.7% |     127 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  5.2% |      37 | `System.Collections.IList.Add(object)`                                                                           | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  2.5% |      18 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  1.3% |       9 | `EnsureType(JsonReader, object, CultureInfo, JsonContract, Type)`                                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % | Samples | Callee                                | Location                                                               |
| ----: | ------: | ------------------------------------- | ---------------------------------------------------------------------- |
| 99.3% |     591 | `Serialize(JsonWriter, object, Type)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`           |
|  0.3% |       2 | `0x5befbc`                            | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `Serialize(JsonWriter, object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % | Samples | Callee                                                                                                       | Location                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 97.3% |     575 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  1.0% |       6 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.3% |       2 | `0x5afff4`                                                                                                   | `/memfd:doublemapper`                                        |
|  0.3% |       2 | `0x64`                                                                                                       | `/memfd:doublemapper`                                        |
|  0.2% |       1 | `0x3c`                                                                                                       | `/memfd:doublemapper`                                        |

##### `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % | Samples | Callee                                                                                                         | Location                                                     |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 73.0% |     420 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 20.2% |     116 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                            | `Newtonsoft.Json.JsonWriter`                                 |
|  4.7% |      27 | `GetValue(object)`                                                                                             | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
|  4.3% |      25 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  3.8% |      22 | `WriteNull()`                                                                                                  | `Newtonsoft.Json.JsonTextWriter`                             |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % | Samples | Callee                                                                                                           | Location                                                     |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 69.0% |     290 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 14.8% |      62 | `WriteValue(JsonWriter, PrimitiveTypeCode, object)`                                                              | `Newtonsoft.Json.JsonWriter`                                 |
|  4.3% |      18 | `CheckForCircularReference(JsonWriter, object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  4.3% |      18 | `SerializeValue(JsonWriter, object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  1.0% |       4 | `WriteEnd(JsonToken)`                                                                                            | `Newtonsoft.Json.JsonTextWriter`                             |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|     % | Samples | Callee                                  | Location                         |
| ----: | ------: | --------------------------------------- | -------------------------------- |
| 31.1% |     129 | `ReadNumberValue(ReadType)`             | `Newtonsoft.Json.JsonTextReader` |
| 30.1% |     125 | `ReadStringValue(ReadType)`             | `Newtonsoft.Json.JsonTextReader` |
| 16.4% |      68 | `ParseValue()`                          | `Newtonsoft.Json.JsonTextReader` |
| 10.4% |      43 | `Read()`                                | `Newtonsoft.Json.JsonTextReader` |
|  1.2% |       5 | `FinishReadQuotedStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `WriteValue(JsonWriter, PrimitiveTypeCode, object)` (`Newtonsoft.Json.JsonWriter`)

|     % | Samples | Callee                                                                                                                      | Location                                    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 36.5% |      65 | `WriteValue(float64)`                                                                                                       | `Newtonsoft.Json.JsonTextWriter`            |
| 28.1% |      50 | ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils` |
|  1.7% |       3 | `WriteValueInternal(string, JsonToken)`                                                                                     | `Newtonsoft.Json.JsonTextWriter`            |
|  1.1% |       2 | `AutoComplete(JsonToken)`                                                                                                   | `Newtonsoft.Json.JsonWriter`                |
|  1.1% |       2 | `EnsureFloatFormat(float64, string, FloatFormatHandling, char, bool)`                                                       | `Newtonsoft.Json.JsonConvert`               |

##### `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Callee                       | Location                         |
| ----: | ------: | ---------------------------- | -------------------------------- |
| 32.9% |      50 | `ReadStringIntoBuffer(char)` | `Newtonsoft.Json.JsonTextReader` |
|  2.0% |       3 | `0x3c`                       | `/memfd:doublemapper`            |
|  1.3% |       2 | `0xbc`                       | `/memfd:doublemapper`            |
|  0.7% |       1 | `0x4c`                       | `/memfd:doublemapper`            |
|  0.7% |       1 | `0x64`                       | `/memfd:doublemapper`            |

##### `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Callee                                   | Location                         |
| ----: | ------: | ---------------------------------------- | -------------------------------- |
| 74.4% |      96 | `ParseReadNumber(ReadType, char, int32)` | `Newtonsoft.Json.JsonTextReader` |
|  8.5% |      11 | `ReadNumberCharIntoBuffer(char, int32)`  | `Newtonsoft.Json.JsonTextReader` |
|  2.3% |       3 | `0x64`                                   | `/memfd:doublemapper`            |

##### `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Callee                            | Location                         |
| ----: | ------: | --------------------------------- | -------------------------------- |
| 36.0% |      45 | `ReadStringIntoBuffer(char)`      | `Newtonsoft.Json.JsonTextReader` |
| 24.0% |      30 | `ParseReadString(char, ReadType)` | `Newtonsoft.Json.JsonTextReader` |
| 16.8% |      21 | `ParsePostValue(bool)`            | `Newtonsoft.Json.JsonTextReader` |
|  2.4% |       3 | `0xbc`                            | `/memfd:doublemapper`            |
|  1.6% |       2 | `0x3c`                            | `/memfd:doublemapper`            |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Callee                 | Location                                                               |
| ----: | ------: | ---------------------- | ---------------------------------------------------------------------- |
| 33.1% |      39 | `ParsePostValue(bool)` | `Newtonsoft.Json.JsonTextReader`                                       |
| 14.4% |      17 | `0x5bf174`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  0.8% |       1 | `0x47287c`             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x474fd0` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 97.4% |     114 | `0x5b5194` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  1.7% |       2 | `0x5b50c4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  0.9% |       1 | `0x5b5220` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x5b5194` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 63.2% |      72 | `0x58afdc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 34.2% |      39 | `0x58b034` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  0.9% |       1 | `0x58ad70` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  0.9% |       1 | `0x58ad7c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  0.9% |       1 | `0x58afb0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `ParseReadNumber(ReadType, char, int32)` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Callee                                                                       | Location                                    |
| ----: | ------: | ---------------------------------------------------------------------------- | ------------------------------------------- |
| 50.0% |      48 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number`                             |
|  7.3% |       7 | `Get(int32)`                                                                 | `Newtonsoft.Json.Utilities.BoxedPrimitives` |
|  7.3% |       7 | `SetToken(JsonToken, object, bool)`                                          | `Newtonsoft.Json.JsonReader`                |
|  5.2% |       5 | `Ctor(char[], int32, int32)`                                                 | `System.String`                             |
|  2.1% |       2 | `Get(float64)`                                                               | `Newtonsoft.Json.Utilities.BoxedPrimitives` |

##### `0x5bf174` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 54.5% |      42 | `0x472950` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 37.7% |      29 | `0x472944` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  5.2% |       4 | `0x472980` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  2.6% |       2 | `0x472978` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `0x58a318` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 87.5% |      63 | `0x588ddc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  6.9% |       5 | `0x588ce0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  4.2% |       3 | `0x588cd0` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  1.4% |       1 | `0x46ee0c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `ParseValue()` (`Newtonsoft.Json.JsonTextReader`)

|     % | Samples | Callee                              | Location                         |
| ----: | ------: | ----------------------------------- | -------------------------------- |
| 39.1% |      27 | `Push(JsonContainerType)`           | `Newtonsoft.Json.JsonReader`     |
| 23.2% |      16 | `Read(char[], int32, int32)`        | `System.IO.StringReader`         |
| 10.1% |       7 | `ParseNull()`                       | `Newtonsoft.Json.JsonTextReader` |
|  7.2% |       5 | `SetToken(JsonToken, object, bool)` | `Newtonsoft.Json.JsonReader`     |
|  1.4% |       1 | `0x10`                              | `/memfd:doublemapper`            |

##### `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`)

|     % | Samples | Callee                                                                | Location                      |
| ----: | ------: | --------------------------------------------------------------------- | ----------------------------- |
| 69.2% |      45 | `FormatFloat(!!0, string, NumberFormatInfo)`                          | `System.Number`               |
|  7.7% |       5 | `Concat(string, string)`                                              | `System.String`               |
|  3.1% |       2 | `0xe25f0`                                                             | `/memfd:doublemapper`         |
|  3.1% |       2 | `EnsureFloatFormat(float64, string, FloatFormatHandling, char, bool)` | `Newtonsoft.Json.JsonConvert` |
|  3.1% |       2 | `IndexOf(char, StringComparison)`                                     | `System.String`               |

##### `ToString()` (`System.Text.StringBuilder`)

|     % | Samples | Callee                                 | Location                                                               |
| ----: | ------: | -------------------------------------- | ---------------------------------------------------------------------- |
| 78.0% |      39 | `0x5bf174`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 22.0% |      11 | `Memmove(uint8&, uint8&, native uint)` | `System.SpanHelpers`                                                   |

##### ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

|     % | Samples | Callee                                                                              | Location        |
| ----: | ------: | ----------------------------------------------------------------------------------- | --------------- |
| 64.6% |      31 | `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)` | `System.Number` |
|  2.1% |       1 | `NumberToFloatingPointBits(Number/NumberBuffer&)`                                   | `System.Number` |

##### `FormatFloat(!!0, string, NumberFormatInfo)` (`System.Number`)

|     % | Samples | Callee                                                                                 | Location                                                               |
| ----: | ------: | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 71.7% |      33 | ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` | `System.Number`                                                        |
| 10.9% |       5 | ``Ctor(ReadOnlySpan`1<char>)``                                                         | `System.String`                                                        |
|  4.3% |       2 | `0x5bf038`                                                                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  2.2% |       1 | `0x12900`                                                                              | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|  2.2% |       1 | `0x5bf000`                                                                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `CreateProfile.Node()` (`dynamicClass`)

|      % | Samples | Callee     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |      42 | `0x5befbc` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `System.Collections.IList.Add(object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|     % | Samples | Callee                                    | Location                                                               |
| ----: | ------: | ----------------------------------------- | ---------------------------------------------------------------------- |
| 29.7% |      11 | `AddWithResize(!0)`                       | ``System.Collections.Generic.List`1[System.__Canon]``                  |
| 10.8% |       4 | `0x128c4`                                 | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`                     |
|  5.4% |       2 | `0x5bf12c`                                | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  5.4% |       2 | `0x64`                                    | `/memfd:doublemapper`                                                  |
|  5.4% |       2 | `StelemRef(object[], native int, object)` | `System.Runtime.CompilerServices.CastHelpers`                          |

##### ``FormatFloat(ValueListBuilder`1<!!1>&, !!0, ReadOnlySpan`1<char>, NumberFormatInfo)`` (`System.Number`)

|     % | Samples | Callee                                                                                            | Location               |
| ----: | ------: | ------------------------------------------------------------------------------------------------- | ---------------------- |
| 36.4% |      12 | ``NumberToString(ValueListBuilder`1<!!0>&, Number/NumberBuffer&, char, int32, NumberFormatInfo)`` | `System.Number`        |
| 27.3% |       9 | `TryRun(!!0, int32, Number/NumberBuffer&)`                                                        | `System.Number+Grisu3` |
|  3.0% |       1 | `GetFloatingPointMaxDigitsAndPrecision(char, int32&, NumberFormatInfo, bool&)`                    | `System.Number`        |

##### `[selfowner] selfowner_init` (`vmlinux`)

|      % | Samples | Callee    | Location  |
| -----: | ------: | --------- | --------- |
| 100.0% |      25 | `el0_svc` | `vmlinux` |

##### `el0_svc` (`vmlinux`)

|     % | Samples | Callee       | Location  |
| ----: | ------: | ------------ | --------- |
| 92.0% |      23 | `do_el0_svc` | `vmlinux` |

##### `el0t_64_sync` (`vmlinux`)

|      % | Samples | Callee                       | Location  |
| -----: | ------: | ---------------------------- | --------- |
| 100.0% |      25 | `[selfowner] selfowner_init` | `vmlinux` |

##### `do_el0_svc` (`vmlinux`)

|     % | Samples | Callee                       | Location  |
| ----: | ------: | ---------------------------- | --------- |
| 95.7% |      22 | `invoke_syscall.constprop.0` | `vmlinux` |
|  4.3% |       1 | `__arm64_sys_membarrier`     | `vmlinux` |

##### `invoke_syscall.constprop.0` (`vmlinux`)

|     % | Samples | Callee                   | Location  |
| ----: | ------: | ------------------------ | --------- |
| 50.0% |      11 | `__arm64_sys_openat`     | `vmlinux` |
| 31.8% |       7 | `__arm64_sys_read`       | `vmlinux` |
|  4.5% |       1 | `__arm64_sys_membarrier` | `vmlinux` |
|  4.5% |       1 | `__arm64_sys_newfstat`   | `vmlinux` |
|  4.5% |       1 | `__arm64_sys_recvfrom`   | `vmlinux` |

##### `Ctor(char[], int32, int32)` (`System.String`)

|     % | Samples | Callee                                 | Location                                                               |
| ----: | ------: | -------------------------------------- | ---------------------------------------------------------------------- |
| 26.3% |       5 | `Memmove(uint8&, uint8&, native uint)` | `System.SpanHelpers`                                                   |
| 21.1% |       4 | `0x5bf174`                             | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `Read(char[], int32, int32)` (`System.IO.StringReader`)

|     % | Samples | Callee                                 | Location             |
| ----: | ------: | -------------------------------------- | -------------------- |
| 94.1% |      16 | `Memmove(uint8&, uint8&, native uint)` | `System.SpanHelpers` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

|     % | Samples | Callee                                    | Location                                      |
| ----: | ------: | ----------------------------------------- | --------------------------------------------- |
| 28.6% |       4 | `StelemRef(object[], native int, object)` | `System.Runtime.CompilerServices.CastHelpers` |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 16.7% |       2 | `0x2efaa8` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
| 16.7% |       2 | `0x2efb70` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  8.3% |       1 | `0x2efa9c` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  8.3% |       1 | `0x2efb64` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |
|  8.3% |       1 | `0x2efbd4` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `__arm64_sys_openat` (`vmlinux`)

|      % | Samples | Callee           | Location  |
| -----: | ------: | ---------------- | --------- |
| 100.0% |      11 | `do_sys_openat2` | `vmlinux` |

##### `do_sys_openat2` (`vmlinux`)

|     % | Samples | Callee                | Location  |
| ----: | ------: | --------------------- | --------- |
| 90.9% |      10 | `do_file_open`        | `vmlinux` |
|  9.1% |       1 | `get_unused_fd_flags` | `vmlinux` |

##### `do_file_open` (`vmlinux`)

|      % | Samples | Callee        | Location  |
| -----: | ------: | ------------- | --------- |
| 100.0% |      10 | `path_openat` | `vmlinux` |

##### `path_openat` (`vmlinux`)

|     % | Samples | Callee                     | Location  |
| ----: | ------: | -------------------------- | --------- |
| 40.0% |       4 | `vfs_open`                 | `vmlinux` |
| 20.0% |       2 | `alloc_empty_file`         | `vmlinux` |
| 10.0% |       1 | `do_dentry_open`           | `vmlinux` |
| 10.0% |       1 | `init_file`                | `vmlinux` |
| 10.0% |       1 | `percpu_counter_add_batch` | `vmlinux` |

##### `AppendWithExpansion(char&, int32)` (`System.Text.StringBuilder`)

|      % | Samples | Callee     | Location                                                               |
| -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 100.0% |       8 | `0x5bf174` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|     % | Samples | Callee     | Location                                                               |
| ----: | ------: | ---------- | ---------------------------------------------------------------------- |
| 57.1% |       4 | `0x5bf174` | `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so` |

##### `__arm64_sys_read` (`vmlinux`)

|      % | Samples | Callee      | Location  |
| -----: | ------: | ----------- | --------- |
| 100.0% |       7 | `ksys_read` | `vmlinux` |

##### `ksys_read` (`vmlinux`)

|      % | Samples | Callee     | Location  |
| -----: | ------: | ---------- | --------- |
| 100.0% |       7 | `vfs_read` | `vmlinux` |

##### `proc_reg_read_iter` (`vmlinux`)

|      % | Samples | Callee          | Location  |
| -----: | ------: | --------------- | --------- |
| 100.0% |       7 | `seq_read_iter` | `vmlinux` |

##### `seq_read_iter` (`vmlinux`)

|     % | Samples | Callee                   | Location  |
| ----: | ------: | ------------------------ | --------- |
| 85.7% |       6 | `meminfo_proc_show`      | `vmlinux` |
| 14.3% |       1 | `hugetlb_report_meminfo` | `vmlinux` |

##### `vfs_read` (`vmlinux`)

|      % | Samples | Callee               | Location  |
| -----: | ------: | -------------------- | --------- |
| 100.0% |       7 | `proc_reg_read_iter` | `vmlinux` |

##### `meminfo_proc_show` (`vmlinux`)

|     % | Samples | Callee       | Location  |
| ----: | ------: | ------------ | --------- |
| 50.0% |       3 | `seq_printf` | `vmlinux` |
| 50.0% |       3 | `si_meminfo` | `vmlinux` |

##### ``Ctor(ReadOnlySpan`1<char>)`` (`System.String`)

|     % | Samples | Callee                                 | Location             |
| ----: | ------: | -------------------------------------- | -------------------- |
| 20.0% |       1 | `Memmove(uint8&, uint8&, native uint)` | `System.SpanHelpers` |

##### `do_dentry_open` (`vmlinux`)

|     % | Samples | Callee          | Location  |
| ----: | ------: | --------------- | --------- |
| 60.0% |       3 | `proc_reg_open` | `vmlinux` |
| 20.0% |       1 | `inode_to_bdi`  | `vmlinux` |

##### `vfs_open` (`vmlinux`)

|      % | Samples | Callee           | Location  |
| -----: | ------: | ---------------- | --------- |
| 100.0% |       4 | `do_dentry_open` | `vmlinux` |

##### `proc_reg_open` (`vmlinux`)

|      % | Samples | Callee             | Location  |
| -----: | ------: | ------------------ | --------- |
| 100.0% |       3 | `proc_single_open` | `vmlinux` |

##### `proc_single_open` (`vmlinux`)

|     % | Samples | Callee                   | Location  |
| ----: | ------: | ------------------------ | --------- |
| 66.7% |       2 | `single_open`            | `vmlinux` |
| 33.3% |       1 | `__kmalloc_cache_noprof` | `vmlinux` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `Main()` (`Profile.Program`) ← `0x5be2bc` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libcoreclr.so`) ← `0x438354` ← `0x32e5d4` ← `0x32e930` ← `0x3549dc` ← `coreclr_execute_assembly` ← `0x2b948` (`/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.16/libhostpolicy.so`) ← `corehost_main` ← `0x2026c` (`/usr/share/dotnet/host/fxr/10.0.16/libhostfxr.so`) ← `0x1f198` ← `hostfxr_main_startupinfo` ← `0x6c4c` (`/usr/share/dotnet/dotnet`) ← `0x6f08` ← `0x284c4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `0x607c` (`/usr/share/dotnet/dotnet`)

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ---: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.0% |      79 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                       |
| 3.9% |      77 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 2.4% |      48 | `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 2.4% |      47 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 2.2% |      44 | ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, string&)`` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeInternal(JsonReader, Type)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 2.2% |      43 | `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                |
| 2.0% |      40 | `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.6% |      31 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.3% |      26 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 1.2% |      23 | `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 1.1% |      22 | ``WriteEscapedJavaScriptString(TextWriter, string, char, bool, bool[], StringEscapeHandling, IArrayPool`1<char>, char[]&)`` (`Newtonsoft.Json.Utilities.JavaScriptUtils`) ← `WriteValue(JsonWriter, PrimitiveTypeCode, object)` (`Newtonsoft.Json.JsonWriter`) ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, object, Type)` ← `SerializeInternal(JsonWriter, object, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 1.1% |      21 | `Read()` (`Newtonsoft.Json.JsonTextReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 1.1% |      21 | `Read()` (`Newtonsoft.Json.JsonTextReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                         |
| 1.0% |      20 | `ReadStringIntoBuffer(char)` (`Newtonsoft.Json.JsonTextReader`) ← `ParseProperty()` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                 |
| 1.0% |      19 | `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 0.9% |      18 | `ReadStringIntoBuffer(char)` (`Newtonsoft.Json.JsonTextReader`) ← `ParseProperty()` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 0.9% |      18 | `TryParseNumber(!!0*&, !!0*, NumberStyles, Number/NumberBuffer&, NumberFormatInfo)` (`System.Number`) ← ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` ← `ParseReadNumber(ReadType, char, int32)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadNumberValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) |
| 0.8% |      16 | `Memmove(uint8&, uint8&, native uint)` (`System.SpanHelpers`) ← `Read(char[], int32, int32)` (`System.IO.StringReader`) ← `ParseValue()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 0.8% |      16 | `ParseReadNumber(ReadType, char, int32)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadNumberValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                        |
| 0.8% |      16 | `ReadStringIntoBuffer(char)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadStringValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, string)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, object, string)` ← `PopulateObject(object, JsonReader, JsonObjectContract, JsonProperty, string)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)                                                                                                                                                                                                                                                                                                                                                                                                 |
