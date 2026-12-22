# Allocated heap profile diff

Allocated 59.8 MiB → 59.5 MiB (-301.182 KiB, -0.5%) over 1,127,628 → 1,122,120 objects (55.6 B per object) in a 4.01s recording.

| Category         |  Change |        Delta |            % |                Size |               Objects |
| ---------------- | ------: | -----------: | -----------: | ------------------: | --------------------: |
| Standard library |   -0.5% | -296.244 KiB |       100.0% | 59.8 MiB → 59.5 MiB | 1,127,626 → 1,122,120 |
| Ours             | removed |   -4.938 KiB | <0.1% → 0.0% |      4.94 KiB → 0 B |                 2 → 0 |

Paths starting with `./` or `../` are relative to `/tmp/profiler-md-go-heap-delta/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 58 MiB → 57.5 MiB (96.9% → 96.7%) runtime.main at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149
│   └── 58 MiB → 57.5 MiB (96.9% → 96.7%) main.main at ./main.go:66
│       └── 58 MiB → 57.5 MiB (96.9% → 96.7%) main.(*cache).compact at 35
│           └── 58 MiB → 57.5 MiB (96.9% → 96.7%, self 30.3% → 30.4%) encoding/json.Marshal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205
│               └── 39.8 MiB → 39.4 MiB (66.6% → 66.2%) encoding/json.(*encodeState).marshal at 333
│                   └── 39.8 MiB → 39.4 MiB (66.6% → 66.2%) encoding/json.(*encodeState).reflectValue at 366
│                       ├── … 39.3 MiB → 38.9 MiB (65.7% → 65.3%, self 37.6% → 37.1%) encoding/json.mapEncoder.encode at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765
│                       │   ├── 8.25 MiB → 8.18 MiB (13.8% → 13.7%) reflect.(*MapIter).Key at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245
│                       │   │   └── 8.25 MiB → 8.18 MiB (13.8% → 13.7%) reflect.copyVal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881
│                       │   │       └── 8.25 MiB → 8.18 MiB (13.8% → 13.7%, self 27.3% → 27.4% globally) reflect.unsafe_New at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177
│                       │   ├── 8.06 MiB → 8.13 MiB (13.5% → 13.7%) reflect.(*MapIter).Value at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289
│                       │   │   └── 8.06 MiB → 8.13 MiB (13.5% → 13.7%) reflect.copyVal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881
│                       │   │       └── 8.06 MiB → 8.13 MiB (13.5% → 13.7%) reflect.unsafe_New at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177
│                       │   └── 453 KiB → 448 KiB (0.7%) bytes.(*Buffer).Write at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:193
│                       │       └── 453 KiB → 448 KiB (0.7%) bytes.(*Buffer).grow at 144
│                       │           └── 453 KiB → 448 KiB (0.7%) bytes.growSlice at 247
│                       └── … 576 KiB (0.9%, self 1.7% globally) bytes.growSlice at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247
└── 1.83 MiB → 1.95 MiB (3.1% → 3.3%) net/http.(*conn).serve at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897
    └── 1.82 MiB → 1.93 MiB (3.0% → 3.2%) net/http.serverHandler.ServeHTTP at 3302
        └── 1.82 MiB → 1.93 MiB (3.0% → 3.2%) net/http.(*ServeMux).ServeHTTP at 2814
            └── 1.82 MiB → 1.93 MiB (3.0% → 3.2%) net/http.HandlerFunc.ServeHTTP at 2285
                └── 1.82 MiB → 1.93 MiB (3.0% → 3.2%) net/http/pprof.Index at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394
                    └── 1.82 MiB → 1.93 MiB (3.0% → 3.2%) net/http/pprof.handler.ServeHTTP at 251
                        └── 1.82 MiB → 1.93 MiB (3.0% → 3.2%) net/http/pprof.handler.serveDeltaProfile at 276
                            └── 1.82 MiB → 1.93 MiB (3.0% → 3.2%) net/http/pprof.collectProfile at 340
                                ├── 1.36 MiB → 1.47 MiB (2.3% → 2.5%) runtime/pprof.(*Profile).WriteTo at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:403
                                │   └── 1.36 MiB → 1.47 MiB (2.3% → 2.5%) runtime/pprof.writeHeap at 621
                                │       └── 1.36 MiB → 1.47 MiB (2.3% → 2.5%) runtime/pprof.writeHeapInternal at 631
                                │           └── 1.34 MiB → 1.45 MiB (2.2% → 2.4%) runtime/pprof.writeHeapProto at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16
                                │               ├── … 1.15 MiB (1.9%, self 1.1%) compress/flate.NewWriter at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:664
                                │               │   └── 525 KiB (0.9%, self 0.5%) compress/flate.(*compressor).init at 571
                                │               └── 170 KiB → 251 KiB (0.3% → 0.4%) runtime/pprof.(*profileBuilder).appendLocsForStack at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:406
                                │                   ├── 98.4 KiB → 148 KiB (0.2%) runtime/pprof.allFrames at 209
                                │                   └── 71.3 KiB → 103 KiB (0.1% → 0.2%) runtime/pprof.(*profileBuilder).emitLocation at 589
                                └── 473 KiB → 466 KiB (0.8%) internal/profile.Parse at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124
                                    ├── 342 KiB → 320 KiB (0.6% → 0.5%) internal/profile.parseUncompressed at 156
                                    │   ├── 211 KiB → 209 KiB (0.3%) internal/profile.(*Profile).postDecode at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209
                                    │   └── … 32.5 KiB → 28.5 KiB (0.1% → <0.1%) slices.Grow[go.shape.[]uint64,go.shape.uint64] at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420
                                    ├── 66.6 KiB → 78.4 KiB (0.1%) io.ReadAll at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:709
                                    └── 58.9 KiB → 54.6 KiB (0.1%) compress/gzip.NewReader at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:92
```

## Hottest functions

### Self size

#### Regressions

Functions with the largest increase in bytes allocated within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

##### Standard library

|  Change |       Delta |             % |                Size |               Objects | Function                                       | Location                                                                                                |
| ------: | ----------: | ------------: | ------------------: | --------------------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
|  +50.3% |  +49.53 KiB |          0.2% |  98.4 KiB → 148 KiB |             761 → 734 | `runtime/pprof.allFrames`                      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:209`         |
| +365.6% | +23.133 KiB |         <0.1% | 6.33 KiB → 29.5 KiB |                 1 → 4 | `runtime/pprof.(*protobuf).varint`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:14`       |
|  +43.0% | +22.682 KiB |          0.1% | 52.8 KiB → 75.5 KiB |             192 → 233 | `runtime/pprof.(*profileBuilder).emitLocation` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589`         |
|   +1.7% | +17.542 KiB |          1.7% | 1.01 MiB → 1.03 MiB |                    11 | `bytes.growSlice`                              | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`                |
|  +25.3% | +15.833 KiB |          0.1% | 62.6 KiB → 78.4 KiB |                16 → 8 | `io.ReadAll`                                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:709`                       |
|     new | +13.958 KiB |  0.0% → <0.1% |        0 B → 14 KiB |                0 → 20 | `net/textproto.initCommonHeader`               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`        |
|     new | +12.063 KiB |  0.0% → <0.1% |      0 B → 12.1 KiB |                 0 → 3 | `internal/profile.decodeStrings`               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:354`      |
|     new |  +8.477 KiB |  0.0% → <0.1% |      0 B → 8.48 KiB |                0 → 18 | `runtime.mallocgc`                             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067`             |
| +161.4% |  +8.438 KiB |         <0.1% | 5.23 KiB → 13.7 KiB |                     2 | `internal/profile.(*Profile).CheckValid`       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:187`    |
|  +40.0% |  +8.094 KiB |         <0.1% | 20.2 KiB → 28.3 KiB |             215 → 302 | `internal/profile.init.func5`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`     |
|     new |  +5.229 KiB |  0.0% → <0.1% |      0 B → 5.23 KiB |                 0 → 2 | `compress/flate.(*huffmanEncoder).generate`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/huffman_code.go:272` |
|  +34.8% |  +4.651 KiB |         <0.1% |   13.4 KiB → 18 KiB |               66 → 54 | `internal/profile.init.func2`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`     |
|     new |  +4.054 KiB |  0.0% → <0.1% |      0 B → 4.05 KiB |                0 → 37 | `context.(*cancelCtx).Done`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/context/context.go:448`             |
|     new |  +4.054 KiB |  0.0% → <0.1% |      0 B → 4.05 KiB |                0 → 37 | `net/http.(*persistConn).roundTrip`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:2813`         |
|     new |  +4.054 KiB |  0.0% → <0.1% |      0 B → 4.05 KiB |                0 → 37 | `time.newTimer`                                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/time.go:389`                |
| +100.0% |  +4.031 KiB |         <0.1% | 4.03 KiB → 8.06 KiB |              64 → 129 | `runtime/pprof.writeHeapProto`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`       |
|     ~0% |  +4.008 KiB | 27.3% → 27.4% |            16.3 MiB | 1,069,085 → 1,069,339 | `reflect.unsafe_New`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`             |
|  +98.3% |  +3.976 KiB |         <0.1% | 4.05 KiB → 8.02 KiB |              43 → 384 | `internal/profile.decodeString`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:346`      |

#### Improvements

Functions with the largest decrease in bytes allocated within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |        Delta |             % |                Size |         Objects | Function                                         | Location                                                                                             |
| ------: | -----------: | ------------: | ------------------: | --------------: | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
|   -1.9% | -427.041 KiB | 37.6% → 37.1% | 22.5 MiB → 22.1 MiB | 52,406 → 48,034 | `encoding/json.mapEncoder.encode`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`     |
| removed |  -24.093 KiB |  <0.1% → 0.0% |      24.1 KiB → 0 B |         771 → 0 | `slices.Grow[go.shape.[]int64,go.shape.int64]`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`            |
|  -75.0% |  -12.035 KiB |         <0.1% |   16 KiB → 4.01 KiB |       684 → 171 | `internal/profile.init.func36`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`  |
| removed |   -8.281 KiB |  <0.1% → 0.0% |      8.28 KiB → 0 B |           1 → 0 | `runtime/pprof.(*protobuf).string`               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:92`    |
| removed |   -8.125 KiB |  <0.1% → 0.0% |      8.13 KiB → 0 B |          64 → 0 | `net.newFD`                                      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:26`               |
| removed |   -4.938 KiB |  <0.1% → 0.0% |      4.94 KiB → 0 B |           2 → 0 | `main.(*cache).compact`                          | `./main.go:35`                                                                                       |
|  -33.3% |   -4.726 KiB |         <0.1% | 14.2 KiB → 9.45 KiB |           9 → 6 | `sync.(*Pool).pinSlow`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/pool.go:223`                |
| removed |   -4.353 KiB |  <0.1% → 0.0% |      4.35 KiB → 0 B |           6 → 0 | `compress/gzip.NewReader`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:92`      |
| removed |   -4.158 KiB |  <0.1% → 0.0% |      4.16 KiB → 0 B |          13 → 0 | `internal/profile.parseUncompressed`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |
| removed |   -4.031 KiB |  <0.1% → 0.0% |      4.03 KiB → 0 B |          64 → 0 | `compress/flate.(*huffmanDecoder).init`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/inflate.go:116`   |
|  -50.0% |   -4.011 KiB |         <0.1% | 8.02 KiB → 4.01 KiB |       342 → 171 | `internal/profile.init.func19`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:335`  |
|  -12.2% |   -3.977 KiB |  0.1% → <0.1% | 32.5 KiB → 28.5 KiB |       270 → 197 | `slices.Grow[go.shape.[]uint64,go.shape.uint64]` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`            |
|  -14.1% |   -2.611 KiB |         <0.1% | 18.5 KiB → 15.9 KiB |          6 → 19 | `runtime/pprof.(*profileBuilder).stringIndex`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:133`      |
|   -1.2% |    -2.52 KiB |          0.3% |   211 KiB → 209 KiB |   2,395 → 1,980 | `internal/profile.(*Profile).postDecode`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`  |
|   -1.2% |        -97 B |         <0.1% | 8.16 KiB → 8.06 KiB |        80 → 129 | `internal/profile.init.func4`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159`  |

##### Standard library

|  Change |        Delta |             % |                Size |         Objects | Function                                         | Location                                                                                             |
| ------: | -----------: | ------------: | ------------------: | --------------: | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
|   -1.9% | -427.041 KiB | 37.6% → 37.1% | 22.5 MiB → 22.1 MiB | 52,406 → 48,034 | `encoding/json.mapEncoder.encode`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`     |
| removed |  -24.093 KiB |  <0.1% → 0.0% |      24.1 KiB → 0 B |         771 → 0 | `slices.Grow[go.shape.[]int64,go.shape.int64]`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`            |
|  -75.0% |  -12.035 KiB |         <0.1% |   16 KiB → 4.01 KiB |       684 → 171 | `internal/profile.init.func36`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`  |
| removed |   -8.281 KiB |  <0.1% → 0.0% |      8.28 KiB → 0 B |           1 → 0 | `runtime/pprof.(*protobuf).string`               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:92`    |
| removed |   -8.125 KiB |  <0.1% → 0.0% |      8.13 KiB → 0 B |          64 → 0 | `net.newFD`                                      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:26`               |
|  -33.3% |   -4.726 KiB |         <0.1% | 14.2 KiB → 9.45 KiB |           9 → 6 | `sync.(*Pool).pinSlow`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/pool.go:223`                |
| removed |   -4.353 KiB |  <0.1% → 0.0% |      4.35 KiB → 0 B |           6 → 0 | `compress/gzip.NewReader`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:92`      |
| removed |   -4.158 KiB |  <0.1% → 0.0% |      4.16 KiB → 0 B |          13 → 0 | `internal/profile.parseUncompressed`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |
| removed |   -4.031 KiB |  <0.1% → 0.0% |      4.03 KiB → 0 B |          64 → 0 | `compress/flate.(*huffmanDecoder).init`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/inflate.go:116`   |
|  -50.0% |   -4.011 KiB |         <0.1% | 8.02 KiB → 4.01 KiB |       342 → 171 | `internal/profile.init.func19`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:335`  |
|  -12.2% |   -3.977 KiB |  0.1% → <0.1% | 32.5 KiB → 28.5 KiB |       270 → 197 | `slices.Grow[go.shape.[]uint64,go.shape.uint64]` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`            |
|  -14.1% |   -2.611 KiB |         <0.1% | 18.5 KiB → 15.9 KiB |          6 → 19 | `runtime/pprof.(*profileBuilder).stringIndex`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:133`      |
|   -1.2% |    -2.52 KiB |          0.3% |   211 KiB → 209 KiB |   2,395 → 1,980 | `internal/profile.(*Profile).postDecode`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`  |
|   -1.2% |        -97 B |         <0.1% | 8.16 KiB → 8.06 KiB |        80 → 129 | `internal/profile.init.func4`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159`  |

#### Lines

Lines with the largest change in contribution to each function's self size.

##### `runtime/pprof.allFrames` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:209`)

| Change |      Delta |             % |               Size |   Objects | Location                                                                                        |
| -----: | ---------: | ------------: | -----------------: | --------: | ----------------------------------------------------------------------------------------------- |
| +60.2% | +49.53 KiB | 83.6% → 89.1% | 82.3 KiB → 132 KiB | 589 → 562 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:214` |

##### `runtime/pprof.(*protobuf).varint` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:14`)

|  Change |       Delta |              % |                Size | Objects | Location                                                                                          |
| ------: | ----------: | -------------: | ------------------: | ------: | ------------------------------------------------------------------------------------------------- |
| +265.6% | +16.806 KiB | 100.0% → 78.5% | 6.33 KiB → 23.1 KiB |   1 → 3 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:19` |
|     new |  +6.327 KiB |   0.0% → 21.5% |      0 B → 6.33 KiB |   0 → 1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:16` |

##### `runtime/pprof.(*profileBuilder).emitLocation` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589`)

|  Change |      Delta |             % |                Size |   Objects | Location                                                                                        |
| ------: | ---------: | ------------: | ------------------: | --------: | ----------------------------------------------------------------------------------------------- |
| +162.5% | +27.78 KiB | 32.4% → 59.5% | 17.1 KiB → 44.9 KiB |    2 → 12 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:609` |
|  -46.8% | -9.144 KiB | 37.0% → 13.7% | 19.5 KiB → 10.4 KiB |    18 → 6 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:625` |
|  +25.0% | +4.046 KiB | 30.7% → 26.8% | 16.2 KiB → 20.2 KiB | 172 → 215 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:613` |

##### `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`)

| Change |       Delta |      % |                Size | Objects | Location                                                                                 |
| -----: | ----------: | -----: | ------------------: | ------: | ---------------------------------------------------------------------------------------- |
|  +1.7% | +17.542 KiB | 100.0% | 1.01 MiB → 1.03 MiB |      11 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:267` |

##### `io.ReadAll` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:709`)

| Change |      Delta |     % |                Size | Objects | Location                                                                          |
| -----: | ---------: | ----: | ------------------: | ------: | --------------------------------------------------------------------------------- |
| +25.5% | +8.961 KiB | 56.2% | 35.2 KiB → 44.1 KiB |  14 → 6 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:746` |
| +25.0% | +6.871 KiB | 43.8% | 27.5 KiB → 34.3 KiB |       2 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:734` |

##### `net/textproto.initCommonHeader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`)

| Change |       Delta |             % |         Size | Objects | Location                                                                                         |
| -----: | ----------: | ------------: | -----------: | ------: | ------------------------------------------------------------------------------------------------ |
|    new | +13.958 KiB | 0.0% → 100.0% | 0 B → 14 KiB |  0 → 20 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:845` |

##### `internal/profile.decodeStrings` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:354`)

| Change |       Delta |             % |           Size | Objects | Location                                                                                           |
| -----: | ----------: | ------------: | -------------: | ------: | -------------------------------------------------------------------------------------------------- |
|    new | +12.063 KiB | 0.0% → 100.0% | 0 B → 12.1 KiB |   0 → 3 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:359` |

##### `runtime.mallocgc` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067`)

| Change |      Delta |             % |           Size | Objects | Location                                                                                    |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------------------------------------------------------------------------------- |
|    new | +8.477 KiB | 0.0% → 100.0% | 0 B → 8.48 KiB |  0 → 18 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1150` |

##### `internal/profile.(*Profile).CheckValid` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:187`)

| Change |      Delta |              % |                Size | Objects | Location                                                                                             |
| -----: | ---------: | -------------: | ------------------: | ------: | ---------------------------------------------------------------------------------------------------- |
|    new | +6.833 KiB |   0.0% → 50.0% |      0 B → 6.83 KiB |   0 → 1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:211` |
| +30.7% | +1.604 KiB | 100.0% → 50.0% | 5.23 KiB → 6.83 KiB |   2 → 1 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:221` |

##### `internal/profile.init.func5` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`)

| Change |      Delta |      % |                Size |   Objects | Location                                                                                            |
| -----: | ---------: | -----: | ------------------: | --------: | --------------------------------------------------------------------------------------------------- |
| +40.0% | +8.094 KiB | 100.0% | 20.2 KiB → 28.3 KiB | 215 → 302 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:167` |

##### `compress/flate.(*huffmanEncoder).generate` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/huffman_code.go:272`)

| Change |      Delta |             % |           Size | Objects | Location                                                                                                |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------------------------------------------------------------------------------------------- |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/huffman_code.go:277` |

##### `internal/profile.init.func2` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`)

| Change |      Delta |             % |                Size | Objects | Location                                                                                            |
| -----: | ---------: | ------------: | ------------------: | ------: | --------------------------------------------------------------------------------------------------- |
| +50.1% | +4.651 KiB | 69.6% → 77.4% | 9.29 KiB → 13.9 KiB | 34 → 22 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:148` |

##### `context.(*cancelCtx).Done` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/context/context.go:448`)

| Change |      Delta |             % |           Size | Objects | Location                                                                                    |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------------------------------------------------------------------------------- |
|    new | +4.054 KiB | 0.0% → 100.0% | 0 B → 4.05 KiB |  0 → 37 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/context/context.go:457` |

##### `net/http.(*persistConn).roundTrip` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:2813`)

| Change |      Delta |             % |           Size | Objects | Location                                                                                        |
| -----: | ---------: | ------------: | -------------: | ------: | ----------------------------------------------------------------------------------------------- |
|    new | +4.054 KiB | 0.0% → 100.0% | 0 B → 4.05 KiB |  0 → 37 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:2911` |

##### `time.newTimer` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/time.go:389`)

| Change |      Delta |             % |           Size | Objects | Location                                                                                 |
| -----: | ---------: | ------------: | -------------: | ------: | ---------------------------------------------------------------------------------------- |
|    new | +4.054 KiB | 0.0% → 100.0% | 0 B → 4.05 KiB |  0 → 37 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/time.go:390` |

##### `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`)

|  Change |      Delta |      % |                Size |  Objects | Location                                                                                          |
| ------: | ---------: | -----: | ------------------: | -------: | ------------------------------------------------------------------------------------------------- |
| +100.0% | +4.031 KiB | 100.0% | 4.03 KiB → 8.06 KiB | 64 → 129 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:39` |

##### `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`)

| Change |      Delta |      % |     Size |               Objects | Location                                                                                    |
| -----: | ---------: | -----: | -------: | --------------------: | ------------------------------------------------------------------------------------------- |
|    ~0% | +4.008 KiB | 100.0% | 16.3 MiB | 1,069,085 → 1,069,339 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2178` |

##### `internal/profile.decodeString` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:346`)

| Change |      Delta |      % |                Size |  Objects | Location                                                                                           |
| -----: | ---------: | -----: | ------------------: | -------: | -------------------------------------------------------------------------------------------------- |
| +98.3% | +3.976 KiB | 100.0% | 4.05 KiB → 8.02 KiB | 43 → 384 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:350` |

##### `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`)

| Change |        Delta |      % |                Size |         Objects | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | --------------: | ------------------------------------------------------------------------------------------------ |
|  -1.9% | -427.041 KiB | 100.0% | 22.5 MiB → 22.1 MiB | 52,406 → 48,034 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:784` |

##### `slices.Grow[go.shape.[]int64,go.shape.int64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

|  Change |       Delta |             % |           Size | Objects | Location                                                                                  |
| ------: | ----------: | ------------: | -------------: | ------: | ----------------------------------------------------------------------------------------- |
| removed | -24.093 KiB | 100.0% → 0.0% | 24.1 KiB → 0 B | 771 → 0 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:426` |

##### `internal/profile.init.func36` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`)

| Change |       Delta |      % |              Size |   Objects | Location                                                                                            |
| -----: | ----------: | -----: | ----------------: | --------: | --------------------------------------------------------------------------------------------------- |
| -75.0% | -12.035 KiB | 100.0% | 16 KiB → 4.01 KiB | 684 → 171 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:415` |

##### `runtime/pprof.(*protobuf).string` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:92`)

|  Change |      Delta |             % |           Size | Objects | Location                                                                                          |
| ------: | ---------: | ------------: | -------------: | ------: | ------------------------------------------------------------------------------------------------- |
| removed | -8.281 KiB | 100.0% → 0.0% | 8.28 KiB → 0 B |   1 → 0 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:94` |

##### `net.newFD` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:26`)

|  Change |      Delta |             % |           Size | Objects | Location                                                                               |
| ------: | ---------: | ------------: | -------------: | ------: | -------------------------------------------------------------------------------------- |
| removed | -8.125 KiB | 100.0% → 0.0% | 8.13 KiB → 0 B |  64 → 0 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:27` |

##### `main.(*cache).compact` (`./main.go:35`)

|  Change |      Delta |             % |           Size | Objects | Location       |
| ------: | ---------: | ------------: | -------------: | ------: | -------------- |
| removed | -4.938 KiB | 100.0% → 0.0% | 4.94 KiB → 0 B |   2 → 0 | `./main.go:41` |

##### `sync.(*Pool).pinSlow` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/pool.go:223`)

| Change |      Delta |      % |                Size | Objects | Location                                                                              |
| -----: | ---------: | -----: | ------------------: | ------: | ------------------------------------------------------------------------------------- |
| -33.3% | -4.726 KiB | 100.0% | 14.2 KiB → 9.45 KiB |   9 → 6 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/pool.go:241` |

##### `compress/gzip.NewReader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:92`)

|  Change |      Delta |             % |           Size | Objects | Location                                                                                        |
| ------: | ---------: | ------------: | -------------: | ------: | ----------------------------------------------------------------------------------------------- |
| removed | -4.353 KiB | 100.0% → 0.0% | 4.35 KiB → 0 B |   6 → 0 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:93` |

##### `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`)

|  Change |      Delta |             % |           Size | Objects | Location                                                                                             |
| ------: | ---------: | ------------: | -------------: | ------: | ---------------------------------------------------------------------------------------------------- |
| removed | -4.158 KiB | 100.0% → 0.0% | 4.16 KiB → 0 B |  13 → 0 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:161` |

##### `compress/flate.(*huffmanDecoder).init` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/inflate.go:116`)

|  Change |      Delta |             % |           Size | Objects | Location                                                                                           |
| ------: | ---------: | ------------: | -------------: | ------: | -------------------------------------------------------------------------------------------------- |
| removed | -4.031 KiB | 100.0% → 0.0% | 4.03 KiB → 0 B |  64 → 0 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/inflate.go:187` |

##### `internal/profile.init.func19` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:335`)

| Change |      Delta |      % |                Size |   Objects | Location                                                                                            |
| -----: | ---------: | -----: | ------------------: | --------: | --------------------------------------------------------------------------------------------------- |
| -50.0% | -4.011 KiB | 100.0% | 8.02 KiB → 4.01 KiB | 342 → 171 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:338` |

##### `slices.Grow[go.shape.[]uint64,go.shape.uint64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

| Change |      Delta |      % |                Size |   Objects | Location                                                                                  |
| -----: | ---------: | -----: | ------------------: | --------: | ----------------------------------------------------------------------------------------- |
| -12.2% | -3.977 KiB | 100.0% | 32.5 KiB → 28.5 KiB | 270 → 197 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:426` |

##### `runtime/pprof.(*profileBuilder).stringIndex` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:133`)

|  Change |      Delta |             % |                Size | Objects | Location                                                                                        |
| ------: | ---------: | ------------: | ------------------: | ------: | ----------------------------------------------------------------------------------------------- |
|  -64.5% | -8.983 KiB | 75.2% → 31.1% | 13.9 KiB → 4.94 KiB |       2 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:138` |
| +138.9% | +6.372 KiB | 24.8% → 68.9% |   4.59 KiB → 11 KiB |  4 → 17 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:137` |

##### `internal/profile.(*Profile).postDecode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`)

|  Change |       Delta |             % |                Size |     Objects | Location                                                                                            |
| ------: | ----------: | ------------: | ------------------: | ----------: | --------------------------------------------------------------------------------------------------- |
|  -35.6% | -41.577 KiB | 55.2% → 36.0% |  117 KiB → 75.1 KiB |   583 → 218 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:258` |
|  +36.4% | +20.598 KiB | 26.8% → 37.0% | 56.6 KiB → 77.2 KiB | 1,206 → 888 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:269` |
| +250.0% | +20.117 KiB |  3.8% → 13.5% | 8.05 KiB → 28.2 KiB |   171 → 600 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:250` |
|  -40.0% |  -8.046 KiB |   9.5% → 5.8% | 20.1 KiB → 12.1 KiB |   429 → 257 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:249` |
|  +79.2% |  +4.141 KiB |   2.5% → 4.5% | 5.23 KiB → 9.37 KiB |      2 → 16 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:224` |

##### `internal/profile.init.func4` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159`)

|  Change |      Delta |              % |                Size |  Objects | Location                                                                                            |
| ------: | ---------: | -------------: | ------------------: | -------: | --------------------------------------------------------------------------------------------------- |
| removed | -4.125 KiB |   50.6% → 0.0% |      4.13 KiB → 0 B |   16 → 0 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:162` |
| +100.0% | +4.031 KiB | 49.4% → 100.0% | 4.03 KiB → 8.06 KiB | 64 → 129 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:160` |

#### Callers

Callers with the largest change in contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `runtime/pprof.allFrames` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:209`)

| Change |      Delta |      % |               Size |   Objects | Caller                                               | Location                                                                                        |
| -----: | ---------: | -----: | -----------------: | --------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| +50.3% | +49.53 KiB | 100.0% | 98.4 KiB → 148 KiB | 761 → 734 | `runtime/pprof.(*profileBuilder).appendLocsForStack` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:406` |

##### `runtime/pprof.(*protobuf).varint` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:14`)

|  Change |       Delta |             % |           Size | Objects | Caller                              | Location                                                                                          |
| ------: | ----------: | ------------: | -------------: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------- |
|     new | +12.012 KiB |  0.0% → 40.8% |   0 B → 12 KiB |   0 → 2 | `runtime/pprof.(*protobuf).uint64`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:27` |
|     new | +10.265 KiB |  0.0% → 34.8% | 0 B → 10.3 KiB |   0 → 1 | `runtime/pprof.(*protobuf).length`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:22` |
|     new |  +7.182 KiB |  0.0% → 24.4% | 0 B → 7.18 KiB |   0 → 1 | `runtime/pprof.(*protobuf).uint64s` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:33` |
| removed |  -6.327 KiB | 100.0% → 0.0% | 6.33 KiB → 0 B |   1 → 0 | `runtime/pprof.(*protobuf).int64s`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:72` |

##### `runtime/pprof.(*profileBuilder).emitLocation` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589`)

| Change |       Delta |      % |                Size |   Objects | Caller                                               | Location                                                                                        |
| -----: | ----------: | -----: | ------------------: | --------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| +43.0% | +22.682 KiB | 100.0% | 52.8 KiB → 75.5 KiB | 192 → 233 | `runtime/pprof.(*profileBuilder).appendLocsForStack` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:406` |

##### `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`)

| Change |       Delta |      % |                Size | Objects | Caller                 | Location                                                                                 |
| -----: | ----------: | -----: | ------------------: | ------: | ---------------------- | ---------------------------------------------------------------------------------------- |
|  +1.7% | +17.542 KiB | 100.0% | 1.01 MiB → 1.03 MiB |      11 | `bytes.(*Buffer).grow` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:144` |

##### `io.ReadAll` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:709`)

| Change |       Delta |      % |                Size | Objects | Caller                   | Location                                                                                             |
| -----: | ----------: | -----: | ------------------: | ------: | ------------------------ | ---------------------------------------------------------------------------------------------------- |
| +25.3% | +15.833 KiB | 100.0% | 62.6 KiB → 78.4 KiB |  16 → 8 | `internal/profile.Parse` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |

##### `net/textproto.initCommonHeader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`)

| Change |       Delta |             % |         Size | Objects | Caller                | Location                                                                             |
| -----: | ----------: | ------------: | -----------: | ------: | --------------------- | ------------------------------------------------------------------------------------ |
|    new | +13.958 KiB | 0.0% → 100.0% | 0 B → 14 KiB |  0 → 20 | `sync.(*Once).doSlow` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:73` |

##### `internal/profile.decodeStrings` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:354`)

| Change |       Delta |             % |           Size | Objects | Caller                        | Location                                                                                            |
| -----: | ----------: | ------------: | -------------: | ------: | ----------------------------- | --------------------------------------------------------------------------------------------------- |
|    new | +12.063 KiB | 0.0% → 100.0% | 0 B → 12.1 KiB |   0 → 3 | `internal/profile.init.func6` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:173` |

##### `runtime.mallocgc` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067`)

| Change |      Delta |             % |           Size | Objects | Caller              | Location                                                                                    |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------- | ------------------------------------------------------------------------------------------- |
|    new | +8.477 KiB | 0.0% → 100.0% | 0 B → 8.48 KiB |  0 → 18 | `runtime.newobject` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2156` |

##### `internal/profile.(*Profile).CheckValid` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:187`)

|  Change |      Delta |      % |                Size | Objects | Caller                   | Location                                                                                             |
| ------: | ---------: | -----: | ------------------: | ------: | ------------------------ | ---------------------------------------------------------------------------------------------------- |
| +161.4% | +8.438 KiB | 100.0% | 5.23 KiB → 13.7 KiB |       2 | `internal/profile.Parse` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |

##### `internal/profile.init.func5` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`)

| Change |      Delta |      % |                Size |   Objects | Caller                           | Location                                                                                           |
| -----: | ---------: | -----: | ------------------: | --------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| +40.0% | +8.094 KiB | 100.0% | 20.2 KiB → 28.3 KiB | 215 → 302 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `compress/flate.(*huffmanEncoder).generate` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/huffman_code.go:272`)

| Change |      Delta |             % |           Size | Objects | Caller                                           | Location                                                                                                      |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `compress/flate.(*huffmanBitWriter).indexTokens` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/huffman_bit_writer.go:530` |

##### `internal/profile.init.func2` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`)

| Change |      Delta |      % |              Size | Objects | Caller                           | Location                                                                                           |
| -----: | ---------: | -----: | ----------------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| +34.8% | +4.651 KiB | 100.0% | 13.4 KiB → 18 KiB | 66 → 54 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `context.(*cancelCtx).Done` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/context/context.go:448`)

| Change |      Delta |             % |           Size | Objects | Caller                        | Location                                                                             |
| -----: | ---------: | ------------: | -------------: | ------: | ----------------------------- | ------------------------------------------------------------------------------------ |
|    new | +4.054 KiB | 0.0% → 100.0% | 0 B → 4.05 KiB |  0 → 37 | `net.(*sysDialer).dialSerial` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/dial.go:729` |

##### `net/http.(*persistConn).roundTrip` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:2813`)

| Change |      Delta |             % |           Size | Objects | Caller                            | Location                                                                                       |
| -----: | ---------: | ------------: | -------------: | ------: | --------------------------------- | ---------------------------------------------------------------------------------------------- |
|    new | +4.054 KiB | 0.0% → 100.0% | 0 B → 4.05 KiB |  0 → 37 | `net/http.(*Transport).roundTrip` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:590` |

##### `time.newTimer` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/time.go:389`)

| Change |      Delta |             % |           Size | Objects | Caller           | Location                                                                               |
| -----: | ---------: | ------------: | -------------: | ------: | ---------------- | -------------------------------------------------------------------------------------- |
|    new | +4.054 KiB | 0.0% → 100.0% | 0 B → 4.05 KiB |  0 → 37 | `time.AfterFunc` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/time/sleep.go:210` |

##### `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`)

|  Change |      Delta |      % |                Size |  Objects | Caller                            | Location                                                                                        |
| ------: | ---------: | -----: | ------------------: | -------: | --------------------------------- | ----------------------------------------------------------------------------------------------- |
| +100.0% | +4.031 KiB | 100.0% | 4.03 KiB → 8.06 KiB | 64 → 129 | `runtime/pprof.writeHeapInternal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631` |

##### `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`)

| Change |      Delta |      % |     Size |               Objects | Caller            | Location                                                                                   |
| -----: | ---------: | -----: | -------: | --------------------: | ----------------- | ------------------------------------------------------------------------------------------ |
|    ~0% | +4.008 KiB | 100.0% | 16.3 MiB | 1,069,085 → 1,069,339 | `reflect.copyVal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881` |

##### `internal/profile.decodeString` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:346`)

| Change |      Delta |      % |                Size |  Objects | Caller                           | Location                                                                                           |
| -----: | ---------: | -----: | ------------------: | -------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| +98.3% | +3.976 KiB | 100.0% | 4.05 KiB → 8.02 KiB | 43 → 384 | `internal/profile.decodeStrings` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:354` |

##### `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`)

| Change |        Delta |      % |                Size |         Objects | Caller                                      | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | --------------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -1.9% | -427.041 KiB | 100.0% | 22.5 MiB → 22.1 MiB | 52,406 → 48,034 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `slices.Grow[go.shape.[]int64,go.shape.int64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

|  Change |       Delta |             % |           Size | Objects | Caller                          | Location                                                                                           |
| ------: | ----------: | ------------: | -------------: | ------: | ------------------------------- | -------------------------------------------------------------------------------------------------- |
| removed | -24.093 KiB | 100.0% → 0.0% | 24.1 KiB → 0 B | 771 → 0 | `internal/profile.decodeInt64s` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286` |

##### `internal/profile.init.func36` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`)

| Change |       Delta |      % |              Size |   Objects | Caller                           | Location                                                                                           |
| -----: | ----------: | -----: | ----------------: | --------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| -75.0% | -12.035 KiB | 100.0% | 16 KiB → 4.01 KiB | 684 → 171 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `runtime/pprof.(*protobuf).string` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:92`)

|  Change |      Delta |             % |           Size | Objects | Caller                              | Location                                                                                          |
| ------: | ---------: | ------------: | -------------: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------- |
| removed | -8.281 KiB | 100.0% → 0.0% | 8.28 KiB → 0 B |   1 → 0 | `runtime/pprof.(*protobuf).strings` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:97` |

##### `net.newFD` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:26`)

|  Change |      Delta |            % |           Size | Objects | Caller                | Location                                                                                  |
| ------: | ---------: | -----------: | -------------: | ------: | --------------------- | ----------------------------------------------------------------------------------------- |
| removed | -4.062 KiB | 50.0% → 0.0% | 4.06 KiB → 0 B |  32 → 0 | `net.(*netFD).accept` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:149`   |
| removed | -4.062 KiB | 50.0% → 0.0% | 4.06 KiB → 0 B |  32 → 0 | `net.socket`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/sock_posix.go:18` |

##### `main.(*cache).compact` (`./main.go:35`)

|  Change |      Delta |             % |           Size | Objects | Caller      | Location       |
| ------: | ---------: | ------------: | -------------: | ------: | ----------- | -------------- |
| removed | -4.938 KiB | 100.0% → 0.0% | 4.94 KiB → 0 B |   2 → 0 | `main.main` | `./main.go:66` |

##### `sync.(*Pool).pinSlow` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/pool.go:223`)

| Change |      Delta |      % |                Size | Objects | Caller             | Location                                                                              |
| -----: | ---------: | -----: | ------------------: | ------: | ------------------ | ------------------------------------------------------------------------------------- |
| -33.3% | -4.726 KiB | 100.0% | 14.2 KiB → 9.45 KiB |   9 → 6 | `sync.(*Pool).pin` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/pool.go:202` |

##### `compress/gzip.NewReader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gunzip.go:92`)

|  Change |      Delta |             % |           Size | Objects | Caller                   | Location                                                                                             |
| ------: | ---------: | ------------: | -------------: | ------: | ------------------------ | ---------------------------------------------------------------------------------------------------- |
| removed | -4.353 KiB | 100.0% → 0.0% | 4.35 KiB → 0 B |   6 → 0 | `internal/profile.Parse` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |

##### `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`)

|  Change |      Delta |             % |           Size | Objects | Caller                   | Location                                                                                             |
| ------: | ---------: | ------------: | -------------: | ------: | ------------------------ | ---------------------------------------------------------------------------------------------------- |
| removed | -4.158 KiB | 100.0% → 0.0% | 4.16 KiB → 0 B |  13 → 0 | `internal/profile.Parse` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |

##### `compress/flate.(*huffmanDecoder).init` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/inflate.go:116`)

|  Change |      Delta |             % |           Size | Objects | Caller                                       | Location                                                                                           |
| ------: | ---------: | ------------: | -------------: | ------: | -------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| removed | -4.031 KiB | 100.0% → 0.0% | 4.03 KiB → 0 B |  64 → 0 | `compress/flate.(*decompressor).readHuffman` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/inflate.go:367` |

##### `internal/profile.init.func19` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:335`)

| Change |      Delta |      % |                Size |   Objects | Caller                           | Location                                                                                           |
| -----: | ---------: | -----: | ------------------: | --------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| -50.0% | -4.011 KiB | 100.0% | 8.02 KiB → 4.01 KiB | 342 → 171 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `slices.Grow[go.shape.[]uint64,go.shape.uint64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

| Change |      Delta |      % |                Size |   Objects | Caller                           | Location                                                                                           |
| -----: | ---------: | -----: | ------------------: | --------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| -12.2% | -3.977 KiB | 100.0% | 32.5 KiB → 28.5 KiB | 270 → 197 | `internal/profile.decodeUint64s` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:320` |

##### `runtime/pprof.(*profileBuilder).stringIndex` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:133`)

| Change |      Delta |      % |                Size | Objects | Caller                                         | Location                                                                                        |
| -----: | ---------: | -----: | ------------------: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| -14.1% | -2.611 KiB | 100.0% | 18.5 KiB → 15.9 KiB |  6 → 19 | `runtime/pprof.(*profileBuilder).emitLocation` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589` |

##### `internal/profile.(*Profile).postDecode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`)

| Change |     Delta |      % |              Size |       Objects | Caller                               | Location                                                                                             |
| -----: | --------: | -----: | ----------------: | ------------: | ------------------------------------ | ---------------------------------------------------------------------------------------------------- |
|  -1.2% | -2.52 KiB | 100.0% | 211 KiB → 209 KiB | 2,395 → 1,980 | `internal/profile.parseUncompressed` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |

##### `internal/profile.init.func4` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159`)

| Change | Delta |      % |                Size |  Objects | Caller                           | Location                                                                                           |
| -----: | ----: | -----: | ------------------: | -------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
|  -1.2% | -97 B | 100.0% | 8.16 KiB → 8.06 KiB | 80 → 129 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

### Total size

Every value includes callees.

#### Regressions

Functions with the largest increase in bytes allocated within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

##### Standard library

|  Change |        Delta |             % |                Size |           Objects | Function                                             | Location                                                                                           |
| ------: | -----------: | ------------: | ------------------: | ----------------: | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
|   +7.0% | +130.407 KiB |   3.1% → 3.3% | 1.83 MiB → 1.95 MiB |     6,013 → 4,566 | `net/http.(*conn).serve`                             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897`       |
|   +8.4% | +116.339 KiB |   2.3% → 2.5% | 1.36 MiB → 1.47 MiB |     1,036 → 1,134 | `runtime/pprof.(*Profile).WriteTo`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:403`    |
|   +8.4% | +116.339 KiB |   2.3% → 2.5% | 1.36 MiB → 1.47 MiB |     1,036 → 1,134 | `runtime/pprof.writeHeap`                            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:621`    |
|   +8.4% | +116.339 KiB |   2.3% → 2.5% | 1.36 MiB → 1.47 MiB |     1,036 → 1,134 | `runtime/pprof.writeHeapInternal`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`    |
|   +8.5% | +116.339 KiB |   2.2% → 2.4% | 1.34 MiB → 1.45 MiB |     1,035 → 1,133 | `runtime/pprof.writeHeapProto`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`  |
|   +5.9% | +110.121 KiB |   3.0% → 3.2% | 1.82 MiB → 1.93 MiB |     6,008 → 4,540 | `net/http.(*ServeMux).ServeHTTP`                     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814`       |
|   +5.9% | +110.121 KiB |   3.0% → 3.2% | 1.82 MiB → 1.93 MiB |     6,008 → 4,540 | `net/http.HandlerFunc.ServeHTTP`                     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`       |
|   +5.9% | +110.121 KiB |   3.0% → 3.2% | 1.82 MiB → 1.93 MiB |     6,008 → 4,540 | `net/http.serverHandler.ServeHTTP`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302`       |
|   +5.9% | +110.121 KiB |   3.0% → 3.2% | 1.82 MiB → 1.93 MiB |     6,008 → 4,540 | `net/http/pprof.Index`                               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394`   |
|   +5.9% | +110.121 KiB |   3.0% → 3.2% | 1.82 MiB → 1.93 MiB |     6,008 → 4,540 | `net/http/pprof.collectProfile`                      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`   |
|   +5.9% | +110.121 KiB |   3.0% → 3.2% | 1.82 MiB → 1.93 MiB |     6,008 → 4,540 | `net/http/pprof.handler.ServeHTTP`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251`   |
|   +5.9% | +110.121 KiB |   3.0% → 3.2% | 1.82 MiB → 1.93 MiB |     6,008 → 4,540 | `net/http/pprof.handler.serveDeltaProfile`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276`   |
|  +48.1% |  +81.614 KiB |   0.3% → 0.4% |   170 KiB → 251 KiB |         959 → 988 | `runtime/pprof.(*profileBuilder).appendLocsForStack` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:406`    |
|   +0.9% |  +72.141 KiB | 13.5% → 13.7% | 8.06 MiB → 8.13 MiB | 528,386 → 533,002 | `reflect.(*MapIter).Value`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`            |
|  +50.3% |   +49.53 KiB |          0.2% |  98.4 KiB → 148 KiB |         761 → 734 | `runtime/pprof.allFrames`                            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:209`    |
|  +45.0% |  +32.083 KiB |   0.1% → 0.2% |  71.3 KiB → 103 KiB |         198 → 254 | `runtime/pprof.(*profileBuilder).emitLocation`       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589`    |
| +170.2% |  +29.838 KiB |  <0.1% → 0.1% | 17.5 KiB → 47.4 KiB |             2 → 6 | `runtime/pprof.(*profileBuilder).build`              | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:348`    |
| +301.1% |  +27.854 KiB |  <0.1% → 0.1% | 9.25 KiB → 37.1 KiB |             1 → 5 | `compress/flate.(*Writer).Close`                     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:728` |
| +301.1% |  +27.854 KiB |  <0.1% → 0.1% | 9.25 KiB → 37.1 KiB |             1 → 5 | `compress/flate.(*compressor).close`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:629` |
| +301.1% |  +27.854 KiB |  <0.1% → 0.1% | 9.25 KiB → 37.1 KiB |             1 → 5 | `compress/flate.(*compressor).encSpeed`              | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:334` |

#### Improvements

Functions with the largest decrease in bytes allocated within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |        Delta |             % |                Size |               Objects | Function                                       | Location                                                                                             |
| ------: | -----------: | ------------: | ------------------: | --------------------: | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
|   -0.7% | -437.779 KiB | 96.9% → 96.7% |   58 MiB → 57.5 MiB | 1,121,546 → 1,117,421 | `main.(*cache).compact`                        | `./main.go:35`                                                                                       |
|   -0.7% | -437.779 KiB | 96.9% → 96.7% |   58 MiB → 57.5 MiB | 1,121,546 → 1,117,421 | `main.main`                                    | `./main.go:66`                                                                                       |
|   -0.7% | -437.779 KiB | 96.9% → 96.7% |   58 MiB → 57.5 MiB | 1,121,546 → 1,117,421 | `runtime.main`                                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`             |
|   -0.7% |  -432.84 KiB | 96.9% → 96.7% |   58 MiB → 57.5 MiB | 1,121,544 → 1,117,421 | `encoding/json.Marshal`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`     |
|   -1.0% | -428.114 KiB | 66.6% → 66.2% | 39.8 MiB → 39.4 MiB | 1,121,501 → 1,117,381 | `encoding/json.(*encodeState).marshal`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333`     |
|   -1.0% | -428.114 KiB | 66.6% → 66.2% | 39.8 MiB → 39.4 MiB | 1,121,501 → 1,117,381 | `encoding/json.(*encodeState).reflectValue`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366`     |
|   -1.0% | -428.114 KiB | 66.6% → 66.2% | 39.8 MiB → 39.4 MiB | 1,121,501 → 1,117,381 | `encoding/json.mapEncoder.encode`              | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`     |
|   -1.0% | -424.106 KiB | 66.6% → 66.2% | 39.8 MiB → 39.4 MiB | 1,121,194 → 1,117,330 | `encoding/json.interfaceEncoder`               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695`     |
|   -1.0% | -420.098 KiB | 66.5% → 66.2% | 39.8 MiB → 39.4 MiB | 1,120,614 → 1,117,007 | `encoding/json.arrayEncoder.encode`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883`     |
|   -1.0% | -420.098 KiB | 66.5% → 66.2% | 39.8 MiB → 39.4 MiB | 1,120,614 → 1,117,007 | `encoding/json.sliceEncoder.encode`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843`     |
|   -0.8% |  -68.132 KiB | 13.8% → 13.7% | 8.25 MiB → 8.18 MiB |     540,699 → 536,337 | `reflect.(*MapIter).Key`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`              |
|  -35.2% |  -27.431 KiB |          0.1% |   78 KiB → 50.5 KiB |           1,449 → 422 | `internal/profile.init.func2`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`  |
| removed |  -24.093 KiB |  <0.1% → 0.0% |      24.1 KiB → 0 B |               771 → 0 | `internal/profile.decodeInt64s`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286`   |
| removed |  -24.093 KiB |  <0.1% → 0.0% |      24.1 KiB → 0 B |               771 → 0 | `internal/profile.init.func18`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:333`  |
| removed |  -24.093 KiB |  <0.1% → 0.0% |      24.1 KiB → 0 B |               771 → 0 | `slices.Grow[go.shape.[]int64,go.shape.int64]` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`            |
|   -6.5% |  -22.105 KiB |   0.6% → 0.5% |   342 KiB → 320 KiB |         4,879 → 3,391 | `internal/profile.parseUncompressed`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |
|  -12.2% |  -15.426 KiB |          0.2% |   126 KiB → 111 KiB |         2,471 → 1,411 | `internal/profile.decodeMessage`               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255`   |
|  -12.2% |  -15.426 KiB |          0.2% |   126 KiB → 111 KiB |         2,471 → 1,411 | `internal/profile.unmarshal`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:166`   |
|  -50.1% |  -12.129 KiB |         <0.1% | 24.2 KiB → 12.1 KiB |             764 → 300 | `internal/profile.init.func4`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159`  |
|  -75.0% |  -12.035 KiB |         <0.1% |   16 KiB → 4.01 KiB |             684 → 171 | `internal/profile.init.func36`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`  |

##### Standard library

|  Change |        Delta |             % |                Size |               Objects | Function                                       | Location                                                                                             |
| ------: | -----------: | ------------: | ------------------: | --------------------: | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
|   -0.7% | -437.779 KiB | 96.9% → 96.7% |   58 MiB → 57.5 MiB | 1,121,546 → 1,117,421 | `runtime.main`                                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`             |
|   -0.7% |  -432.84 KiB | 96.9% → 96.7% |   58 MiB → 57.5 MiB | 1,121,544 → 1,117,421 | `encoding/json.Marshal`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`     |
|   -1.0% | -428.114 KiB | 66.6% → 66.2% | 39.8 MiB → 39.4 MiB | 1,121,501 → 1,117,381 | `encoding/json.(*encodeState).marshal`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333`     |
|   -1.0% | -428.114 KiB | 66.6% → 66.2% | 39.8 MiB → 39.4 MiB | 1,121,501 → 1,117,381 | `encoding/json.(*encodeState).reflectValue`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366`     |
|   -1.0% | -428.114 KiB | 66.6% → 66.2% | 39.8 MiB → 39.4 MiB | 1,121,501 → 1,117,381 | `encoding/json.mapEncoder.encode`              | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`     |
|   -1.0% | -424.106 KiB | 66.6% → 66.2% | 39.8 MiB → 39.4 MiB | 1,121,194 → 1,117,330 | `encoding/json.interfaceEncoder`               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695`     |
|   -1.0% | -420.098 KiB | 66.5% → 66.2% | 39.8 MiB → 39.4 MiB | 1,120,614 → 1,117,007 | `encoding/json.arrayEncoder.encode`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883`     |
|   -1.0% | -420.098 KiB | 66.5% → 66.2% | 39.8 MiB → 39.4 MiB | 1,120,614 → 1,117,007 | `encoding/json.sliceEncoder.encode`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843`     |
|   -0.8% |  -68.132 KiB | 13.8% → 13.7% | 8.25 MiB → 8.18 MiB |     540,699 → 536,337 | `reflect.(*MapIter).Key`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`              |
|  -35.2% |  -27.431 KiB |          0.1% |   78 KiB → 50.5 KiB |           1,449 → 422 | `internal/profile.init.func2`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`  |
| removed |  -24.093 KiB |  <0.1% → 0.0% |      24.1 KiB → 0 B |               771 → 0 | `internal/profile.decodeInt64s`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286`   |
| removed |  -24.093 KiB |  <0.1% → 0.0% |      24.1 KiB → 0 B |               771 → 0 | `internal/profile.init.func18`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:333`  |
| removed |  -24.093 KiB |  <0.1% → 0.0% |      24.1 KiB → 0 B |               771 → 0 | `slices.Grow[go.shape.[]int64,go.shape.int64]` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`            |
|   -6.5% |  -22.105 KiB |   0.6% → 0.5% |   342 KiB → 320 KiB |         4,879 → 3,391 | `internal/profile.parseUncompressed`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |
|  -12.2% |  -15.426 KiB |          0.2% |   126 KiB → 111 KiB |         2,471 → 1,411 | `internal/profile.decodeMessage`               | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255`   |
|  -12.2% |  -15.426 KiB |          0.2% |   126 KiB → 111 KiB |         2,471 → 1,411 | `internal/profile.unmarshal`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:166`   |
|  -50.1% |  -12.129 KiB |         <0.1% | 24.2 KiB → 12.1 KiB |             764 → 300 | `internal/profile.init.func4`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159`  |
|  -75.0% |  -12.035 KiB |         <0.1% |   16 KiB → 4.01 KiB |             684 → 171 | `internal/profile.init.func36`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`  |
| removed |   -8.125 KiB |  <0.1% → 0.0% |      8.13 KiB → 0 B |                64 → 0 | `net.newFD`                                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:26`               |
| removed |   -6.327 KiB |  <0.1% → 0.0% |      6.33 KiB → 0 B |                 1 → 0 | `runtime/pprof.(*protobuf).int64s`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:72`    |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runtime/pprof.(*Profile).WriteTo` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:403`)

| Change |        Delta |      % |                Size |       Objects | Caller                          | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | ------------: | ------------------------------- | ------------------------------------------------------------------------------------------------ |
|  +8.4% | +116.339 KiB | 100.0% | 1.36 MiB → 1.47 MiB | 1,036 → 1,134 | `net/http/pprof.collectProfile` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340` |

##### `runtime/pprof.writeHeap` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:621`)

| Change |        Delta |      % |                Size |       Objects | Caller                             | Location                                                                                        |
| -----: | -----------: | -----: | ------------------: | ------------: | ---------------------------------- | ----------------------------------------------------------------------------------------------- |
|  +8.4% | +116.339 KiB | 100.0% | 1.36 MiB → 1.47 MiB | 1,036 → 1,134 | `runtime/pprof.(*Profile).WriteTo` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:403` |

##### `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`)

| Change |        Delta |      % |                Size |       Objects | Caller                    | Location                                                                                        |
| -----: | -----------: | -----: | ------------------: | ------------: | ------------------------- | ----------------------------------------------------------------------------------------------- |
|  +8.4% | +116.339 KiB | 100.0% | 1.36 MiB → 1.47 MiB | 1,036 → 1,134 | `runtime/pprof.writeHeap` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:621` |

##### `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`)

| Change |        Delta |      % |                Size |       Objects | Caller                            | Location                                                                                        |
| -----: | -----------: | -----: | ------------------: | ------------: | --------------------------------- | ----------------------------------------------------------------------------------------------- |
|  +8.5% | +116.339 KiB | 100.0% | 1.34 MiB → 1.45 MiB | 1,035 → 1,133 | `runtime/pprof.writeHeapInternal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631` |

##### `net/http.(*ServeMux).ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814`)

| Change |        Delta |      % |                Size |       Objects | Caller                             | Location                                                                                     |
| -----: | -----------: | -----: | ------------------: | ------------: | ---------------------------------- | -------------------------------------------------------------------------------------------- |
|  +5.9% | +110.121 KiB | 100.0% | 1.82 MiB → 1.93 MiB | 6,008 → 4,540 | `net/http.serverHandler.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302` |

##### `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`)

| Change |        Delta |      % |                Size |       Objects | Caller                           | Location                                                                                     |
| -----: | -----------: | -----: | ------------------: | ------------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
|  +5.9% | +110.121 KiB | 100.0% | 1.82 MiB → 1.93 MiB | 6,008 → 4,540 | `net/http.(*ServeMux).ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814` |

##### `net/http.serverHandler.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302`)

| Change |        Delta |      % |                Size |       Objects | Caller                   | Location                                                                                     |
| -----: | -----------: | -----: | ------------------: | ------------: | ------------------------ | -------------------------------------------------------------------------------------------- |
|  +5.9% | +110.121 KiB | 100.0% | 1.82 MiB → 1.93 MiB | 6,008 → 4,540 | `net/http.(*conn).serve` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897` |

##### `net/http/pprof.Index` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394`)

| Change |        Delta |      % |                Size |       Objects | Caller                           | Location                                                                                     |
| -----: | -----------: | -----: | ------------------: | ------------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
|  +5.9% | +110.121 KiB | 100.0% | 1.82 MiB → 1.93 MiB | 6,008 → 4,540 | `net/http.HandlerFunc.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285` |

##### `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`)

| Change |        Delta |      % |                Size |       Objects | Caller                                     | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | ------------: | ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
|  +5.9% | +110.121 KiB | 100.0% | 1.82 MiB → 1.93 MiB | 6,008 → 4,540 | `net/http/pprof.handler.serveDeltaProfile` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276` |

##### `net/http/pprof.handler.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251`)

| Change |        Delta |      % |                Size |       Objects | Caller                 | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | ------------: | ---------------------- | ------------------------------------------------------------------------------------------------ |
|  +5.9% | +110.121 KiB | 100.0% | 1.82 MiB → 1.93 MiB | 6,008 → 4,540 | `net/http/pprof.Index` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394` |

##### `net/http/pprof.handler.serveDeltaProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276`)

| Change |        Delta |      % |                Size |       Objects | Caller                             | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | ------------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
|  +5.9% | +110.121 KiB | 100.0% | 1.82 MiB → 1.93 MiB | 6,008 → 4,540 | `net/http/pprof.handler.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251` |

##### `runtime/pprof.(*profileBuilder).appendLocsForStack` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:406`)

| Change |       Delta |      % |              Size |   Objects | Caller                         | Location                                                                                          |
| -----: | ----------: | -----: | ----------------: | --------: | ------------------------------ | ------------------------------------------------------------------------------------------------- |
| +48.1% | +81.614 KiB | 100.0% | 170 KiB → 251 KiB | 959 → 988 | `runtime/pprof.writeHeapProto` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16` |

##### `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`)

| Change |       Delta |      % |                Size |           Objects | Caller                            | Location                                                                                         |
| -----: | ----------: | -----: | ------------------: | ----------------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
|  +0.9% | +72.141 KiB | 100.0% | 8.06 MiB → 8.13 MiB | 528,386 → 533,002 | `encoding/json.mapEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |

##### `runtime/pprof.allFrames` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:209`)

| Change |      Delta |      % |               Size |   Objects | Caller                                               | Location                                                                                        |
| -----: | ---------: | -----: | -----------------: | --------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| +50.3% | +49.53 KiB | 100.0% | 98.4 KiB → 148 KiB | 761 → 734 | `runtime/pprof.(*profileBuilder).appendLocsForStack` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:406` |

##### `runtime/pprof.(*profileBuilder).emitLocation` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589`)

| Change |       Delta |      % |               Size |   Objects | Caller                                               | Location                                                                                        |
| -----: | ----------: | -----: | -----------------: | --------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| +45.0% | +32.083 KiB | 100.0% | 71.3 KiB → 103 KiB | 198 → 254 | `runtime/pprof.(*profileBuilder).appendLocsForStack` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:406` |

##### `runtime/pprof.(*profileBuilder).build` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:348`)

|  Change |       Delta |      % |                Size | Objects | Caller                         | Location                                                                                          |
| ------: | ----------: | -----: | ------------------: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------- |
| +170.2% | +29.838 KiB | 100.0% | 17.5 KiB → 47.4 KiB |   2 → 6 | `runtime/pprof.writeHeapProto` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16` |

##### `compress/flate.(*Writer).Close` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:728`)

|  Change |       Delta |      % |                Size | Objects | Caller                          | Location                                                                                       |
| ------: | ----------: | -----: | ------------------: | ------: | ------------------------------- | ---------------------------------------------------------------------------------------------- |
| +301.1% | +27.854 KiB | 100.0% | 9.25 KiB → 37.1 KiB |   1 → 5 | `compress/gzip.(*Writer).Close` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gzip.go:228` |

##### `compress/flate.(*compressor).close` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:629`)

|  Change |       Delta |      % |                Size | Objects | Caller                           | Location                                                                                           |
| ------: | ----------: | -----: | ------------------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| +301.1% | +27.854 KiB | 100.0% | 9.25 KiB → 37.1 KiB |   1 → 5 | `compress/flate.(*Writer).Close` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:728` |

##### `compress/flate.(*compressor).encSpeed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:334`)

|  Change |       Delta |      % |                Size | Objects | Caller                               | Location                                                                                           |
| ------: | ----------: | -----: | ------------------: | ------: | ------------------------------------ | -------------------------------------------------------------------------------------------------- |
| +301.1% | +27.854 KiB | 100.0% | 9.25 KiB → 37.1 KiB |   1 → 5 | `compress/flate.(*compressor).close` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:629` |

##### `main.(*cache).compact` (`./main.go:35`)

| Change |        Delta |      % |              Size |               Objects | Caller      | Location       |
| -----: | -----------: | -----: | ----------------: | --------------------: | ----------- | -------------- |
|  -0.7% | -437.779 KiB | 100.0% | 58 MiB → 57.5 MiB | 1,121,546 → 1,117,421 | `main.main` | `./main.go:66` |

##### `main.main` (`./main.go:66`)

| Change |        Delta |      % |              Size |               Objects | Caller         | Location                                                                                 |
| -----: | -----------: | -----: | ----------------: | --------------------: | -------------- | ---------------------------------------------------------------------------------------- |
|  -0.7% | -437.779 KiB | 100.0% | 58 MiB → 57.5 MiB | 1,121,546 → 1,117,421 | `runtime.main` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149` |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

| Change |       Delta |      % |              Size |               Objects | Caller                  | Location       |
| -----: | ----------: | -----: | ----------------: | --------------------: | ----------------------- | -------------- |
|  -0.7% | -432.84 KiB | 100.0% | 58 MiB → 57.5 MiB | 1,121,544 → 1,117,421 | `main.(*cache).compact` | `./main.go:35` |

##### `encoding/json.(*encodeState).marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333`)

| Change |        Delta |      % |                Size |               Objects | Caller                  | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | --------------------: | ----------------------- | ------------------------------------------------------------------------------------------------ |
|  -1.0% | -428.114 KiB | 100.0% | 39.8 MiB → 39.4 MiB | 1,121,501 → 1,117,381 | `encoding/json.Marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205` |

##### `encoding/json.(*encodeState).reflectValue` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366`)

| Change |        Delta |      % |                Size |               Objects | Caller                                 | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | --------------------: | -------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -1.0% | -428.114 KiB | 100.0% | 39.8 MiB → 39.4 MiB | 1,121,501 → 1,117,381 | `encoding/json.(*encodeState).marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333` |
|  -1.0% | -424.106 KiB | 100.0% | 39.8 MiB → 39.4 MiB | 1,121,194 → 1,117,330 | `encoding/json.interfaceEncoder`       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |

##### `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`)

| Change |        Delta |      % |                Size |               Objects | Caller                                      | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | --------------------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -1.0% | -428.114 KiB | 100.0% | 39.8 MiB → 39.4 MiB | 1,121,501 → 1,117,381 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `encoding/json.interfaceEncoder` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695`)

| Change |        Delta |      % |                Size |               Objects | Caller                              | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | --------------------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -1.0% | -424.106 KiB | 100.0% | 39.8 MiB → 39.4 MiB | 1,121,194 → 1,117,330 | `encoding/json.mapEncoder.encode`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |
|  -1.0% | -420.098 KiB |  99.9% | 39.8 MiB → 39.4 MiB | 1,120,614 → 1,117,007 | `encoding/json.arrayEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883` |

##### `encoding/json.arrayEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883`)

| Change |        Delta |      % |                Size |               Objects | Caller                              | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | --------------------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -1.0% | -420.098 KiB | 100.0% | 39.8 MiB → 39.4 MiB | 1,120,614 → 1,117,007 | `encoding/json.sliceEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843` |

##### `encoding/json.sliceEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843`)

| Change |        Delta |      % |                Size |               Objects | Caller                                      | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | --------------------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -1.0% | -420.098 KiB | 100.0% | 39.8 MiB → 39.4 MiB | 1,120,614 → 1,117,007 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`)

| Change |       Delta |      % |                Size |           Objects | Caller                            | Location                                                                                         |
| -----: | ----------: | -----: | ------------------: | ----------------: | --------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -0.8% | -68.132 KiB | 100.0% | 8.25 MiB → 8.18 MiB | 540,699 → 536,337 | `encoding/json.mapEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |

##### `internal/profile.init.func2` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`)

| Change |       Delta |      % |              Size |     Objects | Caller                           | Location                                                                                           |
| -----: | ----------: | -----: | ----------------: | ----------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| -35.2% | -27.431 KiB | 100.0% | 78 KiB → 50.5 KiB | 1,449 → 422 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `internal/profile.decodeInt64s` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286`)

|  Change |       Delta |             % |           Size | Objects | Caller                         | Location                                                                                            |
| ------: | ----------: | ------------: | -------------: | ------: | ------------------------------ | --------------------------------------------------------------------------------------------------- |
| removed | -24.093 KiB | 100.0% → 0.0% | 24.1 KiB → 0 B | 771 → 0 | `internal/profile.init.func18` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:333` |

##### `internal/profile.init.func18` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:333`)

|  Change |       Delta |             % |           Size | Objects | Caller                           | Location                                                                                           |
| ------: | ----------: | ------------: | -------------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| removed | -24.093 KiB | 100.0% → 0.0% | 24.1 KiB → 0 B | 771 → 0 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `slices.Grow[go.shape.[]int64,go.shape.int64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

|  Change |       Delta |             % |           Size | Objects | Caller                          | Location                                                                                           |
| ------: | ----------: | ------------: | -------------: | ------: | ------------------------------- | -------------------------------------------------------------------------------------------------- |
| removed | -24.093 KiB | 100.0% → 0.0% | 24.1 KiB → 0 B | 771 → 0 | `internal/profile.decodeInt64s` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286` |

##### `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`)

| Change |       Delta |      % |              Size |       Objects | Caller                   | Location                                                                                             |
| -----: | ----------: | -----: | ----------------: | ------------: | ------------------------ | ---------------------------------------------------------------------------------------------------- |
|  -6.5% | -22.105 KiB | 100.0% | 342 KiB → 320 KiB | 4,879 → 3,391 | `internal/profile.Parse` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |

##### `internal/profile.decodeMessage` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255`)

| Change |       Delta |             % |                Size |       Objects | Caller                        | Location                                                                                            |
| -----: | ----------: | ------------: | ------------------: | ------------: | ----------------------------- | --------------------------------------------------------------------------------------------------- |
| -49.7% | -32.083 KiB | 51.1% → 29.3% | 64.6 KiB → 32.5 KiB |   1,383 → 368 | `internal/profile.init.func2` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145` |
| -12.2% | -15.426 KiB |        100.0% |   126 KiB → 111 KiB | 2,471 → 1,411 | `internal/profile.unmarshal`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:166`  |
| -75.0% | -12.035 KiB |  12.7% → 3.6% |   16 KiB → 4.01 KiB |     684 → 171 | `internal/profile.init.func4` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159` |

##### `internal/profile.unmarshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:166`)

| Change |       Delta |      % |              Size |       Objects | Caller                               | Location                                                                                             |
| -----: | ----------: | -----: | ----------------: | ------------: | ------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| -12.2% | -15.426 KiB | 100.0% | 126 KiB → 111 KiB | 2,471 → 1,411 | `internal/profile.parseUncompressed` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |

##### `internal/profile.init.func4` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159`)

| Change |       Delta |      % |                Size |   Objects | Caller                           | Location                                                                                           |
| -----: | ----------: | -----: | ------------------: | --------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| -50.1% | -12.129 KiB | 100.0% | 24.2 KiB → 12.1 KiB | 764 → 300 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `internal/profile.init.func36` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`)

| Change |       Delta |      % |              Size |   Objects | Caller                           | Location                                                                                           |
| -----: | ----------: | -----: | ----------------: | --------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| -75.0% | -12.035 KiB | 100.0% | 16 KiB → 4.01 KiB | 684 → 171 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `net.newFD` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:26`)

|  Change |      Delta |            % |           Size | Objects | Caller                | Location                                                                                  |
| ------: | ---------: | -----------: | -------------: | ------: | --------------------- | ----------------------------------------------------------------------------------------- |
| removed | -4.062 KiB | 50.0% → 0.0% | 4.06 KiB → 0 B |  32 → 0 | `net.(*netFD).accept` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:149`   |
| removed | -4.062 KiB | 50.0% → 0.0% | 4.06 KiB → 0 B |  32 → 0 | `net.socket`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/sock_posix.go:18` |

##### `runtime/pprof.(*protobuf).int64s` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:72`)

|  Change |      Delta |             % |           Size | Objects | Caller                                     | Location                                                                                        |
| ------: | ---------: | ------------: | -------------: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| removed | -6.327 KiB | 100.0% → 0.0% | 6.33 KiB → 0 B |   1 → 0 | `runtime/pprof.(*profileBuilder).pbSample` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:160` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `net/http.(*conn).serve` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897`)

|  Change |        Delta |             % |                Size |       Objects | Callee                             | Location                                                                                     |
| ------: | -----------: | ------------: | ------------------: | ------------: | ---------------------------------- | -------------------------------------------------------------------------------------------- |
|   +5.9% | +110.121 KiB | 99.5% → 98.5% | 1.82 MiB → 1.93 MiB | 6,008 → 4,540 | `net/http.serverHandler.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302` |
| +367.7% |  +18.685 KiB |   0.3% → 1.2% | 5.08 KiB → 23.8 KiB |        2 → 25 | `net/http.(*conn).readRequest`     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:976`  |
|     new |   +6.327 KiB |   0.0% → 0.3% |      0 B → 6.33 KiB |         0 → 1 | `net/http.newBufioReader`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:857`  |
| removed |   -4.726 KiB |   0.3% → 0.0% |      4.73 KiB → 0 B |         3 → 0 | `net/http.newBufioWriterSize`      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:873`  |

##### `runtime/pprof.(*Profile).WriteTo` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:403`)

| Change |        Delta |      % |                Size |       Objects | Callee                    | Location                                                                                        |
| -----: | -----------: | -----: | ------------------: | ------------: | ------------------------- | ----------------------------------------------------------------------------------------------- |
|  +8.4% | +116.339 KiB | 100.0% | 1.36 MiB → 1.47 MiB | 1,036 → 1,134 | `runtime/pprof.writeHeap` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:621` |

##### `runtime/pprof.writeHeap` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:621`)

| Change |        Delta |      % |                Size |       Objects | Callee                            | Location                                                                                        |
| -----: | -----------: | -----: | ------------------: | ------------: | --------------------------------- | ----------------------------------------------------------------------------------------------- |
|  +8.4% | +116.339 KiB | 100.0% | 1.36 MiB → 1.47 MiB | 1,036 → 1,134 | `runtime/pprof.writeHeapInternal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631` |

##### `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`)

| Change |        Delta |             % |                Size |       Objects | Callee                         | Location                                                                                          |
| -----: | -----------: | ------------: | ------------------: | ------------: | ------------------------------ | ------------------------------------------------------------------------------------------------- |
|  +8.5% | +116.339 KiB | 98.7% → 98.8% | 1.34 MiB → 1.45 MiB | 1,035 → 1,133 | `runtime/pprof.writeHeapProto` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16` |

##### `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`)

|  Change |       Delta |             % |                Size |   Objects | Callee                                               | Location                                                                                        |
| ------: | ----------: | ------------: | ------------------: | --------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
|  +48.1% | +81.614 KiB | 12.4% → 16.9% |   170 KiB → 251 KiB | 959 → 988 | `runtime/pprof.(*profileBuilder).appendLocsForStack` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:406` |
| +170.2% | +29.838 KiB |   1.3% → 3.2% | 17.5 KiB → 47.4 KiB |     2 → 6 | `runtime/pprof.(*profileBuilder).build`              | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:348` |
|   +0.1% |      +876 B | 86.0% → 79.4% |            1.15 MiB |        10 | `runtime/pprof.(*profileBuilder).pbSample`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:160` |

##### `net/http.(*ServeMux).ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814`)

| Change |        Delta |      % |                Size |       Objects | Callee                           | Location                                                                                     |
| -----: | -----------: | -----: | ------------------: | ------------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
|  +5.9% | +110.121 KiB | 100.0% | 1.82 MiB → 1.93 MiB | 6,008 → 4,540 | `net/http.HandlerFunc.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285` |

##### `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`)

| Change |        Delta |      % |                Size |       Objects | Callee                 | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | ------------: | ---------------------- | ------------------------------------------------------------------------------------------------ |
|  +5.9% | +110.121 KiB | 100.0% | 1.82 MiB → 1.93 MiB | 6,008 → 4,540 | `net/http/pprof.Index` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394` |

##### `net/http.serverHandler.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302`)

| Change |        Delta |      % |                Size |       Objects | Callee                           | Location                                                                                     |
| -----: | -----------: | -----: | ------------------: | ------------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
|  +5.9% | +110.121 KiB | 100.0% | 1.82 MiB → 1.93 MiB | 6,008 → 4,540 | `net/http.(*ServeMux).ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814` |

##### `net/http/pprof.Index` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394`)

| Change |        Delta |      % |                Size |       Objects | Callee                             | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | ------------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
|  +5.9% | +110.121 KiB | 100.0% | 1.82 MiB → 1.93 MiB | 6,008 → 4,540 | `net/http/pprof.handler.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251` |

##### `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`)

| Change |        Delta |             % |                Size |       Objects | Callee                             | Location                                                                                             |
| -----: | -----------: | ------------: | ------------------: | ------------: | ---------------------------------- | ---------------------------------------------------------------------------------------------------- |
|  +8.4% | +116.339 KiB | 74.6% → 76.3% | 1.36 MiB → 1.47 MiB | 1,036 → 1,134 | `runtime/pprof.(*Profile).WriteTo` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:403`      |
|  -1.3% |   -6.218 KiB | 25.4% → 23.7% |   473 KiB → 466 KiB | 4,972 → 3,406 | `internal/profile.Parse`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |

##### `net/http/pprof.handler.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251`)

| Change |        Delta |      % |                Size |       Objects | Callee                                     | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | ------------: | ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
|  +5.9% | +110.121 KiB | 100.0% | 1.82 MiB → 1.93 MiB | 6,008 → 4,540 | `net/http/pprof.handler.serveDeltaProfile` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276` |

##### `net/http/pprof.handler.serveDeltaProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:276`)

| Change |        Delta |      % |                Size |       Objects | Callee                          | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | ------------: | ------------------------------- | ------------------------------------------------------------------------------------------------ |
|  +5.9% | +110.121 KiB | 100.0% | 1.82 MiB → 1.93 MiB | 6,008 → 4,540 | `net/http/pprof.collectProfile` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340` |

##### `runtime/pprof.(*profileBuilder).appendLocsForStack` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:406`)

| Change |       Delta |             % |               Size |   Objects | Callee                                         | Location                                                                                        |
| -----: | ----------: | ------------: | -----------------: | --------: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| +50.3% |  +49.53 KiB | 58.0% → 58.9% | 98.4 KiB → 148 KiB | 761 → 734 | `runtime/pprof.allFrames`                      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:209` |
| +45.0% | +32.083 KiB | 42.0% → 41.1% | 71.3 KiB → 103 KiB | 198 → 254 | `runtime/pprof.(*profileBuilder).emitLocation` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589` |

##### `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`)

| Change |       Delta |      % |                Size |           Objects | Callee            | Location                                                                                   |
| -----: | ----------: | -----: | ------------------: | ----------------: | ----------------- | ------------------------------------------------------------------------------------------ |
|  +0.9% | +72.141 KiB | 100.0% | 8.06 MiB → 8.13 MiB | 528,386 → 533,002 | `reflect.copyVal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881` |

##### `runtime/pprof.(*profileBuilder).emitLocation` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589`)

| Change |       Delta |             % |                Size | Objects | Callee                                        | Location                                                                                        |
| -----: | ----------: | ------------: | ------------------: | ------: | --------------------------------------------- | ----------------------------------------------------------------------------------------------- |
|    new | +12.012 KiB |  0.0% → 11.6% |        0 B → 12 KiB |   0 → 2 | `runtime/pprof.(*profileBuilder).pbLine`      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:181` |
| -14.1% |  -2.611 KiB | 26.0% → 15.4% | 18.5 KiB → 15.9 KiB |  6 → 19 | `runtime/pprof.(*profileBuilder).stringIndex` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:133` |

##### `runtime/pprof.(*profileBuilder).build` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:348`)

|  Change |       Delta |             % |                Size | Objects | Callee                              | Location                                                                                          |
| ------: | ----------: | ------------: | ------------------: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------- |
| +301.1% | +27.854 KiB | 52.8% → 78.3% | 9.25 KiB → 37.1 KiB |   1 → 5 | `compress/gzip.(*Writer).Close`     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gzip.go:228`    |
|  +24.0% |  +1.984 KiB | 47.2% → 21.7% | 8.28 KiB → 10.3 KiB |       1 | `runtime/pprof.(*protobuf).strings` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:97` |

##### `compress/flate.(*Writer).Close` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:728`)

|  Change |       Delta |      % |                Size | Objects | Callee                               | Location                                                                                           |
| ------: | ----------: | -----: | ------------------: | ------: | ------------------------------------ | -------------------------------------------------------------------------------------------------- |
| +301.1% | +27.854 KiB | 100.0% | 9.25 KiB → 37.1 KiB |   1 → 5 | `compress/flate.(*compressor).close` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:629` |

##### `compress/flate.(*compressor).close` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:629`)

|  Change |       Delta |      % |                Size | Objects | Callee                                  | Location                                                                                           |
| ------: | ----------: | -----: | ------------------: | ------: | --------------------------------------- | -------------------------------------------------------------------------------------------------- |
| +301.1% | +27.854 KiB | 100.0% | 9.25 KiB → 37.1 KiB |   1 → 5 | `compress/flate.(*compressor).encSpeed` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:334` |

##### `compress/flate.(*compressor).encSpeed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:334`)

|  Change |       Delta |      % |                Size | Objects | Callee                                                 | Location                                                                                                      |
| ------: | ----------: | -----: | ------------------: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| +301.1% | +27.854 KiB | 100.0% | 9.25 KiB → 37.1 KiB |   1 → 5 | `compress/flate.(*huffmanBitWriter).writeBlockDynamic` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/huffman_bit_writer.go:498` |

##### `main.(*cache).compact` (`./main.go:35`)

| Change |       Delta |      % |              Size |               Objects | Callee                  | Location                                                                                         |
| -----: | ----------: | -----: | ----------------: | --------------------: | ----------------------- | ------------------------------------------------------------------------------------------------ |
|  -0.7% | -432.84 KiB | 100.0% | 58 MiB → 57.5 MiB | 1,121,544 → 1,117,421 | `encoding/json.Marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205` |

##### `main.main` (`./main.go:66`)

| Change |        Delta |      % |              Size |               Objects | Callee                  | Location       |
| -----: | -----------: | -----: | ----------------: | --------------------: | ----------------------- | -------------- |
|  -0.7% | -437.779 KiB | 100.0% | 58 MiB → 57.5 MiB | 1,121,546 → 1,117,421 | `main.(*cache).compact` | `./main.go:35` |

##### `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)

| Change |        Delta |      % |              Size |               Objects | Callee      | Location       |
| -----: | -----------: | -----: | ----------------: | --------------------: | ----------- | -------------- |
|  -0.7% | -437.779 KiB | 100.0% | 58 MiB → 57.5 MiB | 1,121,546 → 1,117,421 | `main.main` | `./main.go:66` |

##### `encoding/json.Marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205`)

|  Change |        Delta |             % |                Size |               Objects | Callee                                 | Location                                                                                         |
| ------: | -----------: | ------------: | ------------------: | --------------------: | -------------------------------------- | ------------------------------------------------------------------------------------------------ |
|   -1.0% | -428.114 KiB | 68.7% → 68.5% | 39.8 MiB → 39.4 MiB | 1,121,501 → 1,117,381 | `encoding/json.(*encodeState).marshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333` |
| removed |   -4.726 KiB |  <0.1% → 0.0% |      4.73 KiB → 0 B |                 3 → 0 | `encoding/json.newEncodeState`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:315` |

##### `encoding/json.(*encodeState).marshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:333`)

| Change |        Delta |      % |                Size |               Objects | Callee                                      | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | --------------------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -1.0% | -428.114 KiB | 100.0% | 39.8 MiB → 39.4 MiB | 1,121,501 → 1,117,381 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `encoding/json.(*encodeState).reflectValue` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366`)

| Change |        Delta |      % |                Size |               Objects | Callee                              | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | --------------------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -1.0% | -428.114 KiB | 100.0% | 39.8 MiB → 39.4 MiB | 1,121,501 → 1,117,381 | `encoding/json.mapEncoder.encode`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765` |
|  -1.0% | -420.098 KiB |  99.9% | 39.8 MiB → 39.4 MiB | 1,120,614 → 1,117,007 | `encoding/json.sliceEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843` |

##### `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`)

| Change |        Delta |             % |                Size |               Objects | Callee                           | Location                                                                                         |
| -----: | -----------: | ------------: | ------------------: | --------------------: | -------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -1.0% | -424.106 KiB |        100.0% | 39.8 MiB → 39.4 MiB | 1,121,194 → 1,117,330 | `encoding/json.interfaceEncoder` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |
|  +0.9% |  +72.141 KiB | 20.2% → 20.6% | 8.06 MiB → 8.13 MiB |     528,386 → 533,002 | `reflect.(*MapIter).Value`       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`          |
|  -0.8% |  -68.132 KiB | 20.7% → 20.8% | 8.25 MiB → 8.18 MiB |     540,699 → 536,337 | `reflect.(*MapIter).Key`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`          |
|  -1.1% |   -5.082 KiB |          1.1% |   453 KiB → 448 KiB |                 8 → 6 | `bytes.(*Buffer).Write`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:193`         |

##### `encoding/json.interfaceEncoder` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695`)

| Change |        Delta |      % |                Size |               Objects | Callee                                      | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | --------------------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -1.0% | -424.106 KiB | 100.0% | 39.8 MiB → 39.4 MiB | 1,121,194 → 1,117,330 | `encoding/json.(*encodeState).reflectValue` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:366` |

##### `encoding/json.arrayEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883`)

| Change |        Delta |      % |                Size |               Objects | Callee                           | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | --------------------: | -------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -1.0% | -420.098 KiB | 100.0% | 39.8 MiB → 39.4 MiB | 1,120,614 → 1,117,007 | `encoding/json.interfaceEncoder` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:695` |

##### `encoding/json.sliceEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:843`)

| Change |        Delta |      % |                Size |               Objects | Callee                              | Location                                                                                         |
| -----: | -----------: | -----: | ------------------: | --------------------: | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -1.0% | -420.098 KiB | 100.0% | 39.8 MiB → 39.4 MiB | 1,120,614 → 1,117,007 | `encoding/json.arrayEncoder.encode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:883` |

##### `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`)

| Change |       Delta |      % |                Size |           Objects | Callee            | Location                                                                                   |
| -----: | ----------: | -----: | ------------------: | ----------------: | ----------------- | ------------------------------------------------------------------------------------------ |
|  -0.8% | -68.132 KiB | 100.0% | 8.25 MiB → 8.18 MiB | 540,699 → 536,337 | `reflect.copyVal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881` |

##### `internal/profile.init.func2` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`)

| Change |       Delta |             % |                Size |     Objects | Callee                           | Location                                                                                           |
| -----: | ----------: | ------------: | ------------------: | ----------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| -49.7% | -32.083 KiB | 82.9% → 64.4% | 64.6 KiB → 32.5 KiB | 1,383 → 368 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `internal/profile.decodeInt64s` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286`)

|  Change |       Delta |             % |           Size | Objects | Callee                                         | Location                                                                                  |
| ------: | ----------: | ------------: | -------------: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------------- |
| removed | -24.093 KiB | 100.0% → 0.0% | 24.1 KiB → 0 B | 771 → 0 | `slices.Grow[go.shape.[]int64,go.shape.int64]` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420` |

##### `internal/profile.init.func18` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:333`)

|  Change |       Delta |             % |           Size | Objects | Callee                          | Location                                                                                           |
| ------: | ----------: | ------------: | -------------: | ------: | ------------------------------- | -------------------------------------------------------------------------------------------------- |
| removed | -24.093 KiB | 100.0% → 0.0% | 24.1 KiB → 0 B | 771 → 0 | `internal/profile.decodeInt64s` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286` |

##### `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`)

| Change |       Delta |             % |              Size |       Objects | Callee                                   | Location                                                                                            |
| -----: | ----------: | ------------: | ----------------: | ------------: | ---------------------------------------- | --------------------------------------------------------------------------------------------------- |
| -12.2% | -15.426 KiB | 37.0% → 34.7% | 126 KiB → 111 KiB | 2,471 → 1,411 | `internal/profile.unmarshal`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:166`  |
|  -1.2% |   -2.52 KiB | 61.8% → 65.3% | 211 KiB → 209 KiB | 2,395 → 1,980 | `internal/profile.(*Profile).postDecode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209` |

##### `internal/profile.decodeMessage` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255`)

|  Change |       Delta |             % |                Size |     Objects | Callee                         | Location                                                                                            |
| ------: | ----------: | ------------: | ------------------: | ----------: | ------------------------------ | --------------------------------------------------------------------------------------------------- |
|  -35.2% | -27.431 KiB | 61.7% → 45.5% |   78 KiB → 50.5 KiB | 1,449 → 422 | `internal/profile.init.func2`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145` |
| removed | -24.093 KiB |  19.1% → 0.0% |      24.1 KiB → 0 B |     771 → 0 | `internal/profile.init.func18` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:333` |
| +396.4% |  +16.04 KiB |  3.2% → 18.1% | 4.05 KiB → 20.1 KiB |    43 → 387 | `internal/profile.init.func6`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:173` |
|  -50.1% | -12.129 KiB | 19.1% → 10.9% | 24.2 KiB → 12.1 KiB |   764 → 300 | `internal/profile.init.func4`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159` |
|  -75.0% | -12.035 KiB |  12.7% → 3.6% |   16 KiB → 4.01 KiB |   684 → 171 | `internal/profile.init.func36` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412` |

##### `internal/profile.unmarshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:166`)

| Change |       Delta |      % |              Size |       Objects | Callee                           | Location                                                                                           |
| -----: | ----------: | -----: | ----------------: | ------------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| -12.2% | -15.426 KiB | 100.0% | 126 KiB → 111 KiB | 2,471 → 1,411 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `internal/profile.init.func4` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159`)

| Change |       Delta |             % |              Size |   Objects | Callee                           | Location                                                                                           |
| -----: | ----------: | ------------: | ----------------: | --------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| -75.0% | -12.035 KiB | 66.3% → 33.2% | 16 KiB → 4.01 KiB | 684 → 171 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `runtime/pprof.(*protobuf).int64s` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:72`)

|  Change |      Delta |             % |           Size | Objects | Callee                             | Location                                                                                          |
| ------: | ---------: | ------------: | -------------: | ------: | ---------------------------------- | ------------------------------------------------------------------------------------------------- |
| removed | -6.327 KiB | 100.0% → 0.0% | 6.33 KiB → 0 B |   1 → 0 | `runtime/pprof.(*protobuf).varint` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:14` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes allocated in their leaf frame.

|  Change |       Delta |             % |                Size |          Objects | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------: | ----------: | ------------: | ------------------: | ---------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +10.2% | +148.29 KiB |   2.4% → 2.6% | 1.42 MiB → 1.57 MiB | 93,366 → 102,856 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  +16.5% | +56.109 KiB |   0.6% → 0.7% |   341 KiB → 397 KiB |  21,802 → 25,393 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                      |
|   +0.5% | +53.321 KiB | 17.6% → 17.8% | 10.5 MiB → 10.6 MiB |  15,747 → 14,938 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  +50.3% |  +49.53 KiB |          0.2% |  98.4 KiB → 148 KiB |        761 → 734 | `runtime/pprof.allFrames` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:209`) ← `runtime/pprof.(*profileBuilder).appendLocsForStack` (406) ← `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`) ← `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`) ← `runtime/pprof.writeHeap` (621) ← `runtime/pprof.(*Profile).WriteTo` (403) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +43.0% | +22.682 KiB |          0.1% | 52.8 KiB → 75.5 KiB |        192 → 233 | `runtime/pprof.(*profileBuilder).emitLocation` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:589`) ← `runtime/pprof.(*profileBuilder).appendLocsForStack` (406) ← `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`) ← `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`) ← `runtime/pprof.writeHeap` (621) ← `runtime/pprof.(*Profile).WriteTo` (403) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  +62.5% | +20.039 KiB |          0.1% | 32.1 KiB → 52.1 KiB |    2,052 → 3,334 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                           |
| +100.0% | +16.031 KiB |  <0.1% → 0.1% |   16 KiB → 32.1 KiB |    1,026 → 2,052 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`) |
| +400.0% | +16.031 KiB |         <0.1% |   4.01 KiB → 20 KiB |      256 → 1,282 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                             |
|  +25.3% | +15.833 KiB |          0.1% | 62.6 KiB → 78.4 KiB |           16 → 8 | `io.ReadAll` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/io/io.go:709`) ← `internal/profile.Parse` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124`) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|     new | +13.958 KiB |  0.0% → <0.1% |        0 B → 14 KiB |           0 → 20 | `net/textproto.initCommonHeader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`) ← `sync.(*Once).doSlow` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:73`) ← `sync.(*Once).Do` (52) ← `net/textproto.canonicalMIMEHeaderKey` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:748`) ← `net/textproto.readMIMEHeader` (516) ← `net/textproto.(*Reader).ReadMIMEHeader` (507) ← `net/http.readRequest` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/request.go:1079`) ← `net/http.(*conn).readRequest` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:976`) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| +144.5% | +13.373 KiB |         <0.1% | 9.25 KiB → 22.6 KiB |            1 → 2 | `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`) ← `bytes.(*Buffer).grow` (144) ← `bytes.(*Buffer).Write` (193) ← `compress/flate.(*huffmanBitWriter).write` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/huffman_bit_writer.go:132`) ← `compress/flate.(*huffmanBitWriter).writeCode` (325) ← `compress/flate.(*huffmanBitWriter).writeTokens` (568) ← `compress/flate.(*huffmanBitWriter).writeBlockDynamic` (498) ← `compress/flate.(*compressor).encSpeed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:334`) ← `compress/flate.(*compressor).close` (629) ← `compress/flate.(*Writer).Close` (728) ← `compress/gzip.(*Writer).Close` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gzip.go:228`) ← `runtime/pprof.(*profileBuilder).build` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:348`) ← `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`) ← `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`) ← `runtime/pprof.writeHeap` (621) ← `runtime/pprof.(*Profile).WriteTo` (403) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                  |
|  +10.7% |  +12.07 KiB |          0.2% |   113 KiB → 125 KiB |    2,403 → 2,660 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|     new | +12.063 KiB |  0.0% → <0.1% |      0 B → 12.1 KiB |            0 → 3 | `internal/profile.decodeStrings` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:354`) ← `internal/profile.init.func6` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:173`) ← `internal/profile.decodeMessage` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255`) ← `internal/profile.unmarshal` (166) ← `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`) ← `internal/profile.Parse` (124) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|     new | +12.012 KiB |  0.0% → <0.1% |        0 B → 12 KiB |            0 → 2 | `runtime/pprof.(*protobuf).varint` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:14`) ← `runtime/pprof.(*protobuf).uint64` (27) ← `runtime/pprof.(*protobuf).int64` (60) ← `runtime/pprof.(*protobuf).int64Opt` (65) ← `runtime/pprof.(*profileBuilder).pbLine` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:181`) ← `runtime/pprof.(*profileBuilder).emitLocation` (589) ← `runtime/pprof.(*profileBuilder).appendLocsForStack` (406) ← `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`) ← `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`) ← `runtime/pprof.writeHeap` (621) ← `runtime/pprof.(*Profile).WriteTo` (403) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|     new | +10.265 KiB |  0.0% → <0.1% |      0 B → 10.3 KiB |            0 → 1 | `runtime/pprof.(*protobuf).varint` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:14`) ← `runtime/pprof.(*protobuf).length` (22) ← `runtime/pprof.(*protobuf).string` (92) ← `runtime/pprof.(*protobuf).strings` (97) ← `runtime/pprof.(*profileBuilder).build` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:348`) ← `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`) ← `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`) ← `runtime/pprof.writeHeap` (621) ← `runtime/pprof.(*Profile).WriteTo` (403) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|     new |  +9.251 KiB |  0.0% → <0.1% |      0 B → 9.25 KiB |            0 → 1 | `bytes.growSlice` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:247`) ← `bytes.(*Buffer).grow` (144) ← `bytes.(*Buffer).Write` (193) ← `compress/flate.(*huffmanBitWriter).write` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/huffman_bit_writer.go:132`) ← `compress/flate.(*huffmanBitWriter).writeBits` (139) ← `compress/flate.(*huffmanBitWriter).writeTokens` (568) ← `compress/flate.(*huffmanBitWriter).writeBlockDynamic` (498) ← `compress/flate.(*compressor).encSpeed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/flate/deflate.go:334`) ← `compress/flate.(*compressor).close` (629) ← `compress/flate.(*Writer).Close` (728) ← `compress/gzip.(*Writer).Close` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/compress/gzip/gzip.go:228`) ← `runtime/pprof.(*profileBuilder).build` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:348`) ← `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`) ← `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`) ← `runtime/pprof.writeHeap` (621) ← `runtime/pprof.(*Profile).WriteTo` (403) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                  |
|     new |  +8.477 KiB |  0.0% → <0.1% |      0 B → 8.48 KiB |           0 → 18 | `runtime.mallocgc` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067`) ← `runtime.newobject` (2156) ← `runtime.malg` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5273`) ← `runtime.newproc1` (5313) ← `runtime.newproc.func1` (5298) ← `runtime.systemstack` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/asm_arm64.s:353`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| +161.4% |  +8.438 KiB |         <0.1% | 5.23 KiB → 13.7 KiB |                2 | `internal/profile.(*Profile).CheckValid` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:187`) ← `internal/profile.Parse` (124) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|   +6.7% |  +8.125 KiB |          0.2% |   122 KiB → 130 KiB |      975 → 1,040 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  +40.0% |  +8.094 KiB |         <0.1% | 20.2 KiB → 28.3 KiB |        215 → 302 | `internal/profile.init.func5` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`) ← `internal/profile.decodeMessage` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255`) ← `internal/profile.unmarshal` (166) ← `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`) ← `internal/profile.Parse` (124) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

### Improvements

Call stacks with the largest decrease in bytes allocated in their leaf frame.

|  Change |        Delta |            % |                Size |           Objects | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------: | -----------: | -----------: | ------------------: | ----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -4.1% | -252.474 KiB | 10.0% → 9.7% |    6 MiB → 5.76 MiB |   13,707 → 12,481 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -24.5% |  -92.555 KiB |  0.6% → 0.5% |   378 KiB → 286 KiB |     7,965 → 6,025 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|   -8.0% |  -74.698 KiB |  1.5% → 1.4% |   934 KiB → 860 KiB |     4,566 → 4,187 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -31.0% |   -36.07 KiB |  0.2% → 0.1% |  116 KiB → 80.2 KiB |     7,438 → 5,130 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -22.1% |  -32.884 KiB |         0.2% |   149 KiB → 116 KiB |         750 → 553 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|   -0.8% |  -31.645 KiB |  6.7% → 6.6% | 3.98 MiB → 3.95 MiB |     4,077 → 4,046 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -70.0% |  -28.054 KiB | 0.1% → <0.1% |   40.1 KiB → 12 KiB |       2,565 → 769 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)   |
|   -1.3% |  -28.054 KiB |         3.6% | 2.16 MiB → 2.13 MiB | 141,588 → 139,792 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|   -8.0% |  -28.054 KiB |  0.6% → 0.5% |   353 KiB → 325 KiB |   22,572 → 20,776 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -43.8% |  -28.054 KiB |         0.1% | 64.1 KiB → 36.1 KiB |     4,104 → 2,308 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                        |
| removed |  -24.093 KiB | <0.1% → 0.0% |      24.1 KiB → 0 B |           771 → 0 | `slices.Grow[go.shape.[]int64,go.shape.int64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`) ← `internal/profile.decodeInt64s` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286`) ← `internal/profile.init.func18` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:333`) ← `internal/profile.decodeMessage` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255`) ← `internal/profile.init.func2` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`) ← `internal/profile.decodeMessage` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255`) ← `internal/profile.unmarshal` (166) ← `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`) ← `internal/profile.Parse` (124) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -40.0% |  -24.046 KiB |         0.1% | 60.1 KiB → 36.1 KiB |     3,847 → 2,308 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                          |
|  -55.6% |  -20.039 KiB | 0.1% → <0.1% |   36.1 KiB → 16 KiB |     2,308 → 1,026 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`) |
|  -16.1% |  -20.039 KiB |         0.2% |   124 KiB → 104 KiB |     7,951 → 6,669 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -28.6% |  -16.314 KiB |         0.1% | 57.1 KiB → 40.8 KiB |         365 → 261 | `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -75.0% |  -12.035 KiB |        <0.1% |   16 KiB → 4.01 KiB |         684 → 171 | `internal/profile.init.func36` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`) ← `internal/profile.decodeMessage` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255`) ← `internal/profile.init.func4` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159`) ← `internal/profile.decodeMessage` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255`) ← `internal/profile.unmarshal` (166) ← `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`) ← `internal/profile.Parse` (124) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|   -0.3% |  -12.023 KiB |         6.5% | 3.91 MiB → 3.89 MiB | 255,987 → 255,217 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed |   -8.281 KiB | <0.1% → 0.0% |      8.28 KiB → 0 B |             1 → 0 | `runtime/pprof.(*protobuf).string` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protobuf.go:92`) ← `runtime/pprof.(*protobuf).strings` (97) ← `runtime/pprof.(*profileBuilder).build` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/proto.go:348`) ← `runtime/pprof.writeHeapProto` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/protomem.go:16`) ← `runtime/pprof.writeHeapInternal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/pprof/pprof.go:631`) ← `runtime/pprof.writeHeap` (621) ← `runtime/pprof.(*Profile).WriteTo` (403) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  -40.0% |   -8.015 KiB |        <0.1% |     20 KiB → 12 KiB |       1,282 → 769 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Key` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:245`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                 |
|  -18.2% |   -8.015 KiB |         0.1% | 44.1 KiB → 36.1 KiB |     2,821 → 2,308 | `reflect.unsafe_New` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2177`) ← `reflect.copyVal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/value.go:1881`) ← `reflect.(*MapIter).Value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/reflect/map.go:289`) ← `encoding/json.mapEncoder.encode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:765`) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.arrayEncoder.encode` (883) ← `encoding/json.sliceEncoder.encode` (843) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.interfaceEncoder` (695) ← `encoding/json.mapEncoder.encode` (765) ← `encoding/json.(*encodeState).reflectValue` (366) ← `encoding/json.(*encodeState).marshal` (333) ← `encoding/json.Marshal` (205) ← `main.(*cache).compact` (`./main.go:35`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                        |

# Retained heap profile diff

Retained -37.9 MiB → -38.3 MiB (-342.448 KiB, -0.9%) over -976,326 → -977,077 objects (40.7 B → 41.1 B per object) in a 4.01s recording.

| Category         |   Change |        Delta |               % |                  Size |             Objects |
| ---------------- | -------: | -----------: | --------------: | --------------------: | ------------------: |
| Standard library |    -0.9% | -337.509 KiB | -50.1% → -50.3% | -37.9 MiB → -38.3 MiB | -976,324 → -977,073 |
| Ours             | -1408.6% |   -4.938 KiB |  <0.1% → >-0.1% |     359 B → -4.59 KiB |             -2 → -4 |

Paths starting with `./` or `../` are relative to `/tmp/profiler-md-go-heap-delta/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── -38.2 MiB → -38.5 MiB (-50.4% → -50.7%) runtime.main at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149
│   └── -38.2 MiB → -38.5 MiB (-50.4% → -50.7%) main.main at ./main.go:66
│       ├── -56.8 MiB → -57.1 MiB (-75.1% → -75.2%) main.(*cache).fill at 24
│       │   └── -56.8 MiB → -57.1 MiB (-75.0% → -75.2%) encoding/json.Unmarshal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102
│       │       └── -56.8 MiB → -57.1 MiB (-75.0% → -75.2%) encoding/json.(*decodeState).unmarshal at 173
│       │           └── -56.8 MiB → -57.1 MiB (-75.0% → -75.2%) encoding/json.(*decodeState).value at 363
│       │               └── -56.8 MiB → -57.1 MiB (-75.0% → -75.2%) encoding/json.(*decodeState).object at 604
│       │                   └── -56.8 MiB → -57.1 MiB (-75.0% → -75.2%, self -47.1%) encoding/json.(*decodeState).objectInterface at 1078
│       │                       ├── … -13.1 MiB → -13.7 MiB (-17.3% → -18.0%, self -1.3%) encoding/json.(*decodeState).valueInterface at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035
│       │                       │   ├── -11.8 MiB → -12.3 MiB (-15.6% → -16.2%, self -4.0%) encoding/json.(*decodeState).literalInterface at 1129
│       │                       │   │   ├── -8.16 MiB → -8.46 MiB (-10.8% → -11.1%, self -21.4% → -21.2% globally) encoding/json.unquote at 1187
│       │                       │   │   └── -673 KiB → -822 KiB (-0.9% → -1.1%) encoding/json.(*decodeState).convertNumber at 838
│       │                       │   └── -356 KiB → -372 KiB (-0.5%) encoding/json.(*decodeState).arrayInterface at 1052
│       │                       └── … -8.01 MiB → -7.65 MiB (-10.6% → -10.1%) encoding/json.unquote at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187
│       └── 18.6 MiB (24.6% → 24.5%) main.(*cache).compact at 35
│           └── 18.6 MiB (24.6% → 24.5%, self 23.9% → 23.8%) encoding/json.Marshal at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:205
│               └── 512 KiB (0.7%) encoding/json.(*encodeState).marshal at 333
│                   └── 512 KiB (0.7%) encoding/json.(*encodeState).reflectValue at 366
│                       └── … 512 KiB (0.7%) encoding/json.stringEncoder at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/encode.go:610
│                           └── 512 KiB (0.7%) bytes.(*Buffer).Write at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bytes/buffer.go:193
│                               └── 512 KiB (0.7%) bytes.(*Buffer).grow at 144
│                                   └── 512 KiB (0.7%) bytes.growSlice at 247
└── 238 KiB → 229 KiB (0.3%) net/http.(*conn).serve at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897
    └── 233 KiB → 212 KiB (0.3%) net/http.serverHandler.ServeHTTP at 3302
        └── 233 KiB → 212 KiB (0.3%) net/http.(*ServeMux).ServeHTTP at 2814
            └── 233 KiB → 212 KiB (0.3%) net/http.HandlerFunc.ServeHTTP at 2285
                └── 233 KiB → 212 KiB (0.3%) net/http/pprof.Index at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394
                    └── 233 KiB → 212 KiB (0.3%) net/http/pprof.handler.ServeHTTP at 251
                        └── 233 KiB → 212 KiB (0.3%) net/http/pprof.handler.serveDeltaProfile at 276
                            └── 233 KiB → 212 KiB (0.3%) net/http/pprof.collectProfile at 340
                                └── 233 KiB → 212 KiB (0.3%) internal/profile.Parse at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124
                                    └── 223 KiB → 202 KiB (0.3%) internal/profile.parseUncompressed at 156
                                        └── 141 KiB → 140 KiB (0.2%) internal/profile.(*Profile).postDecode at /nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209
```

## Hottest functions

### Self size

#### Regressions

Functions with the largest increase in bytes retained within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

##### Standard library

|  Change |       Delta |               % |                  Size |             Objects | Function                            | Location                                                                                            |
| ------: | ----------: | --------------: | --------------------: | ------------------: | ----------------------------------- | --------------------------------------------------------------------------------------------------- |
|   +0.4% | +60.077 KiB | -21.4% → -21.2% | -16.2 MiB → -16.1 MiB | -556,013 → -541,167 | `encoding/json.unquote`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`   |
|     new |  +8.477 KiB |    0.0% → <0.1% |        0 B → 8.48 KiB |              0 → 18 | `runtime.mallocgc`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067`         |
|  +40.0% |  +8.094 KiB |           <0.1% |   20.2 KiB → 28.3 KiB |           215 → 302 | `internal/profile.init.func5`       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166` |
|     new |  +5.229 KiB |    0.0% → <0.1% |        0 B → 5.23 KiB |               0 → 2 | `net/textproto.initCommonHeader`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`    |
|     new |  +4.054 KiB |    0.0% → <0.1% |        0 B → 4.05 KiB |              0 → 37 | `net/http.(*persistConn).roundTrip` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:2813`     |
| +100.0% |  +4.031 KiB |           <0.1% |   4.03 KiB → 8.06 KiB |            64 → 129 | `internal/profile.init.func4`       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159` |
|  +98.3% |  +3.976 KiB |           <0.1% |   4.05 KiB → 8.02 KiB |            43 → 384 | `internal/profile.decodeString`     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:346`  |

#### Improvements

Functions with the largest decrease in bytes retained within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |        Delta |             % |                  Size |             Objects | Function                                        | Location                                                                                             |
| ------: | -----------: | ------------: | --------------------: | ------------------: | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
|  -22.0% | -148.289 KiB | -0.9% → -1.1% |   -673 KiB → -822 KiB |   -43,090 → -52,579 | `encoding/json.(*decodeState).convertNumber`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`     |
|   -0.4% | -137.503 KiB |        -47.1% | -35.7 MiB → -35.8 MiB | -127,745 → -130,602 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`    |
|   -2.1% |  -64.125 KiB |         -4.0% |    -3 MiB → -3.06 MiB | -196,474 → -200,579 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`    |
| removed |  -24.093 KiB |  <0.1% → 0.0% |        24.1 KiB → 0 B |             771 → 0 | `slices.Grow[go.shape.[]int64,go.shape.int64]`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`            |
|   -2.0% |  -20.058 KiB |         -1.3% | -991 KiB → -1,011 KiB |   -42,275 → -43,131 | `encoding/json.(*decodeState).valueInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`    |
|   -4.6% |  -16.213 KiB |         -0.5% |   -356 KiB → -372 KiB |   -13,560 → -11,339 | `encoding/json.(*decodeState).arrayInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`    |
| removed |   -8.125 KiB |  <0.1% → 0.0% |        8.13 KiB → 0 B |              64 → 0 | `net.newFD`                                     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:26`               |
| removed |   -4.938 KiB |  <0.1% → 0.0% |        4.94 KiB → 0 B |               2 → 0 | `main.(*cache).compact`                         | `./main.go:35`                                                                                       |
| removed |   -4.158 KiB |  <0.1% → 0.0% |        4.16 KiB → 0 B |              13 → 0 | `internal/profile.parseUncompressed`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |
|  -50.0% |   -4.011 KiB |         <0.1% |   8.02 KiB → 4.01 KiB |           342 → 171 | `internal/profile.init.func19`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:335`  |
|  -50.0% |   -4.011 KiB |         <0.1% |   8.02 KiB → 4.01 KiB |           342 → 171 | `internal/profile.init.func36`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`  |
|   -0.6% |       -881 B |          0.2% |     141 KiB → 140 KiB |         899 → 1,030 | `internal/profile.(*Profile).postDecode`        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`  |

##### Standard library

|  Change |        Delta |             % |                  Size |             Objects | Function                                        | Location                                                                                             |
| ------: | -----------: | ------------: | --------------------: | ------------------: | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
|  -22.0% | -148.289 KiB | -0.9% → -1.1% |   -673 KiB → -822 KiB |   -43,090 → -52,579 | `encoding/json.(*decodeState).convertNumber`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`     |
|   -0.4% | -137.503 KiB |        -47.1% | -35.7 MiB → -35.8 MiB | -127,745 → -130,602 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`    |
|   -2.1% |  -64.125 KiB |         -4.0% |    -3 MiB → -3.06 MiB | -196,474 → -200,579 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`    |
| removed |  -24.093 KiB |  <0.1% → 0.0% |        24.1 KiB → 0 B |             771 → 0 | `slices.Grow[go.shape.[]int64,go.shape.int64]`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`            |
|   -2.0% |  -20.058 KiB |         -1.3% | -991 KiB → -1,011 KiB |   -42,275 → -43,131 | `encoding/json.(*decodeState).valueInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`    |
|   -4.6% |  -16.213 KiB |         -0.5% |   -356 KiB → -372 KiB |   -13,560 → -11,339 | `encoding/json.(*decodeState).arrayInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`    |
| removed |   -8.125 KiB |  <0.1% → 0.0% |        8.13 KiB → 0 B |              64 → 0 | `net.newFD`                                     | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:26`               |
| removed |   -4.158 KiB |  <0.1% → 0.0% |        4.16 KiB → 0 B |              13 → 0 | `internal/profile.parseUncompressed`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |
|  -50.0% |   -4.011 KiB |         <0.1% |   8.02 KiB → 4.01 KiB |           342 → 171 | `internal/profile.init.func19`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:335`  |
|  -50.0% |   -4.011 KiB |         <0.1% |   8.02 KiB → 4.01 KiB |           342 → 171 | `internal/profile.init.func36`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`  |
|   -0.6% |       -881 B |          0.2% |     141 KiB → 140 KiB |         899 → 1,030 | `internal/profile.(*Profile).postDecode`        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`  |

#### Lines

Lines with the largest change in contribution to each function's self size.

##### `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`)

| Change |       Delta |       % |                  Size |             Objects | Location                                                                                          |
| -----: | ----------: | ------: | --------------------: | ------------------: | ------------------------------------------------------------------------------------------------- |
|  +0.4% | +60.077 KiB | -100.0% | -16.2 MiB → -16.1 MiB | -556,013 → -541,167 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1189` |

##### `runtime.mallocgc` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067`)

| Change |      Delta |             % |           Size | Objects | Location                                                                                    |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------------------------------------------------------------------------------- |
|    new | +8.477 KiB | 0.0% → 100.0% | 0 B → 8.48 KiB |  0 → 18 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1150` |

##### `internal/profile.init.func5` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`)

| Change |      Delta |      % |                Size |   Objects | Location                                                                                            |
| -----: | ---------: | -----: | ------------------: | --------: | --------------------------------------------------------------------------------------------------- |
| +40.0% | +8.094 KiB | 100.0% | 20.2 KiB → 28.3 KiB | 215 → 302 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:167` |

##### `net/textproto.initCommonHeader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`)

| Change |      Delta |             % |           Size | Objects | Location                                                                                         |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------------------------------------------------------------------------------------ |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:845` |

##### `net/http.(*persistConn).roundTrip` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:2813`)

| Change |      Delta |             % |           Size | Objects | Location                                                                                        |
| -----: | ---------: | ------------: | -------------: | ------: | ----------------------------------------------------------------------------------------------- |
|    new | +4.054 KiB | 0.0% → 100.0% | 0 B → 4.05 KiB |  0 → 37 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:2911` |

##### `internal/profile.init.func4` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159`)

|  Change |      Delta |      % |                Size |  Objects | Location                                                                                            |
| ------: | ---------: | -----: | ------------------: | -------: | --------------------------------------------------------------------------------------------------- |
| +100.0% | +4.031 KiB | 100.0% | 4.03 KiB → 8.06 KiB | 64 → 129 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:160` |

##### `internal/profile.decodeString` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:346`)

| Change |      Delta |      % |                Size |  Objects | Location                                                                                           |
| -----: | ---------: | -----: | ------------------: | -------: | -------------------------------------------------------------------------------------------------- |
| +98.3% | +3.976 KiB | 100.0% | 4.05 KiB → 8.02 KiB | 43 → 384 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:350` |

##### `encoding/json.(*decodeState).convertNumber` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`)

| Change |        Delta |       % |                Size |           Objects | Location                                                                                         |
| -----: | -----------: | ------: | ------------------: | ----------------: | ------------------------------------------------------------------------------------------------ |
| -22.0% | -148.289 KiB | -100.0% | -673 KiB → -822 KiB | -43,090 → -52,579 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:846` |

##### `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`)

| Change |        Delta |               % |                  Size |           Objects | Location                                                                                          |
| -----: | -----------: | --------------: | --------------------: | ----------------: | ------------------------------------------------------------------------------------------------- |
|  -5.4% | -124.727 KiB |   -6.3% → -6.6% | -2.25 MiB → -2.37 MiB | -49,089 → -51,750 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1079` |
|    ~0% |  -12.776 KiB | -93.7% → -93.4% |             -33.4 MiB | -78,656 → -78,852 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1110` |

##### `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`)

| Change |        Delta |               % |                  Size |             Objects | Location                                                                                          |
| -----: | -----------: | --------------: | --------------------: | ------------------: | ------------------------------------------------------------------------------------------------- |
|  -4.9% | -136.265 KiB | -90.7% → -93.2% | -2.72 MiB → -2.85 MiB | -178,265 → -186,987 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1148` |
| +25.4% |   +72.14 KiB |   -9.3% → -6.8% |   -285 KiB → -212 KiB |   -18,209 → -13,592 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1154` |

##### `slices.Grow[go.shape.[]int64,go.shape.int64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

|  Change |       Delta |             % |           Size | Objects | Location                                                                                  |
| ------: | ----------: | ------------: | -------------: | ------: | ----------------------------------------------------------------------------------------- |
| removed | -24.093 KiB | 100.0% → 0.0% | 24.1 KiB → 0 B | 771 → 0 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:426` |

##### `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`)

| Change |       Delta |       % |                  Size |           Objects | Location                                                                                          |
| -----: | ----------: | ------: | --------------------: | ----------------: | ------------------------------------------------------------------------------------------------- |
|  -2.0% | -20.058 KiB | -100.0% | -991 KiB → -1,011 KiB | -42,275 → -43,131 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1040` |

##### `encoding/json.(*decodeState).arrayInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`)

| Change |       Delta |       % |                Size |           Objects | Location                                                                                          |
| -----: | ----------: | ------: | ------------------: | ----------------: | ------------------------------------------------------------------------------------------------- |
|  -4.6% | -16.213 KiB | -100.0% | -356 KiB → -372 KiB | -13,560 → -11,339 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1061` |

##### `net.newFD` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:26`)

|  Change |      Delta |             % |           Size | Objects | Location                                                                               |
| ------: | ---------: | ------------: | -------------: | ------: | -------------------------------------------------------------------------------------- |
| removed | -8.125 KiB | 100.0% → 0.0% | 8.13 KiB → 0 B |  64 → 0 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:27` |

##### `main.(*cache).compact` (`./main.go:35`)

|  Change |      Delta |             % |           Size | Objects | Location       |
| ------: | ---------: | ------------: | -------------: | ------: | -------------- |
| removed | -4.938 KiB | 100.0% → 0.0% | 4.94 KiB → 0 B |   2 → 0 | `./main.go:41` |

##### `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`)

|  Change |      Delta |             % |           Size | Objects | Location                                                                                             |
| ------: | ---------: | ------------: | -------------: | ------: | ---------------------------------------------------------------------------------------------------- |
| removed | -4.158 KiB | 100.0% → 0.0% | 4.16 KiB → 0 B |  13 → 0 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:161` |

##### `internal/profile.init.func19` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:335`)

| Change |      Delta |      % |                Size |   Objects | Location                                                                                            |
| -----: | ---------: | -----: | ------------------: | --------: | --------------------------------------------------------------------------------------------------- |
| -50.0% | -4.011 KiB | 100.0% | 8.02 KiB → 4.01 KiB | 342 → 171 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:338` |

##### `internal/profile.init.func36` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`)

| Change |      Delta |      % |                Size |   Objects | Location                                                                                            |
| -----: | ---------: | -----: | ------------------: | --------: | --------------------------------------------------------------------------------------------------- |
| -50.0% | -4.011 KiB | 100.0% | 8.02 KiB → 4.01 KiB | 342 → 171 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:415` |

##### `internal/profile.(*Profile).postDecode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`)

|  Change |       Delta |             % |                Size |   Objects | Location                                                                                            |
| ------: | ----------: | ------------: | ------------------: | --------: | --------------------------------------------------------------------------------------------------- |
|  -35.6% | -41.577 KiB | 82.8% → 53.6% |  117 KiB → 75.1 KiB | 583 → 218 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:258` |
| +126.5% | +20.599 KiB | 11.5% → 26.3% | 16.3 KiB → 36.9 KiB | 145 → 212 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:269` |
| +250.0% | +20.117 KiB |  5.7% → 20.1% | 8.05 KiB → 28.2 KiB | 171 → 600 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:250` |

#### Callers

Callers with the largest change in contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`)

| Change |        Delta |               % |                  Size |             Objects | Caller                                          | Location                                                                                          |
| -----: | -----------: | --------------: | --------------------: | ------------------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  +4.4% | +364.993 KiB | -49.5% → -47.5% | -8.01 MiB → -7.65 MiB | -415,692 → -397,003 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |
|  -3.6% | -304.916 KiB | -50.5% → -52.5% | -8.16 MiB → -8.46 MiB | -140,321 → -144,164 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |

##### `runtime.mallocgc` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067`)

| Change |      Delta |             % |           Size | Objects | Caller              | Location                                                                                    |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------- | ------------------------------------------------------------------------------------------- |
|    new | +8.477 KiB | 0.0% → 100.0% | 0 B → 8.48 KiB |  0 → 18 | `runtime.newobject` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2156` |

##### `internal/profile.init.func5` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`)

| Change |      Delta |      % |                Size |   Objects | Caller                           | Location                                                                                           |
| -----: | ---------: | -----: | ------------------: | --------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| +40.0% | +8.094 KiB | 100.0% | 20.2 KiB → 28.3 KiB | 215 → 302 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `net/textproto.initCommonHeader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`)

| Change |      Delta |             % |           Size | Objects | Caller                | Location                                                                             |
| -----: | ---------: | ------------: | -------------: | ------: | --------------------- | ------------------------------------------------------------------------------------ |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `sync.(*Once).doSlow` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:73` |

##### `net/http.(*persistConn).roundTrip` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:2813`)

| Change |      Delta |             % |           Size | Objects | Caller                            | Location                                                                                       |
| -----: | ---------: | ------------: | -------------: | ------: | --------------------------------- | ---------------------------------------------------------------------------------------------- |
|    new | +4.054 KiB | 0.0% → 100.0% | 0 B → 4.05 KiB |  0 → 37 | `net/http.(*Transport).roundTrip` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/transport.go:590` |

##### `internal/profile.init.func4` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:159`)

|  Change |      Delta |      % |                Size |  Objects | Caller                           | Location                                                                                           |
| ------: | ---------: | -----: | ------------------: | -------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| +100.0% | +4.031 KiB | 100.0% | 4.03 KiB → 8.06 KiB | 64 → 129 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `internal/profile.decodeString` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:346`)

| Change |      Delta |      % |                Size |  Objects | Caller                           | Location                                                                                           |
| -----: | ---------: | -----: | ------------------: | -------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| +98.3% | +3.976 KiB | 100.0% | 4.05 KiB → 8.02 KiB | 43 → 384 | `internal/profile.decodeStrings` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:354` |

##### `encoding/json.(*decodeState).convertNumber` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`)

| Change |        Delta |       % |                Size |           Objects | Caller                                          | Location                                                                                          |
| -----: | -----------: | ------: | ------------------: | ----------------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -22.0% | -148.289 KiB | -100.0% | -673 KiB → -822 KiB | -43,090 → -52,579 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |

##### `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`)

| Change |        Delta |       % |                  Size |             Objects | Caller                                        | Location                                                                                          |
| -----: | -----------: | ------: | --------------------: | ------------------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -0.4% | -141.646 KiB | -100.0% | -35.7 MiB → -35.8 MiB | -127,701 → -130,573 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |
| +33.3% |   +4.142 KiB |  >-0.1% | -12.4 KiB → -8.28 KiB |           -44 → -29 | `encoding/json.(*decodeState).object`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`  |

##### `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`)

| Change |       Delta |       % |               Size |             Objects | Caller                                        | Location                                                                                          |
| -----: | ----------: | ------: | -----------------: | ------------------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -2.1% | -64.125 KiB | -100.0% | -3 MiB → -3.06 MiB | -196,474 → -200,579 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `slices.Grow[go.shape.[]int64,go.shape.int64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

|  Change |       Delta |             % |           Size | Objects | Caller                          | Location                                                                                           |
| ------: | ----------: | ------------: | -------------: | ------: | ------------------------------- | -------------------------------------------------------------------------------------------------- |
| removed | -24.093 KiB | 100.0% → 0.0% | 24.1 KiB → 0 B | 771 → 0 | `internal/profile.decodeInt64s` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286` |

##### `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`)

| Change |       Delta |       % |                  Size |           Objects | Caller                                         | Location                                                                                          |
| -----: | ----------: | ------: | --------------------: | ----------------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -2.0% | -20.058 KiB | -100.0% | -991 KiB → -1,011 KiB | -42,275 → -43,131 | `encoding/json.(*decodeState).objectInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |

##### `encoding/json.(*decodeState).arrayInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`)

| Change |       Delta |       % |                Size |           Objects | Caller                                        | Location                                                                                          |
| -----: | ----------: | ------: | ------------------: | ----------------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -4.6% | -16.213 KiB | -100.0% | -356 KiB → -372 KiB | -13,560 → -11,339 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `net.newFD` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:26`)

|  Change |      Delta |            % |           Size | Objects | Caller                | Location                                                                                  |
| ------: | ---------: | -----------: | -------------: | ------: | --------------------- | ----------------------------------------------------------------------------------------- |
| removed | -4.062 KiB | 50.0% → 0.0% | 4.06 KiB → 0 B |  32 → 0 | `net.(*netFD).accept` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/fd_unix.go:149`   |
| removed | -4.062 KiB | 50.0% → 0.0% | 4.06 KiB → 0 B |  32 → 0 | `net.socket`          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/sock_posix.go:18` |

##### `main.(*cache).compact` (`./main.go:35`)

|  Change |      Delta |             % |           Size | Objects | Caller      | Location       |
| ------: | ---------: | ------------: | -------------: | ------: | ----------- | -------------- |
| removed | -4.938 KiB | 100.0% → 0.0% | 4.94 KiB → 0 B |   2 → 0 | `main.main` | `./main.go:66` |

##### `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`)

|  Change |      Delta |             % |           Size | Objects | Caller                   | Location                                                                                             |
| ------: | ---------: | ------------: | -------------: | ------: | ------------------------ | ---------------------------------------------------------------------------------------------------- |
| removed | -4.158 KiB | 100.0% → 0.0% | 4.16 KiB → 0 B |  13 → 0 | `internal/profile.Parse` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |

##### `internal/profile.init.func19` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:335`)

| Change |      Delta |      % |                Size |   Objects | Caller                           | Location                                                                                           |
| -----: | ---------: | -----: | ------------------: | --------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| -50.0% | -4.011 KiB | 100.0% | 8.02 KiB → 4.01 KiB | 342 → 171 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `internal/profile.init.func36` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:412`)

| Change |      Delta |      % |                Size |   Objects | Caller                           | Location                                                                                           |
| -----: | ---------: | -----: | ------------------: | --------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| -50.0% | -4.011 KiB | 100.0% | 8.02 KiB → 4.01 KiB | 342 → 171 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `internal/profile.(*Profile).postDecode` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209`)

| Change |  Delta |      % |              Size |     Objects | Caller                               | Location                                                                                             |
| -----: | -----: | -----: | ----------------: | ----------: | ------------------------------------ | ---------------------------------------------------------------------------------------------------- |
|  -0.6% | -881 B | 100.0% | 141 KiB → 140 KiB | 899 → 1,030 | `internal/profile.parseUncompressed` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |

### Total size

Every value includes callees.

#### Regressions

Functions with the largest increase in bytes retained within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |       Delta |               % |                  Size |             Objects | Function                                 | Location                                                                                            |
| ------: | ----------: | --------------: | --------------------: | ------------------: | ---------------------------------------- | --------------------------------------------------------------------------------------------------- |
|   +0.4% | +60.077 KiB | -21.4% → -21.2% | -16.2 MiB → -16.1 MiB | -556,013 → -541,167 | `encoding/json.unquote`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`   |
|     new |  +8.477 KiB |    0.0% → <0.1% |        0 B → 8.48 KiB |              0 → 18 | `runtime.malg`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5273`           |
|     new |  +8.477 KiB |    0.0% → <0.1% |        0 B → 8.48 KiB |              0 → 18 | `runtime.mallocgc`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067`         |
|     new |  +8.477 KiB |    0.0% → <0.1% |        0 B → 8.48 KiB |              0 → 18 | `runtime.newobject`                      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2156`         |
|     new |  +8.477 KiB |    0.0% → <0.1% |        0 B → 8.48 KiB |              0 → 18 | `runtime.newproc.func1`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5298`           |
|     new |  +8.477 KiB |    0.0% → <0.1% |        0 B → 8.48 KiB |              0 → 18 | `runtime.newproc1`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5313`           |
|     new |  +8.477 KiB |    0.0% → <0.1% |        0 B → 8.48 KiB |              0 → 18 | `runtime.systemstack`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/asm_arm64.s:353`        |
|  +40.0% |  +8.094 KiB |           <0.1% |   20.2 KiB → 28.3 KiB |           215 → 302 | `internal/profile.init.func5`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166` |
|     new |  +6.327 KiB |    0.0% → <0.1% |        0 B → 6.33 KiB |               0 → 1 | `bufio.NewReader`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:62`              |
|     new |  +6.327 KiB |    0.0% → <0.1% |        0 B → 6.33 KiB |               0 → 1 | `net/http.newBufioReader`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:857`         |
| +102.9% |  +5.229 KiB |           <0.1% |   5.08 KiB → 10.3 KiB |               2 → 4 | `net/http.(*conn).readRequest`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:976`         |
|     new |  +5.229 KiB |    0.0% → <0.1% |        0 B → 5.23 KiB |               0 → 2 | `net/http.readRequest`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/request.go:1079`       |
|     new |  +5.229 KiB |    0.0% → <0.1% |        0 B → 5.23 KiB |               0 → 2 | `net/textproto.(*Reader).ReadMIMEHeader` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:507`    |
|     new |  +5.229 KiB |    0.0% → <0.1% |        0 B → 5.23 KiB |               0 → 2 | `net/textproto.canonicalMIMEHeaderKey`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:748`    |
|     new |  +5.229 KiB |    0.0% → <0.1% |        0 B → 5.23 KiB |               0 → 2 | `net/textproto.initCommonHeader`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`    |
|     new |  +5.229 KiB |    0.0% → <0.1% |        0 B → 5.23 KiB |               0 → 2 | `net/textproto.readMIMEHeader`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:516`    |
|     new |  +5.229 KiB |    0.0% → <0.1% |        0 B → 5.23 KiB |               0 → 2 | `sync.(*Once).Do`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:52`                |
|     new |  +5.229 KiB |    0.0% → <0.1% |        0 B → 5.23 KiB |               0 → 2 | `sync.(*Once).doSlow`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:73`                |
|     new |  +4.054 KiB |    0.0% → <0.1% |        0 B → 4.05 KiB |              0 → 37 | `main.main.func1`                        | `./main.go:88`                                                                                      |
|     new |  +4.054 KiB |    0.0% → <0.1% |        0 B → 4.05 KiB |              0 → 37 | `main.requestHeapDelta`                  | `./main.go:48`                                                                                      |

##### Standard library

|  Change |       Delta |               % |                  Size |             Objects | Function                                 | Location                                                                                            |
| ------: | ----------: | --------------: | --------------------: | ------------------: | ---------------------------------------- | --------------------------------------------------------------------------------------------------- |
|   +0.4% | +60.077 KiB | -21.4% → -21.2% | -16.2 MiB → -16.1 MiB | -556,013 → -541,167 | `encoding/json.unquote`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`   |
|     new |  +8.477 KiB |    0.0% → <0.1% |        0 B → 8.48 KiB |              0 → 18 | `runtime.malg`                           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5273`           |
|     new |  +8.477 KiB |    0.0% → <0.1% |        0 B → 8.48 KiB |              0 → 18 | `runtime.mallocgc`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067`         |
|     new |  +8.477 KiB |    0.0% → <0.1% |        0 B → 8.48 KiB |              0 → 18 | `runtime.newobject`                      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2156`         |
|     new |  +8.477 KiB |    0.0% → <0.1% |        0 B → 8.48 KiB |              0 → 18 | `runtime.newproc.func1`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5298`           |
|     new |  +8.477 KiB |    0.0% → <0.1% |        0 B → 8.48 KiB |              0 → 18 | `runtime.newproc1`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5313`           |
|     new |  +8.477 KiB |    0.0% → <0.1% |        0 B → 8.48 KiB |              0 → 18 | `runtime.systemstack`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/asm_arm64.s:353`        |
|  +40.0% |  +8.094 KiB |           <0.1% |   20.2 KiB → 28.3 KiB |           215 → 302 | `internal/profile.init.func5`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166` |
|     new |  +6.327 KiB |    0.0% → <0.1% |        0 B → 6.33 KiB |               0 → 1 | `bufio.NewReader`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:62`              |
|     new |  +6.327 KiB |    0.0% → <0.1% |        0 B → 6.33 KiB |               0 → 1 | `net/http.newBufioReader`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:857`         |
| +102.9% |  +5.229 KiB |           <0.1% |   5.08 KiB → 10.3 KiB |               2 → 4 | `net/http.(*conn).readRequest`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:976`         |
|     new |  +5.229 KiB |    0.0% → <0.1% |        0 B → 5.23 KiB |               0 → 2 | `net/http.readRequest`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/request.go:1079`       |
|     new |  +5.229 KiB |    0.0% → <0.1% |        0 B → 5.23 KiB |               0 → 2 | `net/textproto.(*Reader).ReadMIMEHeader` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:507`    |
|     new |  +5.229 KiB |    0.0% → <0.1% |        0 B → 5.23 KiB |               0 → 2 | `net/textproto.canonicalMIMEHeaderKey`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:748`    |
|     new |  +5.229 KiB |    0.0% → <0.1% |        0 B → 5.23 KiB |               0 → 2 | `net/textproto.initCommonHeader`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`    |
|     new |  +5.229 KiB |    0.0% → <0.1% |        0 B → 5.23 KiB |               0 → 2 | `net/textproto.readMIMEHeader`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:516`    |
|     new |  +5.229 KiB |    0.0% → <0.1% |        0 B → 5.23 KiB |               0 → 2 | `sync.(*Once).Do`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:52`                |
|     new |  +5.229 KiB |    0.0% → <0.1% |        0 B → 5.23 KiB |               0 → 2 | `sync.(*Once).doSlow`                    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:73`                |
|     new |  +4.054 KiB |    0.0% → <0.1% |        0 B → 4.05 KiB |              0 → 37 | `net/http.(*Client).Do`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/client.go:591`         |
|     new |  +4.054 KiB |    0.0% → <0.1% |        0 B → 4.05 KiB |              0 → 37 | `net/http.(*Client).Get`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/client.go:484`         |

#### Improvements

Functions with the largest decrease in bytes retained within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |        Delta |               % |                  Size |             Objects | Function                                        | Location                                                                                             |
| ------: | -----------: | --------------: | --------------------: | ------------------: | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
|   -4.3% |  -517.33 KiB | -15.6% → -16.2% | -11.8 MiB → -12.3 MiB | -379,885 → -397,322 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`    |
|   -0.6% | -355.651 KiB | -75.0% → -75.1% | -56.7 MiB → -57.1 MiB | -977,999 → -978,858 | `encoding/json.(*decodeState).arrayInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`    |
|   -0.8% | -331.051 KiB | -50.4% → -50.7% | -38.2 MiB → -38.5 MiB | -979,118 → -979,360 | `main.main`                                     | `./main.go:66`                                                                                       |
|   -0.8% | -331.051 KiB | -50.4% → -50.7% | -38.2 MiB → -38.5 MiB | -979,118 → -979,360 | `runtime.main`                                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`             |
|   -0.6% | -330.255 KiB | -75.0% → -75.2% | -56.8 MiB → -57.1 MiB | -979,113 → -979,368 | `encoding/json.(*decodeState).valueInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`    |
|   -0.6% | -326.113 KiB | -75.0% → -75.2% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.(*decodeState).object`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`     |
|   -0.6% | -326.113 KiB | -75.0% → -75.2% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`    |
|   -0.6% | -326.113 KiB | -75.0% → -75.2% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.(*decodeState).unmarshal`        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173`     |
|   -0.6% | -326.113 KiB | -75.0% → -75.2% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.(*decodeState).value`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363`     |
|   -0.6% | -326.113 KiB | -75.0% → -75.2% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.Unmarshal`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102`     |
|   -0.6% | -326.113 KiB | -75.1% → -75.2% | -56.8 MiB → -57.1 MiB | -979,161 → -979,401 | `main.(*cache).fill`                            | `./main.go:24`                                                                                       |
|  -22.0% | -148.289 KiB |   -0.9% → -1.1% |   -673 KiB → -822 KiB |   -43,090 → -52,579 | `encoding/json.(*decodeState).convertNumber`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`     |
|  -67.9% |  -28.105 KiB |    0.1% → <0.1% |   41.4 KiB → 13.3 KiB |         1,147 → 205 | `internal/profile.init.func2`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`  |
| removed |  -24.093 KiB |    <0.1% → 0.0% |        24.1 KiB → 0 B |             771 → 0 | `internal/profile.decodeInt64s`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286`   |
| removed |  -24.093 KiB |    <0.1% → 0.0% |        24.1 KiB → 0 B |             771 → 0 | `internal/profile.init.func18`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:333`  |
| removed |  -24.093 KiB |    <0.1% → 0.0% |        24.1 KiB → 0 B |             771 → 0 | `slices.Grow[go.shape.[]int64,go.shape.int64]`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`            |
|   -9.0% |  -21.033 KiB |            0.3% |     233 KiB → 212 KiB |       2,724 → 2,222 | `internal/profile.Parse`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |
|   -9.4% |  -21.033 KiB |            0.3% |     223 KiB → 202 KiB |       2,723 → 2,221 | `internal/profile.parseUncompressed`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |
|   -9.0% |  -21.033 KiB |            0.3% |     233 KiB → 212 KiB |       2,724 → 2,222 | `net/http.(*ServeMux).ServeHTTP`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814`         |
|   -9.0% |  -21.033 KiB |            0.3% |     233 KiB → 212 KiB |       2,724 → 2,222 | `net/http.HandlerFunc.ServeHTTP`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`         |

##### Standard library

|  Change |        Delta |               % |                  Size |             Objects | Function                                        | Location                                                                                             |
| ------: | -----------: | --------------: | --------------------: | ------------------: | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
|   -4.3% |  -517.33 KiB | -15.6% → -16.2% | -11.8 MiB → -12.3 MiB | -379,885 → -397,322 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`    |
|   -0.6% | -355.651 KiB | -75.0% → -75.1% | -56.7 MiB → -57.1 MiB | -977,999 → -978,858 | `encoding/json.(*decodeState).arrayInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`    |
|   -0.8% | -331.051 KiB | -50.4% → -50.7% | -38.2 MiB → -38.5 MiB | -979,118 → -979,360 | `runtime.main`                                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`             |
|   -0.6% | -330.255 KiB | -75.0% → -75.2% | -56.8 MiB → -57.1 MiB | -979,113 → -979,368 | `encoding/json.(*decodeState).valueInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`    |
|   -0.6% | -326.113 KiB | -75.0% → -75.2% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.(*decodeState).object`           | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`     |
|   -0.6% | -326.113 KiB | -75.0% → -75.2% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`    |
|   -0.6% | -326.113 KiB | -75.0% → -75.2% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.(*decodeState).unmarshal`        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173`     |
|   -0.6% | -326.113 KiB | -75.0% → -75.2% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.(*decodeState).value`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363`     |
|   -0.6% | -326.113 KiB | -75.0% → -75.2% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.Unmarshal`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102`     |
|  -22.0% | -148.289 KiB |   -0.9% → -1.1% |   -673 KiB → -822 KiB |   -43,090 → -52,579 | `encoding/json.(*decodeState).convertNumber`    | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`     |
|  -67.9% |  -28.105 KiB |    0.1% → <0.1% |   41.4 KiB → 13.3 KiB |         1,147 → 205 | `internal/profile.init.func2`                   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`  |
| removed |  -24.093 KiB |    <0.1% → 0.0% |        24.1 KiB → 0 B |             771 → 0 | `internal/profile.decodeInt64s`                 | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286`   |
| removed |  -24.093 KiB |    <0.1% → 0.0% |        24.1 KiB → 0 B |             771 → 0 | `internal/profile.init.func18`                  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:333`  |
| removed |  -24.093 KiB |    <0.1% → 0.0% |        24.1 KiB → 0 B |             771 → 0 | `slices.Grow[go.shape.[]int64,go.shape.int64]`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`            |
|   -9.0% |  -21.033 KiB |            0.3% |     233 KiB → 212 KiB |       2,724 → 2,222 | `internal/profile.Parse`                        | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |
|   -9.4% |  -21.033 KiB |            0.3% |     223 KiB → 202 KiB |       2,723 → 2,221 | `internal/profile.parseUncompressed`            | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |
|   -9.0% |  -21.033 KiB |            0.3% |     233 KiB → 212 KiB |       2,724 → 2,222 | `net/http.(*ServeMux).ServeHTTP`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814`         |
|   -9.0% |  -21.033 KiB |            0.3% |     233 KiB → 212 KiB |       2,724 → 2,222 | `net/http.HandlerFunc.ServeHTTP`                | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`         |
|   -9.0% |  -21.033 KiB |            0.3% |     233 KiB → 212 KiB |       2,724 → 2,222 | `net/http.serverHandler.ServeHTTP`              | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302`         |
|   -9.0% |  -21.033 KiB |            0.3% |     233 KiB → 212 KiB |       2,724 → 2,222 | `net/http/pprof.Index`                          | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394`     |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`)

| Change |        Delta |               % |                  Size |             Objects | Caller                                          | Location                                                                                          |
| -----: | -----------: | --------------: | --------------------: | ------------------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  +4.4% | +364.993 KiB | -49.5% → -47.5% | -8.01 MiB → -7.65 MiB | -415,692 → -397,003 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |
|  -3.6% | -304.916 KiB | -50.5% → -52.5% | -8.16 MiB → -8.46 MiB | -140,321 → -144,164 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |

##### `runtime.malg` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5273`)

| Change |      Delta |             % |           Size | Objects | Caller             | Location                                                                                  |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------ | ----------------------------------------------------------------------------------------- |
|    new | +8.477 KiB | 0.0% → 100.0% | 0 B → 8.48 KiB |  0 → 18 | `runtime.newproc1` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5313` |

##### `runtime.mallocgc` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067`)

| Change |      Delta |             % |           Size | Objects | Caller              | Location                                                                                    |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------- | ------------------------------------------------------------------------------------------- |
|    new | +8.477 KiB | 0.0% → 100.0% | 0 B → 8.48 KiB |  0 → 18 | `runtime.newobject` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2156` |

##### `runtime.newobject` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2156`)

| Change |      Delta |             % |           Size | Objects | Caller         | Location                                                                                  |
| -----: | ---------: | ------------: | -------------: | ------: | -------------- | ----------------------------------------------------------------------------------------- |
|    new | +8.477 KiB | 0.0% → 100.0% | 0 B → 8.48 KiB |  0 → 18 | `runtime.malg` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5273` |

##### `runtime.newproc.func1` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5298`)

| Change |      Delta |             % |           Size | Objects | Caller                | Location                                                                                     |
| -----: | ---------: | ------------: | -------------: | ------: | --------------------- | -------------------------------------------------------------------------------------------- |
|    new | +8.477 KiB | 0.0% → 100.0% | 0 B → 8.48 KiB |  0 → 18 | `runtime.systemstack` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/asm_arm64.s:353` |

##### `runtime.newproc1` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5313`)

| Change |      Delta |             % |           Size | Objects | Caller                  | Location                                                                                  |
| -----: | ---------: | ------------: | -------------: | ------: | ----------------------- | ----------------------------------------------------------------------------------------- |
|    new | +8.477 KiB | 0.0% → 100.0% | 0 B → 8.48 KiB |  0 → 18 | `runtime.newproc.func1` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5298` |

##### `internal/profile.init.func5` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:166`)

| Change |      Delta |      % |                Size |   Objects | Caller                           | Location                                                                                           |
| -----: | ---------: | -----: | ------------------: | --------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| +40.0% | +8.094 KiB | 100.0% | 20.2 KiB → 28.3 KiB | 215 → 302 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `bufio.NewReader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:62`)

| Change |      Delta |             % |           Size | Objects | Caller                    | Location                                                                                    |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------------- | ------------------------------------------------------------------------------------------- |
|    new | +6.327 KiB | 0.0% → 100.0% | 0 B → 6.33 KiB |   0 → 1 | `net/http.newBufioReader` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:857` |

##### `net/http.newBufioReader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:857`)

| Change |      Delta |             % |           Size | Objects | Caller                   | Location                                                                                     |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------------ | -------------------------------------------------------------------------------------------- |
|    new | +6.327 KiB | 0.0% → 100.0% | 0 B → 6.33 KiB |   0 → 1 | `net/http.(*conn).serve` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897` |

##### `net/http.(*conn).readRequest` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:976`)

|  Change |      Delta |      % |                Size | Objects | Caller                   | Location                                                                                     |
| ------: | ---------: | -----: | ------------------: | ------: | ------------------------ | -------------------------------------------------------------------------------------------- |
| +102.9% | +5.229 KiB | 100.0% | 5.08 KiB → 10.3 KiB |   2 → 4 | `net/http.(*conn).serve` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897` |

##### `net/http.readRequest` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/request.go:1079`)

| Change |      Delta |             % |           Size | Objects | Caller                         | Location                                                                                    |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------- |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `net/http.(*conn).readRequest` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:976` |

##### `net/textproto.(*Reader).ReadMIMEHeader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:507`)

| Change |      Delta |             % |           Size | Objects | Caller                 | Location                                                                                      |
| -----: | ---------: | ------------: | -------------: | ------: | ---------------------- | --------------------------------------------------------------------------------------------- |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `net/http.readRequest` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/request.go:1079` |

##### `net/textproto.canonicalMIMEHeaderKey` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:748`)

| Change |      Delta |             % |           Size | Objects | Caller                         | Location                                                                                         |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------ |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `net/textproto.readMIMEHeader` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:516` |

##### `net/textproto.initCommonHeader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802`)

| Change |      Delta |             % |           Size | Objects | Caller                | Location                                                                             |
| -----: | ---------: | ------------: | -------------: | ------: | --------------------- | ------------------------------------------------------------------------------------ |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `sync.(*Once).doSlow` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:73` |

##### `net/textproto.readMIMEHeader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:516`)

| Change |      Delta |             % |           Size | Objects | Caller                                   | Location                                                                                         |
| -----: | ---------: | ------------: | -------------: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `net/textproto.(*Reader).ReadMIMEHeader` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:507` |

##### `sync.(*Once).Do` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:52`)

| Change |      Delta |             % |           Size | Objects | Caller                                 | Location                                                                                         |
| -----: | ---------: | ------------: | -------------: | ------: | -------------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `net/textproto.canonicalMIMEHeaderKey` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:748` |

##### `sync.(*Once).doSlow` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:73`)

| Change |      Delta |             % |           Size | Objects | Caller            | Location                                                                             |
| -----: | ---------: | ------------: | -------------: | ------: | ----------------- | ------------------------------------------------------------------------------------ |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `sync.(*Once).Do` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:52` |

##### `main.requestHeapDelta` (`./main.go:48`)

| Change |      Delta |             % |           Size | Objects | Caller            | Location       |
| -----: | ---------: | ------------: | -------------: | ------: | ----------------- | -------------- |
|    new | +4.054 KiB | 0.0% → 100.0% | 0 B → 4.05 KiB |  0 → 37 | `main.main.func1` | `./main.go:88` |

##### `net/http.(*Client).Do` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/client.go:591`)

| Change |      Delta |             % |           Size | Objects | Caller                   | Location                                                                                    |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------------ | ------------------------------------------------------------------------------------------- |
|    new | +4.054 KiB | 0.0% → 100.0% | 0 B → 4.05 KiB |  0 → 37 | `net/http.(*Client).Get` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/client.go:484` |

##### `net/http.(*Client).Get` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/client.go:484`)

| Change |      Delta |             % |           Size | Objects | Caller         | Location                                                                                    |
| -----: | ---------: | ------------: | -------------: | ------: | -------------- | ------------------------------------------------------------------------------------------- |
|    new | +4.054 KiB | 0.0% → 100.0% | 0 B → 4.05 KiB |  0 → 37 | `net/http.Get` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/client.go:457` |

##### `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`)

| Change |       Delta |       % |                  Size |             Objects | Caller                                        | Location                                                                                          |
| -----: | ----------: | ------: | --------------------: | ------------------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -4.3% | -517.33 KiB | -100.0% | -11.8 MiB → -12.3 MiB | -379,885 → -397,322 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `encoding/json.(*decodeState).arrayInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`)

| Change |        Delta |       % |                  Size |             Objects | Caller                                        | Location                                                                                          |
| -----: | -----------: | ------: | --------------------: | ------------------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -0.6% | -355.651 KiB | -100.0% | -56.7 MiB → -57.1 MiB | -977,999 → -978,858 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `main.main` (`./main.go:66`)

| Change |        Delta |       % |                  Size |             Objects | Caller         | Location                                                                                 |
| -----: | -----------: | ------: | --------------------: | ------------------: | -------------- | ---------------------------------------------------------------------------------------- |
|  -0.8% | -331.051 KiB | -100.0% | -38.2 MiB → -38.5 MiB | -979,118 → -979,360 | `runtime.main` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149` |

##### `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`)

| Change |        Delta |       % |                  Size |             Objects | Caller                                         | Location                                                                                          |
| -----: | -----------: | ------: | --------------------: | ------------------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -0.6% | -330.255 KiB | -100.0% | -56.8 MiB → -57.1 MiB | -979,113 → -979,368 | `encoding/json.(*decodeState).objectInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |
|  -0.5% | -303.351 KiB |  -99.8% |   -56.7 MiB → -57 MiB | -977,979 → -978,814 | `encoding/json.(*decodeState).arrayInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052` |

##### `encoding/json.(*decodeState).object` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`)

| Change |        Delta |       % |                  Size |             Objects | Caller                               | Location                                                                                         |
| -----: | -----------: | ------: | --------------------: | ------------------: | ------------------------------------ | ------------------------------------------------------------------------------------------------ |
|  -0.6% | -326.113 KiB | -100.0% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.(*decodeState).value` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363` |

##### `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`)

| Change |        Delta |               % |                  Size |             Objects | Caller                                        | Location                                                                                          |
| -----: | -----------: | --------------: | --------------------: | ------------------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -0.6% | -326.113 KiB |         -100.0% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.(*decodeState).object`         | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`  |
|  -0.5% | -277.956 KiB | -99.9% → -99.8% |   -56.8 MiB → -57 MiB | -979,093 → -979,324 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `encoding/json.(*decodeState).unmarshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173`)

| Change |        Delta |       % |                  Size |             Objects | Caller                    | Location                                                                                         |
| -----: | -----------: | ------: | --------------------: | ------------------: | ------------------------- | ------------------------------------------------------------------------------------------------ |
|  -0.6% | -326.113 KiB | -100.0% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.Unmarshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102` |

##### `encoding/json.(*decodeState).value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363`)

| Change |        Delta |       % |                  Size |             Objects | Caller                                   | Location                                                                                         |
| -----: | -----------: | ------: | --------------------: | ------------------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -0.6% | -326.113 KiB | -100.0% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.(*decodeState).unmarshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173` |

##### `encoding/json.Unmarshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102`)

| Change |        Delta |       % |                  Size |             Objects | Caller               | Location       |
| -----: | -----------: | ------: | --------------------: | ------------------: | -------------------- | -------------- |
|  -0.6% | -326.113 KiB | -100.0% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `main.(*cache).fill` | `./main.go:24` |

##### `main.(*cache).fill` (`./main.go:24`)

| Change |        Delta |       % |                  Size |             Objects | Caller      | Location       |
| -----: | -----------: | ------: | --------------------: | ------------------: | ----------- | -------------- |
|  -0.6% | -326.113 KiB | -100.0% | -56.8 MiB → -57.1 MiB | -979,161 → -979,401 | `main.main` | `./main.go:66` |

##### `encoding/json.(*decodeState).convertNumber` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`)

| Change |        Delta |       % |                Size |           Objects | Caller                                          | Location                                                                                          |
| -----: | -----------: | ------: | ------------------: | ----------------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| -22.0% | -148.289 KiB | -100.0% | -673 KiB → -822 KiB | -43,090 → -52,579 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |

##### `internal/profile.init.func2` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`)

| Change |       Delta |      % |                Size |     Objects | Caller                           | Location                                                                                           |
| -----: | ----------: | -----: | ------------------: | ----------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| -67.9% | -28.105 KiB | 100.0% | 41.4 KiB → 13.3 KiB | 1,147 → 205 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `internal/profile.decodeInt64s` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286`)

|  Change |       Delta |             % |           Size | Objects | Caller                         | Location                                                                                            |
| ------: | ----------: | ------------: | -------------: | ------: | ------------------------------ | --------------------------------------------------------------------------------------------------- |
| removed | -24.093 KiB | 100.0% → 0.0% | 24.1 KiB → 0 B | 771 → 0 | `internal/profile.init.func18` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:333` |

##### `internal/profile.init.func18` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:333`)

|  Change |       Delta |             % |           Size | Objects | Caller                           | Location                                                                                           |
| ------: | ----------: | ------------: | -------------: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| removed | -24.093 KiB | 100.0% → 0.0% | 24.1 KiB → 0 B | 771 → 0 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `slices.Grow[go.shape.[]int64,go.shape.int64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`)

|  Change |       Delta |             % |           Size | Objects | Caller                          | Location                                                                                           |
| ------: | ----------: | ------------: | -------------: | ------: | ------------------------------- | -------------------------------------------------------------------------------------------------- |
| removed | -24.093 KiB | 100.0% → 0.0% | 24.1 KiB → 0 B | 771 → 0 | `internal/profile.decodeInt64s` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286` |

##### `internal/profile.Parse` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124`)

| Change |       Delta |      % |              Size |       Objects | Caller                          | Location                                                                                         |
| -----: | ----------: | -----: | ----------------: | ------------: | ------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -9.0% | -21.033 KiB | 100.0% | 233 KiB → 212 KiB | 2,724 → 2,222 | `net/http/pprof.collectProfile` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340` |

##### `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`)

| Change |       Delta |      % |              Size |       Objects | Caller                   | Location                                                                                             |
| -----: | ----------: | -----: | ----------------: | ------------: | ------------------------ | ---------------------------------------------------------------------------------------------------- |
|  -9.4% | -21.033 KiB | 100.0% | 223 KiB → 202 KiB | 2,723 → 2,221 | `internal/profile.Parse` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124` |

##### `net/http.(*ServeMux).ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814`)

| Change |       Delta |      % |              Size |       Objects | Caller                             | Location                                                                                     |
| -----: | ----------: | -----: | ----------------: | ------------: | ---------------------------------- | -------------------------------------------------------------------------------------------- |
|  -9.0% | -21.033 KiB | 100.0% | 233 KiB → 212 KiB | 2,724 → 2,222 | `net/http.serverHandler.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302` |

##### `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`)

| Change |       Delta |      % |              Size |       Objects | Caller                           | Location                                                                                     |
| -----: | ----------: | -----: | ----------------: | ------------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
|  -9.0% | -21.033 KiB | 100.0% | 233 KiB → 212 KiB | 2,724 → 2,222 | `net/http.(*ServeMux).ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814` |

##### `net/http.serverHandler.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302`)

| Change |       Delta |      % |              Size |       Objects | Caller                   | Location                                                                                     |
| -----: | ----------: | -----: | ----------------: | ------------: | ------------------------ | -------------------------------------------------------------------------------------------- |
|  -9.0% | -21.033 KiB | 100.0% | 233 KiB → 212 KiB | 2,724 → 2,222 | `net/http.(*conn).serve` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:1897` |

##### `net/http/pprof.Index` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394`)

| Change |       Delta |      % |              Size |       Objects | Caller                           | Location                                                                                     |
| -----: | ----------: | -----: | ----------------: | ------------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
|  -9.0% | -21.033 KiB | 100.0% | 233 KiB → 212 KiB | 2,724 → 2,222 | `net/http.HandlerFunc.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runtime.malg` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5273`)

| Change |      Delta |             % |           Size | Objects | Callee              | Location                                                                                    |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------- | ------------------------------------------------------------------------------------------- |
|    new | +8.477 KiB | 0.0% → 100.0% | 0 B → 8.48 KiB |  0 → 18 | `runtime.newobject` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2156` |

##### `runtime.newobject` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:2156`)

| Change |      Delta |             % |           Size | Objects | Callee             | Location                                                                                    |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------ | ------------------------------------------------------------------------------------------- |
|    new | +8.477 KiB | 0.0% → 100.0% | 0 B → 8.48 KiB |  0 → 18 | `runtime.mallocgc` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067` |

##### `runtime.newproc.func1` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5298`)

| Change |      Delta |             % |           Size | Objects | Callee             | Location                                                                                  |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------ | ----------------------------------------------------------------------------------------- |
|    new | +8.477 KiB | 0.0% → 100.0% | 0 B → 8.48 KiB |  0 → 18 | `runtime.newproc1` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5313` |

##### `runtime.newproc1` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5313`)

| Change |      Delta |             % |           Size | Objects | Callee         | Location                                                                                  |
| -----: | ---------: | ------------: | -------------: | ------: | -------------- | ----------------------------------------------------------------------------------------- |
|    new | +8.477 KiB | 0.0% → 100.0% | 0 B → 8.48 KiB |  0 → 18 | `runtime.malg` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5273` |

##### `runtime.systemstack` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/asm_arm64.s:353`)

| Change |      Delta |             % |           Size | Objects | Callee                  | Location                                                                                  |
| -----: | ---------: | ------------: | -------------: | ------: | ----------------------- | ----------------------------------------------------------------------------------------- |
|    new | +8.477 KiB | 0.0% → 100.0% | 0 B → 8.48 KiB |  0 → 18 | `runtime.newproc.func1` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5298` |

##### `bufio.NewReader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:62`)

| Change |      Delta |             % |           Size | Objects | Callee                | Location                                                                               |
| -----: | ---------: | ------------: | -------------: | ------: | --------------------- | -------------------------------------------------------------------------------------- |
|    new | +6.327 KiB | 0.0% → 100.0% | 0 B → 6.33 KiB |   0 → 1 | `bufio.NewReaderSize` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:50` |

##### `net/http.newBufioReader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:857`)

| Change |      Delta |             % |           Size | Objects | Callee            | Location                                                                               |
| -----: | ---------: | ------------: | -------------: | ------: | ----------------- | -------------------------------------------------------------------------------------- |
|    new | +6.327 KiB | 0.0% → 100.0% | 0 B → 6.33 KiB |   0 → 1 | `bufio.NewReader` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/bufio/bufio.go:62` |

##### `net/http.(*conn).readRequest` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:976`)

| Change |      Delta |            % |           Size | Objects | Callee                 | Location                                                                                      |
| -----: | ---------: | -----------: | -------------: | ------: | ---------------------- | --------------------------------------------------------------------------------------------- |
|    new | +5.229 KiB | 0.0% → 50.7% | 0 B → 5.23 KiB |   0 → 2 | `net/http.readRequest` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/request.go:1079` |

##### `net/http.readRequest` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/request.go:1079`)

| Change |      Delta |             % |           Size | Objects | Callee                                   | Location                                                                                         |
| -----: | ---------: | ------------: | -------------: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `net/textproto.(*Reader).ReadMIMEHeader` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:507` |

##### `net/textproto.(*Reader).ReadMIMEHeader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:507`)

| Change |      Delta |             % |           Size | Objects | Callee                         | Location                                                                                         |
| -----: | ---------: | ------------: | -------------: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------ |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `net/textproto.readMIMEHeader` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:516` |

##### `net/textproto.canonicalMIMEHeaderKey` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:748`)

| Change |      Delta |             % |           Size | Objects | Callee            | Location                                                                             |
| -----: | ---------: | ------------: | -------------: | ------: | ----------------- | ------------------------------------------------------------------------------------ |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `sync.(*Once).Do` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:52` |

##### `net/textproto.readMIMEHeader` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:516`)

| Change |      Delta |             % |           Size | Objects | Callee                                 | Location                                                                                         |
| -----: | ---------: | ------------: | -------------: | ------: | -------------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `net/textproto.canonicalMIMEHeaderKey` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:748` |

##### `sync.(*Once).Do` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:52`)

| Change |      Delta |             % |           Size | Objects | Callee                | Location                                                                             |
| -----: | ---------: | ------------: | -------------: | ------: | --------------------- | ------------------------------------------------------------------------------------ |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `sync.(*Once).doSlow` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:73` |

##### `sync.(*Once).doSlow` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/sync/once.go:73`)

| Change |      Delta |             % |           Size | Objects | Callee                           | Location                                                                                         |
| -----: | ---------: | ------------: | -------------: | ------: | -------------------------------- | ------------------------------------------------------------------------------------------------ |
|    new | +5.229 KiB | 0.0% → 100.0% | 0 B → 5.23 KiB |   0 → 2 | `net/textproto.initCommonHeader` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/textproto/reader.go:802` |

##### `main.main.func1` (`./main.go:88`)

| Change |      Delta |             % |           Size | Objects | Callee                  | Location       |
| -----: | ---------: | ------------: | -------------: | ------: | ----------------------- | -------------- |
|    new | +4.054 KiB | 0.0% → 100.0% | 0 B → 4.05 KiB |  0 → 37 | `main.requestHeapDelta` | `./main.go:48` |

##### `main.requestHeapDelta` (`./main.go:48`)

| Change |      Delta |             % |           Size | Objects | Callee         | Location                                                                                    |
| -----: | ---------: | ------------: | -------------: | ------: | -------------- | ------------------------------------------------------------------------------------------- |
|    new | +4.054 KiB | 0.0% → 100.0% | 0 B → 4.05 KiB |  0 → 37 | `net/http.Get` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/client.go:457` |

##### `net/http.(*Client).Do` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/client.go:591`)

| Change |      Delta |             % |           Size | Objects | Callee                  | Location                                                                                    |
| -----: | ---------: | ------------: | -------------: | ------: | ----------------------- | ------------------------------------------------------------------------------------------- |
|    new | +4.054 KiB | 0.0% → 100.0% | 0 B → 4.05 KiB |  0 → 37 | `net/http.(*Client).do` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/client.go:597` |

##### `net/http.(*Client).Get` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/client.go:484`)

| Change |      Delta |             % |           Size | Objects | Callee                  | Location                                                                                    |
| -----: | ---------: | ------------: | -------------: | ------: | ----------------------- | ------------------------------------------------------------------------------------------- |
|    new | +4.054 KiB | 0.0% → 100.0% | 0 B → 4.05 KiB |  0 → 37 | `net/http.(*Client).Do` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/client.go:591` |

##### `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`)

| Change |        Delta |               % |                  Size |             Objects | Callee                                       | Location                                                                                          |
| -----: | -----------: | --------------: | --------------------: | ------------------: | -------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -3.6% | -304.916 KiB | -69.1% → -68.6% | -8.16 MiB → -8.46 MiB | -140,321 → -144,164 | `encoding/json.unquote`                      | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187` |
| -22.0% | -148.289 KiB |   -5.6% → -6.5% |   -673 KiB → -822 KiB |   -43,090 → -52,579 | `encoding/json.(*decodeState).convertNumber` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`  |

##### `encoding/json.(*decodeState).arrayInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`)

| Change |        Delta |               % |                Size |             Objects | Callee                                        | Location                                                                                          |
| -----: | -----------: | --------------: | ------------------: | ------------------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -0.5% | -303.351 KiB | -99.9% → -99.8% | -56.7 MiB → -57 MiB | -977,979 → -978,814 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `main.main` (`./main.go:66`)

| Change |        Delta |                 % |                  Size |             Objects | Callee                  | Location       |
| -----: | -----------: | ----------------: | --------------------: | ------------------: | ----------------------- | -------------- |
|  -0.6% | -326.113 KiB | -148.8% → -148.4% | -56.8 MiB → -57.1 MiB | -979,161 → -979,401 | `main.(*cache).fill`    | `./main.go:24` |
|    ~0% |   -4.938 KiB |     48.8% → 48.4% |              18.6 MiB |             43 → 41 | `main.(*cache).compact` | `./main.go:35` |

##### `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)

| Change |        Delta |       % |                  Size |             Objects | Callee      | Location       |
| -----: | -----------: | ------: | --------------------: | ------------------: | ----------- | -------------- |
|  -0.8% | -331.051 KiB | -100.0% | -38.2 MiB → -38.5 MiB | -979,118 → -979,360 | `main.main` | `./main.go:66` |

##### `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`)

| Change |        Delta |               % |                  Size |             Objects | Callee                                          | Location                                                                                          |
| -----: | -----------: | --------------: | --------------------: | ------------------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -4.3% |  -517.33 KiB | -20.8% → -21.6% | -11.8 MiB → -12.3 MiB | -379,885 → -397,322 | `encoding/json.(*decodeState).literalInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129` |
|  -0.6% | -355.651 KiB |          -99.9% | -56.7 MiB → -57.1 MiB | -977,999 → -978,858 | `encoding/json.(*decodeState).arrayInterface`   | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052` |
|  -0.5% | -277.956 KiB | -99.9% → -99.8% |   -56.8 MiB → -57 MiB | -979,093 → -979,324 | `encoding/json.(*decodeState).objectInterface`  | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |

##### `encoding/json.(*decodeState).object` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604`)

| Change |        Delta |       % |                  Size |             Objects | Callee                                         | Location                                                                                          |
| -----: | -----------: | ------: | --------------------: | ------------------: | ---------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  -0.6% | -326.113 KiB | -100.0% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.(*decodeState).objectInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078` |

##### `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`)

| Change |        Delta |               % |                  Size |             Objects | Callee                                        | Location                                                                                          |
| -----: | -----------: | --------------: | --------------------: | ------------------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|  +4.4% | +364.993 KiB | -14.1% → -13.4% | -8.01 MiB → -7.65 MiB | -415,692 → -397,003 | `encoding/json.unquote`                       | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187` |
|  -0.6% | -330.255 KiB |         -100.0% | -56.8 MiB → -57.1 MiB | -979,113 → -979,368 | `encoding/json.(*decodeState).valueInterface` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035` |

##### `encoding/json.(*decodeState).unmarshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173`)

| Change |        Delta |       % |                  Size |             Objects | Callee                               | Location                                                                                         |
| -----: | -----------: | ------: | --------------------: | ------------------: | ------------------------------------ | ------------------------------------------------------------------------------------------------ |
|  -0.6% | -326.113 KiB | -100.0% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.(*decodeState).value` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363` |

##### `encoding/json.(*decodeState).value` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:363`)

| Change |        Delta |       % |                  Size |             Objects | Callee                                | Location                                                                                         |
| -----: | -----------: | ------: | --------------------: | ------------------: | ------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -0.6% | -326.113 KiB | -100.0% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.(*decodeState).object` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:604` |

##### `encoding/json.Unmarshal` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102`)

| Change |        Delta |       % |                  Size |             Objects | Callee                                   | Location                                                                                         |
| -----: | -----------: | ------: | --------------------: | ------------------: | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -0.6% | -326.113 KiB | -100.0% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.(*decodeState).unmarshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:173` |

##### `main.(*cache).fill` (`./main.go:24`)

| Change |        Delta |       % |                  Size |             Objects | Callee                    | Location                                                                                         |
| -----: | -----------: | ------: | --------------------: | ------------------: | ------------------------- | ------------------------------------------------------------------------------------------------ |
|  -0.6% | -326.113 KiB | -100.0% | -56.8 MiB → -57.1 MiB | -979,157 → -979,397 | `encoding/json.Unmarshal` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:102` |

##### `internal/profile.init.func2` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`)

| Change |       Delta |             % |                Size |     Objects | Callee                           | Location                                                                                           |
| -----: | ----------: | ------------: | ------------------: | ----------: | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| -87.5% | -28.105 KiB | 77.6% → 30.2% | 32.1 KiB → 4.01 KiB | 1,113 → 171 | `internal/profile.decodeMessage` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255` |

##### `internal/profile.decodeInt64s` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286`)

|  Change |       Delta |             % |           Size | Objects | Callee                                         | Location                                                                                  |
| ------: | ----------: | ------------: | -------------: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------------- |
| removed | -24.093 KiB | 100.0% → 0.0% | 24.1 KiB → 0 B | 771 → 0 | `slices.Grow[go.shape.[]int64,go.shape.int64]` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420` |

##### `internal/profile.init.func18` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:333`)

|  Change |       Delta |             % |           Size | Objects | Callee                          | Location                                                                                           |
| ------: | ----------: | ------------: | -------------: | ------: | ------------------------------- | -------------------------------------------------------------------------------------------------- |
| removed | -24.093 KiB | 100.0% → 0.0% | 24.1 KiB → 0 B | 771 → 0 | `internal/profile.decodeInt64s` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286` |

##### `internal/profile.Parse` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:124`)

| Change |       Delta |             % |              Size |       Objects | Callee                               | Location                                                                                             |
| -----: | ----------: | ------------: | ----------------: | ------------: | ------------------------------------ | ---------------------------------------------------------------------------------------------------- |
|  -9.4% | -21.033 KiB | 95.6% → 95.2% | 223 KiB → 202 KiB | 2,723 → 2,221 | `internal/profile.parseUncompressed` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156` |

##### `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`)

| Change |       Delta |             % |                Size |       Objects | Callee                                   | Location                                                                                            |
| -----: | ----------: | ------------: | ------------------: | ------------: | ---------------------------------------- | --------------------------------------------------------------------------------------------------- |
| -20.6% | -16.014 KiB | 34.9% → 30.6% | 77.7 KiB → 61.7 KiB | 1,811 → 1,191 | `internal/profile.unmarshal`             | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:166`  |
|  -0.6% |      -881 B | 63.3% → 69.4% |   141 KiB → 140 KiB |   899 → 1,030 | `internal/profile.(*Profile).postDecode` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:209` |

##### `net/http.(*ServeMux).ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814`)

| Change |       Delta |      % |              Size |       Objects | Callee                           | Location                                                                                     |
| -----: | ----------: | -----: | ----------------: | ------------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
|  -9.0% | -21.033 KiB | 100.0% | 233 KiB → 212 KiB | 2,724 → 2,222 | `net/http.HandlerFunc.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285` |

##### `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`)

| Change |       Delta |      % |              Size |       Objects | Callee                 | Location                                                                                         |
| -----: | ----------: | -----: | ----------------: | ------------: | ---------------------- | ------------------------------------------------------------------------------------------------ |
|  -9.0% | -21.033 KiB | 100.0% | 233 KiB → 212 KiB | 2,724 → 2,222 | `net/http/pprof.Index` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394` |

##### `net/http.serverHandler.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:3302`)

| Change |       Delta |      % |              Size |       Objects | Callee                           | Location                                                                                     |
| -----: | ----------: | -----: | ----------------: | ------------: | -------------------------------- | -------------------------------------------------------------------------------------------- |
|  -9.0% | -21.033 KiB | 100.0% | 233 KiB → 212 KiB | 2,724 → 2,222 | `net/http.(*ServeMux).ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2814` |

##### `net/http/pprof.Index` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:394`)

| Change |       Delta |      % |              Size |       Objects | Callee                             | Location                                                                                         |
| -----: | ----------: | -----: | ----------------: | ------------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
|  -9.0% | -21.033 KiB | 100.0% | 233 KiB → 212 KiB | 2,724 → 2,222 | `net/http/pprof.handler.ServeHTTP` | `/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:251` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes retained in their leaf frame.

|  Change |        Delta |              % |                  Size |             Objects | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------: | -----------: | -------------: | --------------------: | ------------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   +5.7% |  +236.77 KiB |  -5.3% → -5.0% | -4.02 MiB → -3.79 MiB | -203,862 → -193,763 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|   +2.6% | +124.495 KiB |  -6.2% → -6.0% | -4.68 MiB → -4.56 MiB |   -16,869 → -15,031 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  +33.9% | +120.244 KiB |  -0.5% → -0.3% |   -355 KiB → -235 KiB |     -1,906 → -1,550 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                |
|   +7.2% |  +92.203 KiB |  -1.7% → -1.5% | -1.26 MiB → -1.17 MiB |   -68,426 → -63,124 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|   +8.1% |   +72.14 KiB |  -1.1% → -1.0% |   -886 KiB → -814 KiB |   -56,686 → -52,069 | `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|   +3.7% |    +69.8 KiB |  -2.5% → -2.4% | -1.86 MiB → -1.79 MiB |   -22,044 → -19,531 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  +34.5% |  +40.109 KiB |  -0.2% → -0.1% |  -116 KiB → -76.2 KiB |     -6,861 → -4,617 | `encoding/json.(*decodeState).arrayInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|   +8.7% |  +28.382 KiB |          -0.4% |   -325 KiB → -297 KiB |     -1,943 → -1,591 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                               |
|  +70.0% |  +28.062 KiB | -0.1% → >-0.1% |   -40.1 KiB → -12 KiB |       -2,393 → -769 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                              |
|  +75.0% |  +24.046 KiB |         >-0.1% | -32.1 KiB → -8.02 KiB |       -2,052 → -513 | `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`) |
|  +62.5% |  +21.438 KiB |         >-0.1% | -34.3 KiB → -12.9 KiB |           -60 → -22 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed |  +16.046 KiB |  >-0.1% → 0.0% |         -16 KiB → 0 B |            -684 → 0 | `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                          |
|  +10.8% |  +16.046 KiB |          -0.2% |   -148 KiB → -132 KiB |     -6,333 → -5,648 | `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                      |
|  +17.3% |  +15.976 KiB |          -0.1% | -92.4 KiB → -76.4 KiB |     -3,708 → -2,350 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                              |
|   +9.7% |  +12.046 KiB |  -0.2% → -0.1% |   -124 KiB → -112 KiB |     -3,983 → -3,598 | `encoding/json.(*decodeState).arrayInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                |
|  +15.0% |  +12.023 KiB |          -0.1% | -80.2 KiB → -68.1 KiB |     -5,130 → -4,360 | `encoding/json.(*decodeState).convertNumber` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +17.6% |  +12.023 KiB |          -0.1% | -68.1 KiB → -56.1 KiB |     -4,360 → -3,591 | `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                |
|  +50.0% |  +12.023 KiB |         >-0.1% |     -24 KiB → -12 KiB |       -1,539 → -769 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                |
|   +6.3% |   +8.877 KiB |          -0.2% |   -141 KiB → -132 KiB |         -642 → -968 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                 |
|     new |   +8.477 KiB |   0.0% → <0.1% |        0 B → 8.48 KiB |              0 → 18 | `runtime.mallocgc` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/malloc.go:1067`) ← `runtime.newobject` (2156) ← `runtime.malg` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:5273`) ← `runtime.newproc1` (5313) ← `runtime.newproc.func1` (5298) ← `runtime.systemstack` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/asm_arm64.s:353`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

### Improvements

Call stacks with the largest decrease in bytes retained in their leaf frame.

|  Change |        Delta |               % |                  Size |           Objects | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------: | -----------: | --------------: | --------------------: | ----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -10.2% | -196.314 KiB |   -2.5% → -2.7% | -1.88 MiB → -2.07 MiB | -34,628 → -39,324 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|   -4.4% | -178.525 KiB |   -5.2% → -5.4% | -3.94 MiB → -4.12 MiB | -63,447 → -65,373 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -13.8% | -131.245 KiB |   -1.2% → -1.4% |  -950 KiB → -1.06 MiB |   -5,235 → -6,488 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                               |
|   -1.3% | -129.721 KiB | -13.0% → -13.1% | -9.84 MiB → -9.97 MiB | -34,156 → -31,176 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|   -6.5% |  -92.179 KiB |   -1.8% → -1.9% | -1.38 MiB → -1.47 MiB | -90,288 → -96,187 | `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -54.5% |   -72.14 KiB |   -0.2% → -0.3% |   -132 KiB → -204 KiB |  -8,464 → -13,081 | `encoding/json.(*decodeState).convertNumber` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|   -2.8% |  -64.495 KiB |           -3.0% | -2.24 MiB → -2.31 MiB | -13,464 → -14,767 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| -111.1% |  -52.299 KiB |           -0.1% | -47.1 KiB → -99.4 KiB |         -20 → -44 | `encoding/json.(*decodeState).arrayInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1052`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -30.6% |   -49.35 KiB |   -0.2% → -0.3% |   -161 KiB → -210 KiB |     -858 → -1,248 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                 |
|  -12.5% |  -44.085 KiB |           -0.5% |   -353 KiB → -397 KiB | -22,572 → -25,393 | `encoding/json.(*decodeState).convertNumber` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| -157.1% |  -44.085 KiB |  >-0.1% → -0.1% | -28.1 KiB → -72.1 KiB |   -1,795 → -4,617 | `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                |
|  -12.3% |  -32.093 KiB |   -0.3% → -0.4% |   -261 KiB → -293 KiB | -11,125 → -12,495 | `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|   -1.6% |  -24.102 KiB |           -2.0% |  -1.5 MiB → -1.53 MiB |  -9,679 → -10,515 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |  -24.093 KiB |    <0.1% → 0.0% |        24.1 KiB → 0 B |           771 → 0 | `slices.Grow[go.shape.[]int64,go.shape.int64]` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/slices/slices.go:420`) ← `internal/profile.decodeInt64s` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:286`) ← `internal/profile.init.func18` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:333`) ← `internal/profile.decodeMessage` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255`) ← `internal/profile.init.func2` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/encode.go:145`) ← `internal/profile.decodeMessage` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/proto.go:255`) ← `internal/profile.unmarshal` (166) ← `internal/profile.parseUncompressed` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/internal/profile/profile.go:156`) ← `internal/profile.Parse` (124) ← `net/http/pprof.collectProfile` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/pprof/pprof.go:340`) ← `net/http/pprof.handler.serveDeltaProfile` (276) ← `net/http/pprof.handler.ServeHTTP` (251) ← `net/http/pprof.Index` (394) ← `net/http.HandlerFunc.ServeHTTP` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/net/http/server.go:2285`) ← `net/http.(*ServeMux).ServeHTTP` (2814) ← `net/http.serverHandler.ServeHTTP` (3302) ← `net/http.(*conn).serve` (1897) |
|  -46.2% |  -24.046 KiB |           -0.1% | -52.1 KiB → -76.1 KiB |   -3,334 → -4,873 | `encoding/json.(*decodeState).convertNumber` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:838`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                          |
|   -7.7% |  -24.046 KiB |           -0.4% |   -313 KiB → -337 KiB | -20,007 → -21,545 | `encoding/json.(*decodeState).literalInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1129`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -10.2% |  -20.711 KiB |           -0.3% |   -202 KiB → -223 KiB |   -1,218 → -1,292 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                  |
|     new |  -20.058 KiB |   0.0% → >-0.1% |       0 B → -20.1 KiB |          0 → -855 | `encoding/json.(*decodeState).valueInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1035`) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                         |
|   -6.8% |  -19.806 KiB |           -0.4% |   -289 KiB → -309 KiB | -12,701 → -14,359 | `encoding/json.unquote` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1187`) ← `encoding/json.(*decodeState).literalInterface` (1129) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                              |
|   -0.1% |  -17.054 KiB | -20.0% → -19.9% | -15.1 MiB → -15.2 MiB | -40,846 → -45,142 | `encoding/json.(*decodeState).objectInterface` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/encoding/json/decode.go:1078`) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).arrayInterface` (1052) ← `encoding/json.(*decodeState).valueInterface` (1035) ← `encoding/json.(*decodeState).objectInterface` (1078) ← `encoding/json.(*decodeState).object` (604) ← `encoding/json.(*decodeState).value` (363) ← `encoding/json.(*decodeState).unmarshal` (173) ← `encoding/json.Unmarshal` (102) ← `main.(*cache).fill` (`./main.go:24`) ← `main.main` (66) ← `runtime.main` (`/nix/store/7ycp8j45iay38g9mjaxmy4jhwdsrb47y-go-1.26.3/share/go/src/runtime/proc.go:149`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
