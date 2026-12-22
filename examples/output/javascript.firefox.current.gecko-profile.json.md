# CPU and sampling profile

Spent 2.48s and collected 12,207 samples in a 6.23s recording (0.40 cores busy on average).

| Category         |     % |    Time | Samples |
| ---------------- | ----: | ------: | ------: |
| Third-party      | 48.4% |   1.20s |     343 |
| Native           | 36.6% | 905.7ms |  11,774 |
| JIT              |  7.6% | 187.0ms |      43 |
| Standard library |  7.5% | 185.2ms |      47 |

Paths starting with `./` or `../` are relative to `http://127.0.0.1:52789/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── … 2.47s (99.9%) 0x27744 at file:///lib/aarch64-linux-gnu/libc.so.6
    ├── 2.23s (90.3%) 0xb356c at file:///opt/firefox/firefox-bin
    │   └── 2.23s (90.3%) XRE_InitChildProcess
    │       ├── 2.22s (89.5%) 0x4ca27c4 at file:///opt/firefox/libxul.so
    │       │   └── 2.22s (89.5%) 0x48b1654
    │       │       ├── … 2.18s (87.9%) 0x368574c at file:///opt/firefox/libxul.so
    │       │       │   ├── … 2.15s (86.8%) 0x3adfe30 at file:///opt/firefox/libxul.so
    │       │       │   │   ├── … 2.13s (86.2%) js::RunScript
    │       │       │   │   │   ├── … 1.79s (72.5%) (anonymous) at ./ line 4 > injectedScript
    │       │       │   │   │   │   ├── … 1.71s (69.2%) globalThis.buildAndRetainDom at ./workload.mjs:1:32
    │       │       │   │   │   │   │   ├── 1.54s (62.3%) chartLayouts at 116:24
    │       │       │   │   │   │   │   │   ├── … 838.3ms (33.9%) t.forceSimulation/h/< at ./node_modules/d3/dist/d3.min.js:2:235751
    │       │       │   │   │   │   │   │   │   ├── 516.1ms (20.9%) f at 2:233501
    │       │       │   │   │   │   │   │   │   │   ├── 418.3ms (16.9%, self 6.0%, self 11.5% globally) Fc.visit at 2:105681
    │       │       │   │   │   │   │   │   │   │   │   ├── 160.3ms (6.5%, self 7.2% globally) h at 2:233933
    │       │       │   │   │   │   │   │   │   │   │   ├── 61.4ms (2.5%, self 4.0% globally) Cc at 2:101921
    │       │       │   │   │   │   │   │   │   │   │   ├── 22.0ms (0.9%) 0x756eedff3b4
    │       │       │   │   │   │   │   │   │   │   │   └── 25.9ms (1.0%) 4 more callees, led by (0.5%) 0x756eedfc49c
    │       │       │   │   │   │   │   │   │   │   └── 97.8ms (4.0%) 2 more callees, led by (2.1%) Fc.visitAfter at 2:106049
    │       │       │   │   │   │   │   │   │   └── 322.2ms (13.0%) a at 2:231054
    │       │       │   │   │   │   │   │   │       ├── 280.6ms (11.3%, self 3.8%) Fc.visit at 2:105681
    │       │       │   │   │   │   │   │   │       │   ├── 82.7ms (3.3%, self 3.9% globally) g at 2:231215
    │       │       │   │   │   │   │   │   │       │   └── 104.0ms (4.2%) 9 more callees, led by (1.3%) Cc at 2:101921
    │       │       │   │   │   │   │   │   │       └── 41.6ms (1.7%) 3 more callees, led by (0.8%) $c at 2:102050
    │       │       │   │   │   │   │   │   ├── 561.9ms (22.7%) d at ./node_modules/d3/dist/d3.min.js:2:223550
    │       │       │   │   │   │   │   │   │   ├── … 474.0ms (19.1%, self 10.4%, self 12.3% globally) iu/o/< at ./node_modules/d3/dist/d3.min.js:2:77113
    │       │       │   │   │   │   │   │   │   │   └── 217.1ms (8.8%, self 5.9%, self 7.0% globally) forEach at self-hosted:107:22
    │       │       │   │   │   │   │   │   │   │       └── 72.3ms (2.9%) 2 more callees, led by (2.9%) p at ./node_modules/d3/dist/d3.min.js:2:77576
    │       │       │   │   │   │   │   │   │   └── 81.5ms (3.3%) 3 more callees, led by (2.7%) h at 2:223199
    │       │       │   │   │   │   │   │   └── 141.8ms (5.7%) 5 more callees, led by (4.9%) attr at ./node_modules/d3/dist/d3.min.js:2:25709
    │       │       │   │   │   │   │   └── 171.5ms (6.9%) 8 more callees, led by (2.3%) chartBreakdowns at 39:27
    │       │       │   │   │   │   └── 76.2ms (3.1%) globalThis.buildAndRetainDom at ./workload.mjs:1:32 …
    │       │       │   │   │   └── 340.4ms (13.8%) 20 more callees, led by (6.2%) chartLayouts at ./workload.mjs:116:24
    │       │       │   │   └── 14.6ms (0.6%) 6 more callees, led by (0.5%) Task PContent::Msg_AsyncMessage
    │       │       │   └── 27.4ms (1.1%) 0x3687120 …
    │       │       └── 40.1ms (1.6%) 2 more callees, led by (1.6%) 0x36856a8 at file:///opt/firefox/libxul.so
    │       └── 18.6ms (0.8%) 0x4ca2774 at file:///opt/firefox/libxul.so …
    └── … 237.5ms (9.6%) 0x48b1654 at file:///opt/firefox/libxul.so
        ├── 184.5ms (7.5%) 0x36856a8 …
        └── … 42.5ms (1.7%, self 2.8% globally) 0xe1c40 at file:///lib/aarch64-linux-gnu/libc.so.6
```

## CPU

### Hottest functions

#### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function        | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 12.3% | 304.0ms | `iu/o/<`        | `./node_modules/d3/dist/d3.min.js:2:77113`  |
| 11.5% | 285.0ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  7.2% | 177.1ms | `h`             | `./node_modules/d3/dist/d3.min.js:2:233933` |
|  7.0% | 173.7ms | `forEach`       | `self-hosted:107:22`                        |
|  4.0% | 100.1ms | `Cc`            | `./node_modules/d3/dist/d3.min.js:2:101921` |
|  3.9% |  97.2ms | `g`             | `./node_modules/d3/dist/d3.min.js:2:231215` |
|  3.9% |  95.6ms | `0x9d208`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  2.8% |  69.8ms | `0xe1c40`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  2.7% |  68.0ms | `0xe7c28`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  1.5% |  38.3ms | `y/<`           | `./node_modules/d3/dist/d3.min.js:2:2114`   |
|  1.2% |  29.0ms | `kc`            | `./node_modules/d3/dist/d3.min.js:2:101394` |
|  1.1% |  28.1ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  1.1% |  26.7ms | `0x9d1f0`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  1.0% |  23.7ms | `0x756eedff3b4` | `<unknown>`                                 |
|  0.9% |  21.4ms | `0x756eedff448` | `<unknown>`                                 |
|  0.9% |  21.2ms | `0x756eedff47c` | `<unknown>`                                 |
|  0.8% |  19.5ms | `l`             | `./node_modules/d3/dist/d3.min.js:2:233696` |
|  0.7% |  18.0ms | `p`             | `./node_modules/d3/dist/d3.min.js:2:77576`  |
|  0.7% |  17.3ms | `0x39ab9cc`     | `file:///opt/firefox/libxul.so`             |
|  0.7% |  16.6ms | `0x373bd48`     | `file:///opt/firefox/libxul.so`             |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Third-party

|     % |    Time | Function               | Location                                    |
| ----: | ------: | ---------------------- | ------------------------------------------- |
| 12.3% | 304.0ms | `iu/o/<`               | `./node_modules/d3/dist/d3.min.js:2:77113`  |
| 11.5% | 285.0ms | `Fc.visit`             | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  7.2% | 177.1ms | `h`                    | `./node_modules/d3/dist/d3.min.js:2:233933` |
|  4.0% | 100.1ms | `Cc`                   | `./node_modules/d3/dist/d3.min.js:2:101921` |
|  3.9% |  97.2ms | `g`                    | `./node_modules/d3/dist/d3.min.js:2:231215` |
|  1.5% |  38.3ms | `y/<`                  | `./node_modules/d3/dist/d3.min.js:2:2114`   |
|  1.2% |  29.0ms | `kc`                   | `./node_modules/d3/dist/d3.min.js:2:101394` |
|  1.1% |  28.1ms | `Fc.visitAfter`        | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  0.8% |  19.5ms | `l`                    | `./node_modules/d3/dist/d3.min.js:2:233696` |
|  0.7% |  18.0ms | `p`                    | `./node_modules/d3/dist/d3.min.js:2:77576`  |
|  0.4% |  11.1ms | `select`               | `./node_modules/d3/dist/d3.min.js:2:22328`  |
|  0.4% |  10.3ms | `Jh`                   | `./node_modules/d3/dist/d3.min.js:2:131218` |
|  0.4% |   9.8ms | `_legalize`            | `./node_modules/d3/dist/d3.min.js:2:85279`  |
|  0.3% |   7.5ms | `Fc.addAll`            | `./node_modules/d3/dist/d3.min.js:2:103087` |
|  0.3% |   6.9ms | `t.contourDensity/d/<` | `./node_modules/d3/dist/d3.min.js:2:223683` |
|  0.3% |   6.6ms | `f`                    | `./node_modules/d3/dist/d3.min.js:2:233501` |
|  0.3% |   6.5ms | `i`                    | `./node_modules/d3/dist/d3.min.js:2:76807`  |
|  0.2% |   5.8ms | `u`                    | `./node_modules/d3/dist/d3.min.js:2:231519` |
|  0.2% |   5.5ms | `hn/<`                 | `./node_modules/d3/dist/d3.min.js:2:18176`  |
|  0.2% |   5.0ms | `data`                 | `./node_modules/d3/dist/d3.min.js:2:23459`  |

###### Native

|    % |   Time | Function    | Location                                  |
| ---: | -----: | ----------- | ----------------------------------------- |
| 3.9% | 95.6ms | `0x9d208`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 2.8% | 69.8ms | `0xe1c40`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 2.7% | 68.0ms | `0xe7c28`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 1.1% | 26.7ms | `0x9d1f0`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 0.7% | 17.3ms | `0x39ab9cc` | `file:///opt/firefox/libxul.so`           |
| 0.7% | 16.6ms | `0x373bd48` | `file:///opt/firefox/libxul.so`           |
| 0.7% | 16.2ms | `0xe7f4c`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 0.6% | 14.8ms | `0x3a0958c` | `file:///opt/firefox/libxul.so`           |
| 0.5% | 13.0ms | `0x6119d50` | `file:///opt/firefox/libxul.so`           |
| 0.5% | 12.2ms | `0x3554b2c` | `file:///opt/firefox/libxul.so`           |
| 0.5% | 12.0ms | `0x52004`   | `file:///opt/firefox/firefox-bin`         |
| 0.5% | 11.4ms | `0x3391728` | `file:///opt/firefox/libxul.so`           |
| 0.5% | 11.4ms | `0x362002c` | `file:///opt/firefox/libxul.so`           |
| 0.4% | 10.4ms | `0x59f9d90` | `file:///opt/firefox/libxul.so`           |
| 0.4% | 10.4ms | `0x358ef10` | `file:///opt/firefox/libxul.so`           |
| 0.4% | 10.2ms | `0x9e620`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 0.4% | 10.1ms | `0x40a416c` | `file:///opt/firefox/libxul.so`           |
| 0.4% |  9.7ms | `0xe67c0`   | `file:///opt/firefox/firefox-bin`         |
| 0.4% |  9.4ms | `0x39eb6d0` | `file:///opt/firefox/libxul.so`           |
| 0.4% |  9.4ms | `0x35ac740` | `file:///opt/firefox/libxul.so`           |

###### JIT

|    % |   Time | Function        | Location    |
| ---: | -----: | --------------- | ----------- |
| 1.0% | 23.7ms | `0x756eedff3b4` | `<unknown>` |
| 0.9% | 21.4ms | `0x756eedff448` | `<unknown>` |
| 0.9% | 21.2ms | `0x756eedff47c` | `<unknown>` |
| 0.7% | 16.1ms | `0x756eedfefac` | `<unknown>` |
| 0.6% | 13.9ms | `0x756eef47e10` | `<unknown>` |
| 0.5% | 13.2ms | `0x756eee98930` | `<unknown>` |
| 0.4% |  9.1ms | `0x756eeef24d0` | `<unknown>` |
| 0.3% |  6.9ms | `0x756eeef9750` | `<unknown>` |
| 0.2% |  5.8ms | `0x756eef57530` | `<unknown>` |
| 0.2% |  5.6ms | `0x756eedff394` | `<unknown>` |
| 0.2% |  5.5ms | `0x756eeea0010` | `<unknown>` |
| 0.2% |  4.4ms | `0x756ef027a20` | `<unknown>` |
| 0.2% |  4.1ms | `0x756eee79000` | `<unknown>` |
| 0.1% |  3.7ms | `0x756eedff368` | `<unknown>` |
| 0.1% |  3.7ms | `0x756eeea3ec8` | `<unknown>` |
| 0.1% |  2.9ms | `0x756eeea3ec0` | `<unknown>` |
| 0.1% |  2.5ms | `0x756eedff008` | `<unknown>` |
| 0.1% |  2.4ms | `0x756eeeed470` | `<unknown>` |
| 0.1% |  2.3ms | `0x756eee7c450` | `<unknown>` |
| 0.1% |  2.2ms | `0x756eeef9764` | `<unknown>` |

###### Standard library

|    % |    Time | Function  | Location              |
| ---: | ------: | --------- | --------------------- |
| 7.0% | 173.7ms | `forEach` | `self-hosted:107:22`  |
| 0.4% |   9.8ms | `next`    | `self-hosted:354:27`  |
| 0.1% |   1.6ms | `slice`   | `self-hosted:4588:22` |

##### Lines

Lines with the largest contribution to each function's self time.

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % |    Time | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% | 304.0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|      % |    Time | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% | 285.0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|      % |    Time | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% | 177.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `forEach` (`self-hosted:107:22`)

|      % |    Time | Location          |
| -----: | ------: | ----------------- |
| 100.0% | 173.7ms | `self-hosted:107` |

###### `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`)

|      % |    Time | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% | 100.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 97.2ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 38.3ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 29.0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 28.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:233696`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 19.5ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 18.0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 11.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 10.3ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `next` (`self-hosted:354:27`)

|      % |  Time | Location          |
| -----: | ----: | ----------------- |
| 100.0% | 9.8ms | `self-hosted:354` |

###### `_legalize` (`./node_modules/d3/dist/d3.min.js:2:85279`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 9.8ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103087`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 7.5ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `t.contourDensity/d/<` (`./node_modules/d3/dist/d3.min.js:2:223683`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 6.9ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 6.6ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 6.5ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `u` (`./node_modules/d3/dist/d3.min.js:2:231519`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 5.8ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 5.5ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `data` (`./node_modules/d3/dist/d3.min.js:2:23459`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 5.0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `slice` (`self-hosted:4588:22`)

|      % |  Time | Location           |
| -----: | ----: | ------------------ |
| 100.0% | 1.6ms | `self-hosted:4588` |

##### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % |    Time | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% | 304.0ms | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|     % |    Time | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 61.9% | 176.3ms | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 38.1% | 108.7ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|      % |    Time | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% | 177.1ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `forEach` (`self-hosted:107:22`)

|     % |    Time | Caller   | Location                                    |
| ----: | ------: | -------- | ------------------------------------------- |
| 95.3% | 165.6ms | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113`  |
|  3.5% |   6.1ms | `u`      | `./node_modules/d3/dist/d3.min.js:2:78514`  |
|  1.1% |   2.0ms | `y`      | `./node_modules/d3/dist/d3.min.js:2:223816` |

###### `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`)

|     % |   Time | Caller          | Location                                    |
| ----: | -----: | --------------- | ------------------------------------------- |
| 99.1% | 99.2ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  0.9% |  0.9ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

|      % |   Time | Caller     | Location                                    |
| -----: | -----: | ---------- | ------------------------------------------- |
| 100.0% | 97.2ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `0x9d208` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Caller      | Location                          |
| ----: | -----: | ----------- | --------------------------------- |
| 31.7% | 30.3ms | `0x3ff5794` | `file:///opt/firefox/libxul.so`   |
| 19.4% | 18.5ms | `0x851c1ec` | `file:///opt/firefox/libxul.so`   |
| 16.4% | 15.7ms | `0x7df30`   | `file:///opt/firefox/firefox-bin` |
| 16.4% | 15.6ms | `0x440304c` | `file:///opt/firefox/libxul.so`   |
|  9.2% |  8.8ms | `0x33be100` | `file:///opt/firefox/libxul.so`   |

###### `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 69.8ms | `0x3689b10` | `file:///opt/firefox/libxul.so` |

###### `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Caller      | Location                          |
| ----: | -----: | ----------- | --------------------------------- |
| 27.3% | 18.6ms | `0x10a744`  | `file:///opt/firefox/firefox-bin` |
| 16.4% | 11.2ms | `0x5799ba0` | `file:///opt/firefox/libxul.so`   |
| 14.1% |  9.6ms | `0x8049898` | `file:///opt/firefox/libxul.so`   |
|  9.7% |  6.6ms | `0x3682a30` | `file:///opt/firefox/libxul.so`   |
|  8.5% |  5.8ms | `0x10a990`  | `file:///opt/firefox/firefox-bin` |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

|     % |   Time | Caller | Location                                  |
| ----: | -----: | ------ | ----------------------------------------- |
| 60.2% | 23.1ms | `p`    | `./node_modules/d3/dist/d3.min.js:2:1697` |
| 39.8% | 15.2ms | `g`    | `./node_modules/d3/dist/d3.min.js:2:1758` |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`)

|      % |   Time | Caller      | Location                                    |
| -----: | -----: | ----------- | ------------------------------------------- |
| 100.0% | 29.0ms | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103087` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|     % |   Time | Caller | Location                                    |
| ----: | -----: | ------ | ------------------------------------------- |
| 65.0% | 18.3ms | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 35.0% |  9.8ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `0x9d1f0` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Caller      | Location                          |
| ----: | -----: | ----------- | --------------------------------- |
| 56.9% | 15.2ms | `0x3554b24` | `file:///opt/firefox/libxul.so`   |
| 27.8% |  7.4ms | `0x6e144`   | `file:///opt/firefox/firefox-bin` |
| 15.3% |  4.1ms | `0x7df30`   | `file:///opt/firefox/firefox-bin` |

###### `0x756eedff3b4` (`<unknown>`)

|     % |   Time | Caller      | Location                                    |
| ----: | -----: | ----------- | ------------------------------------------- |
| 92.8% | 22.0ms | `Fc.visit`  | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  7.2% |  1.7ms | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103087` |

###### `0x756eedff448` (`<unknown>`)

|      % |   Time | Caller     | Location                                    |
| -----: | -----: | ---------- | ------------------------------------------- |
| 100.0% | 21.4ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `0x756eedff47c` (`<unknown>`)

|      % |   Time | Caller      | Location                                    |
| -----: | -----: | ----------- | ------------------------------------------- |
| 100.0% | 21.2ms | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103087` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:233696`)

|      % |   Time | Caller          | Location                                    |
| -----: | -----: | --------------- | ------------------------------------------- |
| 100.0% | 19.5ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

|      % |   Time | Caller    | Location             |
| -----: | -----: | --------- | -------------------- |
| 100.0% | 18.0ms | `forEach` | `self-hosted:107:22` |

###### `0x39ab9cc` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 17.3ms | `0x3994178` | `file:///opt/firefox/libxul.so` |

###### `0x373bd48` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 16.6ms | `0x36c72ac` | `file:///opt/firefox/libxul.so` |

###### `0xe7f4c` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % |   Time | Caller    | Location                          |
| -----: | -----: | --------- | --------------------------------- |
| 100.0% | 16.2ms | `0x9fb2c` | `file:///opt/firefox/firefox-bin` |

###### `0x756eedfefac` (`<unknown>`)

|     % |   Time | Caller | Location                                   |
| ----: | -----: | ------ | ------------------------------------------ |
| 91.7% | 14.8ms | `p`    | `./node_modules/d3/dist/d3.min.js:2:77576` |
|  8.3% |  1.3ms | `Ot/<` | `./node_modules/d3/dist/d3.min.js:2:16259` |

###### `0x3a0958c` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 14.8ms | `0x3f8f6c4` | `file:///opt/firefox/libxul.so` |

###### `0x756eef47e10` (`<unknown>`)

|      % |   Time | Caller  | Location                                    |
| -----: | -----: | ------- | ------------------------------------------- |
| 100.0% | 13.9ms | `point` | `./node_modules/d3/dist/d3.min.js:2:131542` |

###### `0x756eee98930` (`<unknown>`)

|      % |   Time | Caller                                           | Location                |
| -----: | -----: | ------------------------------------------------ | ----------------------- |
| 100.0% | 13.2ms | `globalThis.buildAndRetainDom/chartBreakdowns/<` | `./workload.mjs:111:13` |

###### `0x6119d50` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 13.0ms | `0x3479abc` | `file:///opt/firefox/libxul.so` |

###### `0x3554b2c` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller          | Location    |
| -----: | -----: | --------------- | ----------- |
| 100.0% | 12.2ms | `0x756eefd70f0` | `<unknown>` |

###### `0x52004` (`file:///opt/firefox/firefox-bin`)

|      % |   Time | Caller    | Location                          |
| -----: | -----: | --------- | --------------------------------- |
| 100.0% | 12.0ms | `0x51f78` | `file:///opt/firefox/firefox-bin` |

###### `0x3391728` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 11.4ms | `0x854d39c` | `file:///opt/firefox/libxul.so` |

###### `0x362002c` (`file:///opt/firefox/libxul.so`)

|     % |  Time | Caller      | Location                        |
| ----: | ----: | ----------- | ------------------------------- |
| 85.9% | 9.8ms | `0x361fea4` | `file:///opt/firefox/libxul.so` |
| 14.1% | 1.6ms | `0x35550e8` | `file:///opt/firefox/libxul.so` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|      % |   Time | Caller   | Location                                   |
| -----: | -----: | -------- | ------------------------------------------ |
| 100.0% | 11.1ms | `append` | `./node_modules/d3/dist/d3.min.js:2:26726` |

###### `0x59f9d90` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 10.4ms | `0x35db670` | `file:///opt/firefox/libxul.so` |

###### `0x358ef10` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller          | Location    |
| -----: | -----: | --------------- | ----------- |
| 100.0% | 10.4ms | `0x756eedfc964` | `<unknown>` |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

|      % |   Time | Caller  | Location                                    |
| -----: | -----: | ------- | ------------------------------------------- |
| 100.0% | 10.3ms | `point` | `./node_modules/d3/dist/d3.min.js:2:131542` |

###### `0x9e620` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Caller      | Location                        |
| ----: | ----: | ----------- | ------------------------------- |
| 56.1% | 5.7ms | `0x3f5c268` | `file:///opt/firefox/libxul.so` |
| 43.9% | 4.5ms | `0x39bf8e8` | `file:///opt/firefox/libxul.so` |

###### `0x40a416c` (`file:///opt/firefox/libxul.so`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 10.1ms | `0x33faec8` | `file:///opt/firefox/libxul.so` |

###### `next` (`self-hosted:354:27`)

|     % |  Time | Caller        | Location                                    |
| ----: | ----: | ------------- | ------------------------------------------- |
| 64.1% | 6.3ms | `J`           | `./node_modules/d3/dist/d3.min.js:2:8205`   |
| 23.3% | 2.3ms | `yg/e.domain` | `./node_modules/d3/dist/d3.min.js:2:153221` |
| 12.6% | 1.2ms | `from`        | `self-hosted:475:19`                        |

###### `_legalize` (`./node_modules/d3/dist/d3.min.js:2:85279`)

|      % |  Time | Caller   | Location                                   |
| -----: | ----: | -------- | ------------------------------------------ |
| 100.0% | 9.8ms | `update` | `./node_modules/d3/dist/d3.min.js:2:82523` |

###### `0xe67c0` (`file:///opt/firefox/firefox-bin`)

|      % |  Time | Caller    | Location                          |
| -----: | ----: | --------- | --------------------------------- |
| 100.0% | 9.7ms | `0x52528` | `file:///opt/firefox/firefox-bin` |

###### `0x39eb6d0` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 9.4ms | `0x4a11c7c` | `file:///opt/firefox/libxul.so` |

###### `0x35ac740` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 9.4ms | `0x35a2b9c` | `file:///opt/firefox/libxul.so` |

###### `0x756eeef24d0` (`<unknown>`)

|      % |  Time | Caller   | Location                                   |
| -----: | ----: | -------- | ------------------------------------------ |
| 100.0% | 9.1ms | `append` | `./node_modules/d3/dist/d3.min.js:2:26726` |

###### `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103087`)

|      % |  Time | Caller | Location                                    |
| -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 7.5ms | `$c`   | `./node_modules/d3/dist/d3.min.js:2:102050` |

###### `0x756eeef9750` (`<unknown>`)

|      % |  Time | Caller     | Location                                    |
| -----: | ----: | ---------- | ------------------------------------------- |
| 100.0% | 6.9ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `t.contourDensity/d/<` (`./node_modules/d3/dist/d3.min.js:2:223683`)

|      % |  Time | Caller | Location             |
| -----: | ----: | ------ | -------------------- |
| 100.0% | 6.9ms | `map`  | `self-hosted:125:18` |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|      % |  Time | Caller                  | Location                                    |
| -----: | ----: | ----------------------- | ------------------------------------------- |
| 100.0% | 6.6ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

|      % |  Time | Caller | Location                                    |
| -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 6.5ms | `d`    | `./node_modules/d3/dist/d3.min.js:2:223550` |

###### `u` (`./node_modules/d3/dist/d3.min.js:2:231519`)

|      % |  Time | Caller          | Location                                    |
| -----: | ----: | --------------- | ------------------------------------------- |
| 100.0% | 5.8ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `0x756eef57530` (`<unknown>`)

|      % |  Time | Caller      | Location                                    |
| -----: | ----: | ----------- | ------------------------------------------- |
| 100.0% | 5.8ms | `cf/l/M/t<` | `./node_modules/d3/dist/d3.min.js:2:110060` |

###### `0x756eedff394` (`<unknown>`)

|     % |  Time | Caller      | Location                                    |
| ----: | ----: | ----------- | ------------------------------------------- |
| 63.6% | 3.5ms | `Fc.visit`  | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 36.4% | 2.0ms | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103087` |

###### `0x756eeea0010` (`<unknown>`)

|      % |  Time | Caller         | Location                                   |
| -----: | ----: | -------------- | ------------------------------------------ |
| 100.0% | 5.5ms | `insertBefore` | `./node_modules/d3/dist/d3.min.js:2:21520` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|      % |  Time | Caller | Location                                   |
| -----: | ----: | ------ | ------------------------------------------ |
| 100.0% | 5.5ms | `each` | `./node_modules/d3/dist/d3.min.js:2:25558` |

###### `data` (`./node_modules/d3/dist/d3.min.js:2:23459`)

|      % |  Time | Caller | Location                                   |
| -----: | ----: | ------ | ------------------------------------------ |
| 100.0% | 5.0ms | `h`    | `./node_modules/d3/dist/d3.min.js:2:12208` |

###### `0x756ef027a20` (`<unknown>`)

|      % |  Time | Caller | Location                                    |
| -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 4.4ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `0x756eee79000` (`<unknown>`)

|      % |  Time | Caller     | Location                                    |
| -----: | ----: | ---------- | ------------------------------------------- |
| 100.0% | 4.1ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `0x756eedff368` (`<unknown>`)

|      % |  Time | Caller      | Location                                    |
| -----: | ----: | ----------- | ------------------------------------------- |
| 100.0% | 3.7ms | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103087` |

###### `0x756eeea3ec8` (`<unknown>`)

|      % |  Time | Caller | Location                                    |
| -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 3.7ms | `h`    | `./node_modules/d3/dist/d3.min.js:2:233933` |

###### `0x756eeea3ec0` (`<unknown>`)

|      % |  Time | Caller | Location                                   |
| -----: | ----: | ------ | ------------------------------------------ |
| 100.0% | 2.9ms | `Nu`   | `./node_modules/d3/dist/d3.min.js:2:86190` |

###### `0x756eedff008` (`<unknown>`)

|      % |  Time | Caller     | Location                                    |
| -----: | ----: | ---------- | ------------------------------------------- |
| 100.0% | 2.5ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `0x756eeeed470` (`<unknown>`)

|      % |  Time | Caller     | Location                                    |
| -----: | ----: | ---------- | ------------------------------------------- |
| 100.0% | 2.4ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `0x756eee7c450` (`<unknown>`)

|      % |  Time | Caller | Location                                  |
| -----: | ----: | ------ | ----------------------------------------- |
| 100.0% | 2.3ms | `y`    | `./node_modules/d3/dist/d3.min.js:2:1821` |

###### `0x756eeef9764` (`<unknown>`)

|      % |  Time | Caller     | Location                                    |
| -----: | ----: | ---------- | ------------------------------------------- |
| 100.0% | 2.2ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `slice` (`self-hosted:4588:22`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 1.6ms | `0x35af834` | `file:///opt/firefox/libxul.so` |

#### Total time

Functions with the most time spent within the function and its callees.

##### Categories

Categories accounting for at least 1.0% of self time.

###### Third-party

|     % |    Time | Function                | Location                                    |
| ----: | ------: | ----------------------- | ------------------------------------------- |
| 39.9% | 987.6ms | `h`                     | `./node_modules/d3/dist/d3.min.js:2:235656` |
| 39.7% | 982.3ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |
| 33.0% | 816.7ms | `Fc.visit`              | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 26.7% | 660.9ms | `d`                     | `./node_modules/d3/dist/d3.min.js:2:223550` |
| 24.3% | 602.6ms | `f`                     | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 22.9% | 567.1ms | `i`                     | `./node_modules/d3/dist/d3.min.js:2:76807`  |
| 22.6% | 559.5ms | `iu/o/<`                | `./node_modules/d3/dist/d3.min.js:2:77113`  |
| 22.6% | 559.5ms | `o`                     | `./node_modules/d3/dist/d3.min.js:2:77004`  |
| 22.6% | 559.5ms | `iu/i/<`                | `./node_modules/d3/dist/d3.min.js:2:76982`  |
| 15.3% | 379.7ms | `a`                     | `./node_modules/d3/dist/d3.min.js:2:231054` |
|  9.1% | 224.5ms | `each`                  | `./node_modules/d3/dist/d3.min.js:2:25558`  |
|  7.4% | 183.0ms | `attr`                  | `./node_modules/d3/dist/d3.min.js:2:25709`  |
|  7.3% | 180.7ms | `h`                     | `./node_modules/d3/dist/d3.min.js:2:233933` |
|  6.1% | 151.3ms | `hn/<`                  | `./node_modules/d3/dist/d3.min.js:2:18176`  |
|  4.3% | 106.2ms | `call`                  | `./node_modules/d3/dist/d3.min.js:2:25192`  |
|  4.0% | 100.1ms | `Cc`                    | `./node_modules/d3/dist/d3.min.js:2:101921` |
|  3.9% |  97.2ms | `g`                     | `./node_modules/d3/dist/d3.min.js:2:231215` |
|  3.9% |  96.6ms | `h`                     | `./node_modules/d3/dist/d3.min.js:2:12208`  |
|  3.9% |  95.8ms | `append`                | `./node_modules/d3/dist/d3.min.js:2:26726`  |
|  3.4% |  85.2ms | `Fc.visitAfter`         | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### Native

|     % |  Time | Function               | Location                                  |
| ----: | ----: | ---------------------- | ----------------------------------------- |
| 99.9% | 2.47s | `0x27744`              | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 99.9% | 2.47s | `0x27818`              | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 99.9% | 2.47s | `0xbe998`              | `file:///opt/firefox/firefox-bin`         |
| 99.1% | 2.45s | `0x48b1654`            | `file:///opt/firefox/libxul.so`           |
| 99.1% | 2.45s | `0x48ad430`            | `file:///opt/firefox/libxul.so`           |
| 99.1% | 2.45s | `0x48ad2bc`            | `file:///opt/firefox/libxul.so`           |
| 96.0% | 2.38s | `0x368623c`            | `file:///opt/firefox/libxul.so`           |
| 96.0% | 2.38s | `0x3ae1854`            | `file:///opt/firefox/libxul.so`           |
| 92.8% | 2.30s | `0x5984f1c`            | `file:///opt/firefox/libxul.so`           |
| 90.4% | 2.24s | `XRE_InitChildProcess` | `<unknown>`                               |
| 90.3% | 2.23s | `0xb356c`              | `file:///opt/firefox/firefox-bin`         |
| 90.0% | 2.23s | `0x368574c`            | `file:///opt/firefox/libxul.so`           |
| 89.5% | 2.22s | `0x4ca27c4`            | `file:///opt/firefox/libxul.so`           |
| 89.5% | 2.22s | `0x4479404`            | `file:///opt/firefox/libxul.so`           |
| 89.3% | 2.21s | `js::RunScript`        | `<unknown>`                               |
| 88.1% | 2.18s | `0x4551000`            | `file:///opt/firefox/libxul.so`           |
| 87.6% | 2.17s | `0x35a2b9c`            | `file:///opt/firefox/libxul.so`           |
| 87.5% | 2.17s | `0x35af690`            | `file:///opt/firefox/libxul.so`           |
| 87.5% | 2.17s | `0x359acb0`            | `file:///opt/firefox/libxul.so`           |
| 87.2% | 2.16s | `0x3adfe30`            | `file:///opt/firefox/libxul.so`           |

###### JIT

|    % |   Time | Function         | Location    |
| ---: | -----: | ---------------- | ----------- |
| 3.8% | 95.2ms | `0x756eef543cc`  | `<unknown>` |
| 2.9% | 71.5ms | `0x756eedfc49c`  | `<unknown>` |
| 1.9% | 46.9ms | `0x756eef62bd0`  | `<unknown>` |
| 1.4% | 35.3ms | `0x756eedf5ec8`  | `<unknown>` |
| 1.3% | 31.7ms | `0x756eef5dfcc`  | `<unknown>` |
| 1.1% | 26.7ms | `0x756eeeb9448`  | `<unknown>` |
| 1.1% | 26.0ms | `0x756eefd70f0`  | `<unknown>` |
| 1.0% | 23.7ms | `0x756eedff3b4`  | `<unknown>` |
| 0.9% | 21.4ms | `0x756eedff448`  | `<unknown>` |
| 0.9% | 21.2ms | `0x756eedff47c`  | `<unknown>` |
| 0.8% | 21.0ms | `0x756eedfc964`  | `<unknown>` |
| 0.7% | 17.6ms | `0x756eedf839c`  | `<unknown>` |
| 0.7% | 16.1ms | `0x756eedfefac`  | `<unknown>` |
| 0.6% | 15.0ms | `0x756eedf5388`  | `<unknown>` |
| 0.6% | 14.8ms | `0x1ef5d910674c` | `<unknown>` |
| 0.6% | 14.2ms | `0x756eef9e100`  | `<unknown>` |
| 0.6% | 13.9ms | `0x756eef47e10`  | `<unknown>` |
| 0.5% | 13.4ms | `0x1ef5d9402864` | `<unknown>` |
| 0.5% | 13.2ms | `0x756eee98930`  | `<unknown>` |
| 0.5% | 12.4ms | `0x756eef7d724`  | `<unknown>` |

###### Standard library

|     % |    Time | Function                    | Location                                                                           |
| ----: | ------: | --------------------------- | ---------------------------------------------------------------------------------- |
| 86.2% |   2.13s | `evaluate.sandbox/promise<` | `chrome://remote/content/marionette/evaluate.sys.mjs:103:29`                       |
| 86.2% |   2.13s | `evaluate.sandbox`          | `chrome://remote/content/marionette/evaluate.sys.mjs:77:29`                        |
| 86.2% |   2.13s | `executeScript`             | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22` |
| 86.2% |   2.13s | `receiveMessage`            | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23` |
| 39.7% | 982.3ms | `forEach`                   | `self-hosted:2503:20`                                                              |
| 23.3% | 576.9ms | `map`                       | `self-hosted:125:18`                                                               |
| 10.3% | 254.1ms | `forEach`                   | `self-hosted:107:22`                                                               |
|  0.7% |  16.6ms | `fromPacket`                | `chrome://remote/content/marionette/message.sys.mjs:187:20`                        |
|  0.7% |  16.6ms | `fromPacket`                | `chrome://remote/content/marionette/message.sys.mjs:49:20`                         |
|  0.7% |  16.6ms | `onPacket`                  | `chrome://remote/content/marionette/server.sys.mjs:243:11`                         |
|  0.7% |  16.6ms | `_onJSONObjectReady/<`      | `chrome://remote/content/marionette/transport.sys.mjs:489:38`                      |
|  0.6% |  15.7ms | `pprint`                    | `chrome://remote/content/shared/Format.sys.mjs:41:23`                              |
|  0.6% |  14.9ms | `Command`                   | `chrome://remote/content/marionette/message.sys.mjs:135:14`                        |
|  0.6% |  14.3ms | `(anonymous)`               | `resource://gre/modules/extensionProcessScriptLoader.js`                           |
|  0.6% |  13.7ms | `assert.object`             | `chrome://remote/content/shared/webdriver/Assert.sys.mjs:447:26`                   |
|  0.5% |  13.4ms | `prettyObject`              | `chrome://remote/content/shared/Format.sys.mjs:81:24`                              |
|  0.5% |  13.4ms | `pretty`                    | `chrome://remote/content/shared/Format.sys.mjs:42:18`                              |
|  0.5% |  13.3ms | `#timerCallback`            | `resource://gre/modules/DeferredTask.sys.mjs:366:17`                               |
|  0.5% |  13.3ms | `#startTimer/callback/<`    | `resource://gre/modules/DeferredTask.sys.mjs:221:33`                               |
|  0.5% |  12.0ms | `#runTask`                  | `resource://gre/modules/DeferredTask.sys.mjs:407:17`                               |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller    | Location                                  |
| -----: | ----: | --------- | ----------------------------------------- |
| 100.0% | 2.47s | `0x27818` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x27818` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller    | Location                          |
| -----: | ----: | --------- | --------------------------------- |
| 100.0% | 2.47s | `0xbe998` | `file:///opt/firefox/firefox-bin` |

###### `0x48b1654` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 2.45s | `0x48ad430` | `file:///opt/firefox/libxul.so` |
|  90.3% | 2.22s | `0x4ca27c4` | `file:///opt/firefox/libxul.so` |

###### `0x48ad430` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 2.45s | `0x48ad2bc` | `file:///opt/firefox/libxul.so` |

###### `0x48ad2bc` (`file:///opt/firefox/libxul.so`)

|     % |    Time | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 90.3% |   2.22s | `0x4479404` | `file:///opt/firefox/libxul.so` |
|  9.7% | 237.5ms | `0x4e126d8` | `file:///opt/firefox/libxul.so` |

###### `0x368623c` (`file:///opt/firefox/libxul.so`)

|     % |    Time | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 90.9% |   2.16s | `0x368574c` | `file:///opt/firefox/libxul.so` |
|  9.1% | 216.3ms | `0x36856a8` | `file:///opt/firefox/libxul.so` |

###### `0x3ae1854` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Caller                                            | Location    |
| ----: | -----: | ------------------------------------------------- | ----------- |
| 89.8% |  2.13s | `Task PWindowGlobal::Msg_RawMessage`              | `<unknown>` |
|  1.7% | 39.8ms | `Task CCGCScheduler::EnsureGCRunner`              | `<unknown>` |
|  1.6% | 36.9ms | `Task nsThreadSyncDispatch`                       | `<unknown>` |
|  0.9% | 22.1ms | `Task EnsureCCRunner::CCRunnerFired`              | `<unknown>` |
|  0.9% | 21.0ms | `Task IdleRunnableWrapper for AsyncFreeSnowWhite` | `<unknown>` |

###### `0x5984f1c` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 2.30s | `0x3ae1854` | `file:///opt/firefox/libxul.so` |

###### `XRE_InitChildProcess` (`<unknown>`)

|     % |  Time | Caller    | Location                          |
| ----: | ----: | --------- | --------------------------------- |
| 99.9% | 2.23s | `0xb356c` | `file:///opt/firefox/firefox-bin` |

###### `0xb356c` (`file:///opt/firefox/firefox-bin`)

|      % |  Time | Caller    | Location                                  |
| -----: | ----: | --------- | ----------------------------------------- |
| 100.0% | 2.23s | `0x27744` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x368574c` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 2.23s | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x4ca27c4` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller                 | Location    |
| -----: | ----: | ---------------------- | ----------- |
| 100.0% | 2.22s | `XRE_InitChildProcess` | `<unknown>` |

###### `0x4479404` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 2.22s | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `js::RunScript` (`<unknown>`)

|     % |    Time | Caller                         | Location                        |
| ----: | ------: | ------------------------------ | ------------------------------- |
| 97.6% |   2.16s | `0x35a0cfc`                    | `file:///opt/firefox/libxul.so` |
| 97.0% |   2.14s | `0x410e398`                    | `file:///opt/firefox/libxul.so` |
| 96.5% |   2.13s | `0x359f9bc`                    | `file:///opt/firefox/libxul.so` |
| 96.5% |   2.13s | `0x3b7c620`                    | `file:///opt/firefox/libxul.so` |
|  9.6% | 212.5ms | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32`           |

###### `0x4551000` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 2.18s | `0x5984f1c` | `file:///opt/firefox/libxul.so` |

###### `0x35a2b9c` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Caller                      | Location                                                         |
| ----: | -----: | --------------------------- | ---------------------------------------------------------------- |
| 98.4% |  2.13s | `(anonymous)`               | `./:1:10`                                                        |
| 98.4% |  2.13s | `evaluate.sandbox/promise<` | `chrome://remote/content/marionette/evaluate.sys.mjs:103:29`     |
| 98.4% |  2.13s | `evaluate.sandbox`          | `chrome://remote/content/marionette/evaluate.sys.mjs:77:29`      |
|  0.7% | 15.0ms | `0x359ce18`                 | `file:///opt/firefox/libxul.so`                                  |
|  0.6% | 13.7ms | `assert.object`             | `chrome://remote/content/shared/webdriver/Assert.sys.mjs:447:26` |

###### `0x35af690` (`file:///opt/firefox/libxul.so`)

|     % |  Time | Caller      | Location                        |
| ----: | ----: | ----------- | ------------------------------- |
| 99.1% | 2.15s | `0x410d548` | `file:///opt/firefox/libxul.so` |
| 99.0% | 2.14s | `0x35a2b9c` | `file:///opt/firefox/libxul.so` |
|  0.4% | 8.3ms | `0x381a238` | `file:///opt/firefox/libxul.so` |

###### `0x359acb0` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 2.17s | `0x35af690` | `file:///opt/firefox/libxul.so` |

###### `0x3adfe30` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 2.16s | `0x3adfdc4` | `file:///opt/firefox/libxul.so` |

###### `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`)

|      % |  Time | Caller          | Location    |
| -----: | ----: | --------------- | ----------- |
| 100.0% | 2.13s | `js::RunScript` | `<unknown>` |

###### `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`)

|      % |  Time | Caller          | Location                                                                           |
| -----: | ----: | --------------- | ---------------------------------------------------------------------------------- |
| 100.0% | 2.13s | `executeScript` | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22` |

###### `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`)

|      % |  Time | Caller           | Location                                                                           |
| -----: | ----: | ---------------- | ---------------------------------------------------------------------------------- |
| 100.0% | 2.13s | `receiveMessage` | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23` |

###### `receiveMessage` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23`)

|      % |  Time | Caller          | Location    |
| -----: | ----: | --------------- | ----------- |
| 100.0% | 2.13s | `js::RunScript` | `<unknown>` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235656`)

|     % |    Time | Caller          | Location                        |
| ----: | ------: | --------------- | ------------------------------- |
| 92.8% | 916.3ms | `chartLayouts`  | `./workload.mjs:116:24`         |
|  4.0% |  39.9ms | `0x35a9f6c`     | `file:///opt/firefox/libxul.so` |
|  3.2% |  31.4ms | `js::RunScript` | `<unknown>`                     |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235751`)

|     % |    Time | Caller          | Location              |
| ----: | ------: | --------------- | --------------------- |
| 99.8% | 979.9ms | `forEach`       | `self-hosted:2503:20` |
|  0.2% |   2.4ms | `js::RunScript` | `<unknown>`           |

###### `forEach` (`self-hosted:2503:20`)

|     % |    Time | Caller          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 99.8% | 979.9ms | `h`             | `./node_modules/d3/dist/d3.min.js:2:235656` |
|  0.2% |   2.4ms | `js::RunScript` | `<unknown>`                                 |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|     % |    Time | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 60.8% | 496.2ms | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 39.2% | 320.5ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223550`)

|     % |    Time | Caller          | Location                |
| ----: | ------: | --------------- | ----------------------- |
| 97.4% | 643.8ms | `chartLayouts`  | `./workload.mjs:116:24` |
|  2.6% |  17.1ms | `js::RunScript` | `<unknown>`             |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|     % |    Time | Caller                  | Location                                    |
| ----: | ------: | ----------------------- | ------------------------------------------- |
| 99.7% | 600.6ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |
|  0.3% |   2.0ms | `js::RunScript`         | `<unknown>`                                 |

###### `map` (`self-hosted:125:18`)

|     % |    Time | Caller          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 93.4% | 538.5ms | `i`             | `./node_modules/d3/dist/d3.min.js:2:76807`  |
|  3.0% |  17.3ms | `0x35af834`     | `file:///opt/firefox/libxul.so`             |
|  1.5% |   8.9ms | `d`             | `./node_modules/d3/dist/d3.min.js:2:223550` |
|  1.5% |   8.8ms | `js::RunScript` | `<unknown>`                                 |
|  0.4% |   2.3ms | `h`             | `./node_modules/d3/dist/d3.min.js:2:232415` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

|     % |    Time | Caller          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 97.0% | 550.0ms | `d`             | `./node_modules/d3/dist/d3.min.js:2:223550` |
|  3.0% |  17.1ms | `js::RunScript` | `<unknown>`                                 |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % |    Time | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% | 559.5ms | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

|      % |    Time | Caller   | Location                                   |
| -----: | ------: | -------- | ------------------------------------------ |
| 100.0% | 559.5ms | `iu/i/<` | `./node_modules/d3/dist/d3.min.js:2:76982` |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

|     % |    Time | Caller          | Location             |
| ----: | ------: | --------------- | -------------------- |
| 98.4% | 550.3ms | `map`           | `self-hosted:125:18` |
|  1.6% |   9.2ms | `js::RunScript` | `<unknown>`          |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231054`)

|     % |    Time | Caller                  | Location                                    |
| ----: | ------: | ----------------------- | ------------------------------------------- |
| 99.7% | 378.4ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |
|  0.3% |   1.3ms | `js::RunScript`         | `<unknown>`                                 |

###### `forEach` (`self-hosted:107:22`)

|     % |    Time | Caller   | Location                                    |
| ----: | ------: | -------- | ------------------------------------------- |
| 99.2% | 252.1ms | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113`  |
|  2.4% |   6.1ms | `u`      | `./node_modules/d3/dist/d3.min.js:2:78514`  |
|  0.8% |   2.0ms | `y`      | `./node_modules/d3/dist/d3.min.js:2:223816` |
|  0.8% |   2.0ms | `g`      | `./node_modules/d3/dist/d3.min.js:2:223789` |
|  0.8% |   2.0ms | `p`      | `./node_modules/d3/dist/d3.min.js:2:223741` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|     % |    Time | Caller   | Location                                   |
| ----: | ------: | -------- | ------------------------------------------ |
| 81.5% | 183.0ms | `attr`   | `./node_modules/d3/dist/d3.min.js:2:25709` |
| 10.3% |  23.1ms | `text`   | `./node_modules/d3/dist/d3.min.js:2:26408` |
|  8.2% |  18.4ms | `remove` | `./node_modules/d3/dist/d3.min.js:2:27077` |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|     % |    Time | Caller                           | Location                                   |
| ----: | ------: | -------------------------------- | ------------------------------------------ |
| 71.4% | 130.6ms | `chartLayouts`                   | `./workload.mjs:116:24`                    |
| 10.0% |  18.4ms | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
|  9.8% |  18.0ms | `globalThis.buildAndRetainDom`   | `./workload.mjs:1:32`                      |
|  3.8% |   6.9ms | `chartBreakdowns`                | `./workload.mjs:39:27`                     |
|  2.1% |   3.8ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|      % |    Time | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% | 180.7ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|      % |    Time | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% | 151.3ms | `each` | `./node_modules/d3/dist/d3.min.js:2:25558` |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

|     % |   Time | Caller                         | Location               |
| ----: | -----: | ------------------------------ | ---------------------- |
| 81.3% | 86.3ms | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32`  |
| 18.7% | 19.9ms | `chartBreakdowns`              | `./workload.mjs:39:27` |

###### `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`)

|     % |   Time | Caller          | Location                                    |
| ----: | -----: | --------------- | ------------------------------------------- |
| 99.1% | 99.2ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  0.9% |  0.9ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

|      % |   Time | Caller     | Location                                    |
| -----: | -----: | ---------- | ------------------------------------------- |
| 100.0% | 97.2ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:12208`)

|     % |   Time | Caller          | Location                                   |
| ----: | -----: | --------------- | ------------------------------------------ |
| 78.5% | 75.8ms | `call`          | `./node_modules/d3/dist/d3.min.js:2:25192` |
| 21.5% | 20.8ms | `js::RunScript` | `<unknown>`                                |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

|     % |   Time | Caller                           | Location                                   |
| ----: | -----: | -------------------------------- | ------------------------------------------ |
| 27.4% | 26.3ms | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
| 24.0% | 23.0ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:185:13`                    |
| 18.3% | 17.5ms | `chartBreakdowns`                | `./workload.mjs:39:27`                     |
| 17.9% | 17.2ms | `join`                           | `./node_modules/d3/dist/d3.min.js:2:24162` |
|  8.4% |  8.0ms | `globalThis.buildAndRetainDom`   | `./workload.mjs:1:32`                      |

###### `0x756eef543cc` (`<unknown>`)

|     % |   Time | Caller                 | Location    |
| ----: | -----: | ---------------------- | ----------- |
| 84.7% | 80.7ms | `Element.setAttribute` | `<unknown>` |
| 15.3% | 14.6ms | `JSRope::flatten`      | `<unknown>` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|     % |   Time | Caller | Location                                    |
| ----: | -----: | ------ | ------------------------------------------- |
| 62.0% | 52.8ms | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 38.0% | 32.4ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `0x756eedfc49c` (`<unknown>`)

|     % |   Time | Caller     | Location                                    |
| ----: | -----: | ---------- | ------------------------------------------- |
| 60.4% | 43.2ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 39.6% | 28.3ms | `Minor GC` | `<unknown>`                                 |

###### `0x756eef62bd0` (`<unknown>`)

|      % |   Time | Caller                     | Location    |
| -----: | -----: | -------------------------- | ----------- |
| 100.0% | 46.9ms | `Document.createElementNS` | `<unknown>` |

###### `0x756eedf5ec8` (`<unknown>`)

|      % |   Time | Caller                        | Location    |
| -----: | -----: | ----------------------------- | ----------- |
| 100.0% | 35.3ms | `Baseline script compilation` | `<unknown>` |

###### `0x756eef5dfcc` (`<unknown>`)

|      % |   Time | Caller                 | Location    |
| -----: | -----: | ---------------------- | ----------- |
| 100.0% | 31.7ms | `Element.setAttribute` | `<unknown>` |

###### `0x756eeeb9448` (`<unknown>`)

|      % |   Time | Caller                         | Location    |
| -----: | -----: | ------------------------------ | ----------- |
| 100.0% | 26.7ms | `[TypedArray].prototype.slice` | `<unknown>` |

###### `0x756eefd70f0` (`<unknown>`)

|      % |   Time | Caller          | Location                                    |
| -----: | -----: | --------------- | ------------------------------------------- |
| 100.0% | 26.0ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `0x756eedff3b4` (`<unknown>`)

|     % |   Time | Caller      | Location                                    |
| ----: | -----: | ----------- | ------------------------------------------- |
| 92.8% | 22.0ms | `Fc.visit`  | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  7.2% |  1.7ms | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103087` |

###### `0x756eedff448` (`<unknown>`)

|      % |   Time | Caller     | Location                                    |
| -----: | -----: | ---------- | ------------------------------------------- |
| 100.0% | 21.4ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `0x756eedff47c` (`<unknown>`)

|      % |   Time | Caller      | Location                                    |
| -----: | -----: | ----------- | ------------------------------------------- |
| 100.0% | 21.2ms | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103087` |

###### `0x756eedfc964` (`<unknown>`)

|     % |   Time | Caller   | Location                                    |
| ----: | -----: | -------- | ------------------------------------------- |
| 65.0% | 13.6ms | `Jh`     | `./node_modules/d3/dist/d3.min.js:2:131218` |
| 27.9% |  5.8ms | `lineTo` | `./node_modules/d3/dist/d3.min.js:2:87235`  |
|  7.1% |  1.5ms | `Et`     | `./node_modules/d3/dist/d3.min.js:2:11822`  |

###### `0x756eedf839c` (`<unknown>`)

|      % |   Time | Caller | Location                                   |
| -----: | -----: | ------ | ------------------------------------------ |
| 100.0% | 17.6ms | `p`    | `./node_modules/d3/dist/d3.min.js:2:77576` |

###### `fromPacket` (`chrome://remote/content/marionette/message.sys.mjs:187:20`)

|      % |   Time | Caller       | Location                                                   |
| -----: | -----: | ------------ | ---------------------------------------------------------- |
| 100.0% | 16.6ms | `fromPacket` | `chrome://remote/content/marionette/message.sys.mjs:49:20` |

###### `fromPacket` (`chrome://remote/content/marionette/message.sys.mjs:49:20`)

|      % |   Time | Caller     | Location                                                   |
| -----: | -----: | ---------- | ---------------------------------------------------------- |
| 100.0% | 16.6ms | `onPacket` | `chrome://remote/content/marionette/server.sys.mjs:243:11` |

###### `onPacket` (`chrome://remote/content/marionette/server.sys.mjs:243:11`)

|      % |   Time | Caller                 | Location                                                      |
| -----: | -----: | ---------------------- | ------------------------------------------------------------- |
| 100.0% | 16.6ms | `_onJSONObjectReady/<` | `chrome://remote/content/marionette/transport.sys.mjs:489:38` |

###### `_onJSONObjectReady/<` (`chrome://remote/content/marionette/transport.sys.mjs:489:38`)

|      % |   Time | Caller          | Location    |
| -----: | -----: | --------------- | ----------- |
| 100.0% | 16.6ms | `js::RunScript` | `<unknown>` |

###### `0x756eedfefac` (`<unknown>`)

|     % |   Time | Caller | Location                                   |
| ----: | -----: | ------ | ------------------------------------------ |
| 91.7% | 14.8ms | `p`    | `./node_modules/d3/dist/d3.min.js:2:77576` |
|  8.3% |  1.3ms | `Ot/<` | `./node_modules/d3/dist/d3.min.js:2:16259` |

###### `pprint` (`chrome://remote/content/shared/Format.sys.mjs:41:23`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 15.7ms | `0x35af834` | `file:///opt/firefox/libxul.so` |

###### `0x756eedf5388` (`<unknown>`)

|     % |  Time | Caller                                        | Location                                   |
| ----: | ----: | --------------------------------------------- | ------------------------------------------ |
| 54.6% | 8.2ms | `[TypedArray].prototype.slice`                | `<unknown>`                                |
| 33.9% | 5.1ms | `Su`                                          | `./node_modules/d3/dist/d3.min.js:2:82034` |
|  8.3% | 1.2ms | `js::RunScript`                               | `<unknown>`                                |
|  3.2% | 0.5ms | `globalThis.buildAndRetainDom/chartLayouts/<` | `./workload.mjs:153:19`                    |

###### `Command` (`chrome://remote/content/marionette/message.sys.mjs:135:14`)

|      % |   Time | Caller       | Location                                                    |
| -----: | -----: | ------------ | ----------------------------------------------------------- |
| 100.0% | 14.9ms | `fromPacket` | `chrome://remote/content/marionette/message.sys.mjs:187:20` |

###### `0x1ef5d910674c` (`<unknown>`)

|     % |  Time | Caller                                                                 | Location                                                         |
| ----: | ----: | ---------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 56.2% | 8.3ms | `amIAddonManagerStartup.encodeBlob`                                    | `<unknown>`                                                      |
| 25.3% | 3.7ms | `scheduleUpdateTrainhopAddonState/this._updateAddonStateDeferredTask<` | `resource:///modules/AboutNewTabResourceMapping.sys.mjs:679:15`  |
| 11.7% | 1.7ms | `assert.that/<`                                                        | `chrome://remote/content/shared/webdriver/Assert.sys.mjs:579:10` |
|  4.3% | 0.6ms | `test`                                                                 | `self-hosted:4049:20`                                            |
|  2.4% | 0.4ms | `RegExpGlobalReplaceOptFunc`                                           | `self-hosted:3508:36`                                            |

###### `(anonymous)` (`resource://gre/modules/extensionProcessScriptLoader.js`)

|      % |   Time | Caller          | Location    |
| -----: | -----: | --------------- | ----------- |
| 100.0% | 14.3ms | `js::RunScript` | `<unknown>` |

###### `0x756eef9e100` (`<unknown>`)

|     % |  Time | Caller             | Location                                   |
| ----: | ----: | ------------------ | ------------------------------------------ |
| 50.5% | 7.2ms | `In`               | `./node_modules/d3/dist/d3.min.js:2:20104` |
| 49.5% | 7.0ms | `Node.removeChild` | `<unknown>`                                |

###### `0x756eef47e10` (`<unknown>`)

|      % |   Time | Caller  | Location                                    |
| -----: | -----: | ------- | ------------------------------------------- |
| 100.0% | 13.9ms | `point` | `./node_modules/d3/dist/d3.min.js:2:131542` |

###### `assert.object` (`chrome://remote/content/shared/webdriver/Assert.sys.mjs:447:26`)

|      % |   Time | Caller    | Location                                                    |
| -----: | -----: | --------- | ----------------------------------------------------------- |
| 100.0% | 13.7ms | `Command` | `chrome://remote/content/marionette/message.sys.mjs:135:14` |

###### `0x1ef5d9402864` (`<unknown>`)

|      % |   Time | Caller           | Location    |
| -----: | -----: | ---------------- | ----------- |
| 100.0% | 13.4ms | `JSON.stringify` | `<unknown>` |

###### `prettyObject` (`chrome://remote/content/shared/Format.sys.mjs:81:24`)

|      % |   Time | Caller   | Location                                              |
| -----: | -----: | -------- | ----------------------------------------------------- |
| 100.0% | 13.4ms | `pretty` | `chrome://remote/content/shared/Format.sys.mjs:42:18` |

###### `pretty` (`chrome://remote/content/shared/Format.sys.mjs:42:18`)

|      % |   Time | Caller   | Location                                              |
| -----: | -----: | -------- | ----------------------------------------------------- |
| 100.0% | 13.4ms | `pprint` | `chrome://remote/content/shared/Format.sys.mjs:41:23` |

###### `#timerCallback` (`resource://gre/modules/DeferredTask.sys.mjs:366:17`)

|     % |   Time | Caller                   | Location                                             |
| ----: | -----: | ------------------------ | ---------------------------------------------------- |
| 90.6% | 12.0ms | `#startTimer/callback/<` | `resource://gre/modules/DeferredTask.sys.mjs:221:33` |
|  9.4% |  1.3ms | `js::RunScript`          | `<unknown>`                                          |

###### `#startTimer/callback/<` (`resource://gre/modules/DeferredTask.sys.mjs:221:33`)

|      % |   Time | Caller      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 13.3ms | `0x35a2a54` | `file:///opt/firefox/libxul.so` |

###### `0x756eee98930` (`<unknown>`)

|      % |   Time | Caller                                           | Location                |
| -----: | -----: | ------------------------------------------------ | ----------------------- |
| 100.0% | 13.2ms | `globalThis.buildAndRetainDom/chartBreakdowns/<` | `./workload.mjs:111:13` |

###### `0x756eef7d724` (`<unknown>`)

|     % |   Time | Caller                    | Location                                   |
| ----: | -----: | ------------------------- | ------------------------------------------ |
| 86.8% | 10.8ms | `Array.prototype.unshift` | `<unknown>`                                |
| 13.2% |  1.6ms | `p`                       | `./node_modules/d3/dist/d3.min.js:2:77576` |

###### `#runTask` (`resource://gre/modules/DeferredTask.sys.mjs:407:17`)

|      % |   Time | Caller             | Location                                             |
| -----: | -----: | ------------------ | ---------------------------------------------------- |
| 100.0% | 12.0ms | `#timerCallback/<` | `resource://gre/modules/DeferredTask.sys.mjs:379:14` |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % |    Time | Callee    | Location                          |
| ----: | ------: | --------- | --------------------------------- |
| 90.4% |   2.23s | `0xb356c` | `file:///opt/firefox/firefox-bin` |
|  9.6% | 237.5ms | `0xb36a0` | `file:///opt/firefox/firefox-bin` |

###### `0x27818` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee    | Location                                  |
| -----: | ----: | --------- | ----------------------------------------- |
| 100.0% | 2.47s | `0x27744` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0xbe998` (`file:///opt/firefox/firefox-bin`)

|      % |  Time | Callee    | Location                                  |
| -----: | ----: | --------- | ----------------------------------------- |
| 100.0% | 2.47s | `0x27818` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x48b1654` (`file:///opt/firefox/libxul.so`)

|     % |    Time | Callee      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 90.8% |   2.23s | `0x368574c` | `file:///opt/firefox/libxul.so` |
| 90.3% |   2.22s | `0x4479404` | `file:///opt/firefox/libxul.so` |
|  9.1% | 223.9ms | `0x36856a8` | `file:///opt/firefox/libxul.so` |
| <0.1% |   0.7ms | `0x44793e8` | `file:///opt/firefox/libxul.so` |

###### `0x48ad430` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Callee      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 2.45s | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x48ad2bc` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Callee      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 2.45s | `0x48ad430` | `file:///opt/firefox/libxul.so` |

###### `0x368623c` (`file:///opt/firefox/libxul.so`)

|     % |    Time | Callee      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 90.9% |   2.16s | `0x3adfdc4` | `file:///opt/firefox/libxul.so` |
|  4.9% | 115.3ms | `0x3ae046c` | `file:///opt/firefox/libxul.so` |
|  4.3% | 101.0ms | `0x3ae06c0` | `file:///opt/firefox/libxul.so` |

###### `0x3ae1854` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Callee      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 96.7% |  2.30s | `0x5984f1c` | `file:///opt/firefox/libxul.so` |
|  2.6% | 61.9ms | `0x3ae32c0` | `file:///opt/firefox/libxul.so` |
|  0.7% | 16.6ms | `0x4a60774` | `file:///opt/firefox/libxul.so` |
| <0.1% |  0.4ms | `0x5984f34` | `file:///opt/firefox/libxul.so` |

###### `0x5984f1c` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Callee                              | Location                        |
| ----: | -----: | ----------------------------------- | ------------------------------- |
| 95.0% |  2.18s | `0x4551000`                         | `file:///opt/firefox/libxul.so` |
|  1.6% | 36.9ms | `0x4b52dbc`                         | `file:///opt/firefox/libxul.so` |
|  0.9% | 21.0ms | `0x3b9e080`                         | `file:///opt/firefox/libxul.so` |
|  0.7% | 16.6ms | `0x53fd768`                         | `file:///opt/firefox/libxul.so` |
|  0.6% | 13.3ms | `ChromeUtils::IdleDispatch handler` | `<unknown>`                     |

###### `XRE_InitChildProcess` (`<unknown>`)

|     % |   Time | Callee                               | Location                        |
| ----: | -----: | ------------------------------------ | ------------------------------- |
| 99.0% |  2.22s | `0x4ca27c4`                          | `file:///opt/firefox/libxul.so` |
|  0.8% | 18.6ms | `0x4ca2774`                          | `file:///opt/firefox/libxul.so` |
|  0.1% |  2.1ms | `PollWrapper`                        | `<unknown>`                     |
| <0.1% |  1.1ms | `Task PWindowGlobal::Msg_RawMessage` | `<unknown>`                     |

###### `0xb356c` (`file:///opt/firefox/firefox-bin`)

|      % |  Time | Callee                 | Location    |
| -----: | ----: | ---------------------- | ----------- |
| 100.0% | 2.23s | `XRE_InitChildProcess` | `<unknown>` |

###### `0x368574c` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Callee      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 96.9% |  2.16s | `0x368623c` | `file:///opt/firefox/libxul.so` |
|  3.1% | 69.8ms | `0x3687120` | `file:///opt/firefox/libxul.so` |

###### `0x4ca27c4` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Callee      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 2.22s | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x4479404` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Callee      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 2.22s | `0x48ad2bc` | `file:///opt/firefox/libxul.so` |

###### `js::RunScript` (`<unknown>`)

|     % |  Time | Callee                      | Location                                                                           |
| ----: | ----: | --------------------------- | ---------------------------------------------------------------------------------- |
| 96.6% | 2.13s | `(anonymous)`               | `./:1:10`                                                                          |
| 96.6% | 2.13s | `(anonymous)`               | `./`                                                                               |
| 96.6% | 2.13s | `evaluate.sandbox/promise<` | `chrome://remote/content/marionette/evaluate.sys.mjs:103:29`                       |
| 96.6% | 2.13s | `receiveMessage`            | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23` |
| 96.0% | 2.12s | `(anonymous)`               | `./ line 4 > injectedScript`                                                       |

###### `0x4551000` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Callee                                    | Location                        |
| ----: | -----: | ----------------------------------------- | ------------------------------- |
| 97.8% |  2.13s | `0x49156c0`                               | `file:///opt/firefox/libxul.so` |
|  0.7% | 14.3ms | `PContent::Msg_LoadProcessScript`         | `<unknown>`                     |
|  0.6% | 12.7ms | `PContent::Msg_AsyncMessage`              | `<unknown>`                     |
|  0.4% |  7.7ms | `PContent::Msg_SetXPCOMProcessAttributes` | `<unknown>`                     |
|  0.3% |  5.6ms | `PContent::Msg_SetProcessSandbox`         | `<unknown>`                     |

###### `0x35a2b9c` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Callee      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 98.9% |  2.14s | `0x35af690` | `file:///opt/firefox/libxul.so` |
| 98.5% |  2.14s | `0x35af648` | `file:///opt/firefox/libxul.so` |
|  1.7% | 36.5ms | `0x35af834` | `file:///opt/firefox/libxul.so` |
|  0.4% |  9.4ms | `0x35ac740` | `file:///opt/firefox/libxul.so` |
|  0.4% |  8.8ms | `0x35aa774` | `file:///opt/firefox/libxul.so` |

###### `0x35af690` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Callee      | Location                        |
| -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 2.17s | `0x359acb0` | `file:///opt/firefox/libxul.so` |
|  98.1% | 2.12s | `0x359a690` | `file:///opt/firefox/libxul.so` |
|  <0.1% | 0.8ms | `0x359a8e8` | `file:///opt/firefox/libxul.so` |

###### `0x359acb0` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Callee                       | Location                        |
| ----: | -----: | ---------------------------- | ------------------------------- |
| 98.9% |  2.14s | `0x38cf820`                  | `file:///opt/firefox/libxul.so` |
| 98.5% |  2.13s | `0x359f9bc`                  | `file:///opt/firefox/libxul.so` |
|  0.7% | 14.3ms | `ChromeUtils.importESModule` | `<unknown>`                     |
|  0.4% |  9.6ms | `0x3f48830`                  | `file:///opt/firefox/libxul.so` |
|  0.4% |  8.2ms | `0x3ff536c`                  | `file:///opt/firefox/libxul.so` |

###### `0x3adfe30` (`file:///opt/firefox/libxul.so`)

|     % |   Time | Callee                               | Location    |
| ----: | -----: | ------------------------------------ | ----------- |
| 98.8% |  2.13s | `Task PWindowGlobal::Msg_RawMessage` | `<unknown>` |
|  0.6% | 12.7ms | `Task PContent::Msg_AsyncMessage`    | `<unknown>` |
|  0.4% |  9.6ms | `Task TimeoutExecutor Runnable`      | `<unknown>` |
| <0.1% |  0.8ms | `Task ScriptLoaderRunnable`          | `<unknown>` |
| <0.1% |  0.7ms | `Task UITimerCallback_timer`         | `<unknown>` |

###### `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`)

|      % |  Time | Callee                                 | Location                        |
| -----: | ----: | -------------------------------------- | ------------------------------- |
| 100.0% | 2.13s | `0x35a2b9c`                            | `file:///opt/firefox/libxul.so` |
|  <0.1% | 1.1ms | `nsIXPCComponents_Utils.evalInSandbox` | `<unknown>`                     |

###### `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`)

|      % |  Time | Callee          | Location                        |
| -----: | ----: | --------------- | ------------------------------- |
| 100.0% | 2.13s | `0x35a2b9c`     | `file:///opt/firefox/libxul.so` |
|  <0.1% | 1.1ms | `js::RunScript` | `<unknown>`                     |

###### `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`)

|      % |  Time | Callee             | Location                                                    |
| -----: | ----: | ------------------ | ----------------------------------------------------------- |
| 100.0% | 2.13s | `evaluate.sandbox` | `chrome://remote/content/marionette/evaluate.sys.mjs:77:29` |

###### `receiveMessage` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23`)

|      % |  Time | Callee          | Location                                                                           |
| -----: | ----: | --------------- | ---------------------------------------------------------------------------------- |
| 100.0% | 2.13s | `executeScript` | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235656`)

|     % |    Time | Callee                        | Location              |
| ----: | ------: | ----------------------------- | --------------------- |
| 99.2% | 979.9ms | `forEach`                     | `self-hosted:2503:20` |
|  0.5% |   5.3ms | `Baseline script compilation` | `<unknown>`           |
|  0.2% |   2.4ms | `js::RunScript`               | `<unknown>`           |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235751`)

|     % |    Time | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 61.1% | 600.6ms | `f`             | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 38.5% | 378.4ms | `a`             | `./node_modules/d3/dist/d3.min.js:2:231054` |
|  0.3% |   3.3ms | `js::RunScript` | `<unknown>`                                 |

###### `forEach` (`self-hosted:2503:20`)

|     % |    Time | Callee                  | Location                                    |
| ----: | ------: | ----------------------- | ------------------------------------------- |
| 99.8% | 979.9ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |
|  0.2% |   2.4ms | `js::RunScript`         | `<unknown>`                                 |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|     % |    Time | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 22.1% | 180.7ms | `h`             | `./node_modules/d3/dist/d3.min.js:2:233933` |
| 12.2% |  99.2ms | `Cc`            | `./node_modules/d3/dist/d3.min.js:2:101921` |
| 11.9% |  97.2ms | `g`             | `./node_modules/d3/dist/d3.min.js:2:231215` |
|  5.3% |  43.2ms | `0x756eedfc49c` | `<unknown>`                                 |
|  4.1% |  33.2ms | `Minor GC`      | `<unknown>`                                 |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223550`)

|     % |    Time | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 83.2% | 550.0ms | `i`             | `./node_modules/d3/dist/d3.min.js:2:76807`  |
| 11.5% |  75.7ms | `h`             | `./node_modules/d3/dist/d3.min.js:2:223199` |
|  2.6% |  17.1ms | `js::RunScript` | `<unknown>`                                 |
|  1.3% |   8.9ms | `map`           | `self-hosted:125:18`                        |
|  1.0% |   6.3ms | `J`             | `./node_modules/d3/dist/d3.min.js:2:8205`   |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|     % |    Time | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 82.3% | 496.2ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  8.8% |  52.8ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  7.8% |  47.0ms | `$c`            | `./node_modules/d3/dist/d3.min.js:2:102050` |

###### `map` (`self-hosted:125:18`)

|     % |    Time | Callee                 | Location                                    |
| ----: | ------: | ---------------------- | ------------------------------------------- |
| 95.4% | 550.3ms | `iu/i/<`               | `./node_modules/d3/dist/d3.min.js:2:76982`  |
|  2.5% |  14.2ms | `js::RunScript`        | `<unknown>`                                 |
|  1.2% |   6.9ms | `t.contourDensity/d/<` | `./node_modules/d3/dist/d3.min.js:2:223683` |
|  0.4% |   2.3ms | `t.forceLink/h/l<`     | `./node_modules/d3/dist/d3.min.js:2:232471` |
|  0.3% |   2.0ms | `t.contourDensity/d/<` | `./node_modules/d3/dist/d3.min.js:2:223701` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

|     % |    Time | Callee          | Location                        |
| ----: | ------: | --------------- | ------------------------------- |
| 95.0% | 538.5ms | `map`           | `self-hosted:125:18`            |
|  2.4% |  13.4ms | `0x410d548`     | `file:///opt/firefox/libxul.so` |
|  1.5% |   8.7ms | `js::RunScript` | `<unknown>`                     |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|     % |    Time | Callee                   | Location                                   |
| ----: | ------: | ------------------------ | ------------------------------------------ |
| 45.1% | 252.1ms | `forEach`                | `self-hosted:107:22`                       |
|  0.3% |   1.7ms | `Ion script compilation` | `<unknown>`                                |
|  0.2% |   1.0ms | `0x756eee75d1c`          | `<unknown>`                                |
|  0.1% |   0.7ms | `au`                     | `./node_modules/d3/dist/d3.min.js:2:79110` |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

|      % |    Time | Callee   | Location                                   |
| -----: | ------: | -------- | ------------------------------------------ |
| 100.0% | 559.5ms | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113` |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

|      % |    Time | Callee | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% | 559.5ms | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231054`)

|     % |    Time | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 84.4% | 320.5ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  8.5% |  32.4ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  5.9% |  22.4ms | `$c`            | `./node_modules/d3/dist/d3.min.js:2:102050` |
|  1.2% |   4.4ms | `0x756ef027a20` | `<unknown>`                                 |

###### `forEach` (`self-hosted:107:22`)

|     % |   Time | Callee          | Location                                    |
| ----: | -----: | --------------- | ------------------------------------------- |
| 33.5% | 85.2ms | `p`             | `./node_modules/d3/dist/d3.min.js:2:77576`  |
|  0.8% |  2.0ms | `y`             | `./node_modules/d3/dist/d3.min.js:2:223816` |
|  0.8% |  2.0ms | `g`             | `./node_modules/d3/dist/d3.min.js:2:223789` |
|  0.5% |  1.3ms | `0x756eedff43c` | `<unknown>`                                 |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|     % |    Time | Callee          | Location                                   |
| ----: | ------: | --------------- | ------------------------------------------ |
| 67.4% | 151.3ms | `hn/<`          | `./node_modules/d3/dist/d3.min.js:2:18176` |
| 14.1% |  31.7ms | `sn/<`          | `./node_modules/d3/dist/d3.min.js:2:18042` |
| 10.3% |  23.1ms | `zn/<`          | `./node_modules/d3/dist/d3.min.js:2:19664` |
|  6.3% |  14.2ms | `In`            | `./node_modules/d3/dist/d3.min.js:2:20104` |
|  1.3% |   3.0ms | `0x756eedfcc44` | `<unknown>`                                |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|      % |    Time | Callee | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% | 183.0ms | `each` | `./node_modules/d3/dist/d3.min.js:2:25558` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|    % |  Time | Callee          | Location    |
| ---: | ----: | --------------- | ----------- |
| 2.0% | 3.7ms | `0x756eeea3ec8` | `<unknown>` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|     % |   Time | Callee                                        | Location                                    |
| ----: | -----: | --------------------------------------------- | ------------------------------------------- |
| 65.1% | 98.5ms | `Element.setAttribute`                        | `<unknown>`                                 |
| 25.0% | 37.8ms | `a`                                           | `./node_modules/d3/dist/d3.min.js:2:244493` |
|  3.2% |  4.9ms | `globalThis.buildAndRetainDom/chartLayouts/<` | `./workload.mjs:154:19`                     |
|  1.1% |  1.7ms | `js::RunScript`                               | `<unknown>`                                 |
|  1.0% |  1.5ms | `Pt/h/<`                                      | `./node_modules/d3/dist/d3.min.js:2:13444`  |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

|     % |   Time | Callee                           | Location                                   |
| ----: | -----: | -------------------------------- | ------------------------------------------ |
| 71.4% | 75.8ms | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
| 19.6% | 20.8ms | `0x410d548`                      | `file:///opt/firefox/libxul.so`            |
|  5.5% |  5.8ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:201:13`                    |
|  2.5% |  2.7ms | `js::RunScript`                  | `<unknown>`                                |
|  1.0% |  1.1ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:12208`)

|     % |   Time | Callee      | Location                                    |
| ----: | -----: | ----------- | ------------------------------------------- |
| 27.2% | 26.3ms | `append`    | `./node_modules/d3/dist/d3.min.js:2:26726`  |
| 19.0% | 18.4ms | `attr`      | `./node_modules/d3/dist/d3.min.js:2:25709`  |
| 11.8% | 11.4ms | `0x35a2b9c` | `file:///opt/firefox/libxul.so`             |
| 10.4% | 10.1ms | `data`      | `./node_modules/d3/dist/d3.min.js:2:23459`  |
|  9.7% |  9.4ms | `t/n.copy`  | `./node_modules/d3/dist/d3.min.js:2:257447` |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

|     % |   Time | Callee          | Location                                   |
| ----: | -----: | --------------- | ------------------------------------------ |
| 76.2% | 73.0ms | `select`        | `./node_modules/d3/dist/d3.min.js:2:22328` |
| 14.3% | 13.7ms | `Yt`            | `./node_modules/d3/dist/d3.min.js:2:16505` |
|  9.5% |  9.1ms | `0x756eeef24d0` | `<unknown>`                                |

###### `0x756eef543cc` (`<unknown>`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 95.2ms | `0x3f49580` | `file:///opt/firefox/libxul.so` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|     % |   Time | Callee                   | Location                                    |
| ----: | -----: | ------------------------ | ------------------------------------------- |
| 30.5% | 26.0ms | `0x756eefd70f0`          | `<unknown>`                                 |
| 25.2% | 21.5ms | `l`                      | `./node_modules/d3/dist/d3.min.js:2:233696` |
|  6.8% |  5.8ms | `u`                      | `./node_modules/d3/dist/d3.min.js:2:231519` |
|  1.9% |  1.6ms | `0x756eef01948`          | `<unknown>`                                 |
|  1.5% |  1.3ms | `Ion script compilation` | `<unknown>`                                 |

###### `0x756eedfc49c` (`<unknown>`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 71.5ms | `0x3718c54` | `file:///opt/firefox/libxul.so` |

###### `0x756eef62bd0` (`<unknown>`)

|     % |   Time | Callee      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 92.0% | 43.2ms | `0x36c0bc0` | `file:///opt/firefox/libxul.so` |
|  8.0% |  3.7ms | `0x36c0ca0` | `file:///opt/firefox/libxul.so` |

###### `0x756eedf5ec8` (`<unknown>`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 35.3ms | `0x3d4d504` | `file:///opt/firefox/libxul.so` |

###### `0x756eef5dfcc` (`<unknown>`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 31.7ms | `0x3f49580` | `file:///opt/firefox/libxul.so` |

###### `0x756eeeb9448` (`<unknown>`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 26.7ms | `0x3ff536c` | `file:///opt/firefox/libxul.so` |

###### `0x756eefd70f0` (`<unknown>`)

|     % |   Time | Callee      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 47.0% | 12.2ms | `0x3554b2c` | `file:///opt/firefox/libxul.so` |
| 35.7% |  9.3ms | `0x3554b24` | `file:///opt/firefox/libxul.so` |
|  9.3% |  2.4ms | `0x35549fc` | `file:///opt/firefox/libxul.so` |
|  8.0% |  2.1ms | `0x3555138` | `file:///opt/firefox/libxul.so` |

###### `0x756eedfc964` (`<unknown>`)

|     % |   Time | Callee      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 49.5% | 10.4ms | `0x358ef10` | `file:///opt/firefox/libxul.so` |
| 35.6% |  7.5ms | `0x358eefc` | `file:///opt/firefox/libxul.so` |
|  7.8% |  1.6ms | `0x358eebc` | `file:///opt/firefox/libxul.so` |
|  7.1% |  1.5ms | `0x358eee4` | `file:///opt/firefox/libxul.so` |

###### `0x756eedf839c` (`<unknown>`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 17.6ms | `0x3558418` | `file:///opt/firefox/libxul.so` |

###### `fromPacket` (`chrome://remote/content/marionette/message.sys.mjs:187:20`)

|     % |   Time | Callee      | Location                                                    |
| ----: | -----: | ----------- | ----------------------------------------------------------- |
| 89.6% | 14.9ms | `Command`   | `chrome://remote/content/marionette/message.sys.mjs:135:14` |
| 10.4% |  1.7ms | `0x35a2b9c` | `file:///opt/firefox/libxul.so`                             |

###### `fromPacket` (`chrome://remote/content/marionette/message.sys.mjs:49:20`)

|      % |   Time | Callee       | Location                                                    |
| -----: | -----: | ------------ | ----------------------------------------------------------- |
| 100.0% | 16.6ms | `fromPacket` | `chrome://remote/content/marionette/message.sys.mjs:187:20` |

###### `onPacket` (`chrome://remote/content/marionette/server.sys.mjs:243:11`)

|      % |   Time | Callee       | Location                                                   |
| -----: | -----: | ------------ | ---------------------------------------------------------- |
| 100.0% | 16.6ms | `fromPacket` | `chrome://remote/content/marionette/message.sys.mjs:49:20` |

###### `_onJSONObjectReady/<` (`chrome://remote/content/marionette/transport.sys.mjs:489:38`)

|      % |   Time | Callee     | Location                                                   |
| -----: | -----: | ---------- | ---------------------------------------------------------- |
| 100.0% | 16.6ms | `onPacket` | `chrome://remote/content/marionette/server.sys.mjs:243:11` |

###### `pprint` (`chrome://remote/content/shared/Format.sys.mjs:41:23`)

|     % |   Time | Callee                 | Location                                              |
| ----: | -----: | ---------------------- | ----------------------------------------------------- |
| 85.8% | 13.4ms | `pretty`               | `chrome://remote/content/shared/Format.sys.mjs:42:18` |
| 14.2% |  2.2ms | `Array.prototype.join` | `<unknown>`                                           |

###### `0x756eedf5388` (`<unknown>`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 15.0ms | `0x359ce18` | `file:///opt/firefox/libxul.so` |

###### `Command` (`chrome://remote/content/marionette/message.sys.mjs:135:14`)

|     % |   Time | Callee          | Location                                                         |
| ----: | -----: | --------------- | ---------------------------------------------------------------- |
| 92.0% | 13.7ms | `assert.object` | `chrome://remote/content/shared/webdriver/Assert.sys.mjs:447:26` |
|  8.0% |  1.2ms | `0x35a2b9c`     | `file:///opt/firefox/libxul.so`                                  |

###### `0x1ef5d910674c` (`<unknown>`)

|     % |   Time | Callee      | Location                        |
| ----: | -----: | ----------- | ------------------------------- |
| 81.5% | 12.0ms | `0x38196a0` | `file:///opt/firefox/libxul.so` |
| 11.7% |  1.7ms | `0x3819630` | `file:///opt/firefox/libxul.so` |
|  6.8% |  1.0ms | `0x3819608` | `file:///opt/firefox/libxul.so` |

###### `(anonymous)` (`resource://gre/modules/extensionProcessScriptLoader.js`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 14.3ms | `0x410d548` | `file:///opt/firefox/libxul.so` |

###### `0x756eef9e100` (`<unknown>`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 14.2ms | `0x3f49580` | `file:///opt/firefox/libxul.so` |

###### `assert.object` (`chrome://remote/content/shared/webdriver/Assert.sys.mjs:447:26`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 13.7ms | `0x35a2b9c` | `file:///opt/firefox/libxul.so` |

###### `0x1ef5d9402864` (`<unknown>`)

|      % |   Time | Callee      | Location                        |
| -----: | -----: | ----------- | ------------------------------- |
| 100.0% | 13.4ms | `0x3b3bb04` | `file:///opt/firefox/libxul.so` |

###### `prettyObject` (`chrome://remote/content/shared/Format.sys.mjs:81:24`)

|      % |   Time | Callee           | Location    |
| -----: | -----: | ---------------- | ----------- |
| 100.0% | 13.4ms | `JSON.stringify` | `<unknown>` |

###### `pretty` (`chrome://remote/content/shared/Format.sys.mjs:42:18`)

|      % |   Time | Callee         | Location                                              |
| -----: | -----: | -------------- | ----------------------------------------------------- |
| 100.0% | 13.4ms | `prettyObject` | `chrome://remote/content/shared/Format.sys.mjs:81:24` |

###### `#timerCallback` (`resource://gre/modules/DeferredTask.sys.mjs:366:17`)

|     % |  Time | Callee             | Location                                             |
| ----: | ----: | ------------------ | ---------------------------------------------------- |
| 62.5% | 8.3ms | `js::RunScript`    | `<unknown>`                                          |
| 28.1% | 3.7ms | `#timerCallback/<` | `resource://gre/modules/DeferredTask.sys.mjs:379:14` |
|  9.4% | 1.3ms | `0x1ef5d9106ce8`   | `<unknown>`                                          |

###### `#startTimer/callback/<` (`resource://gre/modules/DeferredTask.sys.mjs:221:33`)

|     % |   Time | Callee           | Location                                             |
| ----: | -----: | ---------------- | ---------------------------------------------------- |
| 90.6% | 12.0ms | `#timerCallback` | `resource://gre/modules/DeferredTask.sys.mjs:366:17` |
|  9.4% |  1.3ms | `js::RunScript`  | `<unknown>`                                          |

###### `0x756eef7d724` (`<unknown>`)

|     % |  Time | Callee      | Location                        |
| ----: | ----: | ----------- | ------------------------------- |
| 74.5% | 9.2ms | `0x361dd70` | `file:///opt/firefox/libxul.so` |
| 13.2% | 1.6ms | `0x361da58` | `file:///opt/firefox/libxul.so` |
| 12.2% | 1.5ms | `0x361e128` | `file:///opt/firefox/libxul.so` |

###### `#runTask` (`resource://gre/modules/DeferredTask.sys.mjs:407:17`)

|      % |   Time | Callee          | Location    |
| -----: | -----: | --------------- | ----------- |
| 100.0% | 12.0ms | `js::RunScript` | `<unknown>` |

### Hottest call stacks

Call stacks with the most time spent in their leaf frame.

Common call stack: `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)

|     % |    Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 10.4% | 256.8ms | `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                       |
|  6.5% | 160.3ms | `h` (`./node_modules/d3/dist/d3.min.js:2:233933`) ← `Fc.visit` (2:105681) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                             |
|  6.0% | 148.6ms | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                              |
|  5.6% | 138.7ms | `forEach` (`self-hosted:107:22`) ← `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                    |
|  3.8% |  94.0ms | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                              |
|  3.3% |  82.7ms | `g` (`./node_modules/d3/dist/d3.min.js:2:231215`) ← `Fc.visit` (2:105681) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                             |
|  2.5% |  61.4ms | `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`) ← `Fc.visit` (2:105681) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                            |
|  1.7% |  42.5ms | `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3689b10` (`file:///opt/firefox/libxul.so`) ← `PollWrapper` ← `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`) ← `0x57004` ← `0x368479c` (`file:///opt/firefox/libxul.so`) ← `0x3687120` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.3% |  33.4ms | `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`) ← `Fc.visit` (2:105681) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                            |
|  1.1% |  27.7ms | `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                    |
|  1.1% |  27.4ms | `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3689b10` (`file:///opt/firefox/libxul.so`) ← `PollWrapper` ← `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`) ← `0x57004` ← `0x368479c` (`file:///opt/firefox/libxul.so`) ← `0x3687120` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  0.9% |  23.1ms | `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`) ← `p` (2:1697) ← `d/<` (2:1144) ← `h` (2:223199) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                 |
|  0.9% |  22.0ms | `0x9d208` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3ff5794` (`file:///opt/firefox/libxul.so`) ← `0x3ff536c` ← `0x756eeeb9448` ← `[TypedArray].prototype.slice` ← `d/<` (`./node_modules/d3/dist/d3.min.js:2:1144`) ← `h` (2:223199) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)        |
|  0.9% |  22.0ms | `0x756eedff3b4` ← `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                            |
|  0.9% |  21.4ms | `0x756eedff448` ← `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                            |
|  0.9% |  21.2ms | `0x756eedff47c` ← `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103087`) ← `$c` (2:102050) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                         |
|  0.8% |  20.4ms | `forEach` (`self-hosted:107:22`) ← `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) |
|  0.8% |  20.3ms | `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`) ← `Fc.addAll` (2:103087) ← `$c` (2:102050) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                         |
|  0.8% |  19.5ms | `l` (`./node_modules/d3/dist/d3.min.js:2:233696`) ← `Fc.visitAfter` (2:106049) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                        |
|  0.7% |  18.3ms | `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                         |

## Sampling

### Hottest functions

#### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function        | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 74.3% |   9,073 | `0xe1c40`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
| 11.9% |   1,454 | `0x9d200`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  4.7% |     572 | `0xe7c28`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  3.5% |     424 | `0x762c294`     | `file:///opt/firefox/libxul.so`             |
|  0.8% |      93 | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  0.6% |      78 | `iu/o/<`        | `./node_modules/d3/dist/d3.min.js:2:77113`  |
|  0.4% |      50 | `h`             | `./node_modules/d3/dist/d3.min.js:2:233933` |
|  0.3% |      42 | `forEach`       | `self-hosted:107:22`                        |
|  0.3% |      35 | `g`             | `./node_modules/d3/dist/d3.min.js:2:231215` |
|  0.2% |      21 | `0x9d208`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  0.2% |      21 | `Cc`            | `./node_modules/d3/dist/d3.min.js:2:101921` |
|  0.1% |      10 | `kc`            | `./node_modules/d3/dist/d3.min.js:2:101394` |
|  0.1% |       9 | `0xe7c24`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  0.1% |       9 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  0.1% |       9 | `y/<`           | `./node_modules/d3/dist/d3.min.js:2:2114`   |
|  0.1% |       8 | `0xe7f4c`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
|  0.1% |       7 | `0x9d1f0`       | `file:///lib/aarch64-linux-gnu/libc.so.6`   |
| <0.1% |       5 | `p`             | `./node_modules/d3/dist/d3.min.js:2:77576`  |
| <0.1% |       4 | `0x39ab9cc`     | `file:///opt/firefox/libxul.so`             |
| <0.1% |       4 | `0x3739aa0`     | `file:///opt/firefox/libxul.so`             |

##### Categories

Categories accounting for at least 1.0% of self samples.

###### Native

|     % | Samples | Function    | Location                                  |
| ----: | ------: | ----------- | ----------------------------------------- |
| 74.3% |   9,073 | `0xe1c40`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| 11.9% |   1,454 | `0x9d200`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  4.7% |     572 | `0xe7c28`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  3.5% |     424 | `0x762c294` | `file:///opt/firefox/libxul.so`           |
|  0.2% |      21 | `0x9d208`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       9 | `0xe7c24`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       8 | `0xe7f4c`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       7 | `0x9d1f0`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       4 | `0x39ab9cc` | `file:///opt/firefox/libxul.so`           |
| <0.1% |       4 | `0x3739aa0` | `file:///opt/firefox/libxul.so`           |
| <0.1% |       3 | `0x362002c` | `file:///opt/firefox/libxul.so`           |
| <0.1% |       3 | `0x353e764` | `file:///opt/firefox/libxul.so`           |
| <0.1% |       3 | `0x9e654`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       2 | `0x3324578` | `file:///opt/firefox/libxul.so`           |
| <0.1% |       2 | `0x9e674`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       2 | `0x35d82ac` | `file:///opt/firefox/libxul.so`           |
| <0.1% |       2 | `0x7d840`   | `file:///opt/firefox/firefox-bin`         |
| <0.1% |       2 | `0x35d90b8` | `file:///opt/firefox/libxul.so`           |
| <0.1% |       2 | `0x55588`   | `file:///opt/firefox/firefox-bin`         |
| <0.1% |       2 | `0x38999a0` | `file:///opt/firefox/libxul.so`           |

###### Third-party

|     % | Samples | Function        | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
|  0.8% |      93 | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  0.6% |      78 | `iu/o/<`        | `./node_modules/d3/dist/d3.min.js:2:77113`  |
|  0.4% |      50 | `h`             | `./node_modules/d3/dist/d3.min.js:2:233933` |
|  0.3% |      35 | `g`             | `./node_modules/d3/dist/d3.min.js:2:231215` |
|  0.2% |      21 | `Cc`            | `./node_modules/d3/dist/d3.min.js:2:101921` |
|  0.1% |      10 | `kc`            | `./node_modules/d3/dist/d3.min.js:2:101394` |
|  0.1% |       9 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  0.1% |       9 | `y/<`           | `./node_modules/d3/dist/d3.min.js:2:2114`   |
| <0.1% |       5 | `p`             | `./node_modules/d3/dist/d3.min.js:2:77576`  |
| <0.1% |       3 | `l`             | `./node_modules/d3/dist/d3.min.js:2:233696` |
| <0.1% |       3 | `Jh`            | `./node_modules/d3/dist/d3.min.js:2:131218` |
| <0.1% |       2 | `select`        | `./node_modules/d3/dist/d3.min.js:2:22328`  |
| <0.1% |       2 | `J`             | `./node_modules/d3/dist/d3.min.js:2:8205`   |
| <0.1% |       2 | `u`             | `./node_modules/d3/dist/d3.min.js:2:231519` |
| <0.1% |       1 | `f`             | `./node_modules/d3/dist/d3.min.js:2:233501` |
| <0.1% |       1 | `Fc.addAll`     | `./node_modules/d3/dist/d3.min.js:2:103087` |
| <0.1% |       1 | `Ic`            | `./node_modules/d3/dist/d3.min.js:2:102458` |
| <0.1% |       1 | `hn/<`          | `./node_modules/d3/dist/d3.min.js:2:18176`  |
| <0.1% |       1 | `each`          | `./node_modules/d3/dist/d3.min.js:2:25558`  |
| <0.1% |       1 | `_legalize`     | `./node_modules/d3/dist/d3.min.js:2:85279`  |

##### Lines

Lines with the largest contribution to each function's self samples.

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      93 | `./node_modules/d3/dist/d3.min.js:2` |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      78 | `./node_modules/d3/dist/d3.min.js:2` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      50 | `./node_modules/d3/dist/d3.min.js:2` |

###### `forEach` (`self-hosted:107:22`)

|      % | Samples | Location          |
| -----: | ------: | ----------------- |
| 100.0% |      42 | `self-hosted:107` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      35 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      21 | `./node_modules/d3/dist/d3.min.js:2` |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      10 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       9 | `./node_modules/d3/dist/d3.min.js:2` |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       9 | `./node_modules/d3/dist/d3.min.js:2` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       5 | `./node_modules/d3/dist/d3.min.js:2` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:233696`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       3 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       3 | `./node_modules/d3/dist/d3.min.js:2` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       2 | `./node_modules/d3/dist/d3.min.js:2` |

###### `J` (`./node_modules/d3/dist/d3.min.js:2:8205`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       2 | `./node_modules/d3/dist/d3.min.js:2` |

###### `u` (`./node_modules/d3/dist/d3.min.js:2:231519`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       2 | `./node_modules/d3/dist/d3.min.js:2` |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103087`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Ic` (`./node_modules/d3/dist/d3.min.js:2:102458`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `_legalize` (`./node_modules/d3/dist/d3.min.js:2:85279`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `./node_modules/d3/dist/d3.min.js:2` |

##### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

###### `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |   9,073 | `0x3689b10` | `file:///opt/firefox/libxul.so` |

###### `0x9d200` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller      | Location                               |
| ----: | ------: | ----------- | -------------------------------------- |
| 99.9% |   1,453 | `0x3a848`   | `file:///opt/firefox/libmozsandbox.so` |
|  0.1% |       1 | `0x440304c` | `file:///opt/firefox/libxul.so`        |

###### `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller      | Location                          |
| ----: | ------: | ----------- | --------------------------------- |
| 96.3% |     551 | `0x7a834`   | `file:///opt/firefox/firefox-bin` |
|  1.0% |       6 | `0x10a744`  | `file:///opt/firefox/firefox-bin` |
|  0.9% |       5 | `0x10a574`  | `file:///opt/firefox/firefox-bin` |
|  0.3% |       2 | `0x3682a30` | `file:///opt/firefox/libxul.so`   |
|  0.2% |       1 | `0x8049898` | `file:///opt/firefox/libxul.so`   |

###### `0x762c294` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |     424 | `0x8011788` | `file:///opt/firefox/libxul.so` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|     % | Samples | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 59.1% |      55 | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 40.9% |      38 | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |      78 | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|      % | Samples | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% |      50 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `forEach` (`self-hosted:107:22`)

|     % | Samples | Caller   | Location                                    |
| ----: | ------: | -------- | ------------------------------------------- |
| 92.9% |      39 | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113`  |
|  4.8% |       2 | `y`      | `./node_modules/d3/dist/d3.min.js:2:223816` |
|  2.4% |       1 | `u`      | `./node_modules/d3/dist/d3.min.js:2:78514`  |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

|      % | Samples | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% |      35 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `0x9d208` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller      | Location                          |
| ----: | ------: | ----------- | --------------------------------- |
| 23.8% |       5 | `0x7df30`   | `file:///opt/firefox/firefox-bin` |
| 23.8% |       5 | `0x3ff5794` | `file:///opt/firefox/libxul.so`   |
| 19.0% |       4 | `0x440304c` | `file:///opt/firefox/libxul.so`   |
|  9.5% |       2 | `0x6e144`   | `file:///opt/firefox/firefox-bin` |
|  9.5% |       2 | `0x851c1ec` | `file:///opt/firefox/libxul.so`   |

###### `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`)

|     % | Samples | Caller          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 95.2% |      20 | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  4.8% |       1 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`)

|      % | Samples | Caller      | Location                                    |
| -----: | ------: | ----------- | ------------------------------------------- |
| 100.0% |      10 | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103087` |

###### `0xe7c24` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller     | Location                          |
| ----: | ------: | ---------- | --------------------------------- |
| 55.6% |       5 | `0x10a574` | `file:///opt/firefox/firefox-bin` |
| 33.3% |       3 | `0x10a744` | `file:///opt/firefox/firefox-bin` |
| 11.1% |       1 | `0x3dc18`  | `file:///opt/firefox/firefox-bin` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|     % | Samples | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 77.8% |       7 | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 22.2% |       2 | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

|     % | Samples | Caller | Location                                  |
| ----: | ------: | ------ | ----------------------------------------- |
| 55.6% |       5 | `g`    | `./node_modules/d3/dist/d3.min.js:2:1758` |
| 44.4% |       4 | `p`    | `./node_modules/d3/dist/d3.min.js:2:1697` |

###### `0xe7f4c` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller    | Location                          |
| -----: | ------: | --------- | --------------------------------- |
| 100.0% |       8 | `0x9fb2c` | `file:///opt/firefox/firefox-bin` |

###### `0x9d1f0` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller      | Location                          |
| ----: | ------: | ----------- | --------------------------------- |
| 42.9% |       3 | `0x6e144`   | `file:///opt/firefox/firefox-bin` |
| 42.9% |       3 | `0x3554b24` | `file:///opt/firefox/libxul.so`   |
| 14.3% |       1 | `0x7df30`   | `file:///opt/firefox/firefox-bin` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

|      % | Samples | Caller    | Location             |
| -----: | ------: | --------- | -------------------- |
| 100.0% |       5 | `forEach` | `self-hosted:107:22` |

###### `0x39ab9cc` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |       4 | `0x3994178` | `file:///opt/firefox/libxul.so` |

###### `0x3739aa0` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |       4 | `0x36c72ac` | `file:///opt/firefox/libxul.so` |

###### `0x362002c` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 66.7% |       2 | `0x361fea4` | `file:///opt/firefox/libxul.so` |
| 33.3% |       1 | `0x35550e8` | `file:///opt/firefox/libxul.so` |

###### `0x353e764` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 66.7% |       2 | `0x3543f68` | `file:///opt/firefox/libxul.so` |
| 33.3% |       1 | `0x3543d54` | `file:///opt/firefox/libxul.so` |

###### `0x9e654` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |       3 | `0x3a0b6fc` | `file:///opt/firefox/libxul.so` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:233696`)

|      % | Samples | Caller          | Location                                    |
| -----: | ------: | --------------- | ------------------------------------------- |
| 100.0% |       3 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |       3 | `point` | `./node_modules/d3/dist/d3.min.js:2:131542` |

###### `0x3324578` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 50.0% |       1 | `0x3531170` | `file:///opt/firefox/libxul.so` |
| 50.0% |       1 | `0x334dcbc` | `file:///opt/firefox/libxul.so` |

###### `0x9e674` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller    | Location                          |
| -----: | ------: | --------- | --------------------------------- |
| 100.0% |       2 | `0x3dd9c` | `file:///opt/firefox/firefox-bin` |

###### `0x35d82ac` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |       2 | `0x35d8454` | `file:///opt/firefox/libxul.so` |

###### `0x7d840` (`file:///opt/firefox/firefox-bin`)

|      % | Samples | Caller    | Location                          |
| -----: | ------: | --------- | --------------------------------- |
| 100.0% |       2 | `0x7d2f0` | `file:///opt/firefox/firefox-bin` |

###### `0x35d90b8` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |       2 | `0x3de9738` | `file:///opt/firefox/libxul.so` |

###### `0x55588` (`file:///opt/firefox/firefox-bin`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |       2 | `0x38a1bb8` | `file:///opt/firefox/libxul.so` |

###### `0x38999a0` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |       2 | `0x38a1000` | `file:///opt/firefox/libxul.so` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|      % | Samples | Caller   | Location                                   |
| -----: | ------: | -------- | ------------------------------------------ |
| 100.0% |       2 | `append` | `./node_modules/d3/dist/d3.min.js:2:26726` |

###### `J` (`./node_modules/d3/dist/d3.min.js:2:8205`)

|     % | Samples | Caller            | Location                        |
| ----: | ------: | ----------------- | ------------------------------- |
| 50.0% |       1 | `0x35af834`       | `file:///opt/firefox/libxul.so` |
| 50.0% |       1 | `chartBreakdowns` | `./workload.mjs:39:27`          |

###### `u` (`./node_modules/d3/dist/d3.min.js:2:231519`)

|      % | Samples | Caller          | Location                                    |
| -----: | ------: | --------------- | ------------------------------------------- |
| 100.0% |       2 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|      % | Samples | Caller                  | Location                                    |
| -----: | ------: | ----------------------- | ------------------------------------------- |
| 100.0% |       1 | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |

###### `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103087`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       1 | `$c`   | `./node_modules/d3/dist/d3.min.js:2:102050` |

###### `Ic` (`./node_modules/d3/dist/d3.min.js:2:102458`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       1 | `kc`   | `./node_modules/d3/dist/d3.min.js:2:101394` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |       1 | `each` | `./node_modules/d3/dist/d3.min.js:2:25558` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|      % | Samples | Caller   | Location                                   |
| -----: | ------: | -------- | ------------------------------------------ |
| 100.0% |       1 | `remove` | `./node_modules/d3/dist/d3.min.js:2:27077` |

###### `_legalize` (`./node_modules/d3/dist/d3.min.js:2:85279`)

|      % | Samples | Caller   | Location                                   |
| -----: | ------: | -------- | ------------------------------------------ |
| 100.0% |       1 | `update` | `./node_modules/d3/dist/d3.min.js:2:82523` |

#### Total samples

Functions with the most samples collected within the function and its callees.

##### Categories

Categories accounting for at least 1.0% of self samples.

###### Native

|     % | Samples | Function               | Location                                         |
| ----: | ------: | ---------------------- | ------------------------------------------------ |
| 88.1% |  10,753 | `0x27744`              | `file:///lib/aarch64-linux-gnu/libc.so.6`        |
| 88.1% |  10,753 | `0x27818`              | `file:///lib/aarch64-linux-gnu/libc.so.6`        |
| 88.1% |  10,753 | `0xbe998`              | `file:///opt/firefox/firefox-bin`                |
| 88.0% |  10,743 | `0x48b1654`            | `file:///opt/firefox/libxul.so`                  |
| 88.0% |  10,742 | `0x48ad430`            | `file:///opt/firefox/libxul.so`                  |
| 88.0% |  10,742 | `0x48ad2bc`            | `file:///opt/firefox/libxul.so`                  |
| 87.3% |  10,657 | `XRE_InitChildProcess` | `<unknown>`                                      |
| 86.2% |  10,526 | `PollWrapper`          | `<unknown>`                                      |
| 82.7% |  10,099 | `0x368574c`            | `file:///opt/firefox/libxul.so`                  |
| 75.4% |   9,203 | `0xb356c`              | `file:///opt/firefox/firefox-bin`                |
| 75.3% |   9,193 | `0x4ca27c4`            | `file:///opt/firefox/libxul.so`                  |
| 75.3% |   9,192 | `0x4479404`            | `file:///opt/firefox/libxul.so`                  |
| 74.3% |   9,074 | `0x56ed0`              | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |
| 74.3% |   9,074 | `0x57004`              | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |
| 74.3% |   9,074 | `0x368479c`            | `file:///opt/firefox/libxul.so`                  |
| 74.3% |   9,074 | `0x3687120`            | `file:///opt/firefox/libxul.so`                  |
| 74.3% |   9,073 | `0xe1c40`              | `file:///lib/aarch64-linux-gnu/libc.so.6`        |
| 74.3% |   9,073 | `0x3689b10`            | `file:///opt/firefox/libxul.so`                  |
| 13.6% |   1,662 | `0x368623c`            | `file:///opt/firefox/libxul.so`                  |
| 13.6% |   1,661 | `0x3ae1854`            | `file:///opt/firefox/libxul.so`                  |

###### Third-party

|    % | Samples | Function                | Location                                    |
| ---: | ------: | ----------------------- | ------------------------------------------- |
| 2.3% |     282 | `h`                     | `./node_modules/d3/dist/d3.min.js:2:235656` |
| 2.3% |     281 | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |
| 1.9% |     236 | `Fc.visit`              | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 1.4% |     170 | `d`                     | `./node_modules/d3/dist/d3.min.js:2:223550` |
| 1.4% |     169 | `f`                     | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 1.2% |     145 | `i`                     | `./node_modules/d3/dist/d3.min.js:2:76807`  |
| 1.2% |     143 | `iu/o/<`                | `./node_modules/d3/dist/d3.min.js:2:77113`  |
| 1.2% |     143 | `o`                     | `./node_modules/d3/dist/d3.min.js:2:77004`  |
| 1.2% |     143 | `iu/i/<`                | `./node_modules/d3/dist/d3.min.js:2:76982`  |
| 0.9% |     112 | `a`                     | `./node_modules/d3/dist/d3.min.js:2:231054` |
| 0.5% |      62 | `each`                  | `./node_modules/d3/dist/d3.min.js:2:25558`  |
| 0.4% |      53 | `attr`                  | `./node_modules/d3/dist/d3.min.js:2:25709`  |
| 0.4% |      51 | `h`                     | `./node_modules/d3/dist/d3.min.js:2:233933` |
| 0.4% |      43 | `hn/<`                  | `./node_modules/d3/dist/d3.min.js:2:18176`  |
| 0.3% |      35 | `g`                     | `./node_modules/d3/dist/d3.min.js:2:231215` |
| 0.2% |      29 | `call`                  | `./node_modules/d3/dist/d3.min.js:2:25192`  |
| 0.2% |      26 | `h`                     | `./node_modules/d3/dist/d3.min.js:2:12208`  |
| 0.2% |      25 | `append`                | `./node_modules/d3/dist/d3.min.js:2:26726`  |
| 0.2% |      23 | `Fc.visitAfter`         | `./node_modules/d3/dist/d3.min.js:2:106049` |
| 0.2% |      23 | `select`                | `./node_modules/d3/dist/d3.min.js:2:22328`  |

##### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller    | Location                                  |
| -----: | ------: | --------- | ----------------------------------------- |
| 100.0% |  10,753 | `0x27818` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x27818` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller    | Location                          |
| -----: | ------: | --------- | --------------------------------- |
| 100.0% |  10,753 | `0xbe998` | `file:///opt/firefox/firefox-bin` |

###### `0x48b1654` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  10,742 | `0x48ad430` | `file:///opt/firefox/libxul.so` |
|  85.6% |   9,193 | `0x4ca27c4` | `file:///opt/firefox/libxul.so` |

###### `0x48ad430` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  10,742 | `0x48ad2bc` | `file:///opt/firefox/libxul.so` |

###### `0x48ad2bc` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 85.6% |   9,192 | `0x4479404` | `file:///opt/firefox/libxul.so` |
| 14.4% |   1,550 | `0x4e126d8` | `file:///opt/firefox/libxul.so` |

###### `XRE_InitChildProcess` (`<unknown>`)

|     % | Samples | Caller    | Location                          |
| ----: | ------: | --------- | --------------------------------- |
| 86.4% |   9,203 | `0xb356c` | `file:///opt/firefox/firefox-bin` |

###### `PollWrapper` (`<unknown>`)

|     % | Samples | Caller                 | Location                                         |
| ----: | ------: | ---------------------- | ------------------------------------------------ |
| 86.2% |   9,073 | `0x56ed0`              | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |
| 13.8% |   1,453 | `XRE_InitChildProcess` | `<unknown>`                                      |

###### `0x368574c` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  10,099 | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0xb356c` (`file:///opt/firefox/firefox-bin`)

|      % | Samples | Caller    | Location                                  |
| -----: | ------: | --------- | ----------------------------------------- |
| 100.0% |   9,203 | `0x27744` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x4ca27c4` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |   9,193 | `XRE_InitChildProcess` | `<unknown>` |

###### `0x4479404` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |   9,192 | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`)

|      % | Samples | Caller    | Location                                         |
| -----: | ------: | --------- | ------------------------------------------------ |
| 100.0% |   9,074 | `0x57004` | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |

###### `0x57004` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |   9,074 | `0x368479c` | `file:///opt/firefox/libxul.so` |

###### `0x368479c` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |   9,074 | `0x3687120` | `file:///opt/firefox/libxul.so` |

###### `0x3687120` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |   9,074 | `0x368574c` | `file:///opt/firefox/libxul.so` |

###### `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |   9,073 | `0x3689b10` | `file:///opt/firefox/libxul.so` |

###### `0x3689b10` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |   9,073 | `PollWrapper` | `<unknown>` |

###### `0x368623c` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Caller      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 61.7% |   1,025 | `0x368574c` | `file:///opt/firefox/libxul.so` |
| 38.3% |     637 | `0x36856a8` | `file:///opt/firefox/libxul.so` |

###### `0x3ae1854` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Caller                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 35.4% |     588 | `Task PWindowGlobal::Msg_RawMessage`   | `<unknown>` |
| 33.7% |     559 | `Task LazyPurge`                       | `<unknown>` |
| 25.5% |     424 | `Task PFOGTransport::Msg_FlushFOGData` | `<unknown>` |
|  1.3% |      21 | `Task CCGCScheduler::EnsureGCRunner`   | `<unknown>` |
|  0.8% |      13 | `Task nsThreadSyncDispatch`            | `<unknown>` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235656`)

|     % | Samples | Caller          | Location                        |
| ----: | ------: | --------------- | ------------------------------- |
| 90.1% |     254 | `chartLayouts`  | `./workload.mjs:116:24`         |
|  7.8% |      22 | `0x35a9f6c`     | `file:///opt/firefox/libxul.so` |
|  2.1% |       6 | `js::RunScript` | `<unknown>`                     |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235751`)

|     % | Samples | Caller          | Location              |
| ----: | ------: | --------------- | --------------------- |
| 99.6% |     280 | `forEach`       | `self-hosted:2503:20` |
|  0.4% |       1 | `js::RunScript` | `<unknown>`           |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|     % | Samples | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 60.2% |     142 | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 39.8% |      94 | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223550`)

|     % | Samples | Caller          | Location                |
| ----: | ------: | --------------- | ----------------------- |
| 97.1% |     165 | `chartLayouts`  | `./workload.mjs:116:24` |
|  2.9% |       5 | `js::RunScript` | `<unknown>`             |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|     % | Samples | Caller                  | Location                                    |
| ----: | ------: | ----------------------- | ------------------------------------------- |
| 99.4% |     168 | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |
|  0.6% |       1 | `js::RunScript`         | `<unknown>`                                 |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

|     % | Samples | Caller          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 96.6% |     140 | `d`             | `./node_modules/d3/dist/d3.min.js:2:223550` |
|  3.4% |       5 | `js::RunScript` | `<unknown>`                                 |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |     143 | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

|      % | Samples | Caller   | Location                                   |
| -----: | ------: | -------- | ------------------------------------------ |
| 100.0% |     143 | `iu/i/<` | `./node_modules/d3/dist/d3.min.js:2:76982` |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

|     % | Samples | Caller          | Location             |
| ----: | ------: | --------------- | -------------------- |
| 95.8% |     137 | `map`           | `self-hosted:125:18` |
|  4.2% |       6 | `js::RunScript` | `<unknown>`          |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231054`)

|     % | Samples | Caller                  | Location                                    |
| ----: | ------: | ----------------------- | ------------------------------------------- |
| 99.1% |     111 | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |
|  0.9% |       1 | `js::RunScript`         | `<unknown>`                                 |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|     % | Samples | Caller   | Location                                   |
| ----: | ------: | -------- | ------------------------------------------ |
| 85.5% |      53 | `attr`   | `./node_modules/d3/dist/d3.min.js:2:25709` |
|  9.7% |       6 | `remove` | `./node_modules/d3/dist/d3.min.js:2:27077` |
|  4.8% |       3 | `text`   | `./node_modules/d3/dist/d3.min.js:2:26408` |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|     % | Samples | Caller                         | Location                                   |
| ----: | ------: | ------------------------------ | ------------------------------------------ |
| 58.5% |      31 | `chartLayouts`                 | `./workload.mjs:116:24`                    |
| 17.0% |       9 | `h`                            | `./node_modules/d3/dist/d3.min.js:2:12208` |
|  7.5% |       4 | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32`                      |
|  5.7% |       3 | `0x35af834`                    | `file:///opt/firefox/libxul.so`            |
|  5.7% |       3 | `chartBreakdowns`              | `./workload.mjs:39:27`                     |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|      % | Samples | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% |      51 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |      43 | `each` | `./node_modules/d3/dist/d3.min.js:2:25558` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

|      % | Samples | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% |      35 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

|     % | Samples | Caller                         | Location               |
| ----: | ------: | ------------------------------ | ---------------------- |
| 82.8% |      24 | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32`  |
| 17.2% |       5 | `chartBreakdowns`              | `./workload.mjs:39:27` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:12208`)

|     % | Samples | Caller          | Location                                   |
| ----: | ------: | --------------- | ------------------------------------------ |
| 92.3% |      24 | `call`          | `./node_modules/d3/dist/d3.min.js:2:25192` |
|  7.7% |       2 | `js::RunScript` | `<unknown>`                                |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

|     % | Samples | Caller                           | Location                                   |
| ----: | ------: | -------------------------------- | ------------------------------------------ |
| 32.0% |       8 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:185:13`                    |
| 28.0% |       7 | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
| 16.0% |       4 | `join`                           | `./node_modules/d3/dist/d3.min.js:2:24162` |
|  8.0% |       2 | `chartBreakdowns`                | `./workload.mjs:39:27`                     |
|  8.0% |       2 | `globalThis.buildAndRetainDom`   | `./workload.mjs:1:32`                      |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|     % | Samples | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 65.2% |      15 | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 34.8% |       8 | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|     % | Samples | Caller   | Location                                   |
| ----: | ------: | -------- | ------------------------------------------ |
| 95.7% |      22 | `append` | `./node_modules/d3/dist/d3.min.js:2:26726` |
|  4.3% |       1 | `insert` | `./node_modules/d3/dist/d3.min.js:2:26864` |

##### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Callee    | Location                          |
| ----: | ------: | --------- | --------------------------------- |
| 85.6% |   9,203 | `0xb356c` | `file:///opt/firefox/firefox-bin` |
| 14.4% |   1,550 | `0xb36a0` | `file:///opt/firefox/firefox-bin` |

###### `0x27818` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee    | Location                                  |
| -----: | ------: | --------- | ----------------------------------------- |
| 100.0% |  10,753 | `0x27744` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0xbe998` (`file:///opt/firefox/firefox-bin`)

|      % | Samples | Callee    | Location                                  |
| -----: | ------: | --------- | ----------------------------------------- |
| 100.0% |  10,753 | `0x27818` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x48b1654` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Callee      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 94.0% |  10,099 | `0x368574c` | `file:///opt/firefox/libxul.so` |
| 85.6% |   9,192 | `0x4479404` | `file:///opt/firefox/libxul.so` |
|  6.0% |     643 | `0x36856a8` | `file:///opt/firefox/libxul.so` |
| <0.1% |       1 | `0x44793e8` | `file:///opt/firefox/libxul.so` |

###### `0x48ad430` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  10,742 | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x48ad2bc` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |  10,742 | `0x48ad430` | `file:///opt/firefox/libxul.so` |

###### `XRE_InitChildProcess` (`<unknown>`)

|     % | Samples | Callee                               | Location                        |
| ----: | ------: | ------------------------------------ | ------------------------------- |
| 86.3% |   9,193 | `0x4ca27c4`                          | `file:///opt/firefox/libxul.so` |
| 13.6% |   1,453 | `PollWrapper`                        | `<unknown>`                     |
|  0.1% |       8 | `0x4ca2774`                          | `file:///opt/firefox/libxul.so` |
| <0.1% |       2 | `0x4ca21b4`                          | `file:///opt/firefox/libxul.so` |
| <0.1% |       1 | `Task PWindowGlobal::Msg_RawMessage` | `<unknown>`                     |

###### `PollWrapper` (`<unknown>`)

|     % | Samples | Callee      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 86.2% |   9,073 | `0x3689b10` | `file:///opt/firefox/libxul.so` |
| 13.8% |   1,453 | `0x800`     | `linux-vdso.so.1`               |

###### `0x368574c` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Callee      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 89.9% |   9,074 | `0x3687120` | `file:///opt/firefox/libxul.so` |
| 10.1% |   1,025 | `0x368623c` | `file:///opt/firefox/libxul.so` |

###### `0xb356c` (`file:///opt/firefox/firefox-bin`)

|      % | Samples | Callee                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |   9,203 | `XRE_InitChildProcess` | `<unknown>` |

###### `0x4ca27c4` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |   9,193 | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x4479404` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |   9,192 | `0x48ad2bc` | `file:///opt/firefox/libxul.so` |

###### `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`)

|      % | Samples | Callee        | Location                        |
| -----: | ------: | ------------- | ------------------------------- |
| 100.0% |   9,073 | `PollWrapper` | `<unknown>`                     |
|  <0.1% |       1 | `0x3689c4c`   | `file:///opt/firefox/libxul.so` |

###### `0x57004` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`)

|      % | Samples | Callee    | Location                                         |
| -----: | ------: | --------- | ------------------------------------------------ |
| 100.0% |   9,074 | `0x56ed0` | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |

###### `0x368479c` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee    | Location                                         |
| -----: | ------: | --------- | ------------------------------------------------ |
| 100.0% |   9,074 | `0x57004` | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |

###### `0x3687120` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee      | Location                        |
| -----: | ------: | ----------- | ------------------------------- |
| 100.0% |   9,074 | `0x368479c` | `file:///opt/firefox/libxul.so` |

###### `0x3689b10` (`file:///opt/firefox/libxul.so`)

|      % | Samples | Callee    | Location                                  |
| -----: | ------: | --------- | ----------------------------------------- |
| 100.0% |   9,073 | `0xe1c40` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x368623c` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Callee      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 61.7% |   1,025 | `0x3adfdc4` | `file:///opt/firefox/libxul.so` |
| 36.1% |     600 | `0x3ae046c` | `file:///opt/firefox/libxul.so` |
|  2.2% |      37 | `0x3ae06c0` | `file:///opt/firefox/libxul.so` |

###### `0x3ae1854` (`file:///opt/firefox/libxul.so`)

|     % | Samples | Callee      | Location                        |
| ----: | ------: | ----------- | ------------------------------- |
| 64.8% |   1,077 | `0x5984f1c` | `file:///opt/firefox/libxul.so` |
| 33.7% |     559 | `0x4a60774` | `file:///opt/firefox/libxul.so` |
|  1.4% |      24 | `0x3ae32c0` | `file:///opt/firefox/libxul.so` |
|  0.1% |       1 | `0x5984f34` | `file:///opt/firefox/libxul.so` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235656`)

|     % | Samples | Callee                        | Location              |
| ----: | ------: | ----------------------------- | --------------------- |
| 99.3% |     280 | `forEach`                     | `self-hosted:2503:20` |
|  0.4% |       1 | `Baseline script compilation` | `<unknown>`           |
|  0.4% |       1 | `js::RunScript`               | `<unknown>`           |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235751`)

|     % | Samples | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 59.8% |     168 | `f`             | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 39.5% |     111 | `a`             | `./node_modules/d3/dist/d3.min.js:2:231054` |
|  0.7% |       2 | `js::RunScript` | `<unknown>`                                 |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|     % | Samples | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 21.6% |      51 | `h`             | `./node_modules/d3/dist/d3.min.js:2:233933` |
| 14.8% |      35 | `g`             | `./node_modules/d3/dist/d3.min.js:2:231215` |
|  8.5% |      20 | `Cc`            | `./node_modules/d3/dist/d3.min.js:2:101921` |
|  3.8% |       9 | `0x756eedfc49c` | `<unknown>`                                 |
|  3.0% |       7 | `Minor GC`      | `<unknown>`                                 |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223550`)

|     % | Samples | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 82.4% |     140 | `i`             | `./node_modules/d3/dist/d3.min.js:2:76807`  |
|  8.8% |      15 | `h`             | `./node_modules/d3/dist/d3.min.js:2:223199` |
|  2.9% |       5 | `0x410d548`     | `file:///opt/firefox/libxul.so`             |
|  2.9% |       5 | `js::RunScript` | `<unknown>`                                 |
|  1.8% |       3 | `map`           | `self-hosted:125:18`                        |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|     % | Samples | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 84.0% |     142 | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  8.9% |      15 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  6.5% |      11 | `$c`            | `./node_modules/d3/dist/d3.min.js:2:102050` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

|     % | Samples | Callee          | Location                        |
| ----: | ------: | --------------- | ------------------------------- |
| 93.1% |     135 | `map`           | `self-hosted:125:18`            |
|  5.5% |       8 | `0x410d548`     | `file:///opt/firefox/libxul.so` |
|  0.7% |       1 | `js::RunScript` | `<unknown>`                     |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|     % | Samples | Callee                   | Location                                   |
| ----: | ------: | ------------------------ | ------------------------------------------ |
| 43.4% |      62 | `forEach`                | `self-hosted:107:22`                       |
|  0.7% |       1 | `Ion script compilation` | `<unknown>`                                |
|  0.7% |       1 | `au`                     | `./node_modules/d3/dist/d3.min.js:2:79110` |
|  0.7% |       1 | `0x756eee75d1c`          | `<unknown>`                                |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

|      % | Samples | Callee   | Location                                   |
| -----: | ------: | -------- | ------------------------------------------ |
| 100.0% |     143 | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113` |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

|      % | Samples | Callee | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |     143 | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231054`)

|     % | Samples | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 83.9% |      94 | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  8.0% |       9 | `$c`            | `./node_modules/d3/dist/d3.min.js:2:102050` |
|  7.1% |       8 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  0.9% |       1 | `0x756ef027a20` | `<unknown>`                                 |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|     % | Samples | Callee          | Location                                   |
| ----: | ------: | --------------- | ------------------------------------------ |
| 69.4% |      43 | `hn/<`          | `./node_modules/d3/dist/d3.min.js:2:18176` |
| 16.1% |      10 | `sn/<`          | `./node_modules/d3/dist/d3.min.js:2:18042` |
|  4.8% |       3 | `In`            | `./node_modules/d3/dist/d3.min.js:2:20104` |
|  4.8% |       3 | `zn/<`          | `./node_modules/d3/dist/d3.min.js:2:19664` |
|  3.2% |       2 | `0x756eedfcc44` | `<unknown>`                                |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|      % | Samples | Callee | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |      53 | `each` | `./node_modules/d3/dist/d3.min.js:2:25558` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|    % | Samples | Callee          | Location    |
| ---: | ------: | --------------- | ----------- |
| 2.0% |       1 | `0x756eeea3ec8` | `<unknown>` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|     % | Samples | Callee                                        | Location                                    |
| ----: | ------: | --------------------------------------------- | ------------------------------------------- |
| 69.8% |      30 | `Element.setAttribute`                        | `<unknown>`                                 |
| 16.3% |       7 | `a`                                           | `./node_modules/d3/dist/d3.min.js:2:244493` |
|  4.7% |       2 | `js::RunScript`                               | `<unknown>`                                 |
|  2.3% |       1 | `0x756eedfbfc0`                               | `<unknown>`                                 |
|  2.3% |       1 | `globalThis.buildAndRetainDom/chartLayouts/<` | `./workload.mjs:154:19`                     |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

|     % | Samples | Callee                           | Location                                   |
| ----: | ------: | -------------------------------- | ------------------------------------------ |
| 82.8% |      24 | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
|  6.9% |       2 | `0x410d548`                      | `file:///opt/firefox/libxul.so`            |
|  3.4% |       1 | `js::RunScript`                  | `<unknown>`                                |
|  3.4% |       1 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |
|  3.4% |       1 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:201:13`                    |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:12208`)

|     % | Samples | Callee      | Location                                    |
| ----: | ------: | ----------- | ------------------------------------------- |
| 34.6% |       9 | `attr`      | `./node_modules/d3/dist/d3.min.js:2:25709`  |
| 26.9% |       7 | `append`    | `./node_modules/d3/dist/d3.min.js:2:26726`  |
| 11.5% |       3 | `data`      | `./node_modules/d3/dist/d3.min.js:2:23459`  |
|  3.8% |       1 | `t/n.copy`  | `./node_modules/d3/dist/d3.min.js:2:257447` |
|  3.8% |       1 | `0x35a2b9c` | `file:///opt/firefox/libxul.so`             |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

|     % | Samples | Callee          | Location                                   |
| ----: | ------: | --------------- | ------------------------------------------ |
| 88.0% |      22 | `select`        | `./node_modules/d3/dist/d3.min.js:2:22328` |
|  8.0% |       2 | `Yt`            | `./node_modules/d3/dist/d3.min.js:2:16505` |
|  4.0% |       1 | `0x756eeef24d0` | `<unknown>`                                |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|     % | Samples | Callee                   | Location                                    |
| ----: | ------: | ------------------------ | ------------------------------------------- |
| 21.7% |       5 | `0x756eefd70f0`          | `<unknown>`                                 |
| 17.4% |       4 | `l`                      | `./node_modules/d3/dist/d3.min.js:2:233696` |
|  8.7% |       2 | `u`                      | `./node_modules/d3/dist/d3.min.js:2:231519` |
|  4.3% |       1 | `Ion script compilation` | `<unknown>`                                 |
|  4.3% |       1 | `0x756eef01948`          | `<unknown>`                                 |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|     % | Samples | Callee          | Location                                   |
| ----: | ------: | --------------- | ------------------------------------------ |
| 78.3% |      18 | `append/<`      | `./node_modules/d3/dist/d3.min.js:2:26793` |
|  4.3% |       1 | `0x756eedfdaa0` | `<unknown>`                                |
|  4.3% |       1 | `0x756eef4f518` | `<unknown>`                                |
|  4.3% |       1 | `insert/<`      | `./node_modules/d3/dist/d3.min.js:2:26975` |

### Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 62.3% |   7,604 | `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3689b10` (`file:///opt/firefox/libxul.so`) ← `PollWrapper` ← `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`) ← `0x57004` ← `0x368479c` (`file:///opt/firefox/libxul.so`) ← `0x3687120` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 12.0% |   1,469 | `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3689b10` (`file:///opt/firefox/libxul.so`) ← `PollWrapper` ← `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`) ← `0x57004` ← `0x368479c` (`file:///opt/firefox/libxul.so`) ← `0x3687120` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 11.9% |   1,453 | `0x9d200` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3a848` (`file:///opt/firefox/libmozsandbox.so`) ← `0x800` (`linux-vdso.so.1`) ← `PollWrapper` ← `XRE_InitChildProcess`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  4.5% |     551 | `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x7a834` (`file:///opt/firefox/firefox-bin`) ← `0x7a2e0` ← `0x7a1d8` ← `0xa0588` ← `0x9f570` ← `0x4a60774` (`file:///opt/firefox/libxul.so`) ← `0x3ae1854` ← `Task LazyPurge` ← `0x3ae046c` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  3.5% |     424 | `0x762c294` (`file:///opt/firefox/libxul.so`) ← `0x8011788` ← `0x80116c8` ← `0x8011040` ← `AddMarkerToBuffer` ← `0x7ffc314` (`file:///opt/firefox/libxul.so`) ← `profiler_add_marker` ← `0x3e19bd0` (`file:///opt/firefox/libxul.so`) ← `0x3e19600` ← `0x4f50bb8` ← `0x4f50860` ← `0x49c3168` ← `PFOGTransport::Msg_FlushFOGData` ← `0x4551000` (`file:///opt/firefox/libxul.so`) ← `0x5984f1c` ← `0x3ae1854` ← `Task PFOGTransport::Msg_FlushFOGData` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.5% |      67 | `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                              |
|  0.4% |      43 | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                     |
|  0.3% |      41 | `h` (`./node_modules/d3/dist/d3.min.js:2:233933`) ← `Fc.visit` (2:105681) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                    |
|  0.3% |      33 | `forEach` (`self-hosted:107:22`) ← `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                           |
|  0.2% |      30 | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                     |
|  0.2% |      27 | `g` (`./node_modules/d3/dist/d3.min.js:2:231215`) ← `Fc.visit` (2:105681) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                    |
|  0.1% |      14 | `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`) ← `Fc.visit` (2:105681) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                   |
|  0.1% |       8 | `0xe7f4c` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x9fb2c` (`file:///opt/firefox/firefox-bin`) ← `0x9f570` ← `0x4a60774` (`file:///opt/firefox/libxul.so`) ← `0x3ae1854` ← `Task LazyPurge` ← `0x3ae046c` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.1% |       7 | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                  |
|  0.1% |       7 | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                  |
|  0.1% |       7 | `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                |
| <0.1% |       6 | `h` (`./node_modules/d3/dist/d3.min.js:2:233933`) ← `Fc.visit` (2:105681) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`) |
| <0.1% |       6 | `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`) ← `Fc.addAll` (2:103087) ← `$c` (2:102050) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                |
| <0.1% |       5 | `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                           |
| <0.1% |       5 | `g` (`./node_modules/d3/dist/d3.min.js:2:231215`) ← `Fc.visit` (2:105681) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`) |
