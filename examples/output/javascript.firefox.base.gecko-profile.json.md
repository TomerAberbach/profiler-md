# CPU and sampling profile

Spent 4.00s and collected 16,426 samples in a 9.19s recording (0.44 cores busy on average).

| Category         |     % |    Time | Samples |
| ---------------- | ----: | ------: | ------: |
| Native           | 48.1% |   1.93s |  15,895 |
| Third-party      | 41.7% |   1.67s |     425 |
| Standard library |  5.0% | 201.9ms |      49 |
| JIT              |  5.0% | 200.4ms |      55 |
| Ours             |  0.1% |   2.7ms |       2 |

Paths starting with `./` or `../` are relative to `http://127.0.0.1:52789/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── … 4.00s (99.9%) 0x27744 at file:///lib/aarch64-linux-gnu/libc.so.6
    ├── 3.40s (84.9%) 0xb356c at file:///opt/firefox/firefox-bin
    │   └── 3.40s (84.9%) XRE_InitChildProcess
    │       ├── 3.38s (84.4%) 0x4ca27c4 at file:///opt/firefox/libxul.so
    │       │   └── 3.38s (84.4%) 0x48b1654
    │       │       ├── … 3.19s (79.6%) 0x368574c at file:///opt/firefox/libxul.so
    │       │       │   ├── … 3.15s (78.6%) 0x3adfe30 at file:///opt/firefox/libxul.so
    │       │       │   │   ├── … 3.12s (77.9%) js::RunScript
    │       │       │   │   │   ├── … 2.43s (60.6%) (anonymous) at ./ line 4 > injectedScript
    │       │       │   │   │   │   ├── … 2.38s (59.6%) globalThis.buildAndRetainDom at ./workload.mjs:1:32
    │       │       │   │   │   │   │   ├── 2.16s (53.9%) chartLayouts at 116:24
    │       │       │   │   │   │   │   │   ├── … 1.12s (27.9%) t.forceSimulation/h/< at ./node_modules/d3/dist/d3.min.js:2:235702
    │       │       │   │   │   │   │   │   │   ├── 731.5ms (18.3%) f at 2:233452
    │       │       │   │   │   │   │   │   │   │   ├── 628.9ms (15.7%, self 5.0%, self 10.0% globally) Fc.visit at 2:105700
    │       │       │   │   │   │   │   │   │   │   │   ├── 233.2ms (5.8%, self 6.4% globally) h at 2:233884
    │       │       │   │   │   │   │   │   │   │   │   ├── 70.6ms (1.8%, self 2.5% globally) Cc at 2:101940
    │       │       │   │   │   │   │   │   │   │   │   └── 124.3ms (3.1%) 11 more callees, led by (1.6%) Minor GC
    │       │       │   │   │   │   │   │   │   │   └── 101.5ms (2.5%) 2 more callees, led by (1.4%) $c at 2:102069
    │       │       │   │   │   │   │   │   │   └── 385.4ms (9.6%) a at 2:231005
    │       │       │   │   │   │   │   │   │       ├── 342.7ms (8.6%, self 2.8%) Fc.visit at 2:105700
    │       │       │   │   │   │   │   │   │       │   ├── 150.2ms (3.8%, self 4.4% globally) g at 2:231166
    │       │       │   │   │   │   │   │   │       │   └── 82.3ms (2.1%) 8 more callees, led by (0.7%) Cc at 2:101940
    │       │       │   │   │   │   │   │   │       └── 42.7ms (1.1%) 2 more callees, led by (0.6%) $c at 2:102069
    │       │       │   │   │   │   │   │   ├── 728.5ms (18.2%) d at ./node_modules/d3/dist/d3.min.js:2:223501
    │       │       │   │   │   │   │   │   │   ├── … 603.1ms (15.1%, self 7.7%, self 8.5% globally) iu/o/< at ./node_modules/d3/dist/d3.min.js:2:77113
    │       │       │   │   │   │   │   │   │   │   └── 292.3ms (7.3%, self 3.8%, self 4.4% globally) forEach at self-hosted:107:22
    │       │       │   │   │   │   │   │   │   │       └── 138.6ms (3.5%) 2 more callees, led by (3.4%) p at ./node_modules/d3/dist/d3.min.js:2:77577
    │       │       │   │   │   │   │   │   │   └── 101.2ms (2.5%) h at 2:223150
    │       │       │   │   │   │   │   │   │       └── 99.1ms (2.5%) d/< at 2:1144
    │       │       │   │   │   │   │   │   │           ├── … 27.9ms (0.7%, self 1.8% globally) 0x9d208 at file:///lib/aarch64-linux-gnu/libc.so.6
    │       │       │   │   │   │   │   │   │           └── 69.9ms (1.7%) 2 more callees, led by (1.2%) p at 2:1697
    │       │       │   │   │   │   │   │   └── 308.5ms (7.7%) 12 more callees, led by (4.8%) attr at ./node_modules/d3/dist/d3.min.js:2:25709
    │       │       │   │   │   │   │   └── 224.4ms (5.6%) 7 more callees, led by (3.1%) call at ./node_modules/d3/dist/d3.min.js:2:25192
    │       │       │   │   │   │   └── 39.9ms (1.0%) globalThis.buildAndRetainDom at ./workload.mjs:1:32 …
    │       │       │   │   │   └── 691.6ms (17.3%) 27 more callees, led by (7.1%) chartLayouts at ./workload.mjs:116:24
    │       │       │   │   └── 31.2ms (0.8%) 4 more callees, led by (0.7%) Task PContent::Msg_AsyncMessage
    │       │       │   └── 36.9ms (0.9%) 2 more callees, led by (0.9%) 0x3687120
    │       │       └── … 192.9ms (4.8%) 0x36856a8 at file:///opt/firefox/libxul.so …
    │       └── 21.5ms (0.5%) 2 more callees, led by (0.5%) 0x4ca2774 at file:///opt/firefox/libxul.so
    └── 601.0ms (15.0%) 0xb36a0 at file:///opt/firefox/firefox-bin …
```

## CPU

### Hottest functions

#### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function        | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 10.0% | 401.0ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105700` |
|  8.5% | 341.2ms | `iu/o/<`        | `./node_modules/d3/dist/d3.min.js:2:77113`  |
|  6.4% | 254.5ms | `h`             | `./node_modules/d3/dist/d3.min.js:2:233884` |
|  4.4% | 176.1ms | `forEach`       | `self-hosted:107:22`                        |
|  4.4% | 175.7ms | `g`             | `./node_modules/d3/dist/d3.min.js:2:231166` |
|  2.5% |  99.8ms | `Cc`            | `./node_modules/d3/dist/d3.min.js:2:101940` |
|  2.4% |  96.0ms | `0xe1c40`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  2.3% |  91.9ms | `0xe7c28`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  2.2% |  87.8ms | `y/<`           | `./node_modules/d3/dist/d3.min.js:2:2114`   |
|  1.8% |  73.6ms | `0x9d208`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  1.7% |  68.4ms | `kc`            | `./node_modules/d3/dist/d3.min.js:2:101413` |
|  1.2% |  46.1ms | `0x55588`       | `file:///opt/firefox/firefox-bin`           |
|  1.1% |  45.1ms | `0x331ab9c`     | `file:///opt/firefox/libxul.so`             |
|  1.1% |  43.4ms | `0x39ab9cc`     | `file:///opt/firefox/libxul.so`             |
|  0.9% |  37.7ms | `0x353e764`     | `file:///opt/firefox/libxul.so`             |
|  0.9% |  36.6ms | `0x362002c`     | `file:///opt/firefox/libxul.so`             |
|  0.7% |  26.2ms | `p`             | `./node_modules/d3/dist/d3.min.js:2:77577`  |
|  0.6% |  25.5ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106068` |
|  0.6% |  24.7ms | `0x9d1f0`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  0.6% |  22.5ms | `0x9e620`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Native

|    % |   Time | Function    | Location                                  |
| ---: | -----: | ----------- | ----------------------------------------- |
| 2.4% | 96.0ms | `0xe1c40`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 2.3% | 91.9ms | `0xe7c28`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 1.8% | 73.6ms | `0x9d208`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 1.2% | 46.1ms | `0x55588`   | `file:///opt/firefox/firefox-bin`         |
| 1.1% | 45.1ms | `0x331ab9c` | `file:///opt/firefox/libxul.so`           |
| 1.1% | 43.4ms | `0x39ab9cc` | `file:///opt/firefox/libxul.so`           |
| 0.9% | 37.7ms | `0x353e764` | `file:///opt/firefox/libxul.so`           |
| 0.9% | 36.6ms | `0x362002c` | `file:///opt/firefox/libxul.so`           |
| 0.6% | 24.7ms | `0x9d1f0`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 0.6% | 22.5ms | `0x9e620`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 0.5% | 21.9ms | `0x9d200`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 0.5% | 21.8ms | `0x389fcb4` | `file:///opt/firefox/libxul.so`           |
| 0.5% | 21.7ms | `0x373ba78` | `file:///opt/firefox/libxul.so`           |
| 0.5% | 20.0ms | `0x83c3758` | `file:///opt/firefox/libxul.so`           |
| 0.5% | 19.7ms | `0x3d47dd0` | `file:///opt/firefox/libxul.so`           |
| 0.5% | 18.4ms | `0x850f6f0` | `file:///opt/firefox/libxul.so`           |
| 0.4% | 16.7ms | `0x3324578` | `file:///opt/firefox/libxul.so`           |
| 0.4% | 16.6ms | `0xe7f4c`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 0.4% | 16.3ms | `0x38a1bc0` | `file:///opt/firefox/libxul.so`           |
| 0.4% | 16.2ms | `0x33b93c4` | `file:///opt/firefox/libxul.so`           |

###### Third-party

|     % |    Time | Function                   | Location                                    |
| ----: | ------: | -------------------------- | ------------------------------------------- |
| 10.0% | 401.0ms | `Fc.visit`                 | `./node_modules/d3/dist/d3.min.js:2:105700` |
|  8.5% | 341.2ms | `iu/o/<`                   | `./node_modules/d3/dist/d3.min.js:2:77113`  |
|  6.4% | 254.5ms | `h`                        | `./node_modules/d3/dist/d3.min.js:2:233884` |
|  4.4% | 175.7ms | `g`                        | `./node_modules/d3/dist/d3.min.js:2:231166` |
|  2.5% |  99.8ms | `Cc`                       | `./node_modules/d3/dist/d3.min.js:2:101940` |
|  2.2% |  87.8ms | `y/<`                      | `./node_modules/d3/dist/d3.min.js:2:2114`   |
|  1.7% |  68.4ms | `kc`                       | `./node_modules/d3/dist/d3.min.js:2:101413` |
|  0.7% |  26.2ms | `p`                        | `./node_modules/d3/dist/d3.min.js:2:77577`  |
|  0.6% |  25.5ms | `Fc.visitAfter`            | `./node_modules/d3/dist/d3.min.js:2:106068` |
|  0.6% |  22.5ms | `l`                        | `./node_modules/d3/dist/d3.min.js:2:233647` |
|  0.5% |  21.1ms | `Ot/<`                     | `./node_modules/d3/dist/d3.min.js:2:16259`  |
|  0.4% |  15.2ms | `l`                        | `./node_modules/d3/dist/d3.min.js:2:232102` |
|  0.3% |  12.5ms | `t.treemap/s.paddingRight` | `./node_modules/d3/dist/d3.min.js:2:270687` |
|  0.3% |  11.1ms | `data`                     | `./node_modules/d3/dist/d3.min.js:2:23459`  |
|  0.3% |  10.5ms | `Fg`                       | `./node_modules/d3/dist/d3.min.js:2:156969` |
|  0.3% |  10.2ms | `au`                       | `./node_modules/d3/dist/d3.min.js:2:79111`  |
|  0.2% |   9.1ms | `hn/<`                     | `./node_modules/d3/dist/d3.min.js:2:18176`  |
|  0.2% |   7.4ms | `Fc.addAll`                | `./node_modules/d3/dist/d3.min.js:2:103106` |
|  0.2% |   7.1ms | `each`                     | `./node_modules/d3/dist/d3.min.js:2:25558`  |
|  0.2% |   6.3ms | `render`                   | `./node_modules/d3/dist/d3.min.js:2:88990`  |

###### Standard library

|     % |    Time | Function                              | Location                                                         |
| ----: | ------: | ------------------------------------- | ---------------------------------------------------------------- |
|  4.4% | 176.1ms | `forEach`                             | `self-hosted:107:22`                                             |
|  0.2% |   6.9ms | `96/b.prototype._createToken`         | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:7219`     |
|  0.1% |   3.7ms | `from`                                | `self-hosted:475:19`                                             |
|  0.1% |   3.6ms | `next`                                | `self-hosted:354:27`                                             |
|  0.1% |   3.1ms | `substring`                           | `self-hosted:4534:26`                                            |
|  0.1% |   2.0ms | `isNaN`                               | `self-hosted:2623:22`                                            |
| <0.1% |   1.5ms | `forEach`                             | `self-hosted:2503:20`                                            |
| <0.1% |   1.4ms | `loadMessagesForProvider/<.messages<` | `resource:///modules/asrouter/ASRouter.sys.mjs:655:14`           |
| <0.1% |   1.2ms | `map`                                 | `self-hosted:125:18`                                             |
| <0.1% |   1.2ms | `94/e.prototype.eval`                 | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4286`     |
| <0.1% |   1.0ms | `createContextWithTimeout`            | `resource://messaging-system/targeting/Targeting.sys.mjs:107:27` |
| <0.1% |   0.3ms | `_setTimeoutOrIsInterval`             | `resource://gre/modules/Timer.sys.mjs:37:33`                     |

###### JIT

|    % |   Time | Function         | Location    |
| ---: | -----: | ---------------- | ----------- |
| 0.6% | 22.1ms | `0x206082478008` | `<unknown>` |
| 0.5% | 20.1ms | `0x206082478368` | `<unknown>` |
| 0.5% | 19.6ms | `0x2060824783b4` | `<unknown>` |
| 0.4% | 17.8ms | `0x206082478394` | `<unknown>` |
| 0.4% | 14.6ms | `0x206082689970` | `<unknown>` |
| 0.3% | 11.5ms | `0x2060824783c0` | `<unknown>` |
| 0.2% |  9.6ms | `0x2060825a64cc` | `<unknown>` |
| 0.2% |  8.5ms | `0x3bb142bccdd0` | `<unknown>` |
| 0.2% |  8.4ms | `0x2060825e1ca0` | `<unknown>` |
| 0.2% |  7.9ms | `0x20608247843c` | `<unknown>` |
| 0.1% |  6.0ms | `0x206082510b30` | `<unknown>` |
| 0.1% |  5.3ms | `0x206082478370` | `<unknown>` |
| 0.1% |  5.2ms | `0x206082564eb4` | `<unknown>` |
| 0.1% |  3.7ms | `0x2060824ed3c0` | `<unknown>` |
| 0.1% |  3.5ms | `0x206082478398` | `<unknown>` |
| 0.1% |  3.4ms | `0x206082478448` | `<unknown>` |
| 0.1% |  2.9ms | `0x2060824783a8` | `<unknown>` |
| 0.1% |  2.8ms | `0x20608253c7c0` | `<unknown>` |
| 0.1% |  2.7ms | `0x206082478444` | `<unknown>` |
| 0.1% |  2.3ms | `0x20608251cd80` | `<unknown>` |

##### Lines

Lines with the largest contribution to each function's self time.

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`)

|      % |    Time | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% | 401.0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % |    Time | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% | 341.2ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233884`)

|      % |    Time | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% | 254.5ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `forEach` (`self-hosted:107:22`)

|      % |    Time | Location          |
| -----: | ------: | ----------------- |
| 100.0% | 176.1ms | `self-hosted:107` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231166`)

|      % |    Time | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% | 175.7ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Cc` (`./node_modules/d3/dist/d3.min.js:2:101940`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 99.8ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 87.8ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101413`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 68.4ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77577`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 26.2ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106068`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 25.5ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:233647`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 22.5ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 21.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:232102`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 15.2ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `t.treemap/s.paddingRight` (`./node_modules/d3/dist/d3.min.js:2:270687`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 12.5ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `data` (`./node_modules/d3/dist/d3.min.js:2:23459`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 11.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fg` (`./node_modules/d3/dist/d3.min.js:2:156969`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 10.5ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `au` (`./node_modules/d3/dist/d3.min.js:2:79111`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 10.2ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 9.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103106`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 7.4ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 7.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `96/b.prototype._createToken` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:7219`)

|      % |  Time | Location                                                |
| -----: | ----: | ------------------------------------------------------- |
| 100.0% | 6.9ms | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1` |

###### `render` (`./node_modules/d3/dist/d3.min.js:2:88990`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 6.3ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `from` (`self-hosted:475:19`)

|      % |  Time | Location          |
| -----: | ----: | ----------------- |
| 100.0% | 3.7ms | `self-hosted:475` |

###### `next` (`self-hosted:354:27`)

|      % |  Time | Location          |
| -----: | ----: | ----------------- |
| 100.0% | 3.6ms | `self-hosted:354` |

###### `substring` (`self-hosted:4534:26`)

|      % |  Time | Location           |
| -----: | ----: | ------------------ |
| 100.0% | 3.1ms | `self-hosted:4534` |

###### `isNaN` (`self-hosted:2623:22`)

|      % |  Time | Location           |
| -----: | ----: | ------------------ |
| 100.0% | 2.0ms | `self-hosted:2623` |

###### `forEach` (`self-hosted:2503:20`)

|      % |  Time | Location           |
| -----: | ----: | ------------------ |
| 100.0% | 1.5ms | `self-hosted:2503` |

###### `loadMessagesForProvider/<.messages<` (`resource:///modules/asrouter/ASRouter.sys.mjs:655:14`)

|      % |  Time | Location                                            |
| -----: | ----: | --------------------------------------------------- |
| 100.0% | 1.4ms | `resource:///modules/asrouter/ASRouter.sys.mjs:660` |

###### `map` (`self-hosted:125:18`)

|      % |  Time | Location          |
| -----: | ----: | ----------------- |
| 100.0% | 1.2ms | `self-hosted:125` |

###### `94/e.prototype.eval` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4286`)

|      % |  Time | Location                                                |
| -----: | ----: | ------------------------------------------------------- |
| 100.0% | 1.2ms | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1` |

###### `createContextWithTimeout` (`resource://messaging-system/targeting/Targeting.sys.mjs:107:27`)

|      % |  Time | Location                                                      |
| -----: | ----: | ------------------------------------------------------------- |
| 100.0% | 1.0ms | `resource://messaging-system/targeting/Targeting.sys.mjs:109` |

###### `_setTimeoutOrIsInterval` (`resource://gre/modules/Timer.sys.mjs:37:33`)

|      % |  Time | Location                                  |
| -----: | ----: | ----------------------------------------- |
| 100.0% | 0.3ms | `resource://gre/modules/Timer.sys.mjs:37` |

##### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`)

|     % |    Time | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 64.1% | 257.1ms | `f`    | `./node_modules/d3/dist/d3.min.js:2:233452` |
| 35.9% | 144.0ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231005` |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % |    Time | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% | 341.2ms | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233884`)

|      % |    Time | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% | 254.5ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `forEach` (`self-hosted:107:22`)

|     % |    Time | Caller   | Location                                    |
| ----: | ------: | -------- | ------------------------------------------- |
| 99.5% | 175.2ms | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113`  |
|  0.5% |   0.9ms | `y`      | `./node_modules/d3/dist/d3.min.js:2:223767` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231166`)

|      % |    Time | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% | 175.7ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `Cc` (`./node_modules/d3/dist/d3.min.js:2:101940`)

|      % |   Time | Caller     | Location                                    |
| -----: | -----: | ---------- | ------------------------------------------- |
| 100.0% | 99.8ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 96.0ms | `0x3689b10` | `file:///opt/firefox/libxul.so` |

###### `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Caller      | Location                          |
| ----: | -----: | ----------- | --------------------------------- |
| 30.6% | 28.1ms | `0x3682a30` | `file:///opt/firefox/libxul.so`   |
| 18.9% | 17.3ms | `0x10a744`  | `file:///opt/firefox/firefox-bin` |
|  9.8% |  9.0ms | `0x36827b8` | `file:///opt/firefox/libxul.so`   |
|  9.5% |  8.8ms | `0x5425a24` | `file:///opt/firefox/libxul.so`   |
|  5.7% |  5.3ms | `0x3dc3a24` | `file:///opt/firefox/libxul.so`   |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

|     % |   Time | Caller | Location                                  |
| ----: | -----: | ------ | ----------------------------------------- |
| 66.8% | 58.6ms | `p`    | `./node_modules/d3/dist/d3.min.js:2:1697` |
| 33.2% | 29.2ms | `g`    | `./node_modules/d3/dist/d3.min.js:2:1758` |

###### `0x9d208` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Caller      | Location                          |
| ----: | -----: | ----------- | --------------------------------- |
| 45.4% | 33.4ms | `0x3ff5794` | `file:///opt/firefox/libxul.so`   |
| 21.1% | 15.6ms | `0x7df30`   | `file:///opt/firefox/firefox-bin` |
| 12.0% |  8.8ms | `0x6e144`   | `file:///opt/firefox/firefox-bin` |
|  7.5% |  5.5ms | `0x851c1ec` | `file:///opt/firefox/libxul.so`   |
|  5.8% |  4.3ms | `0x4033b98` | `file:///opt/firefox/libxul.so`   |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101413`)

|      % |   Time | Caller      | Location                                    |
| -----: | -----: | ----------- | ------------------------------------------- |
| 100.0% | 68.4ms | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103106` |

###### `0x55588` (`file:///opt/firefox/firefox-bin`)

|     % |   Time | Caller      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 98.4% | 45.3ms | `0x373a104` | `file:///opt/firefox/libxul.so` |
|  1.6% |  0.8ms | `0x38a1bb8` | `file:///opt/firefox/libxul.so` |

###### `0x331ab9c` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Caller      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 81.9% | 36.9ms | `0x373d4a8` | `file:///opt/firefox/libxul.so` |
| 12.3% |  5.5ms | `0x37366bc` | `file:///opt/firefox/libxul.so` |
|  5.8% |  2.6ms | `0x373b710` | `file:///opt/firefox/libxul.so` |

###### `0x39ab9cc` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Caller      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 54.2% | 23.5ms | `0x3994178` | `file:///opt/firefox/libxul.so` |
| 21.1% |  9.2ms | `0x39925a0` | `file:///opt/firefox/libxul.so` |
| 12.9% |  5.6ms | `0x3994504` | `file:///opt/firefox/libxul.so` |
|  7.7% |  3.3ms | `0x3993578` | `file:///opt/firefox/libxul.so` |
|  2.1% |  0.9ms | `0x39aa124` | `file:///opt/firefox/libxul.so` |

###### `0x353e764` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Caller      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 49.6% | 18.7ms | `0x3543f68` | `file:///opt/firefox/libxul.so` |
| 25.5% |  9.6ms | `0x353cd74` | `file:///opt/firefox/libxul.so` |
| 14.2% |  5.3ms | `0x3543b98` | `file:///opt/firefox/libxul.so` |
| 10.7% |  4.0ms | `0x3547774` | `file:///opt/firefox/libxul.so` |

###### `0x362002c` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 36.6ms | `0x361fea4` | `file:///opt/firefox/libxul.so` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77577`)

|      % |   Time | Caller    | Location             |
| -----: | -----: | --------- | -------------------- |
| 100.0% | 26.2ms | `forEach` | `self-hosted:107:22` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106068`)

|     % |   Time | Caller | Location                                    |
| ----: | -----: | ------ | ------------------------------------------- |
| 63.5% | 16.2ms | `f`    | `./node_modules/d3/dist/d3.min.js:2:233452` |
| 36.5% |  9.3ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231005` |

###### `0x9d1f0` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Caller      | Location                          |
| ----: | ----: | ----------- | --------------------------------- |
| 38.9% | 9.6ms | `0x3554b24` | `file:///opt/firefox/libxul.so`   |
| 32.6% | 8.1ms | `0x6e144`   | `file:///opt/firefox/firefox-bin` |
| 23.2% | 5.7ms | `0x46f4448` | `file:///opt/firefox/libxul.so`   |
|  5.3% | 1.3ms | `0x3ff5794` | `file:///opt/firefox/libxul.so`   |

###### `0x9e620` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Caller      | Location                          |
| ----: | ----: | ----------- | --------------------------------- |
| 34.4% | 7.7ms | `0x3dd9c`   | `file:///opt/firefox/firefox-bin` |
| 23.0% | 5.2ms | `0x64788`   | `file:///opt/firefox/firefox-bin` |
| 20.0% | 4.5ms | `0x7bebc`   | `file:///opt/firefox/firefox-bin` |
| 16.4% | 3.7ms | `0x39bf8e8` | `file:///opt/firefox/libxul.so`   |
|  6.2% | 1.4ms | `0x3551ce4` | `file:///opt/firefox/libxul.so`   |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:233647`)

|      % |   Time | Caller          | Location                                    |
| -----: | -----: | --------------- | ------------------------------------------- |
| 100.0% | 22.5ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106068` |

###### `0x206082478008` (`<unknown>`)

|      % |   Time | Caller     | Location                                    |
| -----: | -----: | ---------- | ------------------------------------------- |
| 100.0% | 22.1ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `0x9d200` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Caller      | Location                        |
| ----: | ----: | ----------- | ------------------------------- |
| 30.5% | 6.7ms | `0x440304c` | `file:///opt/firefox/libxul.so` |
| 27.3% | 6.0ms | `0x440159c` | `file:///opt/firefox/libxul.so` |
| 15.1% | 3.3ms | `0x851c1ec` | `file:///opt/firefox/libxul.so` |
| 14.3% | 3.1ms | `0x4400d58` | `file:///opt/firefox/libxul.so` |
| 12.8% | 2.8ms | `0x440136c` | `file:///opt/firefox/libxul.so` |

###### `0x389fcb4` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 21.8ms | `0x3f49580` | `file:///opt/firefox/libxul.so` |

###### `0x373ba78` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 21.7ms | `0x36c72f4` | `file:///opt/firefox/libxul.so` |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

|      % |   Time | Caller          | Location    |
| -----: | -----: | --------------- | ----------- |
| 100.0% | 21.1ms | `js::RunScript` | `<unknown>` |

###### `0x206082478368` (`<unknown>`)

|      % |   Time | Caller     | Location                                    |
| -----: | -----: | ---------- | ------------------------------------------- |
| 100.0% | 20.1ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `0x83c3758` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 20.0ms | `0x4ef6bb0` | `file:///opt/firefox/libxul.so` |

###### `0x3d47dd0` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 19.7ms | `0x3d47800` | `file:///opt/firefox/libxul.so` |

###### `0x2060824783b4` (`<unknown>`)

|     % |   Time | Caller      | Location                                    |
| ----: | -----: | ----------- | ------------------------------------------- |
| 71.4% | 14.0ms | `hv/w/<`    | `./node_modules/d3/dist/d3.min.js:2:165835` |
| 16.2% |  3.2ms | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103106` |
| 12.4% |  2.4ms | `Fc.visit`  | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `0x850f6f0` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller           | Location    |
| -----: | -----: | ---------------- | ----------- |
| 100.0% | 18.4ms | `0x20608246fe44` | `<unknown>` |

###### `0x206082478394` (`<unknown>`)

|      % |   Time | Caller     | Location                                    |
| -----: | -----: | ---------- | ------------------------------------------- |
| 100.0% | 17.8ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `0x3324578` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Caller      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 67.9% | 11.3ms | `0x334dcbc` | `file:///opt/firefox/libxul.so` |
| 32.1% |  5.4ms | `0x3718bb8` | `file:///opt/firefox/libxul.so` |

###### `0xe7f4c` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % |   Time | Caller    | Location                          |
| -----: | -----: | --------- | --------------------------------- |
| 100.0% | 16.6ms | `0x9fb2c` | `file:///opt/firefox/firefox-bin` |

###### `0x38a1bc0` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 16.3ms | `0x389f3b8` | `file:///opt/firefox/libxul.so` |

###### `0x33b93c4` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 16.2ms | `0x530ce70` | `file:///opt/firefox/libxul.so` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:232102`)

|      % |   Time | Caller                  | Location                                    |
| -----: | -----: | ----------------------- | ------------------------------------------- |
| 100.0% | 15.2ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702` |

###### `0x206082689970` (`<unknown>`)

|      % |   Time | Caller | Location                                   |
| -----: | -----: | ------ | ------------------------------------------ |
| 100.0% | 14.6ms | `from` | `./node_modules/d3/dist/d3.min.js:2:94301` |

###### `t.treemap/s.paddingRight` (`./node_modules/d3/dist/d3.min.js:2:270687`)

|      % |   Time | Caller                     | Location                                    |
| -----: | -----: | -------------------------- | ------------------------------------------- |
| 100.0% | 12.5ms | `t.treemap/s.paddingOuter` | `./node_modules/d3/dist/d3.min.js:2:270468` |

###### `0x2060824783c0` (`<unknown>`)

|      % |   Time | Caller    | Location             |
| -----: | -----: | --------- | -------------------- |
| 100.0% | 11.5ms | `forEach` | `self-hosted:107:22` |

###### `data` (`./node_modules/d3/dist/d3.min.js:2:23459`)

|      % |   Time | Caller         | Location                |
| -----: | -----: | -------------- | ----------------------- |
| 100.0% | 11.1ms | `chartLayouts` | `./workload.mjs:116:24` |

###### `Fg` (`./node_modules/d3/dist/d3.min.js:2:156969`)

|      % |   Time | Caller | Location                                    |
| -----: | -----: | ------ | ------------------------------------------- |
| 100.0% | 10.5ms | `t`    | `./node_modules/d3/dist/d3.min.js:2:257469` |

###### `au` (`./node_modules/d3/dist/d3.min.js:2:79111`)

|      % |   Time | Caller   | Location                                   |
| -----: | -----: | -------- | ------------------------------------------ |
| 100.0% | 10.2ms | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113` |

###### `0x2060825a64cc` (`<unknown>`)

|      % |  Time | Caller | Location                                    |
| -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 9.6ms | `h`    | `./node_modules/d3/dist/d3.min.js:2:223150` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|      % |  Time | Caller | Location                                   |
| -----: | ----: | ------ | ------------------------------------------ |
| 100.0% | 9.1ms | `each` | `./node_modules/d3/dist/d3.min.js:2:25558` |

###### `0x3bb142bccdd0` (`<unknown>`)

|      % |  Time | Caller                     | Location                                                |
| -----: | ----: | -------------------------- | ------------------------------------------------------- |
| 100.0% | 8.5ms | `_shouldSkipForAutomation` | `resource:///modules/asrouter/ASRouter.sys.mjs:1549:27` |

###### `0x2060825e1ca0` (`<unknown>`)

|      % |  Time | Caller | Location                                    |
| -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 8.4ms | `l`    | `./node_modules/d3/dist/d3.min.js:2:155044` |

###### `0x20608247843c` (`<unknown>`)

|      % |  Time | Caller     | Location                                    |
| -----: | ----: | ---------- | ------------------------------------------- |
| 100.0% | 7.9ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103106`)

|      % |  Time | Caller | Location                                    |
| -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 7.4ms | `$c`   | `./node_modules/d3/dist/d3.min.js:2:102069` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|      % |  Time | Caller | Location                                   |
| -----: | ----: | ------ | ------------------------------------------ |
| 100.0% | 7.1ms | `attr` | `./node_modules/d3/dist/d3.min.js:2:25709` |

###### `96/b.prototype._createToken` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:7219`)

|      % |  Time | Caller                     | Location                                                     |
| -----: | ----: | -------------------------- | ------------------------------------------------------------ |
| 100.0% | 6.9ms | `96/b.prototype.getTokens` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:6860` |

###### `render` (`./node_modules/d3/dist/d3.min.js:2:88990`)

|      % |  Time | Caller         | Location                |
| -----: | ----: | -------------- | ----------------------- |
| 100.0% | 6.3ms | `chartLayouts` | `./workload.mjs:116:24` |

###### `0x206082510b30` (`<unknown>`)

|      % |  Time | Caller            | Location               |
| -----: | ----: | ----------------- | ---------------------- |
| 100.0% | 6.0ms | `chartBreakdowns` | `./workload.mjs:39:27` |

###### `0x206082478370` (`<unknown>`)

|      % |  Time | Caller | Location                                    |
| -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 5.3ms | `wg/<` | `./node_modules/d3/dist/d3.min.js:2:154381` |

###### `0x206082564eb4` (`<unknown>`)

|      % |  Time | Caller   | Location                                   |
| -----: | ----: | -------- | ------------------------------------------ |
| 100.0% | 5.2ms | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113` |

###### `from` (`self-hosted:475:19`)

|      % |  Time | Caller        | Location                                    |
| -----: | ----: | ------------- | ------------------------------------------- |
| 100.0% | 3.7ms | `Ag/l.domain` | `./node_modules/d3/dist/d3.min.js:2:155200` |

###### `0x2060824ed3c0` (`<unknown>`)

|      % |  Time | Caller  | Location                                   |
| -----: | ----: | ------- | ------------------------------------------ |
| 100.0% | 3.7ms | `order` | `./node_modules/d3/dist/d3.min.js:2:24713` |

###### `next` (`self-hosted:354:27`)

|      % |  Time | Caller | Location             |
| -----: | ----: | ------ | -------------------- |
| 100.0% | 3.6ms | `from` | `self-hosted:475:19` |

###### `0x206082478398` (`<unknown>`)

|     % |  Time | Caller          | Location                                    |
| ----: | ----: | --------------- | ------------------------------------------- |
| 65.6% | 2.3ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105700` |
| 34.4% | 1.2ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106068` |

###### `0x206082478448` (`<unknown>`)

|      % |  Time | Caller     | Location                                    |
| -----: | ----: | ---------- | ------------------------------------------- |
| 100.0% | 3.4ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `substring` (`self-hosted:4534:26`)

|      % |  Time | Caller  | Location                                    |
| -----: | ----: | ------- | ------------------------------------------- |
| 100.0% | 3.1ms | `cf/r<` | `./node_modules/d3/dist/d3.min.js:2:109041` |

###### `0x2060824783a8` (`<unknown>`)

|      % |  Time | Caller     | Location                                    |
| -----: | ----: | ---------- | ------------------------------------------- |
| 100.0% | 2.9ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `0x20608253c7c0` (`<unknown>`)

|      % |  Time | Caller | Location                                   |
| -----: | ----: | ------ | ------------------------------------------ |
| 100.0% | 2.8ms | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `0x206082478444` (`<unknown>`)

|      % |  Time | Caller     | Location                                    |
| -----: | ----: | ---------- | ------------------------------------------- |
| 100.0% | 2.7ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `0x20608251cd80` (`<unknown>`)

|      % |  Time | Caller   | Location                                   |
| -----: | ----: | -------- | ------------------------------------------ |
| 100.0% | 2.3ms | `Pt/h/<` | `./node_modules/d3/dist/d3.min.js:2:13444` |

###### `isNaN` (`self-hosted:2623:22`)

|      % |  Time | Caller  | Location              |
| -----: | ----: | ------- | --------------------- |
| 100.0% | 2.0ms | `isNaN` | `self-hosted:2646:22` |

###### `forEach` (`self-hosted:2503:20`)

|      % |  Time | Caller         | Location                |
| -----: | ----: | -------------- | ----------------------- |
| 100.0% | 1.5ms | `chartLayouts` | `./workload.mjs:116:24` |

###### `loadMessagesForProvider/<.messages<` (`resource:///modules/asrouter/ASRouter.sys.mjs:655:14`)

|      % |  Time | Caller | Location             |
| -----: | ----: | ------ | -------------------- |
| 100.0% | 1.4ms | `map`  | `self-hosted:125:18` |

###### `map` (`self-hosted:125:18`)

|      % |  Time | Caller | Location                                    |
| -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 1.2ms | `h`    | `./node_modules/d3/dist/d3.min.js:2:232366` |

###### `94/e.prototype.eval` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4286`)

|      % |  Time | Caller            | Location                                                     |
| -----: | ----: | ----------------- | ------------------------------------------------------------ |
| 100.0% | 1.2ms | `95/b.Identifier` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:5705` |

###### `createContextWithTimeout` (`resource://messaging-system/targeting/Targeting.sys.mjs:107:27`)

|      % |  Time | Caller            | Location                                                         |
| -----: | ----: | ----------------- | ---------------------------------------------------------------- |
| 100.0% | 1.0ms | `evalWithDefault` | `resource://messaging-system/targeting/Targeting.sys.mjs:221:18` |

###### `_setTimeoutOrIsInterval` (`resource://gre/modules/Timer.sys.mjs:37:33`)

|      % |  Time | Caller       | Location                                     |
| -----: | ----: | ------------ | -------------------------------------------- |
| 100.0% | 0.3ms | `setTimeout` | `resource://gre/modules/Timer.sys.mjs:96:27` |

#### Total time

Functions with the most time spent within the function and its callees.

##### Categories

Categories accounting for at least 1.0% of self time.

###### Native

|     % |  Time | Function               | Location                                  |
| ----: | ----: | ---------------------- | ----------------------------------------- |
| 99.9% | 4.00s | `0x27744`              | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 99.9% | 4.00s | `0x27818`              | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 99.9% | 4.00s | `0xbe998`              | `file:///opt/firefox/firefox-bin`         |
| 99.4% | 3.98s | `0x48b1654`            | `file:///opt/firefox/libxul.so`           |
| 99.4% | 3.98s | `0x48ad430`            | `file:///opt/firefox/libxul.so`           |
| 99.4% | 3.98s | `0x48ad2bc`            | `file:///opt/firefox/libxul.so`           |
| 94.7% | 3.79s | `0x368623c`            | `file:///opt/firefox/libxul.so`           |
| 94.4% | 3.78s | `0x3ae1854`            | `file:///opt/firefox/libxul.so`           |
| 87.9% | 3.52s | `0x5984f1c`            | `file:///opt/firefox/libxul.so`           |
| 85.0% | 3.40s | `XRE_InitChildProcess` | `<unknown>`                               |
| 84.9% | 3.40s | `0xb356c`              | `file:///opt/firefox/firefox-bin`         |
| 84.8% | 3.39s | `0x368574c`            | `file:///opt/firefox/libxul.so`           |
| 84.4% | 3.38s | `0x4479404`            | `file:///opt/firefox/libxul.so`           |
| 84.4% | 3.38s | `0x4ca27c4`            | `file:///opt/firefox/libxul.so`           |
| 84.0% | 3.36s | `js::RunScript`        | `<unknown>`                               |
| 82.9% | 3.32s | `0x4551000`            | `file:///opt/firefox/libxul.so`           |
| 81.0% | 3.24s | `0x3adfdc4`            | `file:///opt/firefox/libxul.so`           |
| 81.0% | 3.24s | `0x3adfe30`            | `file:///opt/firefox/libxul.so`           |
| 78.9% | 3.16s | `0x35af690`            | `file:///opt/firefox/libxul.so`           |
| 78.7% | 3.15s | `0x359acb0`            | `file:///opt/firefox/libxul.so`           |

###### Third-party

|     % |    Time | Function                | Location                                    |
| ----: | ------: | ----------------------- | ------------------------------------------- |
| 33.9% |   1.36s | `h`                     | `./node_modules/d3/dist/d3.min.js:2:235607` |
| 33.8% |   1.35s | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702` |
| 29.0% |   1.16s | `Fc.visit`              | `./node_modules/d3/dist/d3.min.js:2:105700` |
| 21.7% | 869.1ms | `d`                     | `./node_modules/d3/dist/d3.min.js:2:223501` |
| 21.2% | 848.8ms | `f`                     | `./node_modules/d3/dist/d3.min.js:2:233452` |
| 17.9% | 715.9ms | `o`                     | `./node_modules/d3/dist/d3.min.js:2:77004`  |
| 17.9% | 715.9ms | `iu/i/<`                | `./node_modules/d3/dist/d3.min.js:2:76982`  |
| 17.9% | 715.9ms | `i`                     | `./node_modules/d3/dist/d3.min.js:2:76807`  |
| 17.7% | 707.4ms | `iu/o/<`                | `./node_modules/d3/dist/d3.min.js:2:77113`  |
| 12.2% | 490.2ms | `a`                     | `./node_modules/d3/dist/d3.min.js:2:231005` |
|  8.8% | 351.0ms | `each`                  | `./node_modules/d3/dist/d3.min.js:2:25558`  |
|  7.2% | 287.4ms | `attr`                  | `./node_modules/d3/dist/d3.min.js:2:25709`  |
|  6.7% | 269.4ms | `select`                | `./node_modules/d3/dist/d3.min.js:2:22328`  |
|  6.6% | 264.1ms | `append`                | `./node_modules/d3/dist/d3.min.js:2:26726`  |
|  6.4% | 256.6ms | `h`                     | `./node_modules/d3/dist/d3.min.js:2:233884` |
|  6.2% | 248.2ms | `append/<`              | `./node_modules/d3/dist/d3.min.js:2:26793`  |
|  5.8% | 231.5ms | `Ot/<`                  | `./node_modules/d3/dist/d3.min.js:2:16259`  |
|  5.2% | 208.9ms | `join`                  | `./node_modules/d3/dist/d3.min.js:2:24162`  |
|  4.9% | 197.5ms | `call`                  | `./node_modules/d3/dist/d3.min.js:2:25192`  |
|  4.8% | 192.4ms | `hn/<`                  | `./node_modules/d3/dist/d3.min.js:2:18176`  |

###### Standard library

|     % |    Time | Function                         | Location                                                                           |
| ----: | ------: | -------------------------------- | ---------------------------------------------------------------------------------- |
| 78.0% |   3.12s | `receiveMessage`                 | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23` |
| 78.0% |   3.12s | `evaluate.sandbox`               | `chrome://remote/content/marionette/evaluate.sys.mjs:77:29`                        |
| 78.0% |   3.12s | `executeScript`                  | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22` |
| 77.8% |   3.12s | `evaluate.sandbox/promise<`      | `chrome://remote/content/marionette/evaluate.sys.mjs:103:29`                       |
| 33.9% |   1.36s | `forEach`                        | `self-hosted:2503:20`                                                              |
| 18.9% | 754.6ms | `map`                            | `self-hosted:125:18`                                                               |
|  9.4% | 375.4ms | `forEach`                        | `self-hosted:107:22`                                                               |
|  1.5% |  59.6ms | `loadMessagesFromAllProviders`   | `resource:///modules/asrouter/ASRouter.sys.mjs:1033:37`                            |
|  0.8% |  30.7ms | `95/b.Identifier`                | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:5705`                       |
|  0.8% |  30.7ms | `94/e.prototype.eval/<`          | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4339`                       |
|  0.7% |  29.5ms | `createContextWithTimeout/get/<` | `resource://messaging-system/targeting/Targeting.sys.mjs:118:34`                   |
|  0.7% |  29.5ms | `get`                            | `resource://messaging-system/targeting/Targeting.sys.mjs:116:10`                   |
|  0.7% |  26.4ms | `#execute`                       | `chrome://remote/content/marionette/driver.sys.mjs:4427:17`                        |
|  0.6% |  24.1ms | `93/d.prototype._eval/<`         | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:3655`                       |
|  0.5% |  20.5ms | `(anonymous)`                    | `resource://gre/modules/extensionProcessScriptLoader.js`                           |
|  0.5% |  19.6ms | `get`                            | `resource://messaging-system/targeting/Targeting.sys.mjs:173:12`                   |
|  0.5% |  19.6ms | `get`                            | `resource://messaging-system/targeting/Targeting.sys.mjs:69:14`                    |
|  0.5% |  18.7ms | `pprint`                         | `chrome://remote/content/shared/Format.sys.mjs:41:23`                              |
|  0.5% |  18.7ms | `postMessage`                    | `resource://gre/modules/PromiseWorker.sys.mjs:323:38`                              |
|  0.4% |  16.4ms | `init`                           | `resource://gre/modules/ExtensionProcessScript.sys.mjs:88:7`                       |

###### JIT

|    % |    Time | Function         | Location    |
| ---: | ------: | ---------------- | ----------- |
| 4.6% | 183.1ms | `0x2060825e0e90` | `<unknown>` |
| 4.0% | 158.3ms | `0x2060825daa8c` | `<unknown>` |
| 3.2% | 128.9ms | `0x20608247549c` | `<unknown>` |
| 2.2% |  86.7ms | `0x2060825e6ccc` | `<unknown>` |
| 1.4% |  54.1ms | `0x20608247139c` | `<unknown>` |
| 1.1% |  44.3ms | `0x3bb1428c4d78` | `<unknown>` |
| 0.8% |  30.4ms | `0x20608246e4f0` | `<unknown>` |
| 0.7% |  29.2ms | `0x206082532538` | `<unknown>` |
| 0.7% |  28.0ms | `0x20608246eec8` | `<unknown>` |
| 0.7% |  27.3ms | `0x20608269872c` | `<unknown>` |
| 0.6% |  23.4ms | `0x3bb142bcc9c4` | `<unknown>` |
| 0.6% |  22.1ms | `0x206082478008` | `<unknown>` |
| 0.5% |  21.5ms | `0x206082670128` | `<unknown>` |
| 0.5% |  20.1ms | `0x206082478368` | `<unknown>` |
| 0.5% |  19.6ms | `0x2060824783b4` | `<unknown>` |
| 0.5% |  18.4ms | `0x20608246fe44` | `<unknown>` |
| 0.5% |  18.2ms | `0x2060825ddc98` | `<unknown>` |
| 0.4% |  17.8ms | `0x206082478394` | `<unknown>` |
| 0.4% |  17.8ms | `0x2060824734a4` | `<unknown>` |
| 0.4% |  15.7ms | `0x206082648770` | `<unknown>` |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller    | Location                                  |
| -----: | ----: | --------- | ----------------------------------------- |
| 100.0% | 4.00s | `0x27818` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x27818` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller    | Location                          |
| -----: | ----: | --------- | --------------------------------- |
| 100.0% | 4.00s | `0xbe998` | `file:///opt/firefox/firefox-bin` |

###### `0x48b1654` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 3.98s | `0x48ad430` | `file:///opt/firefox/libxul.so` |
|  84.9% | 3.38s | `0x4ca27c4` | `file:///opt/firefox/libxul.so` |

###### `0x48ad430` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 3.98s | `0x48ad2bc` | `file:///opt/firefox/libxul.so` |

###### `0x48ad2bc` (`file:///opt/firefox/libxul.so`)

|     % |    Time | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 84.9% |   3.38s | `0x4479404` | `file:///opt/firefox/libxul.so` |
| 15.1% | 601.0ms | `0x4e126d8` | `file:///opt/firefox/libxul.so` |

###### `0x368623c` (`file:///opt/firefox/libxul.so`)

|     % |    Time | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 85.5% |   3.24s | `0x368574c` | `file:///opt/firefox/libxul.so` |
| 14.5% | 549.1ms | `0x36856a8` | `file:///opt/firefox/libxul.so` |

###### `0x3ae1854` (`file:///opt/firefox/libxul.so`)

|     % |    Time | Caller                                       | Location    |
| ----: | ------: | -------------------------------------------- | ----------- |
| 82.5% |   3.12s | `Task PWindowGlobal::Msg_RawMessage`         | `<unknown>` |
|  4.4% | 166.2ms | `Task CCGCScheduler::EnsureGCRunner`         | `<unknown>` |
|  2.7% | 101.5ms | `Task PBackgroundIDBRequest::Msg___delete__` | `<unknown>` |
|  2.5% |  94.4ms | `Task nsThreadSyncDispatch`                  | `<unknown>` |
|  1.9% |  72.0ms | `Task EnsureCCRunner::CCRunnerFired`         | `<unknown>` |

###### `0x5984f1c` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 3.52s | `0x3ae1854` | `file:///opt/firefox/libxul.so` |

###### `XRE_InitChildProcess` (`<unknown>`)

|     % |  Time | Caller    | Location                          |
| ----: | ----: | --------- | --------------------------------- |
| 99.9% | 3.40s | `0xb356c` | `file:///opt/firefox/firefox-bin` |

###### `0xb356c` (`file:///opt/firefox/firefox-bin`)

|      % |  Time | Caller    | Location                                  |
| -----: | ----: | --------- | ----------------------------------------- |
| 100.0% | 3.40s | `0x27744` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x368574c` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 3.39s | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x4479404` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 3.38s | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x4ca27c4` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller                 | Location    |
| -----: | ----: | ---------------------- | ----------- |
| 100.0% | 3.38s | `XRE_InitChildProcess` | `<unknown>` |

###### `js::RunScript` (`<unknown>`)

|     % |    Time | Caller                         | Location                        |
| ----: | ------: | ------------------------------ | ------------------------------- |
| 93.2% |   3.13s | `0x410e398`                    | `file:///opt/firefox/libxul.so` |
| 93.1% |   3.13s | `0x35a0cfc`                    | `file:///opt/firefox/libxul.so` |
| 92.7% |   3.12s | `0x3b7c620`                    | `file:///opt/firefox/libxul.so` |
| 92.6% |   3.11s | `0x359f9bc`                    | `file:///opt/firefox/libxul.so` |
| 11.1% | 373.5ms | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32`           |

###### `0x4551000` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 3.32s | `0x5984f1c` | `file:///opt/firefox/libxul.so` |

###### `0x3adfdc4` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 3.24s | `0x368623c` | `file:///opt/firefox/libxul.so` |

###### `0x3adfe30` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 3.24s | `0x3adfdc4` | `file:///opt/firefox/libxul.so` |

###### `0x35af690` (`file:///opt/firefox/libxul.so`)

|     % |  Time | Caller      | Location                        |
| ----: | ----: | ----------- | ------------------------------- |
| 99.3% | 3.14s | `0x410d548` | `file:///opt/firefox/libxul.so` |
| 98.8% | 3.12s | `0x35a2b9c` | `file:///opt/firefox/libxul.so` |
|  0.2% | 5.7ms | `0x359a574` | `file:///opt/firefox/libxul.so` |
|  0.2% | 5.7ms | `0x35a72b4` | `file:///opt/firefox/libxul.so` |
|  0.1% | 3.6ms | `0x35bfee4` | `file:///opt/firefox/libxul.so` |

###### `0x359acb0` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 3.15s | `0x35af690` | `file:///opt/firefox/libxul.so` |

###### `receiveMessage` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23`)

|      % |  Time | Caller          | Location    |
| -----: | ----: | --------------- | ----------- |
| 100.0% | 3.12s | `js::RunScript` | `<unknown>` |

###### `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`)

|      % |  Time | Caller          | Location                                                                           |
| -----: | ----: | --------------- | ---------------------------------------------------------------------------------- |
| 100.0% | 3.12s | `executeScript` | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22` |

###### `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`)

|      % |  Time | Caller           | Location                                                                           |
| -----: | ----: | ---------------- | ---------------------------------------------------------------------------------- |
| 100.0% | 3.12s | `receiveMessage` | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23` |

###### `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`)

|      % |  Time | Caller          | Location    |
| -----: | ----: | --------------- | ----------- |
| 100.0% | 3.12s | `js::RunScript` | `<unknown>` |

###### `forEach` (`self-hosted:2503:20`)

|     % |  Time | Caller         | Location                                    |
| ----: | ----: | -------------- | ------------------------------------------- |
| 99.9% | 1.36s | `h`            | `./node_modules/d3/dist/d3.min.js:2:235607` |
|  0.1% | 1.5ms | `chartLayouts` | `./workload.mjs:116:24`                     |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235607`)

|     % |   Time | Caller          | Location                        |
| ----: | -----: | --------------- | ------------------------------- |
| 97.0% |  1.32s | `chartLayouts`  | `./workload.mjs:116:24`         |
|  1.5% | 20.8ms | `js::RunScript` | `<unknown>`                     |
|  1.5% | 19.7ms | `0x35a9f6c`     | `file:///opt/firefox/libxul.so` |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235702`)

|      % |  Time | Caller    | Location              |
| -----: | ----: | --------- | --------------------- |
| 100.0% | 1.35s | `forEach` | `self-hosted:2503:20` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`)

|     % |    Time | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 62.4% | 725.0ms | `f`    | `./node_modules/d3/dist/d3.min.js:2:233452` |
| 37.6% | 436.2ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231005` |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223501`)

|     % |    Time | Caller          | Location                |
| ----: | ------: | --------------- | ----------------------- |
| 96.0% | 834.7ms | `chartLayouts`  | `./workload.mjs:116:24` |
|  4.0% |  34.4ms | `js::RunScript` | `<unknown>`             |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233452`)

|     % |    Time | Caller                  | Location                                    |
| ----: | ------: | ----------------------- | ------------------------------------------- |
| 99.7% | 846.1ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702` |
|  0.3% |   2.2ms | `0x35a9f6c`             | `file:///opt/firefox/libxul.so`             |
|  0.1% |   0.6ms | `js::RunScript`         | `<unknown>`                                 |

###### `map` (`self-hosted:125:18`)

|     % |    Time | Caller          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 89.5% | 675.0ms | `i`             | `./node_modules/d3/dist/d3.min.js:2:76807`  |
|  4.4% |  33.3ms | `0x35af834`     | `file:///opt/firefox/libxul.so`             |
|  2.5% |  18.6ms | `js::RunScript` | `<unknown>`                                 |
|  2.1% |  15.8ms | `d`             | `./node_modules/d3/dist/d3.min.js:2:223501` |
|  1.2% |   9.3ms | `chartLayouts`  | `./workload.mjs:116:24`                     |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

|      % |    Time | Caller   | Location                                   |
| -----: | ------: | -------- | ------------------------------------------ |
| 100.0% | 715.9ms | `iu/i/<` | `./node_modules/d3/dist/d3.min.js:2:76982` |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

|     % |    Time | Caller          | Location             |
| ----: | ------: | --------------- | -------------------- |
| 97.8% | 700.2ms | `map`           | `self-hosted:125:18` |
|  2.2% |  15.7ms | `js::RunScript` | `<unknown>`          |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

|     % |    Time | Caller          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 96.9% | 693.8ms | `d`             | `./node_modules/d3/dist/d3.min.js:2:223501` |
|  3.1% |  22.1ms | `js::RunScript` | `<unknown>`                                 |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % |    Time | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% | 707.4ms | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231005`)

|     % |    Time | Caller                  | Location                                    |
| ----: | ------: | ----------------------- | ------------------------------------------- |
| 98.6% | 483.5ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702` |
|  1.4% |   6.7ms | `js::RunScript`         | `<unknown>`                                 |

###### `forEach` (`self-hosted:107:22`)

|     % |    Time | Caller                     | Location                                                     |
| ----: | ------: | -------------------------- | ------------------------------------------------------------ |
| 91.8% | 344.7ms | `iu/o/<`                   | `./node_modules/d3/dist/d3.min.js:2:77113`                   |
|  4.2% |  15.8ms | `p`                        | `./node_modules/d3/dist/d3.min.js:2:223692`                  |
|  3.7% |  14.0ms | `97/d.prototype.addTokens` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:9171` |
|  3.3% |  12.4ms | `g`                        | `./node_modules/d3/dist/d3.min.js:2:223740`                  |
|  1.1% |   4.0ms | `u`                        | `./node_modules/d3/dist/d3.min.js:2:78515`                   |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|     % |    Time | Caller      | Location                                   |
| ----: | ------: | ----------- | ------------------------------------------ |
| 81.5% | 286.2ms | `attr`      | `./node_modules/d3/dist/d3.min.js:2:25709` |
| 15.1% |  52.9ms | `text`      | `./node_modules/d3/dist/d3.min.js:2:26408` |
|  1.9% |   6.8ms | `remove`    | `./node_modules/d3/dist/d3.min.js:2:27077` |
|  1.5% |   5.1ms | `0x35af834` | `file:///opt/firefox/libxul.so`            |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|     % |    Time | Caller                           | Location                                   |
| ----: | ------: | -------------------------------- | ------------------------------------------ |
| 69.4% | 199.5ms | `chartLayouts`                   | `./workload.mjs:116:24`                    |
| 16.0% |  45.9ms | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
|  6.7% |  19.3ms | `globalThis.buildAndRetainDom`   | `./workload.mjs:1:32`                      |
|  5.3% |  15.3ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |
|  1.0% |   2.9ms | `js::RunScript`                  | `<unknown>`                                |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|     % |    Time | Caller                           | Location                                   |
| ----: | ------: | -------------------------------- | ------------------------------------------ |
| 95.1% | 256.3ms | `append`                         | `./node_modules/d3/dist/d3.min.js:2:26726` |
|  2.3% |   6.2ms | `0x35af834`                      | `file:///opt/firefox/libxul.so`            |
|  1.8% |   4.8ms | `insert`                         | `./node_modules/d3/dist/d3.min.js:2:26864` |
|  0.8% |   2.1ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

|     % |    Time | Caller                           | Location                                   |
| ----: | ------: | -------------------------------- | ------------------------------------------ |
| 54.7% | 144.4ms | `join`                           | `./node_modules/d3/dist/d3.min.js:2:24162` |
| 22.2% |  58.6ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:185:13`                    |
| 15.3% |  40.5ms | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
|  5.8% |  15.3ms | `globalThis.buildAndRetainDom`   | `./workload.mjs:1:32`                      |
|  1.2% |   3.2ms | `chartLayouts`                   | `./workload.mjs:116:24`                    |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233884`)

|      % |    Time | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% | 256.6ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`)

|     % |    Time | Caller          | Location                                   |
| ----: | ------: | --------------- | ------------------------------------------ |
| 97.5% | 241.9ms | `select`        | `./node_modules/d3/dist/d3.min.js:2:22328` |
|  2.5% |   6.2ms | `js::RunScript` | `<unknown>`                                |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

|     % |    Time | Caller          | Location                                   |
| ----: | ------: | --------------- | ------------------------------------------ |
| 96.7% | 224.0ms | `js::RunScript` | `<unknown>`                                |
|  2.1% |   4.8ms | `insert/<`      | `./node_modules/d3/dist/d3.min.js:2:26975` |
|  1.2% |   2.8ms | `append/<`      | `./node_modules/d3/dist/d3.min.js:2:26793` |

###### `join` (`./node_modules/d3/dist/d3.min.js:2:24162`)

|     % |    Time | Caller                         | Location                |
| ----: | ------: | ------------------------------ | ----------------------- |
| 65.6% | 137.1ms | `chartLayouts`                 | `./workload.mjs:116:24` |
| 29.5% |  61.6ms | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32`   |
|  3.0% |   6.3ms | `chartBreakdowns`              | `./workload.mjs:39:27`  |
|  1.9% |   3.9ms | `js::RunScript`                | `<unknown>`             |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

|     % |    Time | Caller                         | Location               |
| ----: | ------: | ------------------------------ | ---------------------- |
| 92.4% | 182.5ms | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32`  |
|  4.4% |   8.6ms | `js::RunScript`                | `<unknown>`            |
|  3.2% |   6.4ms | `chartBreakdowns`              | `./workload.mjs:39:27` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|      % |    Time | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% | 192.4ms | `each` | `./node_modules/d3/dist/d3.min.js:2:25558` |

###### `0x2060825e0e90` (`<unknown>`)

|      % |    Time | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% | 183.1ms | `Document.createElementNS` | `<unknown>` |

###### `0x2060825daa8c` (`<unknown>`)

|     % |    Time | Caller                 | Location    |
| ----: | ------: | ---------------------- | ----------- |
| 98.4% | 155.7ms | `Element.setAttribute` | `<unknown>` |
|  1.6% |   2.6ms | `JSRope::flatten`      | `<unknown>` |

###### `0x20608247549c` (`<unknown>`)

|     % |   Time | Caller                                             | Location                                    |
| ----: | -----: | -------------------------------------------------- | ------------------------------------------- |
| 61.0% | 78.7ms | `Minor GC`                                         | `<unknown>`                                 |
| 33.5% | 43.2ms | `Fc.visit`                                         | `./node_modules/d3/dist/d3.min.js:2:105700` |
|  2.6% |  3.3ms | `globalThis.buildAndRetainDom/chartLayouts/links<` | `./workload.mjs:139:12`                     |
|  1.6% |  2.1ms | `Gd`                                               | `./node_modules/d3/dist/d3.min.js:2:140014` |
|  1.3% |  1.7ms | `Fc.visitAfter`                                    | `./node_modules/d3/dist/d3.min.js:2:106068` |

###### `0x2060825e6ccc` (`<unknown>`)

|     % |   Time | Caller                 | Location                                   |
| ----: | -----: | ---------------------- | ------------------------------------------ |
| 98.6% | 85.5ms | `Element.setAttribute` | `<unknown>`                                |
|  1.4% |  1.3ms | `sn/<`                 | `./node_modules/d3/dist/d3.min.js:2:18042` |

###### `loadMessagesFromAllProviders` (`resource:///modules/asrouter/ASRouter.sys.mjs:1033:37`)

|     % |   Time | Caller          | Location                                                |
| ----: | -----: | --------------- | ------------------------------------------------------- |
| 58.2% | 34.7ms | `0x35a9f6c`     | `file:///opt/firefox/libxul.so`                         |
| 19.1% | 11.4ms | `0x35bfe8c`     | `file:///opt/firefox/libxul.so`                         |
| 16.2% |  9.7ms | `js::RunScript` | `<unknown>`                                             |
|  6.4% |  3.8ms | `init`          | `resource:///modules/asrouter/ASRouter.sys.mjs:1171:13` |

###### `0x20608247139c` (`<unknown>`)

|      % |   Time | Caller | Location                                   |
| -----: | -----: | ------ | ------------------------------------------ |
| 100.0% | 54.1ms | `p`    | `./node_modules/d3/dist/d3.min.js:2:77577` |

###### `0x3bb1428c4d78` (`<unknown>`)

|     % |   Time | Caller                         | Location                                                                 |
| ----: | -----: | ------------------------------ | ------------------------------------------------------------------------ |
| 50.1% | 22.2ms | `stencil instantiate`          | `<unknown>`                                                              |
| 21.8% |  9.7ms | `get nsIHangDetails.stack`     | `<unknown>`                                                              |
| 13.5% |  6.0ms | `loadMessagesFromAllProviders` | `resource:///modules/asrouter/ASRouter.sys.mjs:1033:37`                  |
|  8.2% |  3.6ms | `translateMessages`            | `resource:///modules/asrouter/OnboardingMessageProvider.sys.mjs:3609:26` |
|  2.0% |  0.9ms | `_setTimeoutOrIsInterval`      | `resource://gre/modules/Timer.sys.mjs:37:33`                             |

###### `95/b.Identifier` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:5705`)

|      % |   Time | Caller                  | Location                                                     |
| -----: | -----: | ----------------------- | ------------------------------------------------------------ |
| 100.0% | 30.7ms | `94/e.prototype.eval/<` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4339` |

###### `94/e.prototype.eval/<` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4339`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 30.7ms | `0x35a2a54` | `file:///opt/firefox/libxul.so` |

###### `0x20608246e4f0` (`<unknown>`)

|      % |   Time | Caller | Location                                   |
| -----: | -----: | ------ | ------------------------------------------ |
| 100.0% | 30.4ms | `p`    | `./node_modules/d3/dist/d3.min.js:2:77577` |

###### `createContextWithTimeout/get/<` (`resource://messaging-system/targeting/Targeting.sys.mjs:118:34`)

|     % |   Time | Caller          | Location                        |
| ----: | -----: | --------------- | ------------------------------- |
| 83.7% | 24.7ms | `js::RunScript` | `<unknown>`                     |
| 16.3% |  4.8ms | `0x35bfe8c`     | `file:///opt/firefox/libxul.so` |

###### `get` (`resource://messaging-system/targeting/Targeting.sys.mjs:116:10`)

|      % |   Time | Caller          | Location    |
| -----: | -----: | --------------- | ----------- |
| 100.0% | 29.5ms | `js::RunScript` | `<unknown>` |

###### `0x206082532538` (`<unknown>`)

|      % |   Time | Caller                         | Location    |
| -----: | -----: | ------------------------------ | ----------- |
| 100.0% | 29.2ms | `[TypedArray].prototype.slice` | `<unknown>` |

###### `0x20608246eec8` (`<unknown>`)

|      % |   Time | Caller                        | Location    |
| -----: | -----: | ----------------------------- | ----------- |
| 100.0% | 28.0ms | `Baseline script compilation` | `<unknown>` |

###### `0x20608269872c` (`<unknown>`)

|     % |   Time | Caller                     | Location    |
| ----: | -----: | -------------------------- | ----------- |
| 55.7% | 15.2ms | `Element.querySelectorAll` | `<unknown>` |
| 44.3% | 12.1ms | `querySelectorAll *`       | `<unknown>` |

###### `#execute` (`chrome://remote/content/marionette/driver.sys.mjs:4427:17`)

|      % |   Time | Caller          | Location    |
| -----: | -----: | --------------- | ----------- |
| 100.0% | 26.4ms | `js::RunScript` | `<unknown>` |

###### `93/d.prototype._eval/<` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:3655`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 24.1ms | `0x35a2a54` | `file:///opt/firefox/libxul.so` |

###### `0x3bb142bcc9c4` (`<unknown>`)

|     % |   Time | Caller                                                                                                       | Location                                     |
| ----: | -----: | ------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| 66.4% | 15.6ms | `JSON.stringify`                                                                                             | `<unknown>`                                  |
| 12.6% |  3.0ms | `ChromeUtils.defineESModuleGetters`                                                                          | `<unknown>`                                  |
|  4.5% |  1.1ms | `nsIPrefBranch.getPrefType`                                                                                  | `<unknown>`                                  |
|  4.4% |  1.0ms | `_setTimeoutOrIsInterval`                                                                                    | `resource://gre/modules/Timer.sys.mjs:37:33` |
|  4.1% |  1.0ms | `ChromeUtils::ImportESModule moz-src:///browser/components/migration/InternalTestingProfileMigrator.sys.mjs` | `<unknown>`                                  |

###### `0x206082478008` (`<unknown>`)

|      % |   Time | Caller     | Location                                    |
| -----: | -----: | ---------- | ------------------------------------------- |
| 100.0% | 22.1ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `0x206082670128` (`<unknown>`)

|      % |   Time | Caller          | Location                                    |
| -----: | -----: | --------------- | ------------------------------------------- |
| 100.0% | 21.5ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106068` |

###### `(anonymous)` (`resource://gre/modules/extensionProcessScriptLoader.js`)

|      % |   Time | Caller          | Location    |
| -----: | -----: | --------------- | ----------- |
| 100.0% | 20.5ms | `js::RunScript` | `<unknown>` |

###### `0x206082478368` (`<unknown>`)

|      % |   Time | Caller     | Location                                    |
| -----: | -----: | ---------- | ------------------------------------------- |
| 100.0% | 20.1ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `get` (`resource://messaging-system/targeting/Targeting.sys.mjs:173:12`)

|      % |   Time | Caller | Location                                                        |
| -----: | -----: | ------ | --------------------------------------------------------------- |
| 100.0% | 19.6ms | `get`  | `resource://messaging-system/targeting/Targeting.sys.mjs:69:14` |

###### `get` (`resource://messaging-system/targeting/Targeting.sys.mjs:69:14`)

|      % |   Time | Caller          | Location    |
| -----: | -----: | --------------- | ----------- |
| 100.0% | 19.6ms | `js::RunScript` | `<unknown>` |

###### `0x2060824783b4` (`<unknown>`)

|     % |   Time | Caller      | Location                                    |
| ----: | -----: | ----------- | ------------------------------------------- |
| 71.4% | 14.0ms | `hv/w/<`    | `./node_modules/d3/dist/d3.min.js:2:165835` |
| 16.2% |  3.2ms | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103106` |
| 12.4% |  2.4ms | `Fc.visit`  | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `pprint` (`chrome://remote/content/shared/Format.sys.mjs:41:23`)

|     % |   Time | Caller          | Location                        |
| ----: | -----: | --------------- | ------------------------------- |
| 97.1% | 18.2ms | `0x35af834`     | `file:///opt/firefox/libxul.so` |
|  2.9% |  0.5ms | `js::RunScript` | `<unknown>`                     |

###### `postMessage` (`resource://gre/modules/PromiseWorker.sys.mjs:323:38`)

|      % |   Time | Caller          | Location    |
| -----: | -----: | --------------- | ----------- |
| 100.0% | 18.7ms | `js::RunScript` | `<unknown>` |

###### `0x20608246fe44` (`<unknown>`)

|      % |   Time | Caller | Location                                   |
| -----: | -----: | ------ | ------------------------------------------ |
| 100.0% | 18.4ms | `Ot/<` | `./node_modules/d3/dist/d3.min.js:2:16259` |

###### `0x2060825ddc98` (`<unknown>`)

|     % |   Time | Caller                   | Location                                   |
| ----: | -----: | ------------------------ | ------------------------------------------ |
| 81.3% | 14.8ms | `Array.prototype.concat` | `<unknown>`                                |
| 18.7% |  3.4ms | `p`                      | `./node_modules/d3/dist/d3.min.js:2:77577` |

###### `0x206082478394` (`<unknown>`)

|      % |   Time | Caller     | Location                                    |
| -----: | -----: | ---------- | ------------------------------------------- |
| 100.0% | 17.8ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `0x2060824734a4` (`<unknown>`)

|      % |   Time | Caller | Location                                   |
| -----: | -----: | ------ | ------------------------------------------ |
| 100.0% | 17.8ms | `p`    | `./node_modules/d3/dist/d3.min.js:2:77577` |

###### `init` (`resource://gre/modules/ExtensionProcessScript.sys.mjs:88:7`)

|      % |   Time | Caller        | Location                                                |
| -----: | -----: | ------------- | ------------------------------------------------------- |
| 100.0% | 16.4ms | `(anonymous)` | `resource://gre/modules/ExtensionProcessScript.sys.mjs` |

###### `0x206082648770` (`<unknown>`)

|      % |   Time | Caller                 | Location    |
| -----: | -----: | ---------------------- | ----------- |
| 100.0% | 15.7ms | `set Node.textContent` | `<unknown>` |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % |    Time | Callee    | Location                          |
| ----: | ------: | --------- | --------------------------------- |
| 85.0% |   3.40s | `0xb356c` | `file:///opt/firefox/firefox-bin` |
| 15.0% | 601.0ms | `0xb36a0` | `file:///opt/firefox/firefox-bin` |

###### `0x27818` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee    | Location                                  |
| -----: | ----: | --------- | ----------------------------------------- |
| 100.0% | 4.00s | `0x27744` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0xbe998` (`file:///opt/firefox/firefox-bin`)

|      % |  Time | Callee    | Location                                  |
| -----: | ----: | --------- | ----------------------------------------- |
| 100.0% | 4.00s | `0x27818` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x48b1654` (`file:///opt/firefox/libxul.so`)

|     % |    Time | Callee      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 85.3% |   3.39s | `0x368574c` | `file:///opt/firefox/libxul.so` |
| 84.9% |   3.38s | `0x4479404` | `file:///opt/firefox/libxul.so` |
| 14.7% | 586.1ms | `0x36856a8` | `file:///opt/firefox/libxul.so` |
| <0.1% |   0.1ms | `0x3685688` | `file:///opt/firefox/libxul.so` |

###### `0x48ad430` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Callee      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 3.98s | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x48ad2bc` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Callee      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 3.98s | `0x48ad430` | `file:///opt/firefox/libxul.so` |

###### `0x368623c` (`file:///opt/firefox/libxul.so`)

|     % |    Time | Callee      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 85.5% |   3.24s | `0x3adfdc4` | `file:///opt/firefox/libxul.so` |
|  7.6% | 287.4ms | `0x3ae06c0` | `file:///opt/firefox/libxul.so` |
|  6.8% | 257.6ms | `0x3ae046c` | `file:///opt/firefox/libxul.so` |
|  0.1% |   3.0ms | `0x3ae06e8` | `file:///opt/firefox/libxul.so` |
| <0.1% |   1.2ms | `0x3ae0558` | `file:///opt/firefox/libxul.so` |

###### `0x3ae1854` (`file:///opt/firefox/libxul.so`)

|     % |    Time | Callee      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 93.1% |   3.52s | `0x5984f1c` | `file:///opt/firefox/libxul.so` |
|  6.3% | 237.7ms | `0x3ae32c0` | `file:///opt/firefox/libxul.so` |
|  0.5% |  17.3ms | `0x4a60774` | `file:///opt/firefox/libxul.so` |
|  0.2% |   6.9ms | `0x4a60994` | `file:///opt/firefox/libxul.so` |
| <0.1% |   0.1ms | `0x5984f34` | `file:///opt/firefox/libxul.so` |

###### `0x5984f1c` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Callee      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 94.4% |  3.32s | `0x4551000` | `file:///opt/firefox/libxul.so` |
|  2.7% | 94.4ms | `0x4b52dbc` | `file:///opt/firefox/libxul.so` |
|  1.3% | 45.7ms | `0x3b9e080` | `file:///opt/firefox/libxul.so` |
|  0.4% | 13.5ms | `0x4506bb4` | `file:///opt/firefox/libxul.so` |
|  0.3% | 10.9ms | `0x4db3558` | `file:///opt/firefox/libxul.so` |

###### `XRE_InitChildProcess` (`<unknown>`)

|     % |   Time | Callee        | Location                        |
| ----: | -----: | ------------- | ------------------------------- |
| 99.3% |  3.38s | `0x4ca27c4`   | `file:///opt/firefox/libxul.so` |
|  0.6% | 20.5ms | `0x4ca2774`   | `file:///opt/firefox/libxul.so` |
|  0.1% |  2.5ms | `PollWrapper` | `<unknown>`                     |
| <0.1% |  1.1ms | `0x4ca26d0`   | `file:///opt/firefox/libxul.so` |

###### `0xb356c` (`file:///opt/firefox/firefox-bin`)

|      % |  Time | Callee                 | Location    |
| -----: | ----: | ---------------------- | ----------- |
| 100.0% | 3.40s | `XRE_InitChildProcess` | `<unknown>` |

###### `0x368574c` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Callee      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 95.6% |  3.24s | `0x368623c` | `file:///opt/firefox/libxul.so` |
|  2.9% | 99.2ms | `0x3687120` | `file:///opt/firefox/libxul.so` |
|  1.5% | 50.6ms | `0x36866dc` | `file:///opt/firefox/libxul.so` |
| <0.1% |  0.1ms | `0x3687a48` | `file:///opt/firefox/libxul.so` |

###### `0x4479404` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Callee      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 3.38s | `0x48ad2bc` | `file:///opt/firefox/libxul.so` |

###### `0x4ca27c4` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Callee      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 3.38s | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `js::RunScript` (`<unknown>`)

|     % |  Time | Callee                      | Location                                                                           |
| ----: | ----: | --------------------------- | ---------------------------------------------------------------------------------- |
| 92.8% | 3.12s | `receiveMessage`            | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23` |
| 92.7% | 3.12s | `evaluate.sandbox/promise<` | `chrome://remote/content/marionette/evaluate.sys.mjs:103:29`                       |
| 92.6% | 3.11s | `(anonymous)`               | `./:1:10`                                                                          |
| 92.6% | 3.11s | `(anonymous)`               | `./`                                                                               |
| 91.9% | 3.09s | `(anonymous)`               | `./ line 4 > injectedScript`                                                       |

###### `0x4551000` (`file:///opt/firefox/libxul.so`)

|     % |    Time | Callee                                    | Location                        |
| ----: | ------: | ----------------------------------------- | ------------------------------- |
| 93.9% |   3.12s | `0x49156c0`                               | `file:///opt/firefox/libxul.so` |
|  3.1% | 102.6ms | `0x4551f90`                               | `file:///opt/firefox/libxul.so` |
|  0.8% |  28.2ms | `PContent::Msg_SetXPCOMProcessAttributes` | `<unknown>`                     |
|  0.8% |  27.2ms | `PContent::Msg_AsyncMessage`              | `<unknown>`                     |
|  0.7% |  23.3ms | `PContent::Msg_LoadProcessScript`         | `<unknown>`                     |

###### `0x3adfdc4` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Callee      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 3.24s | `0x3adfe30` | `file:///opt/firefox/libxul.so` |
|  <0.1% | 0.1ms | `0x3ae009c` | `file:///opt/firefox/libxul.so` |

###### `0x3adfe30` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Callee                                       | Location    |
| ----: | -----: | -------------------------------------------- | ----------- |
| 96.1% |  3.12s | `Task PWindowGlobal::Msg_RawMessage`         | `<unknown>` |
|  2.9% | 94.1ms | `Task PBackgroundIDBRequest::Msg___delete__` | `<unknown>` |
|  0.8% | 27.2ms | `Task PContent::Msg_AsyncMessage`            | `<unknown>` |
|  0.1% |  3.0ms | `Task nsPipeInputStream AsyncWait Callback`  | `<unknown>` |
| <0.1% |  0.7ms | `Task dom::WorkerMainThreadRunnable`         | `<unknown>` |

###### `0x35af690` (`file:///opt/firefox/libxul.so`)

|     % |  Time | Callee                 | Location                        |
| ----: | ----: | ---------------------- | ------------------------------- |
| 99.9% | 3.15s | `0x359acb0`            | `file:///opt/firefox/libxul.so` |
| 98.3% | 3.10s | `0x359a690`            | `file:///opt/firefox/libxul.so` |
|  0.1% | 2.6ms | `Array.prototype.push` | `<unknown>`                     |
|  0.1% | 1.9ms | `0x359a8e8`            | `file:///opt/firefox/libxul.so` |
| <0.1% | 1.0ms | `0x359ac00`            | `file:///opt/firefox/libxul.so` |

###### `0x359acb0` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Callee                       | Location                        |
| ----: | -----: | ---------------------------- | ------------------------------- |
| 98.9% |  3.12s | `0x38cf820`                  | `file:///opt/firefox/libxul.so` |
| 98.7% |  3.11s | `0x359f9bc`                  | `file:///opt/firefox/libxul.so` |
|  0.6% | 20.5ms | `ChromeUtils.importESModule` | `<unknown>`                     |
|  0.2% |  5.7ms | `0x69b1670`                  | `file:///opt/firefox/libxul.so` |
|  0.1% |  4.7ms | `0x3db0810`                  | `file:///opt/firefox/libxul.so` |

###### `receiveMessage` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23`)

|      % |  Time | Callee          | Location                                                                           |
| -----: | ----: | --------------- | ---------------------------------------------------------------------------------- |
| 100.0% | 3.12s | `executeScript` | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22` |
|  <0.1% | 0.1ms | `0x35bfee4`     | `file:///opt/firefox/libxul.so`                                                    |

###### `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`)

|     % |  Time | Callee      | Location                        |
| ----: | ----: | ----------- | ------------------------------- |
| 99.9% | 3.12s | `0x35a2b9c` | `file:///opt/firefox/libxul.so` |
|  0.1% | 4.5ms | `finally`   | `self-hosted:2881:25`           |

###### `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`)

|      % |  Time | Callee             | Location                                                    |
| -----: | ----: | ------------------ | ----------------------------------------------------------- |
| 100.0% | 3.12s | `evaluate.sandbox` | `chrome://remote/content/marionette/evaluate.sys.mjs:77:29` |

###### `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`)

|     % |  Time | Callee              | Location                                                     |
| ----: | ----: | ------------------- | ------------------------------------------------------------ |
| 99.9% | 3.11s | `0x35a2b9c`         | `file:///opt/firefox/libxul.so`                              |
|  0.1% | 3.8ms | `sandbox.cloneInto` | `chrome://remote/content/marionette/evaluate.sys.mjs:205:30` |

###### `forEach` (`self-hosted:2503:20`)

|     % |  Time | Callee                  | Location                                    |
| ----: | ----: | ----------------------- | ------------------------------------------- |
| 99.7% | 1.35s | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702` |
|  0.2% | 3.1ms | `0x206082644b98`        | `<unknown>`                                 |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235607`)

|     % |  Time | Callee    | Location              |
| ----: | ----: | --------- | --------------------- |
| 99.9% | 1.36s | `forEach` | `self-hosted:2503:20` |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235702`)

|     % |    Time | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 62.5% | 846.1ms | `f`             | `./node_modules/d3/dist/d3.min.js:2:233452` |
| 35.7% | 483.5ms | `a`             | `./node_modules/d3/dist/d3.min.js:2:231005` |
|  1.1% |  15.2ms | `l`             | `./node_modules/d3/dist/d3.min.js:2:232102` |
|  0.5% |   7.2ms | `js::RunScript` | `<unknown>`                                 |
|  0.2% |   2.2ms | `0x410d548`     | `file:///opt/firefox/libxul.so`             |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`)

|     % |    Time | Callee           | Location                                    |
| ----: | ------: | ---------------- | ------------------------------------------- |
| 22.1% | 256.6ms | `h`              | `./node_modules/d3/dist/d3.min.js:2:233884` |
| 15.1% | 175.7ms | `g`              | `./node_modules/d3/dist/d3.min.js:2:231166` |
|  8.6% |  99.8ms | `Cc`             | `./node_modules/d3/dist/d3.min.js:2:101940` |
|  7.8% |  90.6ms | `Minor GC`       | `<unknown>`                                 |
|  3.7% |  43.2ms | `0x20608247549c` | `<unknown>`                                 |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223501`)

|     % |    Time | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 79.8% | 693.8ms | `i`             | `./node_modules/d3/dist/d3.min.js:2:76807`  |
| 14.0% | 121.7ms | `h`             | `./node_modules/d3/dist/d3.min.js:2:223150` |
|  3.6% |  31.1ms | `js::RunScript` | `<unknown>`                                 |
|  1.8% |  15.8ms | `map`           | `self-hosted:125:18`                        |
|  0.4% |   3.5ms | `0x410d548`     | `file:///opt/firefox/libxul.so`             |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233452`)

|     % |    Time | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 85.4% | 725.0ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105700` |
|  8.0% |  68.2ms | `$c`            | `./node_modules/d3/dist/d3.min.js:2:102069` |
|  6.4% |  54.1ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106068` |
|  0.1% |   0.6ms | `js::RunScript` | `<unknown>`                                 |

###### `map` (`self-hosted:125:18`)

|     % |    Time | Callee                                              | Location                                    |
| ----: | ------: | --------------------------------------------------- | ------------------------------------------- |
| 92.8% | 700.2ms | `iu/i/<`                                            | `./node_modules/d3/dist/d3.min.js:2:76982`  |
|  3.1% |  23.6ms | `js::RunScript`                                     | `<unknown>`                                 |
|  2.1% |  15.8ms | `t.contourDensity/d/<`                              | `./node_modules/d3/dist/d3.min.js:2:223652` |
|  0.7% |   5.3ms | `globalThis.buildAndRetainDom/chartLayouts/points<` | `./workload.mjs:157:29`                     |
|  0.4% |   3.3ms | `globalThis.buildAndRetainDom/chartLayouts/links<`  | `./workload.mjs:139:12`                     |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

|     % |    Time | Callee           | Location                                   |
| ----: | ------: | ---------------- | ------------------------------------------ |
| 98.8% | 707.4ms | `iu/o/<`         | `./node_modules/d3/dist/d3.min.js:2:77113` |
|  0.8% |   5.7ms | `0x2060824750bc` | `<unknown>`                                |
|  0.4% |   2.8ms | `0x20608253c7c0` | `<unknown>`                                |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

|      % |    Time | Callee | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% | 715.9ms | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

|     % |    Time | Callee          | Location                        |
| ----: | ------: | --------------- | ------------------------------- |
| 94.3% | 675.0ms | `map`           | `self-hosted:125:18`            |
|  3.1% |  22.3ms | `0x410d548`     | `file:///opt/firefox/libxul.so` |
|  2.6% |  18.6ms | `js::RunScript` | `<unknown>`                     |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|     % |    Time | Callee           | Location                                   |
| ----: | ------: | ---------------- | ------------------------------------------ |
| 48.7% | 344.7ms | `forEach`        | `self-hosted:107:22`                       |
|  1.4% |  10.2ms | `au`             | `./node_modules/d3/dist/d3.min.js:2:79111` |
|  0.7% |   5.2ms | `0x206082564eb4` | `<unknown>`                                |
|  0.4% |   2.9ms | `0x206082473f50` | `<unknown>`                                |
|  0.2% |   1.4ms | `0x2060824ed4f0` | `<unknown>`                                |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231005`)

|     % |    Time | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 89.0% | 436.2ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105700` |
|  6.0% |  29.3ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106068` |
|  5.0% |  24.7ms | `$c`            | `./node_modules/d3/dist/d3.min.js:2:102069` |

###### `forEach` (`self-hosted:107:22`)

|     % |    Time | Callee                    | Location                                                     |
| ----: | ------: | ------------------------- | ------------------------------------------------------------ |
| 45.2% | 169.5ms | `p`                       | `./node_modules/d3/dist/d3.min.js:2:77577`                   |
|  4.2% |  15.8ms | `g`                       | `./node_modules/d3/dist/d3.min.js:2:223740`                  |
|  3.7% |  14.0ms | `97/d.prototype.addToken` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:8512` |
|  3.1% |  11.5ms | `0x2060824783c0`          | `<unknown>`                                                  |
|  1.1% |   4.0ms | `iu/u/<`                  | `./node_modules/d3/dist/d3.min.js:2:78542`                   |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|     % |    Time | Callee | Location                                   |
| ----: | ------: | ------ | ------------------------------------------ |
| 54.8% | 192.4ms | `hn/<` | `./node_modules/d3/dist/d3.min.js:2:18176` |
| 24.7% |  86.7ms | `sn/<` | `./node_modules/d3/dist/d3.min.js:2:18042` |
| 16.5% |  58.0ms | `zn/<` | `./node_modules/d3/dist/d3.min.js:2:19664` |
|  1.9% |   6.8ms | `In`   | `./node_modules/d3/dist/d3.min.js:2:20104` |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|     % |    Time | Callee           | Location                                   |
| ----: | ------: | ---------------- | ------------------------------------------ |
| 99.6% | 286.2ms | `each`           | `./node_modules/d3/dist/d3.min.js:2:25558` |
|  0.4% |   1.2ms | `0x206082664610` | `<unknown>`                                |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|     % |    Time | Callee           | Location                                   |
| ----: | ------: | ---------------- | ------------------------------------------ |
| 89.8% | 241.9ms | `append/<`       | `./node_modules/d3/dist/d3.min.js:2:26793` |
|  5.3% |  14.4ms | `0x2060825cfab0` | `<unknown>`                                |
|  2.3% |   6.2ms | `js::RunScript`  | `<unknown>`                                |
|  1.8% |   4.8ms | `insert/<`       | `./node_modules/d3/dist/d3.min.js:2:26975` |
|  0.8% |   2.1ms | `jt/<`           | `./node_modules/d3/dist/d3.min.js:2:16602` |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

|     % |    Time | Callee      | Location                                   |
| ----: | ------: | ----------- | ------------------------------------------ |
| 97.0% | 256.3ms | `select`    | `./node_modules/d3/dist/d3.min.js:2:22328` |
|  2.4% |   6.2ms | `0x410d548` | `file:///opt/firefox/libxul.so`            |
|  0.6% |   1.6ms | `Yt`        | `./node_modules/d3/dist/d3.min.js:2:16505` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233884`)

|    % |  Time | Callee                   | Location    |
| ---: | ----: | ------------------------ | ----------- |
| 0.8% | 2.2ms | `Ion script compilation` | `<unknown>` |

###### `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`)

|     % |    Time | Callee             | Location                                   |
| ----: | ------: | ------------------ | ------------------------------------------ |
| 90.8% | 225.3ms | `js::RunScript`    | `<unknown>`                                |
|  4.1% |  10.1ms | `appendChild`      | `./node_modules/d3/dist/d3.min.js:2:21447` |
|  2.6% |   6.3ms | `Node.appendChild` | `<unknown>`                                |
|  1.1% |   2.8ms | `Ot/<`             | `./node_modules/d3/dist/d3.min.js:2:16259` |
|  0.8% |   2.0ms | `0x206082478558`   | `<unknown>`                                |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

|     % |    Time | Callee                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 83.0% | 192.1ms | `Document.createElementNS` | `<unknown>` |
|  7.9% |  18.4ms | `0x20608246fe44`           | `<unknown>` |

###### `join` (`./node_modules/d3/dist/d3.min.js:2:24162`)

|     % |    Time | Callee                           | Location                                   |
| ----: | ------: | -------------------------------- | ------------------------------------------ |
| 69.2% | 144.4ms | `append`                         | `./node_modules/d3/dist/d3.min.js:2:26726` |
| 27.8% |  58.0ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:185:13`                    |
|  1.8% |   3.7ms | `order`                          | `./node_modules/d3/dist/d3.min.js:2:24713` |
|  1.0% |   2.2ms | `0x410d548`                      | `file:///opt/firefox/libxul.so`            |
|  0.3% |   0.6ms | `js::RunScript`                  | `<unknown>`                                |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

|     % |    Time | Callee                           | Location                                   |
| ----: | ------: | -------------------------------- | ------------------------------------------ |
| 56.1% | 110.8ms | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
| 22.6% |  44.7ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:201:13`                    |
|  8.6% |  17.0ms | `js::RunScript`                  | `<unknown>`                                |
|  5.7% |  11.3ms | `0x410d548`                      | `file:///opt/firefox/libxul.so`            |
|  4.4% |   8.7ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|     % |    Time | Callee                             | Location                                    |
| ----: | ------: | ---------------------------------- | ------------------------------------------- |
| 86.8% | 166.9ms | `Element.setAttribute`             | `<unknown>`                                 |
|  3.4% |   6.6ms | `a`                                | `./node_modules/d3/dist/d3.min.js:2:244444` |
|  2.6% |   4.9ms | `globalThis.buildAndRetainDom/</<` | `./workload.mjs:199:25`                     |
|  1.4% |   2.7ms | `Pt/h/<`                           | `./node_modules/d3/dist/d3.min.js:2:13444`  |
|  1.1% |   2.1ms | `js::RunScript`                    | `<unknown>`                                 |

###### `0x2060825e0e90` (`<unknown>`)

|     % |    Time | Callee      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 86.3% | 158.0ms | `0x36c0bc0` | `file:///opt/firefox/libxul.so` |
|  7.5% |  13.7ms | `0x36c0b80` | `file:///opt/firefox/libxul.so` |
|  6.2% |  11.3ms | `0x36c0ca0` | `file:///opt/firefox/libxul.so` |

###### `0x2060825daa8c` (`<unknown>`)

|      % |    Time | Callee      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% | 158.3ms | `0x3f49580` | `file:///opt/firefox/libxul.so` |

###### `0x20608247549c` (`<unknown>`)

|     % |    Time | Callee      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 95.8% | 123.6ms | `0x3718c54` | `file:///opt/firefox/libxul.so` |
|  4.2% |   5.4ms | `0x3718bb8` | `file:///opt/firefox/libxul.so` |

###### `0x2060825e6ccc` (`<unknown>`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 86.7ms | `0x3f49580` | `file:///opt/firefox/libxul.so` |

###### `loadMessagesFromAllProviders` (`resource:///modules/asrouter/ASRouter.sys.mjs:1033:37`)

|     % |   Time | Callee                    | Location                                                |
| ----: | -----: | ------------------------- | ------------------------------------------------------- |
| 37.2% | 22.2ms | `stencil instantiate`     | `<unknown>`                                             |
| 24.9% | 14.9ms | `js::RunScript`           | `<unknown>`                                             |
| 11.6% |  6.9ms | `loadMessagesForProvider` | `resource:///modules/asrouter/ASRouter.sys.mjs:644:32`  |
| 10.0% |  6.0ms | `0x3bb1428c4d78`          | `<unknown>`                                             |
|  6.4% |  3.8ms | `loadAllMessageGroups`    | `resource:///modules/asrouter/ASRouter.sys.mjs:1003:29` |

###### `0x20608247139c` (`<unknown>`)

|     % |   Time | Callee      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 92.7% | 50.2ms | `0x3558418` | `file:///opt/firefox/libxul.so` |
|  4.6% |  2.5ms | `0x35584b8` | `file:///opt/firefox/libxul.so` |
|  2.8% |  1.5ms | `0x3558574` | `file:///opt/firefox/libxul.so` |

###### `0x3bb1428c4d78` (`<unknown>`)

|     % |   Time | Callee      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 88.9% | 39.3ms | `0x382aaa8` | `file:///opt/firefox/libxul.so` |
|  9.4% |  4.1ms | `0x382a994` | `file:///opt/firefox/libxul.so` |
|  1.8% |  0.8ms | `0x382a96c` | `file:///opt/firefox/libxul.so` |

###### `95/b.Identifier` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:5705`)

|     % |   Time | Callee                | Location                                                     |
| ----: | -----: | --------------------- | ------------------------------------------------------------ |
| 96.2% | 29.5ms | `js::RunScript`       | `<unknown>`                                                  |
|  3.8% |  1.2ms | `94/e.prototype.eval` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4286` |

###### `94/e.prototype.eval/<` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4339`)

|      % |   Time | Callee            | Location                                                     |
| -----: | -----: | ----------------- | ------------------------------------------------------------ |
| 100.0% | 30.7ms | `95/b.Identifier` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:5705` |

###### `0x20608246e4f0` (`<unknown>`)

|     % |  Time | Callee      | Location                        |
| ----: | ----: | ----------- | ------------------------------- |
| 31.6% | 9.6ms | `0x351e8f4` | `file:///opt/firefox/libxul.so` |
| 24.2% | 7.4ms | `0x351e8c8` | `file:///opt/firefox/libxul.so` |
| 23.2% | 7.1ms | `0x351e6d8` | `file:///opt/firefox/libxul.so` |
| 21.0% | 6.4ms | `0x351e934` | `file:///opt/firefox/libxul.so` |

###### `createContextWithTimeout/get/<` (`resource://messaging-system/targeting/Targeting.sys.mjs:118:34`)

|     % |   Time | Callee           | Location                                     |
| ----: | -----: | ---------------- | -------------------------------------------- |
| 66.4% | 19.6ms | `js::RunScript`  | `<unknown>`                                  |
| 17.3% |  5.1ms | `setTimeout`     | `resource://gre/modules/Timer.sys.mjs:96:27` |
| 16.3% |  4.8ms | `0x3bb1428c474c` | `<unknown>`                                  |

###### `get` (`resource://messaging-system/targeting/Targeting.sys.mjs:116:10`)

|     % |   Time | Callee          | Location    |
| ----: | -----: | --------------- | ----------- |
| 93.9% | 27.7ms | `js::RunScript` | `<unknown>` |
|  6.1% |  1.8ms | `Minor GC`      | `<unknown>` |

###### `0x206082532538` (`<unknown>`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 29.2ms | `0x3ff536c` | `file:///opt/firefox/libxul.so` |

###### `0x20608246eec8` (`<unknown>`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 28.0ms | `0x3d4d504` | `file:///opt/firefox/libxul.so` |

###### `0x20608269872c` (`<unknown>`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 27.3ms | `0x3f49580` | `file:///opt/firefox/libxul.so` |

###### `#execute` (`chrome://remote/content/marionette/driver.sys.mjs:4427:17`)

|     % |   Time | Callee                                  | Location                                                                            |
| ----: | -----: | --------------------------------------- | ----------------------------------------------------------------------------------- |
| 78.3% | 20.7ms | `0x35bfee4`                             | `file:///opt/firefox/libxul.so`                                                     |
| 21.7% |  5.7ms | `getMarionetteCommandsActorProxy/get/<` | `chrome://remote/content/marionette/actors/MarionetteCommandsParent.sys.mjs:465:22` |

###### `93/d.prototype._eval/<` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:3655`)

|     % |   Time | Callee                     | Location                                                     |
| ----: | -----: | -------------------------- | ------------------------------------------------------------ |
| 58.1% | 14.0ms | `97/d.prototype.addTokens` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:9171` |
| 38.0% |  9.1ms | `96/b.prototype.tokenize`  | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:7130` |
|  4.0% |  1.0ms | `js::RunScript`            | `<unknown>`                                                  |

###### `0x3bb142bcc9c4` (`<unknown>`)

|     % |   Time | Callee      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 66.4% | 15.6ms | `0x3b3bb04` | `file:///opt/firefox/libxul.so` |
| 16.7% |  3.9ms | `0x3db0810` | `file:///opt/firefox/libxul.so` |
| 12.5% |  2.9ms | `0x38cf820` | `file:///opt/firefox/libxul.so` |
|  4.4% |  1.0ms | `0x3db9d7c` | `file:///opt/firefox/libxul.so` |

###### `0x206082670128` (`<unknown>`)

|     % |   Time | Callee      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 55.3% | 11.9ms | `0x3555138` | `file:///opt/firefox/libxul.so` |
| 44.7% |  9.6ms | `0x3554b24` | `file:///opt/firefox/libxul.so` |

###### `(anonymous)` (`resource://gre/modules/extensionProcessScriptLoader.js`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 20.5ms | `0x410d548` | `file:///opt/firefox/libxul.so` |

###### `get` (`resource://messaging-system/targeting/Targeting.sys.mjs:173:12`)

|      % |   Time | Callee          | Location    |
| -----: | -----: | --------------- | ----------- |
| 100.0% | 19.6ms | `js::RunScript` | `<unknown>` |

###### `get` (`resource://messaging-system/targeting/Targeting.sys.mjs:69:14`)

|      % |   Time | Callee | Location                                                         |
| -----: | -----: | ------ | ---------------------------------------------------------------- |
| 100.0% | 19.6ms | `get`  | `resource://messaging-system/targeting/Targeting.sys.mjs:173:12` |

###### `pprint` (`chrome://remote/content/shared/Format.sys.mjs:41:23`)

|     % |   Time | Callee                 | Location                                              |
| ----: | -----: | ---------------------- | ----------------------------------------------------- |
| 83.1% | 15.6ms | `pretty`               | `chrome://remote/content/shared/Format.sys.mjs:42:18` |
| 14.1% |  2.6ms | `Array.prototype.join` | `<unknown>`                                           |
|  2.9% |  0.5ms | `js::RunScript`        | `<unknown>`                                           |

###### `postMessage` (`resource://gre/modules/PromiseWorker.sys.mjs:323:38`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 18.7ms | `0x35bfee4` | `file:///opt/firefox/libxul.so` |

###### `0x20608246fe44` (`<unknown>`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 18.4ms | `0x850f6f0` | `file:///opt/firefox/libxul.so` |

###### `0x2060825ddc98` (`<unknown>`)

|     % |   Time | Callee      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 74.3% | 13.6ms | `0x3623f8c` | `file:///opt/firefox/libxul.so` |
| 18.7% |  3.4ms | `0x3624250` | `file:///opt/firefox/libxul.so` |
|  7.0% |  1.3ms | `0x3623ffc` | `file:///opt/firefox/libxul.so` |

###### `0x2060824734a4` (`<unknown>`)

|     % |  Time | Callee      | Location                        |
| ----: | ----: | ----------- | ------------------------------- |
| 39.3% | 7.0ms | `0x4dc71c0` | `file:///opt/firefox/libxul.so` |
| 33.2% | 5.9ms | `0x4dc6ecc` | `file:///opt/firefox/libxul.so` |
| 22.5% | 4.0ms | `0x4dc6e18` | `file:///opt/firefox/libxul.so` |
|  5.1% | 0.9ms | `0x4dc6e98` | `file:///opt/firefox/libxul.so` |

###### `init` (`resource://gre/modules/ExtensionProcessScript.sys.mjs:88:7`)

|     % |   Time | Callee          | Location                                                       |
| ----: | -----: | --------------- | -------------------------------------------------------------- |
| 73.1% | 12.0ms | `initExtension` | `resource://gre/modules/ExtensionProcessScript.sys.mjs:247:16` |
| 26.9% |  4.4ms | `0x410d548`     | `file:///opt/firefox/libxul.so`                                |

###### `0x206082648770` (`<unknown>`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 15.7ms | `0x3735d4c` | `file:///opt/firefox/libxul.so` |

### Hottest call stacks

Call stacks with the most time spent in their leaf frame.

Common call stack: `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)

|    % |    Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 7.7% | 306.5ms | `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223501) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                      |
| 5.8% | 233.2ms | `h` (`./node_modules/d3/dist/d3.min.js:2:233884`) ← `Fc.visit` (2:105700) ← `f` (2:233452) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                            |
| 5.0% | 200.8ms | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`) ← `f` (2:233452) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                             |
| 3.8% | 153.7ms | `forEach` (`self-hosted:107:22`) ← `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223501) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                   |
| 3.8% | 150.2ms | `g` (`./node_modules/d3/dist/d3.min.js:2:231166`) ← `Fc.visit` (2:105700) ← `a` (2:231005) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                            |
| 2.8% | 110.2ms | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`) ← `a` (2:231005) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                             |
| 1.8% |  70.6ms | `Cc` (`./node_modules/d3/dist/d3.min.js:2:101940`) ← `Fc.visit` (2:105700) ← `f` (2:233452) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                           |
| 1.5% |  59.2ms | `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3689b10` (`file:///opt/firefox/libxul.so`) ← `PollWrapper` ← `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`) ← `0x57004` ← `0x368479c` (`file:///opt/firefox/libxul.so`) ← `0x3687120` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.2% |  47.0ms | `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`) ← `p` (2:1697) ← `d/<` (2:1144) ← `h` (2:223150) ← `d` (2:223501) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                |
| 1.1% |  45.1ms | `kc` (`./node_modules/d3/dist/d3.min.js:2:101413`) ← `Fc.addAll` (2:103106) ← `$c` (2:102069) ← `f` (2:233452) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                        |
| 1.1% |  44.5ms | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`) ← `f` (2:233452) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                          |
| 0.9% |  36.8ms | `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3689b10` (`file:///opt/firefox/libxul.so`) ← `PollWrapper` ← `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`) ← `0x57004` ← `0x368479c` (`file:///opt/firefox/libxul.so`) ← `0x3687120` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 0.8% |  33.6ms | `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223501) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                   |
| 0.7% |  28.6ms | `0x331ab9c` (`file:///opt/firefox/libxul.so`) ← `0x373d4a8` ← `0x373d428` ← `0x36c72ac` ← `0x36c192c` ← `0x36c0bc0` ← `0x2060825e0e90` ← `Document.createElementNS` ← `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`) ← `js::RunScript` ← `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`) ← `select` (2:22328) ← `append` (2:26726) ← `join` (2:24162) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) |
| 0.7% |  27.9ms | `0x9d208` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3ff5794` (`file:///opt/firefox/libxul.so`) ← `0x3ff536c` ← `0x206082532538` ← `[TypedArray].prototype.slice` ← `d/<` (`./node_modules/d3/dist/d3.min.js:2:1144`) ← `h` (2:223150) ← `d` (2:223501) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                      |
| 0.7% |  26.6ms | `Cc` (`./node_modules/d3/dist/d3.min.js:2:101940`) ← `Fc.visit` (2:105700) ← `a` (2:231005) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                           |
| 0.7% |  26.2ms | `p` (`./node_modules/d3/dist/d3.min.js:2:77577`) ← `forEach` (`self-hosted:107:22`) ← `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223501) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                |
| 0.6% |  24.3ms | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`) ← `a` (2:231005) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                          |
| 0.6% |  23.0ms | `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`) ← `g` (2:1758) ← `d/<` (2:1144) ← `h` (2:223150) ← `d` (2:223501) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                |
| 0.6% |  22.7ms | `g` (`./node_modules/d3/dist/d3.min.js:2:231166`) ← `Fc.visit` (2:105700) ← `a` (2:231005) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                         |

## Sampling

### Hottest functions

#### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function    | Location                                    |
| ----: | ------: | ----------- | ------------------------------------------- |
| 83.5% |  13,714 | `0xe1c40`   | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  4.3% |     705 | `0x56b2750` | `file:///opt/firefox/libxul.so`             |
|  3.9% |     639 | `0x9e6d0`   | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  1.1% |     185 | `0xe7f4c`   | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  0.6% |     106 | `Fc.visit`  | `./node_modules/d3/dist/d3.min.js:2:105700` |
|  0.5% |      83 | `iu/o/<`    | `./node_modules/d3/dist/d3.min.js:2:77113`  |
|  0.4% |      68 | `h`         | `./node_modules/d3/dist/d3.min.js:2:233884` |
|  0.3% |      50 | `g`         | `./node_modules/d3/dist/d3.min.js:2:231166` |
|  0.3% |      43 | `0xe7c28`   | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  0.2% |      38 | `forEach`   | `self-hosted:107:22`                        |
|  0.2% |      28 | `0x3a7f4`   | `file:///opt/firefox/libmozsandbox.so`      |
|  0.2% |      25 | `y/<`       | `./node_modules/d3/dist/d3.min.js:2:2114`   |
|  0.1% |      22 | `0xe7e4c`   | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  0.1% |      22 | `Cc`        | `./node_modules/d3/dist/d3.min.js:2:101940` |
|  0.1% |      19 | `0xe7c24`   | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  0.1% |      17 | `0x9d208`   | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  0.1% |      13 | `0x39ab9cc` | `file:///opt/firefox/libxul.so`             |
|  0.1% |      13 | `kc`        | `./node_modules/d3/dist/d3.min.js:2:101413` |
|  0.1% |      12 | `0x353e764` | `file:///opt/firefox/libxul.so`             |
|  0.1% |      11 | `0x362002c` | `file:///opt/firefox/libxul.so`             |

##### Categories

Categories accounting for at least 1.0% of self samples.

###### Native

|     % | Samples | Function    | Location                                  |
| ----: | ------: | ----------- | ----------------------------------------- |
| 83.5% |  13,714 | `0xe1c40`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  4.3% |     705 | `0x56b2750` | `file:///opt/firefox/libxul.so`           |
|  3.9% |     639 | `0x9e6d0`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  1.1% |     185 | `0xe7f4c`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  0.3% |      43 | `0xe7c28`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  0.2% |      28 | `0x3a7f4`   | `file:///opt/firefox/libmozsandbox.so`    |
|  0.1% |      22 | `0xe7e4c`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |      19 | `0xe7c24`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |      17 | `0x9d208`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |      13 | `0x39ab9cc` | `file:///opt/firefox/libxul.so`           |
|  0.1% |      12 | `0x353e764` | `file:///opt/firefox/libxul.so`           |
|  0.1% |      11 | `0x362002c` | `file:///opt/firefox/libxul.so`           |
|  0.1% |      10 | `0x55588`   | `file:///opt/firefox/firefox-bin`         |
|  0.1% |       9 | `0x9d1f0`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       8 | `0x331ab9c` | `file:///opt/firefox/libxul.so`           |
| <0.1% |       7 | `0x9d200`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       6 | `0x9e620`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       6 | `0x389fcb4` | `file:///opt/firefox/libxul.so`           |
| <0.1% |       5 | `0x3327258` | `file:///opt/firefox/libxul.so`           |
| <0.1% |       5 | `0x3324578` | `file:///opt/firefox/libxul.so`           |

###### Third-party

|     % | Samples | Function        | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
|  0.6% |     106 | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105700` |
|  0.5% |      83 | `iu/o/<`        | `./node_modules/d3/dist/d3.min.js:2:77113`  |
|  0.4% |      68 | `h`             | `./node_modules/d3/dist/d3.min.js:2:233884` |
|  0.3% |      50 | `g`             | `./node_modules/d3/dist/d3.min.js:2:231166` |
|  0.2% |      25 | `y/<`           | `./node_modules/d3/dist/d3.min.js:2:2114`   |
|  0.1% |      22 | `Cc`            | `./node_modules/d3/dist/d3.min.js:2:101940` |
|  0.1% |      13 | `kc`            | `./node_modules/d3/dist/d3.min.js:2:101413` |
|  0.1% |       9 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106068` |
| <0.1% |       5 | `l`             | `./node_modules/d3/dist/d3.min.js:2:233647` |
| <0.1% |       3 | `Ot/<`          | `./node_modules/d3/dist/d3.min.js:2:16259`  |
| <0.1% |       3 | `Fc.addAll`     | `./node_modules/d3/dist/d3.min.js:2:103106` |
| <0.1% |       3 | `p`             | `./node_modules/d3/dist/d3.min.js:2:77577`  |
| <0.1% |       2 | `data`          | `./node_modules/d3/dist/d3.min.js:2:23459`  |
| <0.1% |       2 | `h`             | `./node_modules/d3/dist/d3.min.js:2:223150` |
| <0.1% |       2 | `au`            | `./node_modules/d3/dist/d3.min.js:2:79111`  |
| <0.1% |       2 | `J`             | `./node_modules/d3/dist/d3.min.js:2:8205`   |
| <0.1% |       1 | `append/<`      | `./node_modules/d3/dist/d3.min.js:2:26793`  |
| <0.1% |       1 | `cf/r<`         | `./node_modules/d3/dist/d3.min.js:2:109041` |
| <0.1% |       1 | `each`          | `./node_modules/d3/dist/d3.min.js:2:25558`  |
| <0.1% |       1 | `hn/<`          | `./node_modules/d3/dist/d3.min.js:2:18176`  |

##### Lines

Lines with the largest contribution to each function's self samples.

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |     106 | `./node_modules/d3/dist/d3.min.js:2` |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      83 | `./node_modules/d3/dist/d3.min.js:2` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233884`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      68 | `./node_modules/d3/dist/d3.min.js:2` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231166`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      50 | `./node_modules/d3/dist/d3.min.js:2` |

###### `forEach` (`self-hosted:107:22`)

|      % | Samples | Location          |
| -----: | ------: | ----------------- |
| 100.0% |      38 | `self-hosted:107` |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      25 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Cc` (`./node_modules/d3/dist/d3.min.js:2:101940`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      22 | `./node_modules/d3/dist/d3.min.js:2` |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101413`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      13 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106068`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       9 | `./node_modules/d3/dist/d3.min.js:2` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:233647`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       5 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       3 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103106`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       3 | `./node_modules/d3/dist/d3.min.js:2` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77577`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       3 | `./node_modules/d3/dist/d3.min.js:2` |

###### `data` (`./node_modules/d3/dist/d3.min.js:2:23459`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       2 | `./node_modules/d3/dist/d3.min.js:2` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:223150`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       2 | `./node_modules/d3/dist/d3.min.js:2` |

###### `au` (`./node_modules/d3/dist/d3.min.js:2:79111`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       2 | `./node_modules/d3/dist/d3.min.js:2` |

###### `J` (`./node_modules/d3/dist/d3.min.js:2:8205`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       2 | `./node_modules/d3/dist/d3.min.js:2` |

###### `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `cf/r<` (`./node_modules/d3/dist/d3.min.js:2:109041`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `./node_modules/d3/dist/d3.min.js:2` |

##### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

###### `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  13,714 | `0x3689b10` | `file:///opt/firefox/libxul.so` |

###### `0x56b2750` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |     705 | `0x3685c14` | `file:///opt/firefox/libxul.so` |

###### `0x9e6d0` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |     639 | `0x4a60994` | `file:///opt/firefox/libxul.so` |

###### `0xe7f4c` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller    | Location                          |
| -----: | ------: | --------- | --------------------------------- |
| 100.0% |     185 | `0x9fb2c` | `file:///opt/firefox/firefox-bin` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`)

|     % | Samples | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 62.3% |      66 | `f`    | `./node_modules/d3/dist/d3.min.js:2:233452` |
| 37.7% |      40 | `a`    | `./node_modules/d3/dist/d3.min.js:2:231005` |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |      83 | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233884`)

|      % | Samples | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% |      68 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231166`)

|      % | Samples | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% |      50 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller      | Location                          |
| ----: | ------: | ----------- | --------------------------------- |
| 34.9% |      15 | `0x10a744`  | `file:///opt/firefox/firefox-bin` |
| 14.0% |       6 | `0x3dc18`   | `file:///opt/firefox/firefox-bin` |
|  7.0% |       3 | `0x10a574`  | `file:///opt/firefox/firefox-bin` |
|  7.0% |       3 | `0x36827b8` | `file:///opt/firefox/libxul.so`   |
|  7.0% |       3 | `0x3682a30` | `file:///opt/firefox/libxul.so`   |

###### `forEach` (`self-hosted:107:22`)

|     % | Samples | Caller   | Location                                    |
| ----: | ------: | -------- | ------------------------------------------- |
| 97.4% |      37 | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113`  |
|  2.6% |       1 | `y`      | `./node_modules/d3/dist/d3.min.js:2:223767` |

###### `0x3a7f4` (`file:///opt/firefox/libmozsandbox.so`)

|      % | Samples | Caller  | Location          |
| -----: | ------: | ------- | ----------------- |
| 100.0% |      28 | `0x800` | `linux-vdso.so.1` |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

|     % | Samples | Caller | Location                                  |
| ----: | ------: | ------ | ----------------------------------------- |
| 60.0% |      15 | `p`    | `./node_modules/d3/dist/d3.min.js:2:1697` |
| 40.0% |      10 | `g`    | `./node_modules/d3/dist/d3.min.js:2:1758` |

###### `0xe7e4c` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |      22 | `0x3aea178` | `file:///opt/firefox/libxul.so` |

###### `Cc` (`./node_modules/d3/dist/d3.min.js:2:101940`)

|      % | Samples | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% |      22 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `0xe7c24` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller     | Location                          |
| ----: | ------: | ---------- | --------------------------------- |
| 68.4% |      13 | `0x10a744` | `file:///opt/firefox/firefox-bin` |
| 15.8% |       3 | `0x3dc18`  | `file:///opt/firefox/firefox-bin` |
| 15.8% |       3 | `0x10a574` | `file:///opt/firefox/firefox-bin` |

###### `0x9d208` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller      | Location                          |
| ----: | ------: | ----------- | --------------------------------- |
| 47.1% |       8 | `0x3ff5794` | `file:///opt/firefox/libxul.so`   |
| 11.8% |       2 | `0x851c1ec` | `file:///opt/firefox/libxul.so`   |
| 11.8% |       2 | `0x6e144`   | `file:///opt/firefox/firefox-bin` |
| 11.8% |       2 | `0x440304c` | `file:///opt/firefox/libxul.so`   |
|  5.9% |       1 | `0x7df30`   | `file:///opt/firefox/firefox-bin` |

###### `0x39ab9cc` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 61.5% |       8 | `0x3994178` | `file:///opt/firefox/libxul.so` |
|  7.7% |       1 | `0x399290c` | `file:///opt/firefox/libxul.so` |
|  7.7% |       1 | `0x39aa124` | `file:///opt/firefox/libxul.so` |
|  7.7% |       1 | `0x3993578` | `file:///opt/firefox/libxul.so` |
|  7.7% |       1 | `0x3994504` | `file:///opt/firefox/libxul.so` |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101413`)

|      % | Samples | Caller      | Location                                    |
| -----: | ------: | ----------- | ------------------------------------------- |
| 100.0% |      13 | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103106` |

###### `0x353e764` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 41.7% |       5 | `0x3543f68` | `file:///opt/firefox/libxul.so` |
| 33.3% |       4 | `0x353cd74` | `file:///opt/firefox/libxul.so` |
| 16.7% |       2 | `0x3547774` | `file:///opt/firefox/libxul.so` |
|  8.3% |       1 | `0x3543b98` | `file:///opt/firefox/libxul.so` |

###### `0x362002c` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |      11 | `0x361fea4` | `file:///opt/firefox/libxul.so` |

###### `0x55588` (`file:///opt/firefox/firefox-bin`)

|     % | Samples | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 90.0% |       9 | `0x373a104` | `file:///opt/firefox/libxul.so` |
| 10.0% |       1 | `0x38a1bb8` | `file:///opt/firefox/libxul.so` |

###### `0x9d1f0` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller      | Location                          |
| ----: | ------: | ----------- | --------------------------------- |
| 44.4% |       4 | `0x3554b24` | `file:///opt/firefox/libxul.so`   |
| 33.3% |       3 | `0x6e144`   | `file:///opt/firefox/firefox-bin` |
| 11.1% |       1 | `0x46f4448` | `file:///opt/firefox/libxul.so`   |
| 11.1% |       1 | `0x3ff5794` | `file:///opt/firefox/libxul.so`   |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106068`)

|     % | Samples | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 55.6% |       5 | `f`    | `./node_modules/d3/dist/d3.min.js:2:233452` |
| 44.4% |       4 | `a`    | `./node_modules/d3/dist/d3.min.js:2:231005` |

###### `0x331ab9c` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 50.0% |       4 | `0x373d4a8` | `file:///opt/firefox/libxul.so` |
| 25.0% |       2 | `0x373b710` | `file:///opt/firefox/libxul.so` |
| 25.0% |       2 | `0x37366bc` | `file:///opt/firefox/libxul.so` |

###### `0x9d200` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 42.9% |       3 | `0x440304c` | `file:///opt/firefox/libxul.so` |
| 14.3% |       1 | `0x440159c` | `file:///opt/firefox/libxul.so` |
| 14.3% |       1 | `0x4400d58` | `file:///opt/firefox/libxul.so` |
| 14.3% |       1 | `0x440136c` | `file:///opt/firefox/libxul.so` |
| 14.3% |       1 | `0x851c1ec` | `file:///opt/firefox/libxul.so` |

###### `0x9e620` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller      | Location                          |
| ----: | ------: | ----------- | --------------------------------- |
| 33.3% |       2 | `0x39bf8e8` | `file:///opt/firefox/libxul.so`   |
| 16.7% |       1 | `0x3dd9c`   | `file:///opt/firefox/firefox-bin` |
| 16.7% |       1 | `0x64788`   | `file:///opt/firefox/firefox-bin` |
| 16.7% |       1 | `0x7bebc`   | `file:///opt/firefox/firefox-bin` |
| 16.7% |       1 | `0x3551ce4` | `file:///opt/firefox/libxul.so`   |

###### `0x389fcb4` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |       6 | `0x3f49580` | `file:///opt/firefox/libxul.so` |

###### `0x3327258` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |       5 | `0x3326610` | `file:///opt/firefox/libxul.so` |

###### `0x3324578` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 60.0% |       3 | `0x334dcbc` | `file:///opt/firefox/libxul.so` |
| 40.0% |       2 | `0x3718bb8` | `file:///opt/firefox/libxul.so` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:233647`)

|      % | Samples | Caller          | Location                                    |
| -----: | ------: | --------------- | ------------------------------------------- |
| 100.0% |       5 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106068` |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |       3 | `js::RunScript` | `<unknown>` |

###### `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103106`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       3 | `$c`   | `./node_modules/d3/dist/d3.min.js:2:102069` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77577`)

|      % | Samples | Caller    | Location             |
| -----: | ------: | --------- | -------------------- |
| 100.0% |       3 | `forEach` | `self-hosted:107:22` |

###### `data` (`./node_modules/d3/dist/d3.min.js:2:23459`)

|      % | Samples | Caller         | Location                |
| -----: | ------: | -------------- | ----------------------- |
| 100.0% |       2 | `chartLayouts` | `./workload.mjs:116:24` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:223150`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       2 | `d`    | `./node_modules/d3/dist/d3.min.js:2:223501` |

###### `au` (`./node_modules/d3/dist/d3.min.js:2:79111`)

|      % | Samples | Caller   | Location                                   |
| -----: | ------: | -------- | ------------------------------------------ |
| 100.0% |       2 | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113` |

###### `J` (`./node_modules/d3/dist/d3.min.js:2:8205`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       2 | `d`    | `./node_modules/d3/dist/d3.min.js:2:223501` |

###### `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`)

|      % | Samples | Caller   | Location                                   |
| -----: | ------: | -------- | ------------------------------------------ |
| 100.0% |       1 | `select` | `./node_modules/d3/dist/d3.min.js:2:22328` |

###### `cf/r<` (`./node_modules/d3/dist/d3.min.js:2:109041`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       1 | `M`    | `./node_modules/d3/dist/d3.min.js:2:109958` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |       1 | `attr` | `./node_modules/d3/dist/d3.min.js:2:25709` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |       1 | `each` | `./node_modules/d3/dist/d3.min.js:2:25558` |

#### Total samples

Functions with the most samples collected within the function and its callees.

##### Categories

Categories accounting for at least 1.0% of self samples.

###### Native

|     % | Samples | Function               | Location                                         |
| ----: | ------: | ---------------------- | ------------------------------------------------ |
| 99.8% |  16,395 | `0x27744`              | `file:///lib/aarch64-linux-gnu/libc.so.6`        |
| 99.8% |  16,395 | `0x27818`              | `file:///lib/aarch64-linux-gnu/libc.so.6`        |
| 99.8% |  16,395 | `0xbe998`              | `file:///opt/firefox/firefox-bin`                |
| 99.8% |  16,388 | `0x48b1654`            | `file:///opt/firefox/libxul.so`                  |
| 99.8% |  16,388 | `0x48ad430`            | `file:///opt/firefox/libxul.so`                  |
| 99.8% |  16,388 | `0x48ad2bc`            | `file:///opt/firefox/libxul.so`                  |
| 89.0% |  14,621 | `0x368574c`            | `file:///opt/firefox/libxul.so`                  |
| 87.1% |  14,304 | `XRE_InitChildProcess` | `<unknown>`                                      |
| 86.9% |  14,276 | `0xb356c`              | `file:///opt/firefox/firefox-bin`                |
| 86.9% |  14,269 | `0x4479404`            | `file:///opt/firefox/libxul.so`                  |
| 86.9% |  14,269 | `0x4ca27c4`            | `file:///opt/firefox/libxul.so`                  |
| 83.7% |  13,743 | `PollWrapper`          | `<unknown>`                                      |
| 83.5% |  13,717 | `0x57004`              | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |
| 83.5% |  13,717 | `0x368479c`            | `file:///opt/firefox/libxul.so`                  |
| 83.5% |  13,717 | `0x3687120`            | `file:///opt/firefox/libxul.so`                  |
| 83.5% |  13,716 | `0x56ed0`              | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |
| 83.5% |  13,714 | `0xe1c40`              | `file:///lib/aarch64-linux-gnu/libc.so.6`        |
| 83.5% |  13,714 | `0x3689b10`            | `file:///opt/firefox/libxul.so`                  |
| 12.9% |   2,119 | `0x4e126d8`            | `file:///opt/firefox/libxul.so`                  |
| 12.9% |   2,119 | `0x51fb6c4`            | `file:///opt/firefox/libxul.so`                  |

###### Third-party

|    % | Samples | Function                | Location                                    |
| ---: | ------: | ----------------------- | ------------------------------------------- |
| 2.2% |     360 | `h`                     | `./node_modules/d3/dist/d3.min.js:2:235607` |
| 2.2% |     358 | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702` |
| 1.9% |     306 | `Fc.visit`              | `./node_modules/d3/dist/d3.min.js:2:105700` |
| 1.3% |     215 | `f`                     | `./node_modules/d3/dist/d3.min.js:2:233452` |
| 1.3% |     207 | `d`                     | `./node_modules/d3/dist/d3.min.js:2:223501` |
| 1.0% |     165 | `o`                     | `./node_modules/d3/dist/d3.min.js:2:77004`  |
| 1.0% |     165 | `iu/i/<`                | `./node_modules/d3/dist/d3.min.js:2:76982`  |
| 1.0% |     165 | `i`                     | `./node_modules/d3/dist/d3.min.js:2:76807`  |
| 1.0% |     163 | `iu/o/<`                | `./node_modules/d3/dist/d3.min.js:2:77113`  |
| 0.9% |     142 | `a`                     | `./node_modules/d3/dist/d3.min.js:2:231005` |
| 0.6% |      91 | `each`                  | `./node_modules/d3/dist/d3.min.js:2:25558`  |
| 0.5% |      78 | `attr`                  | `./node_modules/d3/dist/d3.min.js:2:25709`  |
| 0.4% |      69 | `h`                     | `./node_modules/d3/dist/d3.min.js:2:233884` |
| 0.4% |      59 | `select`                | `./node_modules/d3/dist/d3.min.js:2:22328`  |
| 0.4% |      58 | `append`                | `./node_modules/d3/dist/d3.min.js:2:26726`  |
| 0.3% |      53 | `append/<`              | `./node_modules/d3/dist/d3.min.js:2:26793`  |
| 0.3% |      52 | `hn/<`                  | `./node_modules/d3/dist/d3.min.js:2:18176`  |
| 0.3% |      50 | `g`                     | `./node_modules/d3/dist/d3.min.js:2:231166` |
| 0.3% |      48 | `Ot/<`                  | `./node_modules/d3/dist/d3.min.js:2:16259`  |
| 0.3% |      48 | `call`                  | `./node_modules/d3/dist/d3.min.js:2:25192`  |

##### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller    | Location                                  |
| -----: | ------: | --------- | ----------------------------------------- |
| 100.0% |  16,395 | `0x27818` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x27818` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller    | Location                          |
| -----: | ------: | --------- | --------------------------------- |
| 100.0% |  16,395 | `0xbe998` | `file:///opt/firefox/firefox-bin` |

###### `0x48b1654` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  16,388 | `0x48ad430` | `file:///opt/firefox/libxul.so` |
|  87.1% |  14,269 | `0x4ca27c4` | `file:///opt/firefox/libxul.so` |

###### `0x48ad430` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  16,388 | `0x48ad2bc` | `file:///opt/firefox/libxul.so` |

###### `0x48ad2bc` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 87.1% |  14,269 | `0x4479404` | `file:///opt/firefox/libxul.so` |
| 12.9% |   2,119 | `0x4e126d8` | `file:///opt/firefox/libxul.so` |

###### `0x368574c` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  14,621 | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `XRE_InitChildProcess` (`<unknown>`)

|     % | Samples | Caller    | Location                          |
| ----: | ------: | --------- | --------------------------------- |
| 99.8% |  14,276 | `0xb356c` | `file:///opt/firefox/firefox-bin` |

###### `0xb356c` (`file:///opt/firefox/firefox-bin`)

|      % | Samples | Caller    | Location                                  |
| -----: | ------: | --------- | ----------------------------------------- |
| 100.0% |  14,276 | `0x27744` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x4479404` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  14,269 | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x4ca27c4` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |  14,269 | `XRE_InitChildProcess` | `<unknown>` |

###### `PollWrapper` (`<unknown>`)

|     % | Samples | Caller                 | Location                                         |
| ----: | ------: | ---------------------- | ------------------------------------------------ |
| 99.8% |  13,715 | `0x56ed0`              | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |
|  0.2% |      28 | `XRE_InitChildProcess` | `<unknown>`                                      |

###### `0x57004` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  13,717 | `0x368479c` | `file:///opt/firefox/libxul.so` |

###### `0x368479c` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  13,717 | `0x3687120` | `file:///opt/firefox/libxul.so` |

###### `0x3687120` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  13,717 | `0x368574c` | `file:///opt/firefox/libxul.so` |

###### `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`)

|      % | Samples | Caller    | Location                                         |
| -----: | ------: | --------- | ------------------------------------------------ |
| 100.0% |  13,716 | `0x57004` | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |

###### `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  13,714 | `0x3689b10` | `file:///opt/firefox/libxul.so` |

###### `0x3689b10` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |  13,714 | `PollWrapper` | `<unknown>` |

###### `0x4e126d8` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |   2,119 | `0x51fb6c4` | `file:///opt/firefox/libxul.so` |

###### `0x51fb6c4` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |   2,119 | `0x4deb944` | `file:///opt/firefox/libxul.so` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235607`)

|     % | Samples | Caller          | Location                        |
| ----: | ------: | --------------- | ------------------------------- |
| 95.0% |     342 | `chartLayouts`  | `./workload.mjs:116:24`         |
|  2.8% |      10 | `js::RunScript` | `<unknown>`                     |
|  2.2% |       8 | `0x35a9f6c`     | `file:///opt/firefox/libxul.so` |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235702`)

|      % | Samples | Caller    | Location              |
| -----: | ------: | --------- | --------------------- |
| 100.0% |     358 | `forEach` | `self-hosted:2503:20` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`)

|     % | Samples | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 59.8% |     183 | `f`    | `./node_modules/d3/dist/d3.min.js:2:233452` |
| 40.2% |     123 | `a`    | `./node_modules/d3/dist/d3.min.js:2:231005` |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233452`)

|     % | Samples | Caller                  | Location                                    |
| ----: | ------: | ----------------------- | ------------------------------------------- |
| 99.1% |     213 | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702` |
|  0.5% |       1 | `0x35a9f6c`             | `file:///opt/firefox/libxul.so`             |
|  0.5% |       1 | `js::RunScript`         | `<unknown>`                                 |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223501`)

|     % | Samples | Caller          | Location                |
| ----: | ------: | --------------- | ----------------------- |
| 95.2% |     197 | `chartLayouts`  | `./workload.mjs:116:24` |
|  4.8% |      10 | `js::RunScript` | `<unknown>`             |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

|      % | Samples | Caller   | Location                                   |
| -----: | ------: | -------- | ------------------------------------------ |
| 100.0% |     165 | `iu/i/<` | `./node_modules/d3/dist/d3.min.js:2:76982` |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

|     % | Samples | Caller          | Location             |
| ----: | ------: | --------------- | -------------------- |
| 96.4% |     159 | `map`           | `self-hosted:125:18` |
|  3.6% |       6 | `js::RunScript` | `<unknown>`          |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

|     % | Samples | Caller          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 95.8% |     158 | `d`             | `./node_modules/d3/dist/d3.min.js:2:223501` |
|  4.2% |       7 | `js::RunScript` | `<unknown>`                                 |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |     163 | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231005`)

|     % | Samples | Caller                  | Location                                    |
| ----: | ------: | ----------------------- | ------------------------------------------- |
| 99.3% |     141 | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702` |
|  0.7% |       1 | `js::RunScript`         | `<unknown>`                                 |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|     % | Samples | Caller      | Location                                   |
| ----: | ------: | ----------- | ------------------------------------------ |
| 84.6% |      77 | `attr`      | `./node_modules/d3/dist/d3.min.js:2:25709` |
| 11.0% |      10 | `text`      | `./node_modules/d3/dist/d3.min.js:2:26408` |
|  2.2% |       2 | `0x35af834` | `file:///opt/firefox/libxul.so`            |
|  2.2% |       2 | `remove`    | `./node_modules/d3/dist/d3.min.js:2:27077` |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|     % | Samples | Caller                           | Location                                   |
| ----: | ------: | -------------------------------- | ------------------------------------------ |
| 66.7% |      52 | `chartLayouts`                   | `./workload.mjs:116:24`                    |
| 14.1% |      11 | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
| 11.5% |       9 | `globalThis.buildAndRetainDom`   | `./workload.mjs:1:32`                      |
|  3.8% |       3 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |
|  1.3% |       1 | `0x35af834`                      | `file:///opt/firefox/libxul.so`            |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233884`)

|      % | Samples | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% |      69 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|     % | Samples | Caller                           | Location                                   |
| ----: | ------: | -------------------------------- | ------------------------------------------ |
| 94.9% |      56 | `append`                         | `./node_modules/d3/dist/d3.min.js:2:26726` |
|  1.7% |       1 | `0x35af834`                      | `file:///opt/firefox/libxul.so`            |
|  1.7% |       1 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |
|  1.7% |       1 | `insert`                         | `./node_modules/d3/dist/d3.min.js:2:26864` |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

|     % | Samples | Caller                           | Location                                   |
| ----: | ------: | -------------------------------- | ------------------------------------------ |
| 51.7% |      30 | `join`                           | `./node_modules/d3/dist/d3.min.js:2:24162` |
| 20.7% |      12 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:185:13`                    |
| 17.2% |      10 | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
|  5.2% |       3 | `globalThis.buildAndRetainDom`   | `./workload.mjs:1:32`                      |
|  3.4% |       2 | `chartLayouts`                   | `./workload.mjs:116:24`                    |

###### `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`)

|     % | Samples | Caller          | Location                                   |
| ----: | ------: | --------------- | ------------------------------------------ |
| 98.1% |      52 | `select`        | `./node_modules/d3/dist/d3.min.js:2:22328` |
|  1.9% |       1 | `js::RunScript` | `<unknown>`                                |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |      52 | `each` | `./node_modules/d3/dist/d3.min.js:2:25558` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231166`)

|      % | Samples | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% |      50 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700` |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

|     % | Samples | Caller          | Location                                   |
| ----: | ------: | --------------- | ------------------------------------------ |
| 93.8% |      45 | `js::RunScript` | `<unknown>`                                |
|  4.2% |       2 | `append/<`      | `./node_modules/d3/dist/d3.min.js:2:26793` |
|  2.1% |       1 | `insert/<`      | `./node_modules/d3/dist/d3.min.js:2:26975` |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

|     % | Samples | Caller                         | Location               |
| ----: | ------: | ------------------------------ | ---------------------- |
| 93.8% |      45 | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32`  |
|  4.2% |       2 | `chartBreakdowns`              | `./workload.mjs:39:27` |
|  2.1% |       1 | `js::RunScript`                | `<unknown>`            |

##### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Callee    | Location                          |
| ----: | ------: | --------- | --------------------------------- |
| 87.1% |  14,276 | `0xb356c` | `file:///opt/firefox/firefox-bin` |
| 12.9% |   2,119 | `0xb36a0` | `file:///opt/firefox/firefox-bin` |

###### `0x27818` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee    | Location                                  |
| -----: | ------: | --------- | ----------------------------------------- |
| 100.0% |  16,395 | `0x27744` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0xbe998` (`file:///opt/firefox/firefox-bin`)

|      % | Samples | Callee    | Location                                  |
| -----: | ------: | --------- | ----------------------------------------- |
| 100.0% |  16,395 | `0x27818` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x48b1654` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Callee      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 89.2% |  14,621 | `0x368574c` | `file:///opt/firefox/libxul.so` |
| 87.1% |  14,269 | `0x4479404` | `file:///opt/firefox/libxul.so` |
| 10.8% |   1,764 | `0x36856a8` | `file:///opt/firefox/libxul.so` |
| <0.1% |       3 | `0x3685688` | `file:///opt/firefox/libxul.so` |

###### `0x48ad430` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  16,388 | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x48ad2bc` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  16,388 | `0x48ad430` | `file:///opt/firefox/libxul.so` |

###### `0x368574c` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Callee      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 93.8% |  13,717 | `0x3687120` | `file:///opt/firefox/libxul.so` |
|  6.0% |     879 | `0x368623c` | `file:///opt/firefox/libxul.so` |
|  0.2% |      22 | `0x36866dc` | `file:///opt/firefox/libxul.so` |
| <0.1% |       3 | `0x3687a48` | `file:///opt/firefox/libxul.so` |

###### `XRE_InitChildProcess` (`<unknown>`)

|     % | Samples | Callee        | Location                        |
| ----: | ------: | ------------- | ------------------------------- |
| 99.8% |  14,269 | `0x4ca27c4`   | `file:///opt/firefox/libxul.so` |
|  0.2% |      28 | `PollWrapper` | `<unknown>`                     |
| <0.1% |       5 | `0x4ca2774`   | `file:///opt/firefox/libxul.so` |
| <0.1% |       1 | `0x4ca1fa8`   | `file:///opt/firefox/libxul.so` |
| <0.1% |       1 | `0x4ca26d0`   | `file:///opt/firefox/libxul.so` |

###### `0xb356c` (`file:///opt/firefox/firefox-bin`)

|      % | Samples | Callee                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |  14,276 | `XRE_InitChildProcess` | `<unknown>` |

###### `0x4479404` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  14,269 | `0x48ad2bc` | `file:///opt/firefox/libxul.so` |

###### `0x4ca27c4` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  14,269 | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `PollWrapper` (`<unknown>`)

|     % | Samples | Callee      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 99.8% |  13,714 | `0x3689b10` | `file:///opt/firefox/libxul.so` |
|  0.2% |      28 | `0x800`     | `linux-vdso.so.1`               |
| <0.1% |       1 | `0x3689dd8` | `file:///opt/firefox/libxul.so` |

###### `0x57004` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`)

|      % | Samples | Callee    | Location                                         |
| -----: | ------: | --------- | ------------------------------------------------ |
| 100.0% |  13,716 | `0x56ed0` | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |
|  <0.1% |       1 | `0x56f58` | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |

###### `0x368479c` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee    | Location                                         |
| -----: | ------: | --------- | ------------------------------------------------ |
| 100.0% |  13,717 | `0x57004` | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |

###### `0x3687120` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  13,717 | `0x368479c` | `file:///opt/firefox/libxul.so` |

###### `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`)

|      % | Samples | Callee        | Location                        |
| -----: | ------: | ------------- | ------------------------------- |
| 100.0% |  13,715 | `PollWrapper` | `<unknown>`                     |
|  <0.1% |       1 | `0x3689c4c`   | `file:///opt/firefox/libxul.so` |

###### `0x3689b10` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee    | Location                                  |
| -----: | ------: | --------- | ----------------------------------------- |
| 100.0% |  13,714 | `0xe1c40` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x4e126d8` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |   2,119 | `0x48ad2bc` | `file:///opt/firefox/libxul.so` |

###### `0x51fb6c4` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |   2,119 | `0x4e126d8` | `file:///opt/firefox/libxul.so` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235607`)

|     % | Samples | Callee    | Location              |
| ----: | ------: | --------- | --------------------- |
| 99.7% |     359 | `forEach` | `self-hosted:2503:20` |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235702`)

|     % | Samples | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 59.5% |     213 | `f`             | `./node_modules/d3/dist/d3.min.js:2:233452` |
| 39.4% |     141 | `a`             | `./node_modules/d3/dist/d3.min.js:2:231005` |
|  0.6% |       2 | `js::RunScript` | `<unknown>`                                 |
|  0.3% |       1 | `0x410d548`     | `file:///opt/firefox/libxul.so`             |
|  0.3% |       1 | `l`             | `./node_modules/d3/dist/d3.min.js:2:232102` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`)

|     % | Samples | Callee           | Location                                    |
| ----: | ------: | ---------------- | ------------------------------------------- |
| 22.5% |      69 | `h`              | `./node_modules/d3/dist/d3.min.js:2:233884` |
| 16.3% |      50 | `g`              | `./node_modules/d3/dist/d3.min.js:2:231166` |
|  7.2% |      22 | `Cc`             | `./node_modules/d3/dist/d3.min.js:2:101940` |
|  5.9% |      18 | `Minor GC`       | `<unknown>`                                 |
|  4.6% |      14 | `0x20608247549c` | `<unknown>`                                 |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233452`)

|     % | Samples | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 85.1% |     183 | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105700` |
|  7.4% |      16 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106068` |
|  6.5% |      14 | `$c`            | `./node_modules/d3/dist/d3.min.js:2:102069` |
|  0.5% |       1 | `js::RunScript` | `<unknown>`                                 |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223501`)

|     % | Samples | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 76.3% |     158 | `i`             | `./node_modules/d3/dist/d3.min.js:2:76807`  |
| 16.4% |      34 | `h`             | `./node_modules/d3/dist/d3.min.js:2:223150` |
|  4.3% |       9 | `js::RunScript` | `<unknown>`                                 |
|  1.4% |       3 | `map`           | `self-hosted:125:18`                        |
|  1.0% |       2 | `J`             | `./node_modules/d3/dist/d3.min.js:2:8205`   |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

|     % | Samples | Callee           | Location                                   |
| ----: | ------: | ---------------- | ------------------------------------------ |
| 98.8% |     163 | `iu/o/<`         | `./node_modules/d3/dist/d3.min.js:2:77113` |
|  0.6% |       1 | `0x20608253c7c0` | `<unknown>`                                |
|  0.6% |       1 | `0x2060824750bc` | `<unknown>`                                |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

|      % | Samples | Callee | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |     165 | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

|     % | Samples | Callee          | Location                        |
| ----: | ------: | --------------- | ------------------------------- |
| 93.3% |     154 | `map`           | `self-hosted:125:18`            |
|  4.8% |       8 | `0x410d548`     | `file:///opt/firefox/libxul.so` |
|  1.8% |       3 | `js::RunScript` | `<unknown>`                     |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|     % | Samples | Callee           | Location                                   |
| ----: | ------: | ---------------- | ------------------------------------------ |
| 44.8% |      73 | `forEach`        | `self-hosted:107:22`                       |
|  1.2% |       2 | `au`             | `./node_modules/d3/dist/d3.min.js:2:79111` |
|  0.6% |       1 | `0x206082473f50` | `<unknown>`                                |
|  0.6% |       1 | `0x2060824ed4f0` | `<unknown>`                                |
|  0.6% |       1 | `0x2060824eedc0` | `<unknown>`                                |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231005`)

|     % | Samples | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 86.6% |     123 | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105700` |
|  7.7% |      11 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106068` |
|  5.6% |       8 | `$c`            | `./node_modules/d3/dist/d3.min.js:2:102069` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|     % | Samples | Callee | Location                                   |
| ----: | ------: | ------ | ------------------------------------------ |
| 57.1% |      52 | `hn/<` | `./node_modules/d3/dist/d3.min.js:2:18176` |
| 26.4% |      24 | `sn/<` | `./node_modules/d3/dist/d3.min.js:2:18042` |
| 13.2% |      12 | `zn/<` | `./node_modules/d3/dist/d3.min.js:2:19664` |
|  2.2% |       2 | `In`   | `./node_modules/d3/dist/d3.min.js:2:20104` |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|     % | Samples | Callee           | Location                                   |
| ----: | ------: | ---------------- | ------------------------------------------ |
| 98.7% |      77 | `each`           | `./node_modules/d3/dist/d3.min.js:2:25558` |
|  1.3% |       1 | `0x206082664610` | `<unknown>`                                |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233884`)

|    % | Samples | Callee                   | Location    |
| ---: | ------: | ------------------------ | ----------- |
| 1.4% |       1 | `Ion script compilation` | `<unknown>` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|     % | Samples | Callee           | Location                                   |
| ----: | ------: | ---------------- | ------------------------------------------ |
| 88.1% |      52 | `append/<`       | `./node_modules/d3/dist/d3.min.js:2:26793` |
|  6.8% |       4 | `0x2060825cfab0` | `<unknown>`                                |
|  1.7% |       1 | `js::RunScript`  | `<unknown>`                                |
|  1.7% |       1 | `jt/<`           | `./node_modules/d3/dist/d3.min.js:2:16602` |
|  1.7% |       1 | `insert/<`       | `./node_modules/d3/dist/d3.min.js:2:26975` |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

|     % | Samples | Callee      | Location                                   |
| ----: | ------: | ----------- | ------------------------------------------ |
| 96.6% |      56 | `select`    | `./node_modules/d3/dist/d3.min.js:2:22328` |
|  1.7% |       1 | `0x410d548` | `file:///opt/firefox/libxul.so`            |
|  1.7% |       1 | `Yt`        | `./node_modules/d3/dist/d3.min.js:2:16505` |

###### `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`)

|     % | Samples | Callee             | Location                                   |
| ----: | ------: | ------------------ | ------------------------------------------ |
| 86.8% |      46 | `js::RunScript`    | `<unknown>`                                |
|  3.8% |       2 | `Ot/<`             | `./node_modules/d3/dist/d3.min.js:2:16259` |
|  3.8% |       2 | `appendChild`      | `./node_modules/d3/dist/d3.min.js:2:21447` |
|  1.9% |       1 | `Node.appendChild` | `<unknown>`                                |
|  1.9% |       1 | `0x206082478558`   | `<unknown>`                                |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|     % | Samples | Callee                             | Location                                    |
| ----: | ------: | ---------------------------------- | ------------------------------------------- |
| 84.6% |      44 | `Element.setAttribute`             | `<unknown>`                                 |
|  5.8% |       3 | `a`                                | `./node_modules/d3/dist/d3.min.js:2:244444` |
|  3.8% |       2 | `Pt/h/<`                           | `./node_modules/d3/dist/d3.min.js:2:13444`  |
|  1.9% |       1 | `js::RunScript`                    | `<unknown>`                                 |
|  1.9% |       1 | `globalThis.buildAndRetainDom/</<` | `./workload.mjs:199:25`                     |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

|     % | Samples | Callee                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 91.7% |      44 | `Document.createElementNS` | `<unknown>` |
|  2.1% |       1 | `0x20608246fe44`           | `<unknown>` |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

|     % | Samples | Callee                           | Location                                   |
| ----: | ------: | -------------------------------- | ------------------------------------------ |
| 54.2% |      26 | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
| 16.7% |       8 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:201:13`                    |
| 12.5% |       6 | `js::RunScript`                  | `<unknown>`                                |
|  8.3% |       4 | `0x410d548`                      | `file:///opt/firefox/libxul.so`            |
|  6.3% |       3 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |

### Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 72.1% |  11,846 | `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3689b10` (`file:///opt/firefox/libxul.so`) ← `PollWrapper` ← `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`) ← `0x57004` ← `0x368479c` (`file:///opt/firefox/libxul.so`) ← `0x3687120` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 11.4% |   1,868 | `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3689b10` (`file:///opt/firefox/libxul.so`) ← `PollWrapper` ← `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`) ← `0x57004` ← `0x368479c` (`file:///opt/firefox/libxul.so`) ← `0x3687120` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  4.3% |     705 | `0x56b2750` (`file:///opt/firefox/libxul.so`) ← `0x3685c14` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  3.9% |     639 | `0x9e6d0` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x4a60994` (`file:///opt/firefox/libxul.so`) ← `0x3ae1854` ← `Task LazyPurge` ← `0x3ae046c` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  1.1% |     184 | `0xe7f4c` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x9fb2c` (`file:///opt/firefox/firefox-bin`) ← `0x9f570` ← `0x4a60774` (`file:///opt/firefox/libxul.so`) ← `0x3ae1854` ← `Task LazyPurge` ← `0x3ae046c` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  0.4% |      71 | `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223501) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                              |
|  0.3% |      56 | `h` (`./node_modules/d3/dist/d3.min.js:2:233884`) ← `Fc.visit` (2:105700) ← `f` (2:233452) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                    |
|  0.3% |      51 | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`) ← `f` (2:233452) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                     |
|  0.2% |      40 | `g` (`./node_modules/d3/dist/d3.min.js:2:231166`) ← `Fc.visit` (2:105700) ← `a` (2:231005) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                    |
|  0.2% |      32 | `forEach` (`self-hosted:107:22`) ← `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223501) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                           |
|  0.2% |      28 | `0x3a7f4` (`file:///opt/firefox/libmozsandbox.so`) ← `0x800` (`linux-vdso.so.1`) ← `PollWrapper` ← `XRE_InitChildProcess`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.2% |      27 | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`) ← `a` (2:231005) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                     |
|  0.1% |      17 | `0xe7e4c` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3aea178` (`file:///opt/firefox/libxul.so`) ← `0x39fbce0` ← `0x4a08d24` ← `0x382bee0` ← `0x382a994` ← `0x3bb1428c4d78` ← `pretty` (`chrome://remote/content/shared/Format.sys.mjs:42:18`) ← `js::RunScript` ← `pprint` (`chrome://remote/content/shared/Format.sys.mjs:41:23`) ← `js::RunScript` ← `assert.integer` (`chrome://remote/content/shared/webdriver/Assert.sys.mjs:347:27`) ← `js::RunScript` ← `Message` (`chrome://remote/content/marionette/message.sys.mjs:19:14`) ← `0x35af834` (`file:///opt/firefox/libxul.so`) ← `0x35a2b9c` ← `Command` (`chrome://remote/content/marionette/message.sys.mjs:135:14`) ← `fromPacket` (187:20) ← `fromPacket` (49:20) ← `onPacket` (`chrome://remote/content/marionette/server.sys.mjs:243:11`) ← `_onJSONObjectReady/<` (`chrome://remote/content/marionette/transport.sys.mjs:489:38`) ← `js::RunScript` ← `0x38ca974` (`file:///opt/firefox/libxul.so`) ← `0x38c9460` ← `XPCWrappedJS method call` ← `0x5996df8` (`file:///opt/firefox/libxul.so`) ← `0x53fd768` ← `0x5984f1c` ← `0x3ae1854` ← `Task _onJSONObjectReady/<[transport.sys.mjs]:JS` ← `0x3ae046c` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.1% |      15 | `Cc` (`./node_modules/d3/dist/d3.min.js:2:101940`) ← `Fc.visit` (2:105700) ← `f` (2:233452) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                   |
|  0.1% |      12 | `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`) ← `p` (2:1697) ← `d/<` (2:1144) ← `h` (2:223150) ← `d` (2:223501) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                        |
|  0.1% |      10 | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`) ← `a` (2:231005) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                  |
|  0.1% |      10 | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`) ← `f` (2:233452) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                  |
|  0.1% |      10 | `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223501) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                           |
|  0.1% |      10 | `h` (`./node_modules/d3/dist/d3.min.js:2:233884`) ← `Fc.visit` (2:105700) ← `f` (2:233452) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`) |
|  0.1% |       9 | `g` (`./node_modules/d3/dist/d3.min.js:2:231166`) ← `Fc.visit` (2:105700) ← `a` (2:231005) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`) |
