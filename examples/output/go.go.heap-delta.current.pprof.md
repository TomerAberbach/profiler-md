# Allocated heap profile

Allocated 59.5 MiB over 1,122,120 objects (55.6 B per object) in a 4.01s recording.

| Category         |      % |     Size |   Objects |
| ---------------- | -----: | -------: | --------: |
| Standard library | 100.0% | 59.5 MiB | 1,122,120 |

Paths starting with `./` or `../` are relative to `/tmp/profiler-md-go-heap-delta/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 57.5 MiB (96.7%) runtime.main at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149
│   └── 57.5 MiB (96.7%) main.main at ./main.go:66
│       └── 57.5 MiB (96.7%) main.(*cache).compact at 35
│           └── 57.5 MiB (96.7%, self 30.4%) encoding/json.Marshal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205
│               └── 39.4 MiB (66.2%) encoding/json.(*encodeState).marshal at 333
│                   └── 39.4 MiB (66.2%) encoding/json.(*encodeState).reflectValue at 366
│                       ├── … 38.9 MiB (65.3%, self 37.1%) encoding/json.mapEncoder.encode at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765
│                       │   ├── 8.18 MiB (13.7%) reflect.(*MapIter).Key at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245
│                       │   │   └── 8.18 MiB (13.7%) reflect.copyVal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881
│                       │   │       └── 8.18 MiB (13.7%, self 27.4% globally) reflect.unsafe_New at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177
│                       │   ├── 8.13 MiB (13.7%) reflect.(*MapIter).Value at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289
│                       │   │   └── 8.13 MiB (13.7%) reflect.copyVal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881
│                       │   │       └── 8.13 MiB (13.7%) reflect.unsafe_New at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177
│                       │   └── … 448 KiB (0.7%) bytes.growSlice at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247
│                       └── … 576 KiB (0.9%, self 1.7% globally) bytes.growSlice at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247
└── 1.95 MiB (3.3%) net/http.(*conn).serve at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897
    └── 1.93 MiB (3.2%) net/http.serverHandler.ServeHTTP at 3302
        └── 1.93 MiB (3.2%) net/http.(*ServeMux).ServeHTTP at 2814
            └── 1.93 MiB (3.2%) net/http.HandlerFunc.ServeHTTP at 2285
                └── 1.93 MiB (3.2%) net/http/pprof.Index at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394
                    └── 1.93 MiB (3.2%) net/http/pprof.handler.ServeHTTP at 251
                        └── 1.93 MiB (3.2%) net/http/pprof.handler.serveDeltaProfile at 276
                            └── 1.93 MiB (3.2%) net/http/pprof.collectProfile at 340
                                ├── … 1.47 MiB (2.5%) runtime/pprof.writeHeapInternal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631
                                │   └── 1.45 MiB (2.4%) runtime/pprof.writeHeapProto at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16
                                │       ├── … 1.15 MiB (1.9%, self 1.1%) compress/flate.NewWriter at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:664
                                │       │   └── 525 KiB (0.9%, self 0.5%) compress/flate.(*compressor).init at 571
                                │       │       └── 200 KiB (0.3%) compress/flate.newDeflateFast at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflatefast.go:63
                                │       └── 251 KiB (0.4%) runtime/pprof.(*profileBuilder).appendLocsForStack at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:406
                                │           ├── 148 KiB (0.2%) runtime/pprof.allFrames at 209
                                │           └── 103 KiB (0.2%) runtime/pprof.(*profileBuilder).emitLocation at 589
                                └── 466 KiB (0.8%) internal/profile.Parse at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124
                                    ├── 320 KiB (0.5%) internal/profile.parseUncompressed at 156
                                    │   └── 209 KiB (0.3%) internal/profile.(*Profile).postDecode at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209
                                    ├── 78.4 KiB (0.1%) io.ReadAll at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:709
                                    └── 54.6 KiB (0.1%) compress/gzip.NewReader at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:92
                                        └── 54.6 KiB (0.1%) compress/gzip.(*Reader).Reset at 103
                                            └── 44.3 KiB (0.1%) compress/gzip.(*Reader).readHeader at 174
                                                └── 44.3 KiB (0.1%) compress/flate.NewReader at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/inflate.go:807
                                                    └── 32 KiB (0.1%) compress/flate.(*dictDecoder).init at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/dict_decoder.go:39
```

## Hottest functions

### Self size

Functions with the most bytes allocated within the function body, excluding callees.

#### Categories

Categories accounting for at least 1.0% of self size.

##### Standard library

|     % |     Size |   Objects | Function                                         | Location                                                                                               |
| ----: | -------: | --------: | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| 37.1% | 22.1 MiB |    48,034 | `encoding/json.mapEncoder.encode`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`       |
| 30.4% | 18.1 MiB |        40 | `encoding/json.Marshal`                          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`       |
| 27.4% | 16.3 MiB | 1,069,339 | `reflect.unsafe_New`                             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`            |
|  1.7% | 1.03 MiB |        11 | `bytes.growSlice`                                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`               |
|  1.1% |  648 KiB |         1 | `compress/flate.NewWriter`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:664`     |
|  0.5% |  320 KiB |         2 | `compress/flate.(*compressor).init`              | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:571`     |
|  0.3% |  209 KiB |     1,980 | `internal/profile.(*Profile).postDecode`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`    |
|  0.3% |  200 KiB |         2 | `compress/flate.newDeflateFast`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflatefast.go:63`  |
|  0.2% |  148 KiB |       734 | `runtime/pprof.allFrames`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:209`        |
|  0.1% | 78.4 KiB |         8 | `io.ReadAll`                                     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:709`                      |
|  0.1% | 75.5 KiB |       233 | `runtime/pprof.(*profileBuilder).emitLocation`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589`        |
|  0.1% |   32 KiB |         1 | `compress/flate.(*dictDecoder).init`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/dict_decoder.go:39` |
| <0.1% | 29.5 KiB |         4 | `runtime/pprof.(*protobuf).varint`               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:14`      |
| <0.1% | 28.5 KiB |       197 | `slices.Grow[go.shape.[]uint64,go.shape.uint64]` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`              |
| <0.1% | 28.3 KiB |       302 | `internal/profile.init.func5`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`    |
| <0.1% | 18.2 KiB |         1 | `runtime/pprof.writeHeapInternal`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`        |
| <0.1% |   18 KiB |        54 | `internal/profile.init.func2`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`    |
| <0.1% | 15.9 KiB |        19 | `runtime/pprof.(*profileBuilder).stringIndex`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:133`        |
| <0.1% |   14 KiB |        20 | `net/textproto.initCommonHeader`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`       |
| <0.1% | 13.7 KiB |         2 | `internal/profile.(*Profile).CheckValid`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:187`   |

#### Lines

Lines with the largest contribution to each function's self size.

##### `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`)

|      % |     Size | Objects | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------------------------------------------------------------------------ |
| 100.0% | 22.1 MiB |  48,034 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:784` |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|      % |     Size | Objects | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------------------------------------------------------------------------ |
| 100.0% | 18.1 MiB |      40 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:213` |

##### `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`)

|      % |     Size |   Objects | Location                                                                                    |
| -----: | -------: | --------: | ------------------------------------------------------------------------------------------- |
| 100.0% | 16.3 MiB | 1,069,339 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2178` |

##### `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`)

|      % |     Size | Objects | Location                                                                                 |
| -----: | -------: | ------: | ---------------------------------------------------------------------------------------- |
| 100.0% | 1.03 MiB |      11 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:267` |

##### `compress/flate.NewWriter` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:664`)

|      % |    Size | Objects | Location                                                                                           |
| -----: | ------: | ------: | -------------------------------------------------------------------------------------------------- |
| 100.0% | 648 KiB |       1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:665` |

##### `compress/flate.(*compressor).init` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:571`)

|     % |    Size | Objects | Location                                                                                           |
| ----: | ------: | ------: | -------------------------------------------------------------------------------------------------- |
| 80.0% | 256 KiB |       1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:589` |
| 20.0% |  64 KiB |       1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:585` |

##### `internal/profile.(*Profile).postDecode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`)

|     % |     Size | Objects | Location                                                                                            |
| ----: | -------: | ------: | --------------------------------------------------------------------------------------------------- |
| 37.0% | 77.2 KiB |     888 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:269` |
| 36.0% | 75.1 KiB |     218 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:258` |
| 13.5% | 28.2 KiB |     600 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:250` |
|  5.8% | 12.1 KiB |     257 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:249` |
|  4.5% | 9.37 KiB |      16 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:224` |

##### `compress/flate.newDeflateFast` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflatefast.go:63`)

|      % |    Size | Objects | Location                                                                                              |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 200 KiB |       2 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflatefast.go:64` |

##### `runtime/pprof.allFrames` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:209`)

|     % |     Size | Objects | Location                                                                                        |
| ----: | -------: | ------: | ----------------------------------------------------------------------------------------------- |
| 89.1% |  132 KiB |     562 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:214` |
| 10.9% | 16.2 KiB |     172 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:232` |

##### `io.ReadAll` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:709`)

|     % |     Size | Objects | Location                                                                          |
| ----: | -------: | ------: | --------------------------------------------------------------------------------- |
| 56.2% | 44.1 KiB |       6 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:746` |
| 43.8% | 34.3 KiB |       2 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:734` |

##### `runtime/pprof.(*profileBuilder).emitLocation` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589`)

|     % |     Size | Objects | Location                                                                                        |
| ----: | -------: | ------: | ----------------------------------------------------------------------------------------------- |
| 59.5% | 44.9 KiB |      12 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:609` |
| 26.8% | 20.2 KiB |     215 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:613` |
| 13.7% | 10.4 KiB |       6 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:625` |

##### `compress/flate.(*dictDecoder).init` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/dict_decoder.go:39`)

|      % |   Size | Objects | Location                                                                                               |
| -----: | -----: | ------: | ------------------------------------------------------------------------------------------------------ |
| 100.0% | 32 KiB |       1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/dict_decoder.go:43` |

##### `runtime/pprof.(*protobuf).varint` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:14`)

|     % |     Size | Objects | Location                                                                                          |
| ----: | -------: | ------: | ------------------------------------------------------------------------------------------------- |
| 78.5% | 23.1 KiB |       3 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:19` |
| 21.5% | 6.33 KiB |       1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:16` |

##### `slices.Grow[go.shape.[]uint64,go.shape.uint64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

|      % |     Size | Objects | Location                                                                                  |
| -----: | -------: | ------: | ----------------------------------------------------------------------------------------- |
| 100.0% | 28.5 KiB |     197 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:426` |

##### `internal/profile.init.func5` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`)

|      % |     Size | Objects | Location                                                                                            |
| -----: | -------: | ------: | --------------------------------------------------------------------------------------------------- |
| 100.0% | 28.3 KiB |     302 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:167` |

##### `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`)

|      % |     Size | Objects | Location                                                                                        |
| -----: | -------: | ------: | ----------------------------------------------------------------------------------------------- |
| 100.0% | 18.2 KiB |       1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:653` |

##### `internal/profile.init.func2` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`)

|     % |     Size | Objects | Location                                                                                            |
| ----: | -------: | ------: | --------------------------------------------------------------------------------------------------- |
| 77.4% | 13.9 KiB |      22 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:148` |
| 22.6% | 4.06 KiB |      32 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:146` |

##### `runtime/pprof.(*profileBuilder).stringIndex` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:133`)

|     % |     Size | Objects | Location                                                                                        |
| ----: | -------: | ------: | ----------------------------------------------------------------------------------------------- |
| 68.9% |   11 KiB |      17 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:137` |
| 31.1% | 4.94 KiB |       2 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:138` |

##### `net/textproto.initCommonHeader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`)

|      % |   Size | Objects | Location                                                                                         |
| -----: | -----: | ------: | ------------------------------------------------------------------------------------------------ |
| 100.0% | 14 KiB |      20 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:845` |

##### `internal/profile.(*Profile).CheckValid` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:187`)

|     % |     Size | Objects | Location                                                                                             |
| ----: | -------: | ------: | ---------------------------------------------------------------------------------------------------- |
| 50.0% | 6.83 KiB |       1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:211` |
| 50.0% | 6.83 KiB |       1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:221` |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`)

|      % |     Size | Objects | Caller                                      | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 22.1 MiB |  48,034 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|      % |     Size | Objects | Caller                  | Location       |
| -----: | -------: | ------: | ----------------------- | -------------- |
| 100.0% | 18.1 MiB |      40 | `main.(*cache).compact` | `./main.go:35` |

##### `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`)

|      % |     Size |   Objects | Caller            | Location                                                                                   |
| -----: | -------: | --------: | ----------------- | ------------------------------------------------------------------------------------------ |
| 100.0% | 16.3 MiB | 1,069,339 | `reflect.copyVal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881` |

##### `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`)

|      % |     Size | Objects | Caller                 | Location                                                                                 |
| -----: | -------: | ------: | ---------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 1.03 MiB |      11 | `bytes.(*Buffer).grow` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:144` |

##### `compress/flate.NewWriter` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:664`)

|      % |    Size | Objects | Caller                          | Location                                                                                       |
| -----: | ------: | ------: | ------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% | 648 KiB |       1 | `compress/gzip.(*Writer).Write` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gzip.go:139` |

##### `compress/flate.(*compressor).init` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:571`)

|      % |    Size | Objects | Caller                     | Location                                                                                           |
| -----: | ------: | ------: | -------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 320 KiB |       2 | `compress/flate.NewWriter` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:664` |

##### `internal/profile.(*Profile).postDecode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`)

|      % |    Size | Objects | Caller                               | Location                                                                                             |
| -----: | ------: | ------: | ------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 209 KiB |   1,980 | `internal/profile.parseUncompressed` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |

##### `compress/flate.newDeflateFast` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflatefast.go:63`)

|      % |    Size | Objects | Caller                              | Location                                                                                           |
| -----: | ------: | ------: | ----------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 200 KiB |       2 | `compress/flate.(*compressor).init` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:571` |

##### `runtime/pprof.allFrames` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:209`)

|      % |    Size | Objects | Caller                                               | Location                                                                                        |
| -----: | ------: | ------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% | 148 KiB |     734 | `runtime/pprof.(*profileBuilder).appendLocsForStack` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:406` |

##### `io.ReadAll` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:709`)

|      % |     Size | Objects | Caller                   | Location                                                                                             |
| -----: | -------: | ------: | ------------------------ | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 78.4 KiB |       8 | `internal/profile.Parse` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |

##### `runtime/pprof.(*profileBuilder).emitLocation` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589`)

|      % |     Size | Objects | Caller                                               | Location                                                                                        |
| -----: | -------: | ------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% | 75.5 KiB |     233 | `runtime/pprof.(*profileBuilder).appendLocsForStack` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:406` |

##### `compress/flate.(*dictDecoder).init` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/dict_decoder.go:39`)

|      % |   Size | Objects | Caller                     | Location                                                                                           |
| -----: | -----: | ------: | -------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 32 KiB |       1 | `compress/flate.NewReader` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/inflate.go:807` |

##### `runtime/pprof.(*protobuf).varint` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:14`)

|     % |     Size | Objects | Caller                              | Location                                                                                          |
| ----: | -------: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------- |
| 40.8% |   12 KiB |       2 | `runtime/pprof.(*protobuf).uint64`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:27` |
| 34.8% | 10.3 KiB |       1 | `runtime/pprof.(*protobuf).length`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:22` |
| 24.4% | 7.18 KiB |       1 | `runtime/pprof.(*protobuf).uint64s` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:33` |

##### `slices.Grow[go.shape.[]uint64,go.shape.uint64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

|      % |     Size | Objects | Caller                           | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 28.5 KiB |     197 | `internal/profile.decodeUint64s` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:320` |

##### `internal/profile.init.func5` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`)

|      % |     Size | Objects | Caller                           | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 28.3 KiB |     302 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`)

|      % |     Size | Objects | Caller                    | Location                                                                                        |
| -----: | -------: | ------: | ------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% | 18.2 KiB |       1 | `runtime/pprof.writeHeap` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:621` |

##### `internal/profile.init.func2` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`)

|      % |   Size | Objects | Caller                           | Location                                                                                           |
| -----: | -----: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 18 KiB |      54 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `runtime/pprof.(*profileBuilder).stringIndex` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:133`)

|      % |     Size | Objects | Caller                                         | Location                                                                                        |
| -----: | -------: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% | 15.9 KiB |      19 | `runtime/pprof.(*profileBuilder).emitLocation` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589` |

##### `net/textproto.initCommonHeader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`)

|      % |   Size | Objects | Caller                | Location                                                                             |
| -----: | -----: | ------: | --------------------- | ------------------------------------------------------------------------------------ |
| 100.0% | 14 KiB |      20 | `sync.(*Once).doSlow` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:73` |

##### `internal/profile.(*Profile).CheckValid` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:187`)

|      % |     Size | Objects | Caller                   | Location                                                                                             |
| -----: | -------: | ------: | ------------------------ | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 13.7 KiB |       2 | `internal/profile.Parse` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |

### Total size

Functions with the most bytes allocated within the function and its callees. Every value includes callees.

|     % |     Size |   Objects | Function                                    | Location                                                                                         |
| ----: | -------: | --------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 96.7% | 57.5 MiB | 1,117,421 | `encoding/json.Marshal`                     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205` |
| 96.7% | 57.5 MiB | 1,117,421 | `main.(*cache).compact`                     | `./main.go:35`                                                                                   |
| 96.7% | 57.5 MiB | 1,117,421 | `main.main`                                 | `./main.go:66`                                                                                   |
| 96.7% | 57.5 MiB | 1,117,421 | `runtime.main`                              | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`         |
| 66.2% | 39.4 MiB | 1,117,381 | `encoding/json.(*encodeState).marshal`      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333` |
| 66.2% | 39.4 MiB | 1,117,381 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |
| 66.2% | 39.4 MiB | 1,117,381 | `encoding/json.mapEncoder.encode`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |
| 66.2% | 39.4 MiB | 1,117,330 | `encoding/json.interfaceEncoder`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |
| 66.2% | 39.4 MiB | 1,117,007 | `encoding/json.arrayEncoder.encode`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883` |
| 66.2% | 39.4 MiB | 1,117,007 | `encoding/json.sliceEncoder.encode`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843` |
| 27.4% | 16.3 MiB | 1,069,339 | `reflect.copyVal`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`       |
| 27.4% | 16.3 MiB | 1,069,339 | `reflect.unsafe_New`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`      |
| 13.7% | 8.18 MiB |   536,337 | `reflect.(*MapIter).Key`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`          |
| 13.7% | 8.13 MiB |   533,002 | `reflect.(*MapIter).Value`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`          |
|  3.3% | 1.95 MiB |     4,566 | `net/http.(*conn).serve`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897`     |
|  3.2% | 1.93 MiB |     4,540 | `net/http.(*ServeMux).ServeHTTP`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814`     |
|  3.2% | 1.93 MiB |     4,540 | `net/http.HandlerFunc.ServeHTTP`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`     |
|  3.2% | 1.93 MiB |     4,540 | `net/http.serverHandler.ServeHTTP`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302`     |
|  3.2% | 1.93 MiB |     4,540 | `net/http/pprof.Index`                      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394` |
|  3.2% | 1.93 MiB |     4,540 | `net/http/pprof.collectProfile`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340` |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Standard library

|     % |     Size |   Objects | Function                                    | Location                                                                                         |
| ----: | -------: | --------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 96.7% | 57.5 MiB | 1,117,421 | `encoding/json.Marshal`                     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205` |
| 96.7% | 57.5 MiB | 1,117,421 | `runtime.main`                              | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`         |
| 66.2% | 39.4 MiB | 1,117,381 | `encoding/json.(*encodeState).marshal`      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333` |
| 66.2% | 39.4 MiB | 1,117,381 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |
| 66.2% | 39.4 MiB | 1,117,381 | `encoding/json.mapEncoder.encode`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |
| 66.2% | 39.4 MiB | 1,117,330 | `encoding/json.interfaceEncoder`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |
| 66.2% | 39.4 MiB | 1,117,007 | `encoding/json.arrayEncoder.encode`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883` |
| 66.2% | 39.4 MiB | 1,117,007 | `encoding/json.sliceEncoder.encode`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843` |
| 27.4% | 16.3 MiB | 1,069,339 | `reflect.copyVal`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`       |
| 27.4% | 16.3 MiB | 1,069,339 | `reflect.unsafe_New`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`      |
| 13.7% | 8.18 MiB |   536,337 | `reflect.(*MapIter).Key`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`          |
| 13.7% | 8.13 MiB |   533,002 | `reflect.(*MapIter).Value`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`          |
|  3.3% | 1.95 MiB |     4,566 | `net/http.(*conn).serve`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897`     |
|  3.2% | 1.93 MiB |     4,540 | `net/http.(*ServeMux).ServeHTTP`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814`     |
|  3.2% | 1.93 MiB |     4,540 | `net/http.HandlerFunc.ServeHTTP`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`     |
|  3.2% | 1.93 MiB |     4,540 | `net/http.serverHandler.ServeHTTP`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302`     |
|  3.2% | 1.93 MiB |     4,540 | `net/http/pprof.Index`                      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394` |
|  3.2% | 1.93 MiB |     4,540 | `net/http/pprof.collectProfile`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340` |
|  3.2% | 1.93 MiB |     4,540 | `net/http/pprof.handler.ServeHTTP`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251` |
|  3.2% | 1.93 MiB |     4,540 | `net/http/pprof.handler.serveDeltaProfile`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276` |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|      % |     Size |   Objects | Caller                  | Location       |
| -----: | -------: | --------: | ----------------------- | -------------- |
| 100.0% | 57.5 MiB | 1,117,421 | `main.(*cache).compact` | `./main.go:35` |

##### `main.(*cache).compact` (`./main.go:35`)

|      % |     Size |   Objects | Caller      | Location       |
| -----: | -------: | --------: | ----------- | -------------- |
| 100.0% | 57.5 MiB | 1,117,421 | `main.main` | `./main.go:66` |

##### `main.main` (`./main.go:66`)

|      % |     Size |   Objects | Caller         | Location                                                                                 |
| -----: | -------: | --------: | -------------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 57.5 MiB | 1,117,421 | `runtime.main` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149` |

##### `encoding/json.(*encodeState).marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333`)

|      % |     Size |   Objects | Caller                  | Location                                                                                         |
| -----: | -------: | --------: | ----------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.4 MiB | 1,117,381 | `encoding/json.Marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205` |

##### `encoding/json.(*encodeState).reflectValue` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366`)

|      % |     Size |   Objects | Caller                                 | Location                                                                                         |
| -----: | -------: | --------: | -------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.4 MiB | 1,117,381 | `encoding/json.(*encodeState).marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333` |
| 100.0% | 39.4 MiB | 1,117,330 | `encoding/json.interfaceEncoder`       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |

##### `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`)

|      % |     Size |   Objects | Caller                                      | Location                                                                                         |
| -----: | -------: | --------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.4 MiB | 1,117,381 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `encoding/json.interfaceEncoder` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695`)

|      % |     Size |   Objects | Caller                              | Location                                                                                         |
| -----: | -------: | --------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.4 MiB | 1,117,330 | `encoding/json.mapEncoder.encode`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |
|  99.9% | 39.4 MiB | 1,117,007 | `encoding/json.arrayEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883` |

##### `encoding/json.arrayEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883`)

|      % |     Size |   Objects | Caller                              | Location                                                                                         |
| -----: | -------: | --------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.4 MiB | 1,117,007 | `encoding/json.sliceEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843` |

##### `encoding/json.sliceEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843`)

|      % |     Size |   Objects | Caller                                      | Location                                                                                         |
| -----: | -------: | --------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.4 MiB | 1,117,007 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`)

|     % |     Size | Objects | Caller                     | Location                                                                                |
| ----: | -------: | ------: | -------------------------- | --------------------------------------------------------------------------------------- |
| 50.2% | 8.18 MiB | 536,337 | `reflect.(*MapIter).Key`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245` |
| 49.8% | 8.13 MiB | 533,002 | `reflect.(*MapIter).Value` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289` |

##### `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`)

|      % |     Size |   Objects | Caller            | Location                                                                                   |
| -----: | -------: | --------: | ----------------- | ------------------------------------------------------------------------------------------ |
| 100.0% | 16.3 MiB | 1,069,339 | `reflect.copyVal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881` |

##### `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`)

|      % |     Size | Objects | Caller                            | Location                                                                                         |
| -----: | -------: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 8.18 MiB | 536,337 | `encoding/json.mapEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |

##### `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`)

|      % |     Size | Objects | Caller                            | Location                                                                                         |
| -----: | -------: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 8.13 MiB | 533,002 | `encoding/json.mapEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |

##### `net/http.(*ServeMux).ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814`)

|      % |     Size | Objects | Caller                             | Location                                                                                     |
| -----: | -------: | ------: | ---------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 1.93 MiB |   4,540 | `net/http.serverHandler.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302` |

##### `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`)

|      % |     Size | Objects | Caller                           | Location                                                                                     |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 1.93 MiB |   4,540 | `net/http.(*ServeMux).ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814` |

##### `net/http.serverHandler.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302`)

|      % |     Size | Objects | Caller                   | Location                                                                                     |
| -----: | -------: | ------: | ------------------------ | -------------------------------------------------------------------------------------------- |
| 100.0% | 1.93 MiB |   4,540 | `net/http.(*conn).serve` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897` |

##### `net/http/pprof.Index` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394`)

|      % |     Size | Objects | Caller                           | Location                                                                                     |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 1.93 MiB |   4,540 | `net/http.HandlerFunc.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285` |

##### `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`)

|      % |     Size | Objects | Caller                                     | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 100.0% | 1.93 MiB |   4,540 | `net/http/pprof.handler.serveDeltaProfile` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276` |

##### `net/http/pprof.handler.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251`)

|      % |     Size | Objects | Caller                 | Location                                                                                         |
| -----: | -------: | ------: | ---------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 1.93 MiB |   4,540 | `net/http/pprof.Index` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394` |

##### `net/http/pprof.handler.serveDeltaProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276`)

|      % |     Size | Objects | Caller                             | Location                                                                                         |
| -----: | -------: | ------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 1.93 MiB |   4,540 | `net/http/pprof.handler.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|     % |     Size |   Objects | Callee                                 | Location                                                                                         |
| ----: | -------: | --------: | -------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 68.5% | 39.4 MiB | 1,117,381 | `encoding/json.(*encodeState).marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333` |

##### `main.(*cache).compact` (`./main.go:35`)

|      % |     Size |   Objects | Callee                  | Location                                                                                         |
| -----: | -------: | --------: | ----------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 57.5 MiB | 1,117,421 | `encoding/json.Marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205` |

##### `main.main` (`./main.go:66`)

|      % |     Size |   Objects | Callee                  | Location       |
| -----: | -------: | --------: | ----------------------- | -------------- |
| 100.0% | 57.5 MiB | 1,117,421 | `main.(*cache).compact` | `./main.go:35` |

##### `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)

|      % |     Size |   Objects | Callee      | Location       |
| -----: | -------: | --------: | ----------- | -------------- |
| 100.0% | 57.5 MiB | 1,117,421 | `main.main` | `./main.go:66` |

##### `encoding/json.(*encodeState).marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333`)

|      % |     Size |   Objects | Callee                                      | Location                                                                                         |
| -----: | -------: | --------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.4 MiB | 1,117,381 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `encoding/json.(*encodeState).reflectValue` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366`)

|      % |     Size |   Objects | Callee                              | Location                                                                                         |
| -----: | -------: | --------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.4 MiB | 1,117,381 | `encoding/json.mapEncoder.encode`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |
|  99.9% | 39.4 MiB | 1,117,007 | `encoding/json.sliceEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843` |
|   1.4% |  576 KiB |         2 | `encoding/json.stringEncoder`       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:610` |

##### `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`)

|      % |     Size |   Objects | Callee                           | Location                                                                                         |
| -----: | -------: | --------: | -------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.4 MiB | 1,117,330 | `encoding/json.interfaceEncoder` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |
|  20.8% | 8.18 MiB |   536,337 | `reflect.(*MapIter).Key`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`          |
|  20.6% | 8.13 MiB |   533,002 | `reflect.(*MapIter).Value`       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`          |
|   1.1% |  448 KiB |         6 | `bytes.(*Buffer).Write`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:193`         |

##### `encoding/json.interfaceEncoder` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695`)

|      % |     Size |   Objects | Callee                                      | Location                                                                                         |
| -----: | -------: | --------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.4 MiB | 1,117,330 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `encoding/json.arrayEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883`)

|      % |     Size |   Objects | Callee                           | Location                                                                                         |
| -----: | -------: | --------: | -------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.4 MiB | 1,117,007 | `encoding/json.interfaceEncoder` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |

##### `encoding/json.sliceEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843`)

|      % |     Size |   Objects | Callee                              | Location                                                                                         |
| -----: | -------: | --------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.4 MiB | 1,117,007 | `encoding/json.arrayEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883` |

##### `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`)

|      % |     Size |   Objects | Callee               | Location                                                                                    |
| -----: | -------: | --------: | -------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 16.3 MiB | 1,069,339 | `reflect.unsafe_New` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177` |

##### `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`)

|      % |     Size | Objects | Callee            | Location                                                                                   |
| -----: | -------: | ------: | ----------------- | ------------------------------------------------------------------------------------------ |
| 100.0% | 8.18 MiB | 536,337 | `reflect.copyVal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881` |

##### `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`)

|      % |     Size | Objects | Callee            | Location                                                                                   |
| -----: | -------: | ------: | ----------------- | ------------------------------------------------------------------------------------------ |
| 100.0% | 8.13 MiB | 533,002 | `reflect.copyVal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881` |

##### `net/http.(*conn).serve` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897`)

|     % |     Size | Objects | Callee                             | Location                                                                                     |
| ----: | -------: | ------: | ---------------------------------- | -------------------------------------------------------------------------------------------- |
| 98.5% | 1.93 MiB |   4,540 | `net/http.serverHandler.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302` |
|  1.2% | 23.8 KiB |      25 | `net/http.(*conn).readRequest`     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:976`  |
|  0.3% | 6.33 KiB |       1 | `net/http.newBufioReader`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:857`  |

##### `net/http.(*ServeMux).ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814`)

|      % |     Size | Objects | Callee                           | Location                                                                                     |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 1.93 MiB |   4,540 | `net/http.HandlerFunc.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285` |

##### `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`)

|      % |     Size | Objects | Callee                 | Location                                                                                         |
| -----: | -------: | ------: | ---------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 1.93 MiB |   4,540 | `net/http/pprof.Index` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394` |

##### `net/http.serverHandler.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302`)

|      % |     Size | Objects | Callee                           | Location                                                                                     |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 1.93 MiB |   4,540 | `net/http.(*ServeMux).ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814` |

##### `net/http/pprof.Index` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394`)

|      % |     Size | Objects | Callee                             | Location                                                                                         |
| -----: | -------: | ------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 1.93 MiB |   4,540 | `net/http/pprof.handler.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251` |

##### `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`)

|     % |     Size | Objects | Callee                             | Location                                                                                             |
| ----: | -------: | ------: | ---------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 76.3% | 1.47 MiB |   1,134 | `runtime/pprof.(*Profile).WriteTo` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:403`      |
| 23.7% |  466 KiB |   3,406 | `internal/profile.Parse`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |

##### `net/http/pprof.handler.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251`)

|      % |     Size | Objects | Callee                                     | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 100.0% | 1.93 MiB |   4,540 | `net/http/pprof.handler.serveDeltaProfile` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276` |

##### `net/http/pprof.handler.serveDeltaProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276`)

|      % |     Size | Objects | Callee                          | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 1.93 MiB |   4,540 | `net/http/pprof.collectProfile` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340` |

## Hottest call stacks

Call stacks with the most bytes allocated in their leaf frame.

|     % |     Size | Objects | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----: | -------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 30.4% | 18.1 MiB |      40 | `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 17.8% | 10.6 MiB |  14,938 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  9.7% | 5.76 MiB |  12,481 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  6.6% | 3.95 MiB |   4,046 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  6.5% | 3.89 MiB | 255,217 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                               |
|  6.5% | 3.86 MiB | 252,909 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                             |
|  3.6% | 2.13 MiB | 139,792 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                        |
|  3.4% | 2.03 MiB | 133,123 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                      |
|  2.6% | 1.57 MiB | 102,856 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  2.4% | 1.45 MiB |  94,905 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  1.4% |  860 KiB |   4,187 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                              |
|  1.1% |  648 KiB |       1 | `compress/flate.NewWriter` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:664`) ← `compress/gzip.(*Writer).Write` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gzip.go:139`) ← `runtime/pprof.(*profileBuilder).flush` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:143`) ← `runtime/pprof.(*profileBuilder).pbSample` (160) ← `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`) ← `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`) ← `runtime/pprof.writeHeap` (621) ← `runtime/pprof.(*Profile).WriteTo` (403) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                         |
|  0.8% |  512 KiB |       1 | `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`) ← `bytes.(*Buffer).grow` (144) ← `bytes.(*Buffer).Write` (193) ← `encoding/json.stringEncoder` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:610`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                  |
|  0.7% |  397 KiB |  25,393 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)   |
|  0.5% |  325 KiB |  20,776 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`) |
|  0.5% |  320 KiB |       2 | `compress/flate.(*compressor).init` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:571`) ← `compress/flate.NewWriter` (664) ← `compress/gzip.(*Writer).Write` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gzip.go:139`) ← `runtime/pprof.(*profileBuilder).flush` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:143`) ← `runtime/pprof.(*profileBuilder).pbSample` (160) ← `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`) ← `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`) ← `runtime/pprof.writeHeap` (621) ← `runtime/pprof.(*Profile).WriteTo` (403) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                             |
|  0.5% |  286 KiB |   6,025 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.4% |  265 KiB |       2 | `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`) ← `bytes.(*Buffer).grow` (144) ← `bytes.(*Buffer).Write` (193) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  0.3% |  209 KiB |   1,980 | `internal/profile.(*Profile).postDecode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`) ← `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`) ← `internal/profile.Parse` (124) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.3% |  200 KiB |       2 | `compress/flate.newDeflateFast` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflatefast.go:63`) ← `compress/flate.(*compressor).init` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:571`) ← `compress/flate.NewWriter` (664) ← `compress/gzip.(*Writer).Write` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gzip.go:139`) ← `runtime/pprof.(*profileBuilder).flush` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:143`) ← `runtime/pprof.(*profileBuilder).pbSample` (160) ← `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`) ← `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`) ← `runtime/pprof.writeHeap` (621) ← `runtime/pprof.(*Profile).WriteTo` (403) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                   |

# Retained heap profile

Retained -38.3 MiB over -977,077 objects (41.1 B per object) in a 4.01s recording.

| Category         |      % |      Size |  Objects |
| ---------------- | -----: | --------: | -------: |
| Standard library | -50.3% | -38.3 MiB | -977,073 |
| Ours             | >-0.1% | -4.59 KiB |       -4 |

Paths starting with `./` or `../` are relative to `/tmp/profiler-md-go-heap-delta/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── -38.5 MiB (-50.7%) runtime.main at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149
│   └── -38.5 MiB (-50.7%) main.main at ./main.go:66
│       ├── -57.1 MiB (-75.2%) main.(*cache).fill at 24
│       │   └── -57.1 MiB (-75.2%) encoding/json.Unmarshal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102
│       │       └── -57.1 MiB (-75.2%) encoding/json.(*decodeState).unmarshal at 173
│       │           └── -57.1 MiB (-75.2%) encoding/json.(*decodeState).value at 363
│       │               └── -57.1 MiB (-75.2%) encoding/json.(*decodeState).object at 604
│       │                   └── -57.1 MiB (-75.2%, self -47.1%) encoding/json.(*decodeState).objectInterface at 1078
│       │                       ├── … -13.7 MiB (-18.0%, self -1.3%) encoding/json.(*decodeState).valueInterface at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035
│       │                       │   ├── -12.3 MiB (-16.2%, self -4.0%) encoding/json.(*decodeState).literalInterface at 1129
│       │                       │   │   ├── -8.46 MiB (-11.1%, self -21.2% globally) encoding/json.unquote at 1187
│       │                       │   │   └── -822 KiB (-1.1%) encoding/json.(*decodeState).convertNumber at 838
│       │                       │   └── -372 KiB (-0.5%) encoding/json.(*decodeState).arrayInterface at 1052
│       │                       └── … -7.65 MiB (-10.1%) encoding/json.unquote at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187
│       └── 18.6 MiB (24.5%) main.(*cache).compact at 35
│           └── 18.6 MiB (24.5%, self 23.8%) encoding/json.Marshal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205
│               └── 512 KiB (0.7%) encoding/json.(*encodeState).marshal at 333
│                   └── 512 KiB (0.7%) encoding/json.(*encodeState).reflectValue at 366
│                       └── … 512 KiB (0.7%) encoding/json.stringEncoder at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:610
│                           └── 512 KiB (0.7%) bytes.(*Buffer).Write at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:193
│                               └── 512 KiB (0.7%) bytes.(*Buffer).grow at 144
│                                   └── 512 KiB (0.7%) bytes.growSlice at 247
└── 229 KiB (0.3%) net/http.(*conn).serve at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897
    └── 212 KiB (0.3%) net/http.serverHandler.ServeHTTP at 3302
        └── 212 KiB (0.3%) net/http.(*ServeMux).ServeHTTP at 2814
            └── 212 KiB (0.3%) net/http.HandlerFunc.ServeHTTP at 2285
                └── 212 KiB (0.3%) net/http/pprof.Index at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394
                    └── 212 KiB (0.3%) net/http/pprof.handler.ServeHTTP at 251
                        └── 212 KiB (0.3%) net/http/pprof.handler.serveDeltaProfile at 276
                            └── 212 KiB (0.3%) net/http/pprof.collectProfile at 340
                                └── 212 KiB (0.3%) internal/profile.Parse at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124
                                    └── 202 KiB (0.3%) internal/profile.parseUncompressed at 156
                                        └── 140 KiB (0.2%) internal/profile.(*Profile).postDecode at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209
```

## Hottest functions

### Self size

Functions with the most bytes retained within the function body, excluding callees.

|      % |       Size |  Objects | Function                                        | Location                                                                                            |
| -----: | ---------: | -------: | ----------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| -47.1% |  -35.8 MiB | -130,602 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`   |
|  23.8% |   18.1 MiB |       40 | `encoding/json.Marshal`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`    |
| -21.2% |  -16.1 MiB | -541,167 | `encoding/json.unquote`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`   |
|  -4.0% |  -3.06 MiB | -200,579 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`   |
|  -1.3% | -1,011 KiB |  -43,131 | `encoding/json.(*decodeState).valueInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`   |
|  -1.1% |   -822 KiB |  -52,579 | `encoding/json.(*decodeState).convertNumber`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`    |
|   0.7% |    512 KiB |        1 | `bytes.growSlice`                               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`            |
|  -0.5% |   -372 KiB |  -11,339 | `encoding/json.(*decodeState).arrayInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`   |
|   0.2% |    140 KiB |    1,030 | `internal/profile.(*Profile).postDecode`        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209` |
|  <0.1% |   28.3 KiB |      302 | `internal/profile.init.func5`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166` |
|  <0.1% |   11.4 KiB |        3 | `bufio.NewWriterSize`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:589`             |
|  <0.1% |   10.3 KiB |        1 | `compress/gzip.(*Reader).Reset`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:103`    |
|  <0.1% |   9.29 KiB |       34 | `internal/profile.init.func2`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145` |
|  <0.1% |   8.48 KiB |       18 | `runtime.mallocgc`                              | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067`         |
|  <0.1% |   8.06 KiB |      129 | `internal/profile.init.func4`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159` |
|  <0.1% |   8.02 KiB |      384 | `internal/profile.decodeString`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:346`  |
|  <0.1% |   6.33 KiB |        1 | `bufio.NewReaderSize`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:50`              |
|  <0.1% |   5.23 KiB |        2 | `net/textproto.initCommonHeader`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`    |
| >-0.1% |  -4.59 KiB |       -4 | `main.(*cache).fill`                            | `./main.go:24`                                                                                      |
|  <0.1% |   4.05 KiB |       37 | `net/http.(*persistConn).roundTrip`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:2813`     |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Standard library

|      % |       Size |  Objects | Function                                        | Location                                                                                            |
| -----: | ---------: | -------: | ----------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| -47.1% |  -35.8 MiB | -130,602 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`   |
|  23.8% |   18.1 MiB |       40 | `encoding/json.Marshal`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`    |
| -21.2% |  -16.1 MiB | -541,167 | `encoding/json.unquote`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`   |
|  -4.0% |  -3.06 MiB | -200,579 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`   |
|  -1.3% | -1,011 KiB |  -43,131 | `encoding/json.(*decodeState).valueInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`   |
|  -1.1% |   -822 KiB |  -52,579 | `encoding/json.(*decodeState).convertNumber`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`    |
|   0.7% |    512 KiB |        1 | `bytes.growSlice`                               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`            |
|  -0.5% |   -372 KiB |  -11,339 | `encoding/json.(*decodeState).arrayInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`   |
|   0.2% |    140 KiB |    1,030 | `internal/profile.(*Profile).postDecode`        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209` |
|  <0.1% |   28.3 KiB |      302 | `internal/profile.init.func5`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166` |
|  <0.1% |   11.4 KiB |        3 | `bufio.NewWriterSize`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:589`             |
|  <0.1% |   10.3 KiB |        1 | `compress/gzip.(*Reader).Reset`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:103`    |
|  <0.1% |   9.29 KiB |       34 | `internal/profile.init.func2`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145` |
|  <0.1% |   8.48 KiB |       18 | `runtime.mallocgc`                              | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067`         |
|  <0.1% |   8.06 KiB |      129 | `internal/profile.init.func4`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159` |
|  <0.1% |   8.02 KiB |      384 | `internal/profile.decodeString`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:346`  |
|  <0.1% |   6.33 KiB |        1 | `bufio.NewReaderSize`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:50`              |
|  <0.1% |   5.23 KiB |        2 | `net/textproto.initCommonHeader`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`    |
|  <0.1% |   4.05 KiB |       37 | `net/http.(*persistConn).roundTrip`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:2813`     |
|  <0.1% |   4.01 KiB |      171 | `internal/profile.init.func19`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:335` |

#### Lines

Lines with the largest contribution to each function's self size.

##### `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`)

|      % |      Size | Objects | Location                                                                                          |
| -----: | --------: | ------: | ------------------------------------------------------------------------------------------------- |
| -93.4% | -33.4 MiB | -78,852 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1110` |
|  -6.6% | -2.37 MiB | -51,750 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1079` |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|      % |     Size | Objects | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------------------------------------------------------------------------ |
| 100.0% | 18.1 MiB |      40 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:213` |

##### `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`)

|       % |      Size |  Objects | Location                                                                                          |
| ------: | --------: | -------: | ------------------------------------------------------------------------------------------------- |
| -100.0% | -16.1 MiB | -541,167 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1189` |

##### `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`)

|      % |      Size |  Objects | Location                                                                                          |
| -----: | --------: | -------: | ------------------------------------------------------------------------------------------------- |
| -93.2% | -2.85 MiB | -186,987 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1148` |
|  -6.8% |  -212 KiB |  -13,592 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1154` |

##### `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`)

|       % |       Size | Objects | Location                                                                                          |
| ------: | ---------: | ------: | ------------------------------------------------------------------------------------------------- |
| -100.0% | -1,011 KiB | -43,131 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1040` |

##### `encoding/json.(*decodeState).convertNumber` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`)

|       % |     Size | Objects | Location                                                                                         |
| ------: | -------: | ------: | ------------------------------------------------------------------------------------------------ |
| -100.0% | -822 KiB | -52,579 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:846` |

##### `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`)

|      % |    Size | Objects | Location                                                                                 |
| -----: | ------: | ------: | ---------------------------------------------------------------------------------------- |
| 100.0% | 512 KiB |       1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:267` |

##### `encoding/json.(*decodeState).arrayInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`)

|       % |     Size | Objects | Location                                                                                          |
| ------: | -------: | ------: | ------------------------------------------------------------------------------------------------- |
| -100.0% | -372 KiB | -11,339 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1061` |

##### `internal/profile.(*Profile).postDecode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`)

|     % |     Size | Objects | Location                                                                                            |
| ----: | -------: | ------: | --------------------------------------------------------------------------------------------------- |
| 53.6% | 75.1 KiB |     218 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:258` |
| 26.3% | 36.9 KiB |     212 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:269` |
| 20.1% | 28.2 KiB |     600 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:250` |

##### `internal/profile.init.func5` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`)

|      % |     Size | Objects | Location                                                                                            |
| -----: | -------: | ------: | --------------------------------------------------------------------------------------------------- |
| 100.0% | 28.3 KiB |     302 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:167` |

##### `bufio.NewWriterSize` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:589`)

|      % |     Size | Objects | Location                                                                                |
| -----: | -------: | ------: | --------------------------------------------------------------------------------------- |
| 100.0% | 11.4 KiB |       3 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:599` |

##### `compress/gzip.(*Reader).Reset` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:103`)

|      % |     Size | Objects | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------------------------------------------------------------------------ |
| 100.0% | 10.3 KiB |       1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:108` |

##### `internal/profile.init.func2` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`)

|     % |     Size | Objects | Location                                                                                            |
| ----: | -------: | ------: | --------------------------------------------------------------------------------------------------- |
| 56.3% | 5.23 KiB |       2 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:148` |
| 43.7% | 4.06 KiB |      32 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:146` |

##### `runtime.mallocgc` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067`)

|      % |     Size | Objects | Location                                                                                    |
| -----: | -------: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% | 8.48 KiB |      18 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1150` |

##### `internal/profile.init.func4` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159`)

|      % |     Size | Objects | Location                                                                                            |
| -----: | -------: | ------: | --------------------------------------------------------------------------------------------------- |
| 100.0% | 8.06 KiB |     129 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:160` |

##### `internal/profile.decodeString` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:346`)

|      % |     Size | Objects | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------------------------------------------------------------------------- |
| 100.0% | 8.02 KiB |     384 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:350` |

##### `bufio.NewReaderSize` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:50`)

|      % |     Size | Objects | Location                                                                               |
| -----: | -------: | ------: | -------------------------------------------------------------------------------------- |
| 100.0% | 6.33 KiB |       1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:57` |

##### `net/textproto.initCommonHeader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`)

|      % |     Size | Objects | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------------------------------------------------------------------------ |
| 100.0% | 5.23 KiB |       2 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:845` |

##### `main.(*cache).fill` (`./main.go:24`)

|       % |      Size | Objects | Location       |
| ------: | --------: | ------: | -------------- |
| -100.0% | -4.59 KiB |      -4 | `./main.go:30` |

##### `net/http.(*persistConn).roundTrip` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:2813`)

|      % |     Size | Objects | Location                                                                                        |
| -----: | -------: | ------: | ----------------------------------------------------------------------------------------------- |
| 100.0% | 4.05 KiB |      37 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:2911` |

##### `internal/profile.init.func19` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:335`)

|      % |     Size | Objects | Location                                                                                            |
| -----: | -------: | ------: | --------------------------------------------------------------------------------------------------- |
| 100.0% | 4.01 KiB |     171 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:338` |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`)

|       % |      Size |  Objects | Caller                                        | Location                                                                                          |
| ------: | --------: | -------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -35.8 MiB | -130,573 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |
|  >-0.1% | -8.28 KiB |      -29 | `encoding/json.(*decodeState).object`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`  |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|      % |     Size | Objects | Caller                  | Location       |
| -----: | -------: | ------: | ----------------------- | -------------- |
| 100.0% | 18.1 MiB |      40 | `main.(*cache).compact` | `./main.go:35` |

##### `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`)

|      % |      Size |  Objects | Caller                                          | Location                                                                                          |
| -----: | --------: | -------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -52.5% | -8.46 MiB | -144,164 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |
| -47.5% | -7.65 MiB | -397,003 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |

##### `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`)

|       % |      Size |  Objects | Caller                                        | Location                                                                                          |
| ------: | --------: | -------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -3.06 MiB | -200,579 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`)

|       % |       Size | Objects | Caller                                         | Location                                                                                          |
| ------: | ---------: | ------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -1,011 KiB | -43,131 | `encoding/json.(*decodeState).objectInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |

##### `encoding/json.(*decodeState).convertNumber` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`)

|       % |     Size | Objects | Caller                                          | Location                                                                                          |
| ------: | -------: | ------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -822 KiB | -52,579 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |

##### `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`)

|      % |    Size | Objects | Caller                 | Location                                                                                 |
| -----: | ------: | ------: | ---------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 512 KiB |       1 | `bytes.(*Buffer).grow` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:144` |

##### `encoding/json.(*decodeState).arrayInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`)

|       % |     Size | Objects | Caller                                        | Location                                                                                          |
| ------: | -------: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -372 KiB | -11,339 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `internal/profile.(*Profile).postDecode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`)

|      % |    Size | Objects | Caller                               | Location                                                                                             |
| -----: | ------: | ------: | ------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 140 KiB |   1,030 | `internal/profile.parseUncompressed` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |

##### `internal/profile.init.func5` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`)

|      % |     Size | Objects | Caller                           | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 28.3 KiB |     302 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `bufio.NewWriterSize` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:589`)

|     % |     Size | Objects | Caller                           | Location                                                                                        |
| ----: | -------: | ------: | -------------------------------- | ----------------------------------------------------------------------------------------------- |
| 55.5% | 6.33 KiB |       1 | `net/http.(*Transport).dialConn` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:1769` |
| 44.5% | 5.08 KiB |       2 | `net/http.newBufioWriterSize`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:873`     |

##### `compress/gzip.(*Reader).Reset` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:103`)

|      % |     Size | Objects | Caller                    | Location                                                                                        |
| -----: | -------: | ------: | ------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% | 10.3 KiB |       1 | `compress/gzip.NewReader` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:92` |

##### `internal/profile.init.func2` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`)

|      % |     Size | Objects | Caller                           | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 9.29 KiB |      34 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `runtime.mallocgc` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067`)

|      % |     Size | Objects | Caller              | Location                                                                                    |
| -----: | -------: | ------: | ------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 8.48 KiB |      18 | `runtime.newobject` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2156` |

##### `internal/profile.init.func4` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159`)

|      % |     Size | Objects | Caller                           | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 8.06 KiB |     129 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `internal/profile.decodeString` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:346`)

|      % |     Size | Objects | Caller                           | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 8.02 KiB |     384 | `internal/profile.decodeStrings` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:354` |

##### `bufio.NewReaderSize` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:50`)

|      % |     Size | Objects | Caller            | Location                                                                               |
| -----: | -------: | ------: | ----------------- | -------------------------------------------------------------------------------------- |
| 100.0% | 6.33 KiB |       1 | `bufio.NewReader` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:62` |

##### `net/textproto.initCommonHeader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`)

|      % |     Size | Objects | Caller                | Location                                                                             |
| -----: | -------: | ------: | --------------------- | ------------------------------------------------------------------------------------ |
| 100.0% | 5.23 KiB |       2 | `sync.(*Once).doSlow` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:73` |

##### `main.(*cache).fill` (`./main.go:24`)

|       % |      Size | Objects | Caller      | Location       |
| ------: | --------: | ------: | ----------- | -------------- |
| -100.0% | -4.59 KiB |      -4 | `main.main` | `./main.go:66` |

##### `net/http.(*persistConn).roundTrip` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:2813`)

|      % |     Size | Objects | Caller                            | Location                                                                                       |
| -----: | -------: | ------: | --------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% | 4.05 KiB |      37 | `net/http.(*Transport).roundTrip` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:590` |

##### `internal/profile.init.func19` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:335`)

|      % |     Size | Objects | Caller                           | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 4.01 KiB |     171 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

### Total size

Functions with the most bytes retained within the function and its callees. Every value includes callees.

|      % |      Size |  Objects | Function                                        | Location                                                                                          |
| -----: | --------: | -------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -75.2% | -57.1 MiB | -979,401 | `main.(*cache).fill`                            | `./main.go:24`                                                                                    |
| -75.2% | -57.1 MiB | -979,397 | `encoding/json.(*decodeState).object`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`  |
| -75.2% | -57.1 MiB | -979,397 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |
| -75.2% | -57.1 MiB | -979,397 | `encoding/json.(*decodeState).unmarshal`        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173`  |
| -75.2% | -57.1 MiB | -979,397 | `encoding/json.(*decodeState).value`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363`  |
| -75.2% | -57.1 MiB | -979,397 | `encoding/json.Unmarshal`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102`  |
| -75.2% | -57.1 MiB | -979,368 | `encoding/json.(*decodeState).valueInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |
| -75.1% | -57.1 MiB | -978,858 | `encoding/json.(*decodeState).arrayInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052` |
| -50.7% | -38.5 MiB | -979,360 | `main.main`                                     | `./main.go:66`                                                                                    |
| -50.7% | -38.5 MiB | -979,360 | `runtime.main`                                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`          |
|  24.5% |  18.6 MiB |       41 | `encoding/json.Marshal`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`  |
|  24.5% |  18.6 MiB |       41 | `main.(*cache).compact`                         | `./main.go:35`                                                                                    |
| -21.2% | -16.1 MiB | -541,167 | `encoding/json.unquote`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187` |
| -16.2% | -12.3 MiB | -397,322 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |
|  -1.1% |  -822 KiB |  -52,579 | `encoding/json.(*decodeState).convertNumber`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`  |
|   0.7% |   512 KiB |        1 | `bytes.(*Buffer).Write`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:193`          |
|   0.7% |   512 KiB |        1 | `bytes.(*Buffer).grow`                          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:144`          |
|   0.7% |   512 KiB |        1 | `bytes.growSlice`                               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`          |
|   0.7% |   512 KiB |        1 | `encoding/json.(*encodeState).marshal`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333`  |
|   0.7% |   512 KiB |        1 | `encoding/json.(*encodeState).reflectValue`     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366`  |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Standard library

|      % |      Size |  Objects | Function                                        | Location                                                                                          |
| -----: | --------: | -------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -75.2% | -57.1 MiB | -979,397 | `encoding/json.(*decodeState).object`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`  |
| -75.2% | -57.1 MiB | -979,397 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |
| -75.2% | -57.1 MiB | -979,397 | `encoding/json.(*decodeState).unmarshal`        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173`  |
| -75.2% | -57.1 MiB | -979,397 | `encoding/json.(*decodeState).value`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363`  |
| -75.2% | -57.1 MiB | -979,397 | `encoding/json.Unmarshal`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102`  |
| -75.2% | -57.1 MiB | -979,368 | `encoding/json.(*decodeState).valueInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |
| -75.1% | -57.1 MiB | -978,858 | `encoding/json.(*decodeState).arrayInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052` |
| -50.7% | -38.5 MiB | -979,360 | `runtime.main`                                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`          |
|  24.5% |  18.6 MiB |       41 | `encoding/json.Marshal`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`  |
| -21.2% | -16.1 MiB | -541,167 | `encoding/json.unquote`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187` |
| -16.2% | -12.3 MiB | -397,322 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |
|  -1.1% |  -822 KiB |  -52,579 | `encoding/json.(*decodeState).convertNumber`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`  |
|   0.7% |   512 KiB |        1 | `bytes.(*Buffer).Write`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:193`          |
|   0.7% |   512 KiB |        1 | `bytes.(*Buffer).grow`                          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:144`          |
|   0.7% |   512 KiB |        1 | `bytes.growSlice`                               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`          |
|   0.7% |   512 KiB |        1 | `encoding/json.(*encodeState).marshal`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333`  |
|   0.7% |   512 KiB |        1 | `encoding/json.(*encodeState).reflectValue`     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366`  |
|   0.7% |   512 KiB |        1 | `encoding/json.arrayEncoder.encode`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883`  |
|   0.7% |   512 KiB |        1 | `encoding/json.interfaceEncoder`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695`  |
|   0.7% |   512 KiB |        1 | `encoding/json.mapEncoder.encode`               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`  |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `main.(*cache).fill` (`./main.go:24`)

|       % |      Size |  Objects | Caller      | Location       |
| ------: | --------: | -------: | ----------- | -------------- |
| -100.0% | -57.1 MiB | -979,401 | `main.main` | `./main.go:66` |

##### `encoding/json.(*decodeState).object` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`)

|       % |      Size |  Objects | Caller                               | Location                                                                                         |
| ------: | --------: | -------: | ------------------------------------ | ------------------------------------------------------------------------------------------------ |
| -100.0% | -57.1 MiB | -979,397 | `encoding/json.(*decodeState).value` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363` |

##### `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`)

|       % |      Size |  Objects | Caller                                        | Location                                                                                          |
| ------: | --------: | -------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -57.1 MiB | -979,397 | `encoding/json.(*decodeState).object`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`  |
|  -99.8% |   -57 MiB | -979,324 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `encoding/json.(*decodeState).unmarshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173`)

|       % |      Size |  Objects | Caller                    | Location                                                                                         |
| ------: | --------: | -------: | ------------------------- | ------------------------------------------------------------------------------------------------ |
| -100.0% | -57.1 MiB | -979,397 | `encoding/json.Unmarshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102` |

##### `encoding/json.(*decodeState).value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363`)

|       % |      Size |  Objects | Caller                                   | Location                                                                                         |
| ------: | --------: | -------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -100.0% | -57.1 MiB | -979,397 | `encoding/json.(*decodeState).unmarshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173` |

##### `encoding/json.Unmarshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102`)

|       % |      Size |  Objects | Caller               | Location       |
| ------: | --------: | -------: | -------------------- | -------------- |
| -100.0% | -57.1 MiB | -979,397 | `main.(*cache).fill` | `./main.go:24` |

##### `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`)

|       % |      Size |  Objects | Caller                                         | Location                                                                                          |
| ------: | --------: | -------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -57.1 MiB | -979,368 | `encoding/json.(*decodeState).objectInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |
|  -99.8% |   -57 MiB | -978,814 | `encoding/json.(*decodeState).arrayInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052` |

##### `encoding/json.(*decodeState).arrayInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`)

|       % |      Size |  Objects | Caller                                        | Location                                                                                          |
| ------: | --------: | -------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -57.1 MiB | -978,858 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `main.main` (`./main.go:66`)

|       % |      Size |  Objects | Caller         | Location                                                                                 |
| ------: | --------: | -------: | -------------- | ---------------------------------------------------------------------------------------- |
| -100.0% | -38.5 MiB | -979,360 | `runtime.main` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149` |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|      % |     Size | Objects | Caller                  | Location       |
| -----: | -------: | ------: | ----------------------- | -------------- |
| 100.0% | 18.6 MiB |      41 | `main.(*cache).compact` | `./main.go:35` |

##### `main.(*cache).compact` (`./main.go:35`)

|      % |     Size | Objects | Caller      | Location       |
| -----: | -------: | ------: | ----------- | -------------- |
| 100.0% | 18.6 MiB |      41 | `main.main` | `./main.go:66` |

##### `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`)

|      % |      Size |  Objects | Caller                                          | Location                                                                                          |
| -----: | --------: | -------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -52.5% | -8.46 MiB | -144,164 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |
| -47.5% | -7.65 MiB | -397,003 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |

##### `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`)

|       % |      Size |  Objects | Caller                                        | Location                                                                                          |
| ------: | --------: | -------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -12.3 MiB | -397,322 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `encoding/json.(*decodeState).convertNumber` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`)

|       % |     Size | Objects | Caller                                          | Location                                                                                          |
| ------: | -------: | ------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -822 KiB | -52,579 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |

##### `bytes.(*Buffer).Write` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:193`)

|      % |    Size | Objects | Caller                        | Location                                                                                         |
| -----: | ------: | ------: | ----------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 512 KiB |       1 | `encoding/json.stringEncoder` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:610` |

##### `bytes.(*Buffer).grow` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:144`)

|      % |    Size | Objects | Caller                  | Location                                                                                 |
| -----: | ------: | ------: | ----------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 512 KiB |       1 | `bytes.(*Buffer).Write` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:193` |

##### `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`)

|      % |    Size | Objects | Caller                 | Location                                                                                 |
| -----: | ------: | ------: | ---------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 512 KiB |       1 | `bytes.(*Buffer).grow` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:144` |

##### `encoding/json.(*encodeState).marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333`)

|      % |    Size | Objects | Caller                  | Location                                                                                         |
| -----: | ------: | ------: | ----------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 512 KiB |       1 | `encoding/json.Marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205` |

##### `encoding/json.(*encodeState).reflectValue` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366`)

|      % |    Size | Objects | Caller                                 | Location                                                                                         |
| -----: | ------: | ------: | -------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 512 KiB |       1 | `encoding/json.(*encodeState).marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333` |
| 100.0% | 512 KiB |       1 | `encoding/json.interfaceEncoder`       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |

##### `encoding/json.arrayEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883`)

|      % |    Size | Objects | Caller                              | Location                                                                                         |
| -----: | ------: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 512 KiB |       1 | `encoding/json.sliceEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843` |

##### `encoding/json.interfaceEncoder` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695`)

|      % |    Size | Objects | Caller                              | Location                                                                                         |
| -----: | ------: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 512 KiB |       1 | `encoding/json.arrayEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883` |
| 100.0% | 512 KiB |       1 | `encoding/json.mapEncoder.encode`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |

##### `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`)

|      % |    Size | Objects | Caller                                      | Location                                                                                         |
| -----: | ------: | ------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 512 KiB |       1 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `main.(*cache).fill` (`./main.go:24`)

|       % |      Size |  Objects | Callee                    | Location                                                                                         |
| ------: | --------: | -------: | ------------------------- | ------------------------------------------------------------------------------------------------ |
| -100.0% | -57.1 MiB | -979,397 | `encoding/json.Unmarshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102` |

##### `encoding/json.(*decodeState).object` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`)

|       % |      Size |  Objects | Callee                                         | Location                                                                                          |
| ------: | --------: | -------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -57.1 MiB | -979,397 | `encoding/json.(*decodeState).objectInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |

##### `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`)

|       % |      Size |  Objects | Callee                                        | Location                                                                                          |
| ------: | --------: | -------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -57.1 MiB | -979,368 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |
|  -13.4% | -7.65 MiB | -397,003 | `encoding/json.unquote`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187` |

##### `encoding/json.(*decodeState).unmarshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173`)

|       % |      Size |  Objects | Callee                               | Location                                                                                         |
| ------: | --------: | -------: | ------------------------------------ | ------------------------------------------------------------------------------------------------ |
| -100.0% | -57.1 MiB | -979,397 | `encoding/json.(*decodeState).value` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363` |

##### `encoding/json.(*decodeState).value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363`)

|       % |      Size |  Objects | Callee                                | Location                                                                                         |
| ------: | --------: | -------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -100.0% | -57.1 MiB | -979,397 | `encoding/json.(*decodeState).object` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604` |

##### `encoding/json.Unmarshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102`)

|       % |      Size |  Objects | Callee                                   | Location                                                                                         |
| ------: | --------: | -------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -100.0% | -57.1 MiB | -979,397 | `encoding/json.(*decodeState).unmarshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173` |

##### `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`)

|      % |      Size |  Objects | Callee                                          | Location                                                                                          |
| -----: | --------: | -------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -99.9% | -57.1 MiB | -978,858 | `encoding/json.(*decodeState).arrayInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052` |
| -99.8% |   -57 MiB | -979,324 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |
| -21.6% | -12.3 MiB | -397,322 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |

##### `encoding/json.(*decodeState).arrayInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`)

|      % |    Size |  Objects | Callee                                        | Location                                                                                          |
| -----: | ------: | -------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -99.8% | -57 MiB | -978,814 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `main.main` (`./main.go:66`)

|       % |      Size |  Objects | Callee                  | Location       |
| ------: | --------: | -------: | ----------------------- | -------------- |
| -148.4% | -57.1 MiB | -979,401 | `main.(*cache).fill`    | `./main.go:24` |
|   48.4% |  18.6 MiB |       41 | `main.(*cache).compact` | `./main.go:35` |

##### `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)

|       % |      Size |  Objects | Callee      | Location       |
| ------: | --------: | -------: | ----------- | -------------- |
| -100.0% | -38.5 MiB | -979,360 | `main.main` | `./main.go:66` |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|    % |    Size | Objects | Callee                                 | Location                                                                                         |
| ---: | ------: | ------: | -------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 2.7% | 512 KiB |       1 | `encoding/json.(*encodeState).marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333` |

##### `main.(*cache).compact` (`./main.go:35`)

|      % |     Size | Objects | Callee                  | Location                                                                                         |
| -----: | -------: | ------: | ----------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 18.6 MiB |      41 | `encoding/json.Marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205` |

##### `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`)

|      % |      Size |  Objects | Callee                                       | Location                                                                                          |
| -----: | --------: | -------: | -------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -68.6% | -8.46 MiB | -144,164 | `encoding/json.unquote`                      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187` |
|  -6.5% |  -822 KiB |  -52,579 | `encoding/json.(*decodeState).convertNumber` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`  |

##### `bytes.(*Buffer).Write` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:193`)

|      % |    Size | Objects | Callee                 | Location                                                                                 |
| -----: | ------: | ------: | ---------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 512 KiB |       1 | `bytes.(*Buffer).grow` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:144` |

##### `bytes.(*Buffer).grow` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:144`)

|      % |    Size | Objects | Callee            | Location                                                                                 |
| -----: | ------: | ------: | ----------------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 512 KiB |       1 | `bytes.growSlice` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247` |

##### `encoding/json.(*encodeState).marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333`)

|      % |    Size | Objects | Callee                                      | Location                                                                                         |
| -----: | ------: | ------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 512 KiB |       1 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `encoding/json.(*encodeState).reflectValue` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366`)

|      % |    Size | Objects | Callee                              | Location                                                                                         |
| -----: | ------: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 512 KiB |       1 | `encoding/json.mapEncoder.encode`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |
| 100.0% | 512 KiB |       1 | `encoding/json.sliceEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843` |
| 100.0% | 512 KiB |       1 | `encoding/json.stringEncoder`       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:610` |

##### `encoding/json.arrayEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883`)

|      % |    Size | Objects | Callee                           | Location                                                                                         |
| -----: | ------: | ------: | -------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 512 KiB |       1 | `encoding/json.interfaceEncoder` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |

##### `encoding/json.interfaceEncoder` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695`)

|      % |    Size | Objects | Callee                                      | Location                                                                                         |
| -----: | ------: | ------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 512 KiB |       1 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`)

|      % |    Size | Objects | Callee                           | Location                                                                                         |
| -----: | ------: | ------: | -------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 512 KiB |       1 | `encoding/json.interfaceEncoder` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |

## Hottest call stacks

Call stacks with the most bytes retained in their leaf frame.

Common call stack: `main.main` (`./main.go:66`) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)

|      % |      Size |  Objects | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| -----: | --------: | -------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  23.8% |  18.1 MiB |       40 | `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`) ← `main.(*cache).compact` (`./main.go:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| -19.9% | -15.2 MiB |  -45,142 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -13.1% | -9.97 MiB |  -31,176 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -6.0% | -4.56 MiB |  -15,031 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -5.4% | -4.12 MiB |  -65,373 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                         |
|  -5.0% | -3.79 MiB | -193,763 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -3.2% |  -2.4 MiB | -120,625 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                          |
|  -3.0% | -2.31 MiB |  -14,767 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                            |
|  -2.7% | -2.07 MiB |  -39,324 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                          |
|  -2.4% | -1.79 MiB |  -19,531 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -2.0% | -1.53 MiB |  -10,515 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                             |
|  -1.9% | -1.47 MiB |  -96,187 | `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -1.5% | -1.17 MiB |  -63,124 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -1.4% | -1.06 MiB |   -6,488 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                             |
|  -1.0% |  -814 KiB |  -52,069 | `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                           |
|   0.7% |   512 KiB |        1 | `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`) ← `bytes.(*Buffer).grow` (144) ← `bytes.(*Buffer).Write` (193) ← `encoding/json.stringEncoder` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:610`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) |
|  -0.5% |  -397 KiB |  -25,393 | `encoding/json.(*decodeState).convertNumber` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                     |
|  -0.5% |  -385 KiB |  -16,432 | `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -0.4% |  -337 KiB |  -21,545 | `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -0.4% |  -309 KiB |  -14,359 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                            |
