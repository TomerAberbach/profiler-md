# Allocated heap profile

Allocated 59.8 MiB over 1,127,628 objects (55.6 B per object) in a 4.01s recording.

| Category         |      % |     Size |   Objects |
| ---------------- | -----: | -------: | --------: |
| Standard library | 100.0% | 59.8 MiB | 1,127,626 |
| Ours             |  <0.1% | 4.94 KiB |         2 |

Paths starting with `./` or `../` are relative to `/tmp/profiler-md-go-heap-delta/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 58 MiB (96.9%) runtime.main at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149
│   └── 58 MiB (96.9%) main.main at ./main.go:66
│       └── 58 MiB (96.9%) main.(*cache).compact at 35
│           └── 58 MiB (96.9%, self 30.3%) encoding/json.Marshal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205
│               └── 39.8 MiB (66.6%) encoding/json.(*encodeState).marshal at 333
│                   └── 39.8 MiB (66.6%) encoding/json.(*encodeState).reflectValue at 366
│                       ├── … 39.3 MiB (65.7%, self 37.6%) encoding/json.mapEncoder.encode at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765
│                       │   ├── 8.25 MiB (13.8%) reflect.(*MapIter).Key at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245
│                       │   │   └── 8.25 MiB (13.8%) reflect.copyVal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881
│                       │   │       └── 8.25 MiB (13.8%, self 27.3% globally) reflect.unsafe_New at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177
│                       │   ├── 8.06 MiB (13.5%) reflect.(*MapIter).Value at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289
│                       │   │   └── 8.06 MiB (13.5%) reflect.copyVal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881
│                       │   │       └── 8.06 MiB (13.5%) reflect.unsafe_New at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177
│                       │   └── … 453 KiB (0.7%) bytes.growSlice at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247
│                       └── … 576 KiB (0.9%, self 1.7% globally) bytes.growSlice at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247
└── … 1.82 MiB (3.0%) net/http/pprof.handler.serveDeltaProfile at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276
    └── 1.82 MiB (3.0%) net/http/pprof.collectProfile at 340
        ├── 1.36 MiB (2.3%) runtime/pprof.(*Profile).WriteTo at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:403
        │   └── 1.36 MiB (2.3%) runtime/pprof.writeHeap at 621
        │       └── 1.36 MiB (2.3%) runtime/pprof.writeHeapInternal at 631
        │           └── 1.34 MiB (2.2%) runtime/pprof.writeHeapProto at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16
        │               ├── 1.15 MiB (1.9%) runtime/pprof.(*profileBuilder).pbSample at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:160
        │               │   └── 1.15 MiB (1.9%) runtime/pprof.(*profileBuilder).flush at 143
        │               │       └── 1.15 MiB (1.9%) compress/gzip.(*Writer).Write at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gzip.go:139
        │               │           └── 1.15 MiB (1.9%, self 1.1%) compress/flate.NewWriter at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:664
        │               │               └── 525 KiB (0.9%, self 0.5%) compress/flate.(*compressor).init at 571
        │               │                   └── 200 KiB (0.3%) compress/flate.newDeflateFast at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflatefast.go:63
        │               └── 170 KiB (0.3%) runtime/pprof.(*profileBuilder).appendLocsForStack at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:406
        │                   ├── 98.4 KiB (0.2%) runtime/pprof.allFrames at 209
        │                   └── 71.3 KiB (0.1%) runtime/pprof.(*profileBuilder).emitLocation at 589
        └── 473 KiB (0.8%) internal/profile.Parse at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124
            ├── 342 KiB (0.6%) internal/profile.parseUncompressed at 156
            │   ├── 211 KiB (0.3%) internal/profile.(*Profile).postDecode at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209
            │   └── … 32.5 KiB (0.1%) slices.Grow[go.shape.[]uint64,go.shape.uint64] at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420
            ├── 66.6 KiB (0.1%) io.ReadAll at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:709
            └── 58.9 KiB (0.1%) compress/gzip.NewReader at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:92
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
| 37.6% | 22.5 MiB |    52,406 | `encoding/json.mapEncoder.encode`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`       |
| 30.3% | 18.1 MiB |        40 | `encoding/json.Marshal`                          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`       |
| 27.3% | 16.3 MiB | 1,069,085 | `reflect.unsafe_New`                             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`            |
|  1.7% | 1.01 MiB |        11 | `bytes.growSlice`                                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`               |
|  1.1% |  648 KiB |         1 | `compress/flate.NewWriter`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:664`     |
|  0.5% |  320 KiB |         2 | `compress/flate.(*compressor).init`              | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:571`     |
|  0.3% |  211 KiB |     2,395 | `internal/profile.(*Profile).postDecode`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`    |
|  0.3% |  200 KiB |         2 | `compress/flate.newDeflateFast`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflatefast.go:63`  |
|  0.2% | 98.4 KiB |       761 | `runtime/pprof.allFrames`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:209`        |
|  0.1% | 62.6 KiB |        16 | `io.ReadAll`                                     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:709`                      |
|  0.1% | 52.8 KiB |       192 | `runtime/pprof.(*profileBuilder).emitLocation`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589`        |
|  0.1% | 32.5 KiB |       270 | `slices.Grow[go.shape.[]uint64,go.shape.uint64]` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`              |
|  0.1% |   32 KiB |         1 | `compress/flate.(*dictDecoder).init`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/dict_decoder.go:39` |
| <0.1% | 24.1 KiB |       771 | `slices.Grow[go.shape.[]int64,go.shape.int64]`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`              |
| <0.1% | 20.2 KiB |       215 | `internal/profile.init.func5`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`    |
| <0.1% | 18.5 KiB |         6 | `runtime/pprof.(*profileBuilder).stringIndex`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:133`        |
| <0.1% | 18.2 KiB |         1 | `runtime/pprof.writeHeapInternal`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`        |
| <0.1% |   16 KiB |       684 | `internal/profile.init.func36`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`    |
| <0.1% | 14.2 KiB |         9 | `sync.(*Pool).pinSlow`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/pool.go:223`                  |
| <0.1% | 13.4 KiB |        66 | `internal/profile.init.func2`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`    |

#### Lines

Lines with the largest contribution to each function's self size.

##### `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`)

|      % |     Size | Objects | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------------------------------------------------------------------------ |
| 100.0% | 22.5 MiB |  52,406 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:784` |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|      % |     Size | Objects | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------------------------------------------------------------------------ |
| 100.0% | 18.1 MiB |      40 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:213` |

##### `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`)

|      % |     Size |   Objects | Location                                                                                    |
| -----: | -------: | --------: | ------------------------------------------------------------------------------------------- |
| 100.0% | 16.3 MiB | 1,069,085 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2178` |

##### `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`)

|      % |     Size | Objects | Location                                                                                 |
| -----: | -------: | ------: | ---------------------------------------------------------------------------------------- |
| 100.0% | 1.01 MiB |      11 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:267` |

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
| 55.2% |  117 KiB |     583 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:258` |
| 26.8% | 56.6 KiB |   1,206 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:269` |
|  9.5% | 20.1 KiB |     429 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:249` |
|  3.8% | 8.05 KiB |     171 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:250` |
|  2.5% | 5.23 KiB |       2 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:224` |

##### `compress/flate.newDeflateFast` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflatefast.go:63`)

|      % |    Size | Objects | Location                                                                                              |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 200 KiB |       2 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflatefast.go:64` |

##### `runtime/pprof.allFrames` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:209`)

|     % |     Size | Objects | Location                                                                                        |
| ----: | -------: | ------: | ----------------------------------------------------------------------------------------------- |
| 83.6% | 82.3 KiB |     589 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:214` |
| 16.4% | 16.2 KiB |     172 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:232` |

##### `io.ReadAll` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:709`)

|     % |     Size | Objects | Location                                                                          |
| ----: | -------: | ------: | --------------------------------------------------------------------------------- |
| 56.2% | 35.2 KiB |      14 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:746` |
| 43.8% | 27.5 KiB |       2 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:734` |

##### `runtime/pprof.(*profileBuilder).emitLocation` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589`)

|     % |     Size | Objects | Location                                                                                        |
| ----: | -------: | ------: | ----------------------------------------------------------------------------------------------- |
| 37.0% | 19.5 KiB |      18 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:625` |
| 32.4% | 17.1 KiB |       2 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:609` |
| 30.7% | 16.2 KiB |     172 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:613` |

##### `slices.Grow[go.shape.[]uint64,go.shape.uint64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

|      % |     Size | Objects | Location                                                                                  |
| -----: | -------: | ------: | ----------------------------------------------------------------------------------------- |
| 100.0% | 32.5 KiB |     270 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:426` |

##### `compress/flate.(*dictDecoder).init` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/dict_decoder.go:39`)

|      % |   Size | Objects | Location                                                                                               |
| -----: | -----: | ------: | ------------------------------------------------------------------------------------------------------ |
| 100.0% | 32 KiB |       1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/dict_decoder.go:43` |

##### `slices.Grow[go.shape.[]int64,go.shape.int64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

|      % |     Size | Objects | Location                                                                                  |
| -----: | -------: | ------: | ----------------------------------------------------------------------------------------- |
| 100.0% | 24.1 KiB |     771 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:426` |

##### `internal/profile.init.func5` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`)

|      % |     Size | Objects | Location                                                                                            |
| -----: | -------: | ------: | --------------------------------------------------------------------------------------------------- |
| 100.0% | 20.2 KiB |     215 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:167` |

##### `runtime/pprof.(*profileBuilder).stringIndex` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:133`)

|     % |     Size | Objects | Location                                                                                        |
| ----: | -------: | ------: | ----------------------------------------------------------------------------------------------- |
| 75.2% | 13.9 KiB |       2 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:138` |
| 24.8% | 4.59 KiB |       4 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:137` |

##### `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`)

|      % |     Size | Objects | Location                                                                                        |
| -----: | -------: | ------: | ----------------------------------------------------------------------------------------------- |
| 100.0% | 18.2 KiB |       1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:653` |

##### `internal/profile.init.func36` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`)

|      % |   Size | Objects | Location                                                                                            |
| -----: | -----: | ------: | --------------------------------------------------------------------------------------------------- |
| 100.0% | 16 KiB |     684 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:415` |

##### `sync.(*Pool).pinSlow` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/pool.go:223`)

|      % |     Size | Objects | Location                                                                              |
| -----: | -------: | ------: | ------------------------------------------------------------------------------------- |
| 100.0% | 14.2 KiB |       9 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/pool.go:241` |

##### `internal/profile.init.func2` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`)

|     % |     Size | Objects | Location                                                                                            |
| ----: | -------: | ------: | --------------------------------------------------------------------------------------------------- |
| 69.6% | 9.29 KiB |      34 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:148` |
| 30.4% | 4.06 KiB |      32 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:146` |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`)

|      % |     Size | Objects | Caller                                      | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 22.5 MiB |  52,406 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|      % |     Size | Objects | Caller                  | Location       |
| -----: | -------: | ------: | ----------------------- | -------------- |
| 100.0% | 18.1 MiB |      40 | `main.(*cache).compact` | `./main.go:35` |

##### `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`)

|      % |     Size |   Objects | Caller            | Location                                                                                   |
| -----: | -------: | --------: | ----------------- | ------------------------------------------------------------------------------------------ |
| 100.0% | 16.3 MiB | 1,069,085 | `reflect.copyVal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881` |

##### `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`)

|      % |     Size | Objects | Caller                 | Location                                                                                 |
| -----: | -------: | ------: | ---------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 1.01 MiB |      11 | `bytes.(*Buffer).grow` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:144` |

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
| 100.0% | 211 KiB |   2,395 | `internal/profile.parseUncompressed` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |

##### `compress/flate.newDeflateFast` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflatefast.go:63`)

|      % |    Size | Objects | Caller                              | Location                                                                                           |
| -----: | ------: | ------: | ----------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 200 KiB |       2 | `compress/flate.(*compressor).init` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:571` |

##### `runtime/pprof.allFrames` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:209`)

|      % |     Size | Objects | Caller                                               | Location                                                                                        |
| -----: | -------: | ------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% | 98.4 KiB |     761 | `runtime/pprof.(*profileBuilder).appendLocsForStack` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:406` |

##### `io.ReadAll` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:709`)

|      % |     Size | Objects | Caller                   | Location                                                                                             |
| -----: | -------: | ------: | ------------------------ | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 62.6 KiB |      16 | `internal/profile.Parse` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |

##### `runtime/pprof.(*profileBuilder).emitLocation` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589`)

|      % |     Size | Objects | Caller                                               | Location                                                                                        |
| -----: | -------: | ------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% | 52.8 KiB |     192 | `runtime/pprof.(*profileBuilder).appendLocsForStack` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:406` |

##### `slices.Grow[go.shape.[]uint64,go.shape.uint64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

|      % |     Size | Objects | Caller                           | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 32.5 KiB |     270 | `internal/profile.decodeUint64s` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:320` |

##### `compress/flate.(*dictDecoder).init` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/dict_decoder.go:39`)

|      % |   Size | Objects | Caller                     | Location                                                                                           |
| -----: | -----: | ------: | -------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 32 KiB |       1 | `compress/flate.NewReader` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/inflate.go:807` |

##### `slices.Grow[go.shape.[]int64,go.shape.int64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

|      % |     Size | Objects | Caller                          | Location                                                                                           |
| -----: | -------: | ------: | ------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 24.1 KiB |     771 | `internal/profile.decodeInt64s` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286` |

##### `internal/profile.init.func5` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`)

|      % |     Size | Objects | Caller                           | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 20.2 KiB |     215 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `runtime/pprof.(*profileBuilder).stringIndex` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:133`)

|      % |     Size | Objects | Caller                                         | Location                                                                                        |
| -----: | -------: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% | 18.5 KiB |       6 | `runtime/pprof.(*profileBuilder).emitLocation` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589` |

##### `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`)

|      % |     Size | Objects | Caller                    | Location                                                                                        |
| -----: | -------: | ------: | ------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% | 18.2 KiB |       1 | `runtime/pprof.writeHeap` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:621` |

##### `internal/profile.init.func36` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`)

|      % |   Size | Objects | Caller                           | Location                                                                                           |
| -----: | -----: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 16 KiB |     684 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `sync.(*Pool).pinSlow` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/pool.go:223`)

|      % |     Size | Objects | Caller             | Location                                                                              |
| -----: | -------: | ------: | ------------------ | ------------------------------------------------------------------------------------- |
| 100.0% | 14.2 KiB |       9 | `sync.(*Pool).pin` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/pool.go:202` |

##### `internal/profile.init.func2` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`)

|      % |     Size | Objects | Caller                           | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 13.4 KiB |      66 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

### Total size

Functions with the most bytes allocated within the function and its callees. Every value includes callees.

|     % |     Size |   Objects | Function                                    | Location                                                                                         |
| ----: | -------: | --------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 96.9% |   58 MiB | 1,121,546 | `main.(*cache).compact`                     | `./main.go:35`                                                                                   |
| 96.9% |   58 MiB | 1,121,546 | `main.main`                                 | `./main.go:66`                                                                                   |
| 96.9% |   58 MiB | 1,121,546 | `runtime.main`                              | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`         |
| 96.9% |   58 MiB | 1,121,544 | `encoding/json.Marshal`                     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205` |
| 66.6% | 39.8 MiB | 1,121,501 | `encoding/json.(*encodeState).marshal`      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333` |
| 66.6% | 39.8 MiB | 1,121,501 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |
| 66.6% | 39.8 MiB | 1,121,501 | `encoding/json.mapEncoder.encode`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |
| 66.6% | 39.8 MiB | 1,121,194 | `encoding/json.interfaceEncoder`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |
| 66.5% | 39.8 MiB | 1,120,614 | `encoding/json.arrayEncoder.encode`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883` |
| 66.5% | 39.8 MiB | 1,120,614 | `encoding/json.sliceEncoder.encode`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843` |
| 27.3% | 16.3 MiB | 1,069,085 | `reflect.copyVal`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`       |
| 27.3% | 16.3 MiB | 1,069,085 | `reflect.unsafe_New`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`      |
| 13.8% | 8.25 MiB |   540,699 | `reflect.(*MapIter).Key`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`          |
| 13.5% | 8.06 MiB |   528,386 | `reflect.(*MapIter).Value`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`          |
|  3.1% | 1.83 MiB |     6,013 | `net/http.(*conn).serve`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897`     |
|  3.0% | 1.82 MiB |     6,008 | `net/http.(*ServeMux).ServeHTTP`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814`     |
|  3.0% | 1.82 MiB |     6,008 | `net/http.HandlerFunc.ServeHTTP`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`     |
|  3.0% | 1.82 MiB |     6,008 | `net/http.serverHandler.ServeHTTP`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302`     |
|  3.0% | 1.82 MiB |     6,008 | `net/http/pprof.Index`                      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394` |
|  3.0% | 1.82 MiB |     6,008 | `net/http/pprof.collectProfile`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340` |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Standard library

|     % |     Size |   Objects | Function                                    | Location                                                                                         |
| ----: | -------: | --------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 96.9% |   58 MiB | 1,121,546 | `runtime.main`                              | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`         |
| 96.9% |   58 MiB | 1,121,544 | `encoding/json.Marshal`                     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205` |
| 66.6% | 39.8 MiB | 1,121,501 | `encoding/json.(*encodeState).marshal`      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333` |
| 66.6% | 39.8 MiB | 1,121,501 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |
| 66.6% | 39.8 MiB | 1,121,501 | `encoding/json.mapEncoder.encode`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |
| 66.6% | 39.8 MiB | 1,121,194 | `encoding/json.interfaceEncoder`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |
| 66.5% | 39.8 MiB | 1,120,614 | `encoding/json.arrayEncoder.encode`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883` |
| 66.5% | 39.8 MiB | 1,120,614 | `encoding/json.sliceEncoder.encode`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843` |
| 27.3% | 16.3 MiB | 1,069,085 | `reflect.copyVal`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`       |
| 27.3% | 16.3 MiB | 1,069,085 | `reflect.unsafe_New`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`      |
| 13.8% | 8.25 MiB |   540,699 | `reflect.(*MapIter).Key`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`          |
| 13.5% | 8.06 MiB |   528,386 | `reflect.(*MapIter).Value`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`          |
|  3.1% | 1.83 MiB |     6,013 | `net/http.(*conn).serve`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897`     |
|  3.0% | 1.82 MiB |     6,008 | `net/http.(*ServeMux).ServeHTTP`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814`     |
|  3.0% | 1.82 MiB |     6,008 | `net/http.HandlerFunc.ServeHTTP`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`     |
|  3.0% | 1.82 MiB |     6,008 | `net/http.serverHandler.ServeHTTP`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302`     |
|  3.0% | 1.82 MiB |     6,008 | `net/http/pprof.Index`                      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394` |
|  3.0% | 1.82 MiB |     6,008 | `net/http/pprof.collectProfile`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340` |
|  3.0% | 1.82 MiB |     6,008 | `net/http/pprof.handler.ServeHTTP`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251` |
|  3.0% | 1.82 MiB |     6,008 | `net/http/pprof.handler.serveDeltaProfile`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276` |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `main.(*cache).compact` (`./main.go:35`)

|      % |   Size |   Objects | Caller      | Location       |
| -----: | -----: | --------: | ----------- | -------------- |
| 100.0% | 58 MiB | 1,121,546 | `main.main` | `./main.go:66` |

##### `main.main` (`./main.go:66`)

|      % |   Size |   Objects | Caller         | Location                                                                                 |
| -----: | -----: | --------: | -------------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 58 MiB | 1,121,546 | `runtime.main` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149` |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|      % |   Size |   Objects | Caller                  | Location       |
| -----: | -----: | --------: | ----------------------- | -------------- |
| 100.0% | 58 MiB | 1,121,544 | `main.(*cache).compact` | `./main.go:35` |

##### `encoding/json.(*encodeState).marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333`)

|      % |     Size |   Objects | Caller                  | Location                                                                                         |
| -----: | -------: | --------: | ----------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.8 MiB | 1,121,501 | `encoding/json.Marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205` |

##### `encoding/json.(*encodeState).reflectValue` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366`)

|      % |     Size |   Objects | Caller                                 | Location                                                                                         |
| -----: | -------: | --------: | -------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.8 MiB | 1,121,501 | `encoding/json.(*encodeState).marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333` |
| 100.0% | 39.8 MiB | 1,121,194 | `encoding/json.interfaceEncoder`       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |

##### `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`)

|      % |     Size |   Objects | Caller                                      | Location                                                                                         |
| -----: | -------: | --------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.8 MiB | 1,121,501 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `encoding/json.interfaceEncoder` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695`)

|      % |     Size |   Objects | Caller                              | Location                                                                                         |
| -----: | -------: | --------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.8 MiB | 1,121,194 | `encoding/json.mapEncoder.encode`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |
|  99.9% | 39.8 MiB | 1,120,614 | `encoding/json.arrayEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883` |

##### `encoding/json.arrayEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883`)

|      % |     Size |   Objects | Caller                              | Location                                                                                         |
| -----: | -------: | --------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.8 MiB | 1,120,614 | `encoding/json.sliceEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843` |

##### `encoding/json.sliceEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843`)

|      % |     Size |   Objects | Caller                                      | Location                                                                                         |
| -----: | -------: | --------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.8 MiB | 1,120,614 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`)

|     % |     Size | Objects | Caller                     | Location                                                                                |
| ----: | -------: | ------: | -------------------------- | --------------------------------------------------------------------------------------- |
| 50.6% | 8.25 MiB | 540,699 | `reflect.(*MapIter).Key`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245` |
| 49.4% | 8.06 MiB | 528,386 | `reflect.(*MapIter).Value` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289` |

##### `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`)

|      % |     Size |   Objects | Caller            | Location                                                                                   |
| -----: | -------: | --------: | ----------------- | ------------------------------------------------------------------------------------------ |
| 100.0% | 16.3 MiB | 1,069,085 | `reflect.copyVal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881` |

##### `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`)

|      % |     Size | Objects | Caller                            | Location                                                                                         |
| -----: | -------: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 8.25 MiB | 540,699 | `encoding/json.mapEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |

##### `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`)

|      % |     Size | Objects | Caller                            | Location                                                                                         |
| -----: | -------: | ------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 8.06 MiB | 528,386 | `encoding/json.mapEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |

##### `net/http.(*ServeMux).ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814`)

|      % |     Size | Objects | Caller                             | Location                                                                                     |
| -----: | -------: | ------: | ---------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 1.82 MiB |   6,008 | `net/http.serverHandler.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302` |

##### `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`)

|      % |     Size | Objects | Caller                           | Location                                                                                     |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 1.82 MiB |   6,008 | `net/http.(*ServeMux).ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814` |

##### `net/http.serverHandler.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302`)

|      % |     Size | Objects | Caller                   | Location                                                                                     |
| -----: | -------: | ------: | ------------------------ | -------------------------------------------------------------------------------------------- |
| 100.0% | 1.82 MiB |   6,008 | `net/http.(*conn).serve` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897` |

##### `net/http/pprof.Index` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394`)

|      % |     Size | Objects | Caller                           | Location                                                                                     |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 1.82 MiB |   6,008 | `net/http.HandlerFunc.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285` |

##### `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`)

|      % |     Size | Objects | Caller                                     | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 100.0% | 1.82 MiB |   6,008 | `net/http/pprof.handler.serveDeltaProfile` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276` |

##### `net/http/pprof.handler.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251`)

|      % |     Size | Objects | Caller                 | Location                                                                                         |
| -----: | -------: | ------: | ---------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 1.82 MiB |   6,008 | `net/http/pprof.Index` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394` |

##### `net/http/pprof.handler.serveDeltaProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276`)

|      % |     Size | Objects | Caller                             | Location                                                                                         |
| -----: | -------: | ------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 1.82 MiB |   6,008 | `net/http/pprof.handler.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `main.(*cache).compact` (`./main.go:35`)

|      % |   Size |   Objects | Callee                  | Location                                                                                         |
| -----: | -----: | --------: | ----------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 58 MiB | 1,121,544 | `encoding/json.Marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205` |

##### `main.main` (`./main.go:66`)

|      % |   Size |   Objects | Callee                  | Location       |
| -----: | -----: | --------: | ----------------------- | -------------- |
| 100.0% | 58 MiB | 1,121,546 | `main.(*cache).compact` | `./main.go:35` |

##### `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)

|      % |   Size |   Objects | Callee      | Location       |
| -----: | -----: | --------: | ----------- | -------------- |
| 100.0% | 58 MiB | 1,121,546 | `main.main` | `./main.go:66` |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|     % |     Size |   Objects | Callee                                 | Location                                                                                         |
| ----: | -------: | --------: | -------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 68.7% | 39.8 MiB | 1,121,501 | `encoding/json.(*encodeState).marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333` |
| <0.1% | 4.73 KiB |         3 | `encoding/json.newEncodeState`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:315` |

##### `encoding/json.(*encodeState).marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333`)

|      % |     Size |   Objects | Callee                                      | Location                                                                                         |
| -----: | -------: | --------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.8 MiB | 1,121,501 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `encoding/json.(*encodeState).reflectValue` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366`)

|      % |     Size |   Objects | Callee                              | Location                                                                                         |
| -----: | -------: | --------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.8 MiB | 1,121,501 | `encoding/json.mapEncoder.encode`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |
|  99.9% | 39.8 MiB | 1,120,614 | `encoding/json.sliceEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843` |
|   1.4% |  576 KiB |         2 | `encoding/json.stringEncoder`       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:610` |

##### `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`)

|      % |     Size |   Objects | Callee                           | Location                                                                                         |
| -----: | -------: | --------: | -------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.8 MiB | 1,121,194 | `encoding/json.interfaceEncoder` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |
|  20.7% | 8.25 MiB |   540,699 | `reflect.(*MapIter).Key`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`          |
|  20.2% | 8.06 MiB |   528,386 | `reflect.(*MapIter).Value`       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`          |
|   1.1% |  453 KiB |         8 | `bytes.(*Buffer).Write`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:193`         |

##### `encoding/json.interfaceEncoder` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695`)

|      % |     Size |   Objects | Callee                                      | Location                                                                                         |
| -----: | -------: | --------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.8 MiB | 1,121,194 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `encoding/json.arrayEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883`)

|      % |     Size |   Objects | Callee                           | Location                                                                                         |
| -----: | -------: | --------: | -------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.8 MiB | 1,120,614 | `encoding/json.interfaceEncoder` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |

##### `encoding/json.sliceEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843`)

|      % |     Size |   Objects | Callee                              | Location                                                                                         |
| -----: | -------: | --------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 39.8 MiB | 1,120,614 | `encoding/json.arrayEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883` |

##### `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`)

|      % |     Size |   Objects | Callee               | Location                                                                                    |
| -----: | -------: | --------: | -------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 16.3 MiB | 1,069,085 | `reflect.unsafe_New` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177` |

##### `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`)

|      % |     Size | Objects | Callee            | Location                                                                                   |
| -----: | -------: | ------: | ----------------- | ------------------------------------------------------------------------------------------ |
| 100.0% | 8.25 MiB | 540,699 | `reflect.copyVal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881` |

##### `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`)

|      % |     Size | Objects | Callee            | Location                                                                                   |
| -----: | -------: | ------: | ----------------- | ------------------------------------------------------------------------------------------ |
| 100.0% | 8.06 MiB | 528,386 | `reflect.copyVal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881` |

##### `net/http.(*conn).serve` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897`)

|     % |     Size | Objects | Callee                             | Location                                                                                     |
| ----: | -------: | ------: | ---------------------------------- | -------------------------------------------------------------------------------------------- |
| 99.5% | 1.82 MiB |   6,008 | `net/http.serverHandler.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302` |
|  0.3% | 5.08 KiB |       2 | `net/http.(*conn).readRequest`     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:976`  |
|  0.3% | 4.73 KiB |       3 | `net/http.newBufioWriterSize`      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:873`  |

##### `net/http.(*ServeMux).ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814`)

|      % |     Size | Objects | Callee                           | Location                                                                                     |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 1.82 MiB |   6,008 | `net/http.HandlerFunc.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285` |

##### `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`)

|      % |     Size | Objects | Callee                 | Location                                                                                         |
| -----: | -------: | ------: | ---------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 1.82 MiB |   6,008 | `net/http/pprof.Index` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394` |

##### `net/http.serverHandler.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302`)

|      % |     Size | Objects | Callee                           | Location                                                                                     |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 1.82 MiB |   6,008 | `net/http.(*ServeMux).ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814` |

##### `net/http/pprof.Index` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394`)

|      % |     Size | Objects | Callee                             | Location                                                                                         |
| -----: | -------: | ------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 1.82 MiB |   6,008 | `net/http/pprof.handler.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251` |

##### `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`)

|     % |     Size | Objects | Callee                             | Location                                                                                             |
| ----: | -------: | ------: | ---------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 74.6% | 1.36 MiB |   1,036 | `runtime/pprof.(*Profile).WriteTo` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:403`      |
| 25.4% |  473 KiB |   4,972 | `internal/profile.Parse`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |

##### `net/http/pprof.handler.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251`)

|      % |     Size | Objects | Callee                                     | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 100.0% | 1.82 MiB |   6,008 | `net/http/pprof.handler.serveDeltaProfile` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276` |

##### `net/http/pprof.handler.serveDeltaProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276`)

|      % |     Size | Objects | Callee                          | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 1.82 MiB |   6,008 | `net/http/pprof.collectProfile` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340` |

## Hottest call stacks

Call stacks with the most bytes allocated in their leaf frame.

|     % |     Size | Objects | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----: | -------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 30.3% | 18.1 MiB |      40 | `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 17.6% | 10.5 MiB |  15,747 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 10.0% |    6 MiB |  13,707 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  6.7% | 3.98 MiB |   4,077 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  6.5% | 3.91 MiB | 255,987 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                               |
|  6.4% | 3.86 MiB | 252,652 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                             |
|  3.6% | 2.16 MiB | 141,588 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                        |
|  3.4% | 2.04 MiB | 133,636 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                      |
|  2.4% | 1.44 MiB |  94,392 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  2.4% | 1.42 MiB |  93,366 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  1.5% |  934 KiB |   4,566 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                              |
|  1.1% |  648 KiB |       1 | `compress/flate.NewWriter` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:664`) ← `compress/gzip.(*Writer).Write` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gzip.go:139`) ← `runtime/pprof.(*profileBuilder).flush` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:143`) ← `runtime/pprof.(*profileBuilder).pbSample` (160) ← `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`) ← `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`) ← `runtime/pprof.writeHeap` (621) ← `runtime/pprof.(*Profile).WriteTo` (403) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                         |
|  0.8% |  512 KiB |       1 | `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`) ← `bytes.(*Buffer).grow` (144) ← `bytes.(*Buffer).Write` (193) ← `encoding/json.stringEncoder` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:610`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                  |
|  0.6% |  378 KiB |   7,965 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.6% |  353 KiB |  22,572 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`) |
|  0.6% |  341 KiB |  21,802 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)   |
|  0.5% |  320 KiB |       2 | `compress/flate.(*compressor).init` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:571`) ← `compress/flate.NewWriter` (664) ← `compress/gzip.(*Writer).Write` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gzip.go:139`) ← `runtime/pprof.(*profileBuilder).flush` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:143`) ← `runtime/pprof.(*profileBuilder).pbSample` (160) ← `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`) ← `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`) ← `runtime/pprof.writeHeap` (621) ← `runtime/pprof.(*Profile).WriteTo` (403) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                             |
|  0.4% |  270 KiB |       4 | `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`) ← `bytes.(*Buffer).grow` (144) ← `bytes.(*Buffer).Write` (193) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  0.3% |  211 KiB |   2,395 | `internal/profile.(*Profile).postDecode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`) ← `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`) ← `internal/profile.Parse` (124) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.3% |  200 KiB |       2 | `compress/flate.newDeflateFast` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflatefast.go:63`) ← `compress/flate.(*compressor).init` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:571`) ← `compress/flate.NewWriter` (664) ← `compress/gzip.(*Writer).Write` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gzip.go:139`) ← `runtime/pprof.(*profileBuilder).flush` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:143`) ← `runtime/pprof.(*profileBuilder).pbSample` (160) ← `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`) ← `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`) ← `runtime/pprof.writeHeap` (621) ← `runtime/pprof.(*Profile).WriteTo` (403) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                   |

# Retained heap profile

Retained -37.9 MiB over -976,326 objects (40.7 B per object) in a 4.01s recording.

| Category         |      % |      Size |  Objects |
| ---------------- | -----: | --------: | -------: |
| Standard library | -50.1% | -37.9 MiB | -976,324 |
| Ours             |  <0.1% |     359 B |       -2 |

Paths starting with `./` or `../` are relative to `/tmp/profiler-md-go-heap-delta/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── -38.2 MiB (-50.4%) runtime.main at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149
│   └── -38.2 MiB (-50.4%) main.main at ./main.go:66
│       ├── -56.8 MiB (-75.1%) main.(*cache).fill at 24
│       │   └── -56.8 MiB (-75.0%) encoding/json.Unmarshal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102
│       │       └── -56.8 MiB (-75.0%) encoding/json.(*decodeState).unmarshal at 173
│       │           └── -56.8 MiB (-75.0%) encoding/json.(*decodeState).value at 363
│       │               └── -56.8 MiB (-75.0%) encoding/json.(*decodeState).object at 604
│       │                   └── -56.8 MiB (-75.0%, self -47.1%) encoding/json.(*decodeState).objectInterface at 1078
│       │                       ├── … -13.1 MiB (-17.3%, self -1.3%) encoding/json.(*decodeState).valueInterface at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035
│       │                       │   ├── -11.8 MiB (-15.6%, self -4.0%) encoding/json.(*decodeState).literalInterface at 1129
│       │                       │   │   ├── -8.16 MiB (-10.8%, self -21.4% globally) encoding/json.unquote at 1187
│       │                       │   │   └── -673 KiB (-0.9%) encoding/json.(*decodeState).convertNumber at 838
│       │                       │   └── -356 KiB (-0.5%) encoding/json.(*decodeState).arrayInterface at 1052
│       │                       └── … -8.01 MiB (-10.6%) encoding/json.unquote at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187
│       └── 18.6 MiB (24.6%) main.(*cache).compact at 35
│           └── 18.6 MiB (24.6%, self 23.9%) encoding/json.Marshal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205
│               └── 512 KiB (0.7%) encoding/json.(*encodeState).marshal at 333
│                   └── 512 KiB (0.7%) encoding/json.(*encodeState).reflectValue at 366
│                       └── … 512 KiB (0.7%) encoding/json.stringEncoder at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:610
│                           └── 512 KiB (0.7%) bytes.(*Buffer).Write at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:193
│                               └── 512 KiB (0.7%) bytes.(*Buffer).grow at 144
│                                   └── 512 KiB (0.7%) bytes.growSlice at 247
└── 238 KiB (0.3%) net/http.(*conn).serve at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897
    └── 233 KiB (0.3%) net/http.serverHandler.ServeHTTP at 3302
        └── 233 KiB (0.3%) net/http.(*ServeMux).ServeHTTP at 2814
            └── 233 KiB (0.3%) net/http.HandlerFunc.ServeHTTP at 2285
                └── 233 KiB (0.3%) net/http/pprof.Index at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394
                    └── 233 KiB (0.3%) net/http/pprof.handler.ServeHTTP at 251
                        └── 233 KiB (0.3%) net/http/pprof.handler.serveDeltaProfile at 276
                            └── 233 KiB (0.3%) net/http/pprof.collectProfile at 340
                                └── 233 KiB (0.3%) internal/profile.Parse at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124
                                    └── 223 KiB (0.3%) internal/profile.parseUncompressed at 156
                                        └── 141 KiB (0.2%) internal/profile.(*Profile).postDecode at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209
```

## Hottest functions

### Self size

Functions with the most bytes retained within the function body, excluding callees.

|      % |      Size |  Objects | Function                                        | Location                                                                                            |
| -----: | --------: | -------: | ----------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| -47.1% | -35.7 MiB | -127,745 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`   |
|  23.9% |  18.1 MiB |       40 | `encoding/json.Marshal`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`    |
| -21.4% | -16.2 MiB | -556,013 | `encoding/json.unquote`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`   |
|  -4.0% |    -3 MiB | -196,474 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`   |
|  -1.3% |  -991 KiB |  -42,275 | `encoding/json.(*decodeState).valueInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`   |
|  -0.9% |  -673 KiB |  -43,090 | `encoding/json.(*decodeState).convertNumber`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`    |
|   0.7% |   512 KiB |        1 | `bytes.growSlice`                               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`            |
|  -0.5% |  -356 KiB |  -13,560 | `encoding/json.(*decodeState).arrayInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`   |
|   0.2% |   141 KiB |      899 | `internal/profile.(*Profile).postDecode`        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209` |
|  <0.1% |  24.1 KiB |      771 | `slices.Grow[go.shape.[]int64,go.shape.int64]`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`           |
|  <0.1% |  20.2 KiB |      215 | `internal/profile.init.func5`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166` |
|  <0.1% |  11.4 KiB |        3 | `bufio.NewWriterSize`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:589`             |
|  <0.1% |  10.3 KiB |        1 | `compress/gzip.(*Reader).Reset`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:103`    |
|  <0.1% |  9.29 KiB |       34 | `internal/profile.init.func2`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145` |
|  <0.1% |  8.13 KiB |       64 | `net.newFD`                                     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:26`              |
|  <0.1% |  8.02 KiB |      342 | `internal/profile.init.func19`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:335` |
|  <0.1% |  8.02 KiB |      342 | `internal/profile.init.func36`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412` |
|  <0.1% |  6.33 KiB |        1 | `bufio.NewReaderSize`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:50`              |
|  <0.1% |  4.94 KiB |        2 | `main.(*cache).compact`                         | `./main.go:35`                                                                                      |
| >-0.1% | -4.59 KiB |       -4 | `main.(*cache).fill`                            | `./main.go:24`                                                                                      |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Standard library

|      % |      Size |  Objects | Function                                        | Location                                                                                             |
| -----: | --------: | -------: | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| -47.1% | -35.7 MiB | -127,745 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`    |
|  23.9% |  18.1 MiB |       40 | `encoding/json.Marshal`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`     |
| -21.4% | -16.2 MiB | -556,013 | `encoding/json.unquote`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`    |
|  -4.0% |    -3 MiB | -196,474 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`    |
|  -1.3% |  -991 KiB |  -42,275 | `encoding/json.(*decodeState).valueInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`    |
|  -0.9% |  -673 KiB |  -43,090 | `encoding/json.(*decodeState).convertNumber`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`     |
|   0.7% |   512 KiB |        1 | `bytes.growSlice`                               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`             |
|  -0.5% |  -356 KiB |  -13,560 | `encoding/json.(*decodeState).arrayInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`    |
|   0.2% |   141 KiB |      899 | `internal/profile.(*Profile).postDecode`        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`  |
|  <0.1% |  24.1 KiB |      771 | `slices.Grow[go.shape.[]int64,go.shape.int64]`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`            |
|  <0.1% |  20.2 KiB |      215 | `internal/profile.init.func5`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`  |
|  <0.1% |  11.4 KiB |        3 | `bufio.NewWriterSize`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:589`              |
|  <0.1% |  10.3 KiB |        1 | `compress/gzip.(*Reader).Reset`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:103`     |
|  <0.1% |  9.29 KiB |       34 | `internal/profile.init.func2`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`  |
|  <0.1% |  8.13 KiB |       64 | `net.newFD`                                     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:26`               |
|  <0.1% |  8.02 KiB |      342 | `internal/profile.init.func19`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:335`  |
|  <0.1% |  8.02 KiB |      342 | `internal/profile.init.func36`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`  |
|  <0.1% |  6.33 KiB |        1 | `bufio.NewReaderSize`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:50`               |
|  <0.1% |  4.16 KiB |       13 | `internal/profile.parseUncompressed`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |
|  <0.1% |  4.05 KiB |       43 | `internal/profile.decodeString`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:346`   |

#### Lines

Lines with the largest contribution to each function's self size.

##### `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`)

|      % |      Size | Objects | Location                                                                                          |
| -----: | --------: | ------: | ------------------------------------------------------------------------------------------------- |
| -93.7% | -33.4 MiB | -78,656 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1110` |
|  -6.3% | -2.25 MiB | -49,089 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1079` |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|      % |     Size | Objects | Location                                                                                         |
| -----: | -------: | ------: | ------------------------------------------------------------------------------------------------ |
| 100.0% | 18.1 MiB |      40 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:213` |

##### `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`)

|       % |      Size |  Objects | Location                                                                                          |
| ------: | --------: | -------: | ------------------------------------------------------------------------------------------------- |
| -100.0% | -16.2 MiB | -556,013 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1189` |

##### `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`)

|      % |      Size |  Objects | Location                                                                                          |
| -----: | --------: | -------: | ------------------------------------------------------------------------------------------------- |
| -90.7% | -2.72 MiB | -178,265 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1148` |
|  -9.3% |  -285 KiB |  -18,209 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1154` |

##### `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`)

|       % |     Size | Objects | Location                                                                                          |
| ------: | -------: | ------: | ------------------------------------------------------------------------------------------------- |
| -100.0% | -991 KiB | -42,275 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1040` |

##### `encoding/json.(*decodeState).convertNumber` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`)

|       % |     Size | Objects | Location                                                                                         |
| ------: | -------: | ------: | ------------------------------------------------------------------------------------------------ |
| -100.0% | -673 KiB | -43,090 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:846` |

##### `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`)

|      % |    Size | Objects | Location                                                                                 |
| -----: | ------: | ------: | ---------------------------------------------------------------------------------------- |
| 100.0% | 512 KiB |       1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:267` |

##### `encoding/json.(*decodeState).arrayInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`)

|       % |     Size | Objects | Location                                                                                          |
| ------: | -------: | ------: | ------------------------------------------------------------------------------------------------- |
| -100.0% | -356 KiB | -13,560 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1061` |

##### `internal/profile.(*Profile).postDecode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`)

|     % |     Size | Objects | Location                                                                                            |
| ----: | -------: | ------: | --------------------------------------------------------------------------------------------------- |
| 82.8% |  117 KiB |     583 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:258` |
| 11.5% | 16.3 KiB |     145 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:269` |
|  5.7% | 8.05 KiB |     171 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:250` |

##### `slices.Grow[go.shape.[]int64,go.shape.int64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

|      % |     Size | Objects | Location                                                                                  |
| -----: | -------: | ------: | ----------------------------------------------------------------------------------------- |
| 100.0% | 24.1 KiB |     771 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:426` |

##### `internal/profile.init.func5` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`)

|      % |     Size | Objects | Location                                                                                            |
| -----: | -------: | ------: | --------------------------------------------------------------------------------------------------- |
| 100.0% | 20.2 KiB |     215 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:167` |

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

##### `net.newFD` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:26`)

|      % |     Size | Objects | Location                                                                               |
| -----: | -------: | ------: | -------------------------------------------------------------------------------------- |
| 100.0% | 8.13 KiB |      64 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:27` |

##### `internal/profile.init.func19` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:335`)

|      % |     Size | Objects | Location                                                                                            |
| -----: | -------: | ------: | --------------------------------------------------------------------------------------------------- |
| 100.0% | 8.02 KiB |     342 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:338` |

##### `internal/profile.init.func36` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`)

|      % |     Size | Objects | Location                                                                                            |
| -----: | -------: | ------: | --------------------------------------------------------------------------------------------------- |
| 100.0% | 8.02 KiB |     342 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:415` |

##### `bufio.NewReaderSize` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:50`)

|      % |     Size | Objects | Location                                                                               |
| -----: | -------: | ------: | -------------------------------------------------------------------------------------- |
| 100.0% | 6.33 KiB |       1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:57` |

##### `main.(*cache).compact` (`./main.go:35`)

|      % |     Size | Objects | Location       |
| -----: | -------: | ------: | -------------- |
| 100.0% | 4.94 KiB |       2 | `./main.go:41` |

##### `main.(*cache).fill` (`./main.go:24`)

|       % |      Size | Objects | Location       |
| ------: | --------: | ------: | -------------- |
| -100.0% | -4.59 KiB |      -4 | `./main.go:30` |

##### `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`)

|      % |     Size | Objects | Location                                                                                             |
| -----: | -------: | ------: | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 4.16 KiB |      13 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:161` |

##### `internal/profile.decodeString` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:346`)

|      % |     Size | Objects | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------------------------------------------------------------------------- |
| 100.0% | 4.05 KiB |      43 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:350` |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`)

|       % |      Size |  Objects | Caller                                        | Location                                                                                          |
| ------: | --------: | -------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -35.7 MiB | -127,701 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |
|  >-0.1% | -12.4 KiB |      -44 | `encoding/json.(*decodeState).object`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`  |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|      % |     Size | Objects | Caller                  | Location       |
| -----: | -------: | ------: | ----------------------- | -------------- |
| 100.0% | 18.1 MiB |      40 | `main.(*cache).compact` | `./main.go:35` |

##### `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`)

|      % |      Size |  Objects | Caller                                          | Location                                                                                          |
| -----: | --------: | -------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -50.5% | -8.16 MiB | -140,321 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |
| -49.5% | -8.01 MiB | -415,692 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |

##### `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`)

|       % |   Size |  Objects | Caller                                        | Location                                                                                          |
| ------: | -----: | -------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -3 MiB | -196,474 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`)

|       % |     Size | Objects | Caller                                         | Location                                                                                          |
| ------: | -------: | ------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -991 KiB | -42,275 | `encoding/json.(*decodeState).objectInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |

##### `encoding/json.(*decodeState).convertNumber` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`)

|       % |     Size | Objects | Caller                                          | Location                                                                                          |
| ------: | -------: | ------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -673 KiB | -43,090 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |

##### `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`)

|      % |    Size | Objects | Caller                 | Location                                                                                 |
| -----: | ------: | ------: | ---------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 512 KiB |       1 | `bytes.(*Buffer).grow` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:144` |

##### `encoding/json.(*decodeState).arrayInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`)

|       % |     Size | Objects | Caller                                        | Location                                                                                          |
| ------: | -------: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -356 KiB | -13,560 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `internal/profile.(*Profile).postDecode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`)

|      % |    Size | Objects | Caller                               | Location                                                                                             |
| -----: | ------: | ------: | ------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 141 KiB |     899 | `internal/profile.parseUncompressed` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |

##### `slices.Grow[go.shape.[]int64,go.shape.int64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

|      % |     Size | Objects | Caller                          | Location                                                                                           |
| -----: | -------: | ------: | ------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 24.1 KiB |     771 | `internal/profile.decodeInt64s` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286` |

##### `internal/profile.init.func5` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`)

|      % |     Size | Objects | Caller                           | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 20.2 KiB |     215 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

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

##### `net.newFD` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:26`)

|     % |     Size | Objects | Caller                | Location                                                                                  |
| ----: | -------: | ------: | --------------------- | ----------------------------------------------------------------------------------------- |
| 50.0% | 4.06 KiB |      32 | `net.(*netFD).accept` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:149`   |
| 50.0% | 4.06 KiB |      32 | `net.socket`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/sock_posix.go:18` |

##### `internal/profile.init.func19` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:335`)

|      % |     Size | Objects | Caller                           | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 8.02 KiB |     342 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `internal/profile.init.func36` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`)

|      % |     Size | Objects | Caller                           | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 8.02 KiB |     342 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `bufio.NewReaderSize` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:50`)

|      % |     Size | Objects | Caller                           | Location                                                                                        |
| -----: | -------: | ------: | -------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% | 6.33 KiB |       1 | `net/http.(*Transport).dialConn` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:1769` |

##### `main.(*cache).compact` (`./main.go:35`)

|      % |     Size | Objects | Caller      | Location       |
| -----: | -------: | ------: | ----------- | -------------- |
| 100.0% | 4.94 KiB |       2 | `main.main` | `./main.go:66` |

##### `main.(*cache).fill` (`./main.go:24`)

|       % |      Size | Objects | Caller      | Location       |
| ------: | --------: | ------: | ----------- | -------------- |
| -100.0% | -4.59 KiB |      -4 | `main.main` | `./main.go:66` |

##### `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`)

|      % |     Size | Objects | Caller                   | Location                                                                                             |
| -----: | -------: | ------: | ------------------------ | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 4.16 KiB |      13 | `internal/profile.Parse` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |

##### `internal/profile.decodeString` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:346`)

|      % |     Size | Objects | Caller                           | Location                                                                                           |
| -----: | -------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 4.05 KiB |      43 | `internal/profile.decodeStrings` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:354` |

### Total size

Functions with the most bytes retained within the function and its callees. Every value includes callees.

|      % |      Size |  Objects | Function                                        | Location                                                                                          |
| -----: | --------: | -------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -75.1% | -56.8 MiB | -979,161 | `main.(*cache).fill`                            | `./main.go:24`                                                                                    |
| -75.0% | -56.8 MiB | -979,157 | `encoding/json.(*decodeState).object`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`  |
| -75.0% | -56.8 MiB | -979,157 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |
| -75.0% | -56.8 MiB | -979,157 | `encoding/json.(*decodeState).unmarshal`        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173`  |
| -75.0% | -56.8 MiB | -979,157 | `encoding/json.(*decodeState).value`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363`  |
| -75.0% | -56.8 MiB | -979,157 | `encoding/json.Unmarshal`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102`  |
| -75.0% | -56.8 MiB | -979,113 | `encoding/json.(*decodeState).valueInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |
| -75.0% | -56.7 MiB | -977,999 | `encoding/json.(*decodeState).arrayInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052` |
| -50.4% | -38.2 MiB | -979,118 | `main.main`                                     | `./main.go:66`                                                                                    |
| -50.4% | -38.2 MiB | -979,118 | `runtime.main`                                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`          |
|  24.6% |  18.6 MiB |       43 | `main.(*cache).compact`                         | `./main.go:35`                                                                                    |
|  24.6% |  18.6 MiB |       41 | `encoding/json.Marshal`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`  |
| -21.4% | -16.2 MiB | -556,013 | `encoding/json.unquote`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187` |
| -15.6% | -11.8 MiB | -379,885 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |
|  -0.9% |  -673 KiB |  -43,090 | `encoding/json.(*decodeState).convertNumber`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`  |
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
| -75.0% | -56.8 MiB | -979,157 | `encoding/json.(*decodeState).object`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`  |
| -75.0% | -56.8 MiB | -979,157 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |
| -75.0% | -56.8 MiB | -979,157 | `encoding/json.(*decodeState).unmarshal`        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173`  |
| -75.0% | -56.8 MiB | -979,157 | `encoding/json.(*decodeState).value`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363`  |
| -75.0% | -56.8 MiB | -979,157 | `encoding/json.Unmarshal`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102`  |
| -75.0% | -56.8 MiB | -979,113 | `encoding/json.(*decodeState).valueInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |
| -75.0% | -56.7 MiB | -977,999 | `encoding/json.(*decodeState).arrayInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052` |
| -50.4% | -38.2 MiB | -979,118 | `runtime.main`                                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`          |
|  24.6% |  18.6 MiB |       41 | `encoding/json.Marshal`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`  |
| -21.4% | -16.2 MiB | -556,013 | `encoding/json.unquote`                         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187` |
| -15.6% | -11.8 MiB | -379,885 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |
|  -0.9% |  -673 KiB |  -43,090 | `encoding/json.(*decodeState).convertNumber`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`  |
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
| -100.0% | -56.8 MiB | -979,161 | `main.main` | `./main.go:66` |

##### `encoding/json.(*decodeState).object` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`)

|       % |      Size |  Objects | Caller                               | Location                                                                                         |
| ------: | --------: | -------: | ------------------------------------ | ------------------------------------------------------------------------------------------------ |
| -100.0% | -56.8 MiB | -979,157 | `encoding/json.(*decodeState).value` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363` |

##### `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`)

|       % |      Size |  Objects | Caller                                        | Location                                                                                          |
| ------: | --------: | -------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -56.8 MiB | -979,157 | `encoding/json.(*decodeState).object`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`  |
|  -99.9% | -56.8 MiB | -979,093 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `encoding/json.(*decodeState).unmarshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173`)

|       % |      Size |  Objects | Caller                    | Location                                                                                         |
| ------: | --------: | -------: | ------------------------- | ------------------------------------------------------------------------------------------------ |
| -100.0% | -56.8 MiB | -979,157 | `encoding/json.Unmarshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102` |

##### `encoding/json.(*decodeState).value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363`)

|       % |      Size |  Objects | Caller                                   | Location                                                                                         |
| ------: | --------: | -------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -100.0% | -56.8 MiB | -979,157 | `encoding/json.(*decodeState).unmarshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173` |

##### `encoding/json.Unmarshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102`)

|       % |      Size |  Objects | Caller               | Location       |
| ------: | --------: | -------: | -------------------- | -------------- |
| -100.0% | -56.8 MiB | -979,157 | `main.(*cache).fill` | `./main.go:24` |

##### `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`)

|       % |      Size |  Objects | Caller                                         | Location                                                                                          |
| ------: | --------: | -------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -56.8 MiB | -979,113 | `encoding/json.(*decodeState).objectInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |
|  -99.8% | -56.7 MiB | -977,979 | `encoding/json.(*decodeState).arrayInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052` |

##### `encoding/json.(*decodeState).arrayInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`)

|       % |      Size |  Objects | Caller                                        | Location                                                                                          |
| ------: | --------: | -------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -56.7 MiB | -977,999 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `main.main` (`./main.go:66`)

|       % |      Size |  Objects | Caller         | Location                                                                                 |
| ------: | --------: | -------: | -------------- | ---------------------------------------------------------------------------------------- |
| -100.0% | -38.2 MiB | -979,118 | `runtime.main` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149` |

##### `main.(*cache).compact` (`./main.go:35`)

|      % |     Size | Objects | Caller      | Location       |
| -----: | -------: | ------: | ----------- | -------------- |
| 100.0% | 18.6 MiB |      43 | `main.main` | `./main.go:66` |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|      % |     Size | Objects | Caller                  | Location       |
| -----: | -------: | ------: | ----------------------- | -------------- |
| 100.0% | 18.6 MiB |      41 | `main.(*cache).compact` | `./main.go:35` |

##### `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`)

|      % |      Size |  Objects | Caller                                          | Location                                                                                          |
| -----: | --------: | -------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -50.5% | -8.16 MiB | -140,321 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |
| -49.5% | -8.01 MiB | -415,692 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |

##### `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`)

|       % |      Size |  Objects | Caller                                        | Location                                                                                          |
| ------: | --------: | -------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -11.8 MiB | -379,885 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `encoding/json.(*decodeState).convertNumber` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`)

|       % |     Size | Objects | Caller                                          | Location                                                                                          |
| ------: | -------: | ------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -673 KiB | -43,090 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |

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
| -100.0% | -56.8 MiB | -979,157 | `encoding/json.Unmarshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102` |

##### `encoding/json.(*decodeState).object` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`)

|       % |      Size |  Objects | Callee                                         | Location                                                                                          |
| ------: | --------: | -------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -56.8 MiB | -979,157 | `encoding/json.(*decodeState).objectInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |

##### `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`)

|       % |      Size |  Objects | Callee                                        | Location                                                                                          |
| ------: | --------: | -------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -100.0% | -56.8 MiB | -979,113 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |
|  -14.1% | -8.01 MiB | -415,692 | `encoding/json.unquote`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187` |

##### `encoding/json.(*decodeState).unmarshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173`)

|       % |      Size |  Objects | Callee                               | Location                                                                                         |
| ------: | --------: | -------: | ------------------------------------ | ------------------------------------------------------------------------------------------------ |
| -100.0% | -56.8 MiB | -979,157 | `encoding/json.(*decodeState).value` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363` |

##### `encoding/json.(*decodeState).value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363`)

|       % |      Size |  Objects | Callee                                | Location                                                                                         |
| ------: | --------: | -------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -100.0% | -56.8 MiB | -979,157 | `encoding/json.(*decodeState).object` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604` |

##### `encoding/json.Unmarshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102`)

|       % |      Size |  Objects | Callee                                   | Location                                                                                         |
| ------: | --------: | -------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
| -100.0% | -56.8 MiB | -979,157 | `encoding/json.(*decodeState).unmarshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173` |

##### `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`)

|      % |      Size |  Objects | Callee                                          | Location                                                                                          |
| -----: | --------: | -------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -99.9% | -56.8 MiB | -979,093 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |
| -99.9% | -56.7 MiB | -977,999 | `encoding/json.(*decodeState).arrayInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052` |
| -20.8% | -11.8 MiB | -379,885 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |

##### `encoding/json.(*decodeState).arrayInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`)

|      % |      Size |  Objects | Callee                                        | Location                                                                                          |
| -----: | --------: | -------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -99.9% | -56.7 MiB | -977,979 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `main.main` (`./main.go:66`)

|       % |      Size |  Objects | Callee                  | Location       |
| ------: | --------: | -------: | ----------------------- | -------------- |
| -148.8% | -56.8 MiB | -979,161 | `main.(*cache).fill`    | `./main.go:24` |
|   48.8% |  18.6 MiB |       43 | `main.(*cache).compact` | `./main.go:35` |

##### `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)

|       % |      Size |  Objects | Callee      | Location       |
| ------: | --------: | -------: | ----------- | -------------- |
| -100.0% | -38.2 MiB | -979,118 | `main.main` | `./main.go:66` |

##### `main.(*cache).compact` (`./main.go:35`)

|      % |     Size | Objects | Callee                  | Location                                                                                         |
| -----: | -------: | ------: | ----------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 18.6 MiB |      41 | `encoding/json.Marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205` |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|    % |    Size | Objects | Callee                                 | Location                                                                                         |
| ---: | ------: | ------: | -------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 2.7% | 512 KiB |       1 | `encoding/json.(*encodeState).marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333` |

##### `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`)

|      % |      Size |  Objects | Callee                                       | Location                                                                                          |
| -----: | --------: | -------: | -------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -69.1% | -8.16 MiB | -140,321 | `encoding/json.unquote`                      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187` |
|  -5.6% |  -673 KiB |  -43,090 | `encoding/json.(*decodeState).convertNumber` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`  |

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
|  23.9% |  18.1 MiB |       40 | `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`) ← `main.(*cache).compact` (`./main.go:35`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| -20.0% | -15.1 MiB |  -40,846 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -13.0% | -9.84 MiB |  -34,156 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -6.2% | -4.68 MiB |  -16,869 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -5.3% | -4.02 MiB | -203,862 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -5.2% | -3.94 MiB |  -63,447 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                         |
|  -3.2% | -2.39 MiB | -121,519 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                          |
|  -3.0% | -2.24 MiB |  -13,464 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                            |
|  -2.5% | -1.88 MiB |  -34,628 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                          |
|  -2.5% | -1.86 MiB |  -22,044 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -2.0% |  -1.5 MiB |   -9,679 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                             |
|  -1.8% | -1.38 MiB |  -90,288 | `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -1.7% | -1.26 MiB |  -68,426 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -1.2% |  -950 KiB |   -5,235 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                             |
|  -1.1% |  -886 KiB |  -56,686 | `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                           |
|   0.7% |   512 KiB |        1 | `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`) ← `bytes.(*Buffer).grow` (144) ← `bytes.(*Buffer).Write` (193) ← `encoding/json.stringEncoder` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:610`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) |
|  -0.5% |  -373 KiB |  -15,918 | `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -0.5% |  -355 KiB |   -1,906 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                               |
|  -0.5% |  -353 KiB |  -22,572 | `encoding/json.(*decodeState).convertNumber` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                                                                                                                                                                                                     |
|  -0.4% |  -325 KiB |   -1,943 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`)                                                                                                                                                                              |
