# CPU and sampling profile diff

Spent 4.00s → 2.48s (-1.528s, -38.2%) and collected 16,426 → 12,207 samples (-4,219 samples, -25.7%) in a 9.19s → 6.23s recording (0.44 → 0.40 cores busy on average).

| Category         |  Change |     Delta |             % |              Time |         Samples |
| ---------------- | ------: | --------: | ------------: | ----------------: | --------------: |
| Third-party      |  -28.3% | -473.41ms | 41.7% → 48.4% |     1.67s → 1.20s |       425 → 343 |
| Native           |  -53.0% |   -1.021s | 48.1% → 36.6% |   1.93s → 905.7ms | 15,895 → 11,774 |
| JIT              |   -6.7% |  -13.43ms |   5.0% → 7.6% | 200.4ms → 187.0ms |         55 → 43 |
| Standard library |   -8.3% |  -16.71ms |   5.0% → 7.5% | 201.9ms → 185.2ms |         49 → 47 |
| Ours             | removed |   -2.68ms |   0.1% → 0.0% |       2.7ms → 0ms |           2 → 0 |

Paths starting with `./` or `../` are relative to `http://127.0.0.1:52789/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── … 4.00s → 2.47s (99.9%) 0x27744 at file:///lib/aarch64-linux-gnu/libc.so.6
    ├── 3.40s → 2.23s (84.9% → 90.3%) 0xb356c at file:///opt/firefox/firefox-bin
    │   └── 3.40s → 2.23s (84.9% → 90.3%) XRE_InitChildProcess
    │       ├── 3.38s → 2.22s (84.4% → 89.5%) 0x4ca27c4 at file:///opt/firefox/libxul.so
    │       │   └── 3.38s → 2.22s (84.4% → 89.5%) 0x48b1654
    │       │       ├── … 3.19s → 2.18s (79.6% → 87.9%) 0x368574c at file:///opt/firefox/libxul.so
    │       │       │   ├── … 3.15s → 2.15s (78.6% → 86.8%) 0x3adfe30 at file:///opt/firefox/libxul.so
    │       │       │   │   ├── … 3.12s → 2.13s (77.9% → 86.2%) js::RunScript
    │       │       │   │   │   ├── … 2.43s → 1.79s (60.6% → 72.5%) (anonymous) at ./ line 4 > injectedScript
    │       │       │   │   │   │   ├── … 2.38s → 1.71s (59.6% → 69.2%) globalThis.buildAndRetainDom at ./workload.mjs:1:32
    │       │       │   │   │   │   │   ├── 2.16s → 1.54s (53.9% → 62.3%) chartLayouts at 116:24
    │       │       │   │   │   │   │   │   ├── … 1.12s → 838.3ms (27.9% → 33.9%) t.forceSimulation/h/< at ./node_modules/d3/dist/d3.min.js:2:235702 → 2:235751
    │       │       │   │   │   │   │   │   │   ├── 731.5ms → 516.1ms (18.3% → 20.9%) f at 2:233452 → 2:233501
    │       │       │   │   │   │   │   │   │   │   ├── 628.9ms → 418.3ms (15.7% → 16.9%, self 5.0% → 6.0%, self 10.0% → 11.5% globally) Fc.visit at 2:105700 → 2:105681
    │       │       │   │   │   │   │   │   │   │   │   ├── 233.2ms → 160.3ms (5.8% → 6.5%, self 6.4% → 7.2% globally) h at 2:233884 → 2:233933
    │       │       │   │   │   │   │   │   │   │   │   └── 194.9ms → 109.3ms (4.9% → 4.4%) 3 more callees, led by (1.8% → 2.5%) Cc at 2:101940 → 2:101921
    │       │       │   │   │   │   │   │   │   │   └── 101.5ms → 97.8ms (2.5% → 4.0%) 2 more callees, led by (1.4% → 1.9%) $c at 2:102069 → 2:102050
    │       │       │   │   │   │   │   │   │   └── 385.4ms → 322.2ms (9.6% → 13.0%) a at 2:231005 → 2:231054
    │       │       │   │   │   │   │   │   │       ├── 342.7ms → 280.6ms (8.6% → 11.3%, self 2.8% → 3.8%) Fc.visit at 2:105700 → 2:105681
    │       │       │   │   │   │   │   │   │       │   ├── 150.2ms → 82.7ms (3.8% → 3.3%, self 4.4% → 3.9% globally) g at 2:231166 → 2:231215
    │       │       │   │   │   │   │   │   │       │   └── 82.3ms → 104.0ms (2.1% → 4.2%) 3 more callees, led by (1.2% → 2.8%) (generated code)
    │       │       │   │   │   │   │   │   │       └── 42.7ms → 41.6ms (1.1% → 1.7%) 3 more callees, led by (0.6% → 0.8%) $c at 2:102069 → 2:102050
    │       │       │   │   │   │   │   │   ├── 728.5ms → 561.9ms (18.2% → 22.7%) d at ./node_modules/d3/dist/d3.min.js:2:223501 → 2:223550
    │       │       │   │   │   │   │   │   │   ├── … 603.1ms → 474.0ms (15.1% → 19.1%, self 7.7% → 10.4%, self 8.5% → 12.3% globally) iu/o/< at ./node_modules/d3/dist/d3.min.js:2:77113
    │       │       │   │   │   │   │   │   │   │   └── 296.6ms → 217.1ms (7.4% → 8.8%) 2 more callees, led by (7.3% → 8.8%) forEach at self-hosted:107:22
    │       │       │   │   │   │   │   │   │   ├── 101.2ms → 66.3ms (2.5% → 2.7%) h at 2:223150 → 2:223199
    │       │       │   │   │   │   │   │   │   │   └── 99.1ms → 66.3ms (2.5% → 2.7%) d/< at 2:1144
    │       │       │   │   │   │   │   │   │   │       ├── 47.0ms → 23.1ms (1.2% → 0.9%) p at 2:1697
    │       │       │   │   │   │   │   │   │   │       │   └── 47.0ms → 23.1ms (1.2% → 0.9%, self 2.2% → 1.5% globally) y/< at 2:2114
    │       │       │   │   │   │   │   │   │   │       └── 52.1ms → 43.3ms (1.3% → 1.7%) 3 more callees, led by (0.7% → 1.1%) [TypedArray].prototype.slice
    │       │       │   │   │   │   │   │   │   └── 12.4ms → 8.9ms (0.3% → 0.4%) map at self-hosted:125:18
    │       │       │   │   │   │   │   │   └── 308.5ms → 141.8ms (7.7% → 5.7%) 13 more callees, led by (4.8% → 4.9%) attr at ./node_modules/d3/dist/d3.min.js:2:25709
    │       │       │   │   │   │   │   └── 224.4ms → 171.5ms (5.6% → 6.9%) 8 more callees, led by (3.1% → 2.1%) call at ./node_modules/d3/dist/d3.min.js:2:25192
    │       │       │   │   │   │   └── 39.9ms → 76.2ms (1.0% → 3.1%) globalThis.buildAndRetainDom at ./workload.mjs:1:32 …
    │       │       │   │   │   └── 691.6ms → 340.4ms (17.3% → 13.8%) 33 more callees, led by (7.1% → 6.2%) chartLayouts at ./workload.mjs:116:24
    │       │       │   │   └── 31.2ms → 14.6ms (0.8% → 0.6%) 7 more callees, led by (0.7% → 0.5%) Task PContent::Msg_AsyncMessage
    │       │       │   └── 36.9ms → 27.4ms (0.9% → 1.1%) 2 more callees, led by (0.9% → 1.1%) 0x3687120
    │       │       └── 192.9ms → 40.1ms (4.8% → 1.6%) 2 more callees, led by (4.8% → 1.6%) 0x36856a8 at file:///opt/firefox/libxul.so
    │       └── 21.5ms → 18.6ms (0.5% → 0.8%) 2 more callees, led by (0.5% → 0.8%) 0x4ca2774 at file:///opt/firefox/libxul.so
    └── 601.0ms → 237.5ms (15.0% → 9.6%) 0xb36a0 at file:///opt/firefox/firefox-bin …
```

## CPU

### Hottest functions

#### Self time

##### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |            % |            Time | Function    | Location                                               |
| ------: | -------: | -----------: | --------------: | ----------- | ------------------------------------------------------ |
|  +29.9% | +21.98ms |  1.8% → 3.9% | 73.6ms → 95.6ms | `0x9d208`   | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
|     new | +16.65ms |  0.0% → 0.7% |    0ms → 16.6ms | `0x373bd48` | `file:///opt/firefox/libxul.so`                        |
|     new | +14.77ms |  0.0% → 0.6% |    0ms → 14.8ms | `0x3a0958c` | `file:///opt/firefox/libxul.so`                        |
|     new | +13.01ms |  0.0% → 0.5% |    0ms → 13.0ms | `0x6119d50` | `file:///opt/firefox/libxul.so`                        |
|     new | +12.23ms |  0.0% → 0.5% |    0ms → 12.2ms | `0x3554b2c` | `file:///opt/firefox/libxul.so`                        |
|     new | +12.00ms |  0.0% → 0.5% |    0ms → 12.0ms | `0x52004`   | `file:///opt/firefox/firefox-bin`                      |
|     new | +11.44ms |  0.0% → 0.5% |    0ms → 11.4ms | `0x3391728` | `file:///opt/firefox/libxul.so`                        |
|     new | +11.13ms |  0.0% → 0.4% |    0ms → 11.1ms | `select`    | `./node_modules/d3/dist/d3.min.js:2:22328`             |
|     new | +10.39ms |  0.0% → 0.4% |    0ms → 10.4ms | `0x59f9d90` | `file:///opt/firefox/libxul.so`                        |
|     new | +10.38ms |  0.0% → 0.4% |    0ms → 10.4ms | `0x358ef10` | `file:///opt/firefox/libxul.so`                        |
|     new | +10.28ms |  0.0% → 0.4% |    0ms → 10.3ms | `Jh`        | `./node_modules/d3/dist/d3.min.js:2:131237 → 2:131218` |
|     new |  +9.74ms |  0.0% → 0.4% |     0ms → 9.7ms | `0xe67c0`   | `file:///opt/firefox/firefox-bin`                      |
|     new |  +9.36ms |  0.0% → 0.4% |     0ms → 9.4ms | `0x39eb6d0` | `file:///opt/firefox/libxul.so`                        |
|     new |  +9.36ms |  0.0% → 0.4% |     0ms → 9.4ms | `0x35ac740` | `file:///opt/firefox/libxul.so`                        |
|     new |  +9.25ms |  0.0% → 0.4% |     0ms → 9.2ms | `0x361dd70` | `file:///opt/firefox/libxul.so`                        |
|     new |  +9.22ms |  0.0% → 0.4% |     0ms → 9.2ms | `0x9f7f1d4` | `file:///opt/firefox/libxul.so`                        |
|     new |  +9.07ms |  0.0% → 0.4% |     0ms → 9.1ms | `0x7e838`   | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
|     new |  +8.47ms |  0.0% → 0.3% |     0ms → 8.5ms | `0x550b8`   | `file:///opt/firefox/firefox-bin`                      |
| +982.5% |  +7.97ms | <0.1% → 0.4% |   0.8ms → 8.8ms | `0x3739aa0` | `file:///opt/firefox/libxul.so`                        |
| +334.1% |  +7.56ms |  0.1% → 0.4% |   2.3ms → 9.8ms | `_legalize` | `./node_modules/d3/dist/d3.min.js:2:85298 → 2:85279`   |

###### Third-party

|  Change |    Delta |            % |             Time | Function               | Location                                               |
| ------: | -------: | -----------: | ---------------: | ---------------------- | ------------------------------------------------------ |
|     new | +11.13ms |  0.0% → 0.4% |     0ms → 11.1ms | `select`               | `./node_modules/d3/dist/d3.min.js:2:22328`             |
|     new | +10.28ms |  0.0% → 0.4% |     0ms → 10.3ms | `Jh`                   | `./node_modules/d3/dist/d3.min.js:2:131237 → 2:131218` |
| +334.1% |  +7.56ms |  0.1% → 0.4% |    2.3ms → 9.8ms | `_legalize`            | `./node_modules/d3/dist/d3.min.js:2:85298 → 2:85279`   |
|     new |  +6.87ms |  0.0% → 0.3% |      0ms → 6.9ms | `t.contourDensity/d/<` | `./node_modules/d3/dist/d3.min.js:2:223683`            |
|     new |  +6.45ms |  0.0% → 0.3% |      0ms → 6.5ms | `i`                    | `./node_modules/d3/dist/d3.min.js:2:76807`             |
| +528.7% |  +5.54ms | <0.1% → 0.3% |    1.0ms → 6.6ms | `f`                    | `./node_modules/d3/dist/d3.min.js:2:233452 → 2:233501` |
| +238.8% |  +4.10ms | <0.1% → 0.2% |    1.7ms → 5.8ms | `u`                    | `./node_modules/d3/dist/d3.min.js:2:231470 → 2:231519` |
|     new |  +3.80ms |  0.0% → 0.2% |      0ms → 3.8ms | `nn`                   | `./node_modules/d3/dist/d3.min.js:2:17115`             |
|     new |  +3.10ms |  0.0% → 0.1% |      0ms → 3.1ms | `t.forceLink`          | `./node_modules/d3/dist/d3.min.js:2:232033`            |
|  +10.0% |  +2.56ms |  0.6% → 1.1% |  25.5ms → 28.1ms | `Fc.visitAfter`        | `./node_modules/d3/dist/d3.min.js:2:106068 → 2:106049` |
|     new |  +2.25ms |  0.0% → 0.1% |      0ms → 2.3ms | `t.forceLink/h/l<`     | `./node_modules/d3/dist/d3.min.js:2:232471`            |
|     new |  +2.14ms |  0.0% → 0.1% |      0ms → 2.1ms | `en`                   | `./node_modules/d3/dist/d3.min.js:2:17247`             |
|     new |  +1.38ms |  0.0% → 0.1% |      0ms → 1.4ms | `remove`               | `./node_modules/d3/dist/d3.min.js:2:27077`             |
|     new |  +1.35ms |  0.0% → 0.1% |      0ms → 1.3ms | `Tg`                   | `./node_modules/d3/dist/d3.min.js:2:154671 → 2:154650` |
|     new |  +1.32ms |  0.0% → 0.1% |      0ms → 1.3ms | `Ic`                   | `./node_modules/d3/dist/d3.min.js:2:102458`            |
|     new |  +1.30ms |  0.0% → 0.1% |      0ms → 1.3ms | `iu/o/</<`             | `./node_modules/d3/dist/d3.min.js:2:78161`             |
|     new |  +1.30ms |  0.0% → 0.1% |      0ms → 1.3ms | `Vn`                   | `./node_modules/d3/dist/d3.min.js:2:22051`             |
|     new |  +0.70ms | 0.0% → <0.1% |      0ms → 0.7ms | `selection`            | `./node_modules/d3/dist/d3.min.js:2:24683`             |
|     new |  +0.49ms | 0.0% → <0.1% |      0ms → 0.5ms | `Yt`                   | `./node_modules/d3/dist/d3.min.js:2:16505`             |
|   +0.3% |  +0.31ms |  2.5% → 4.0% | 99.8ms → 100.1ms | `Cc`                   | `./node_modules/d3/dist/d3.min.js:2:101940 → 2:101921` |

###### Native

|  Change |    Delta |            % |            Time | Function    | Location                                  |
| ------: | -------: | -----------: | --------------: | ----------- | ----------------------------------------- |
|  +29.9% | +21.98ms |  1.8% → 3.9% | 73.6ms → 95.6ms | `0x9d208`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|     new | +16.65ms |  0.0% → 0.7% |    0ms → 16.6ms | `0x373bd48` | `file:///opt/firefox/libxul.so`           |
|     new | +14.77ms |  0.0% → 0.6% |    0ms → 14.8ms | `0x3a0958c` | `file:///opt/firefox/libxul.so`           |
|     new | +13.01ms |  0.0% → 0.5% |    0ms → 13.0ms | `0x6119d50` | `file:///opt/firefox/libxul.so`           |
|     new | +12.23ms |  0.0% → 0.5% |    0ms → 12.2ms | `0x3554b2c` | `file:///opt/firefox/libxul.so`           |
|     new | +12.00ms |  0.0% → 0.5% |    0ms → 12.0ms | `0x52004`   | `file:///opt/firefox/firefox-bin`         |
|     new | +11.44ms |  0.0% → 0.5% |    0ms → 11.4ms | `0x3391728` | `file:///opt/firefox/libxul.so`           |
|     new | +10.39ms |  0.0% → 0.4% |    0ms → 10.4ms | `0x59f9d90` | `file:///opt/firefox/libxul.so`           |
|     new | +10.38ms |  0.0% → 0.4% |    0ms → 10.4ms | `0x358ef10` | `file:///opt/firefox/libxul.so`           |
|     new |  +9.74ms |  0.0% → 0.4% |     0ms → 9.7ms | `0xe67c0`   | `file:///opt/firefox/firefox-bin`         |
|     new |  +9.36ms |  0.0% → 0.4% |     0ms → 9.4ms | `0x39eb6d0` | `file:///opt/firefox/libxul.so`           |
|     new |  +9.36ms |  0.0% → 0.4% |     0ms → 9.4ms | `0x35ac740` | `file:///opt/firefox/libxul.so`           |
|     new |  +9.25ms |  0.0% → 0.4% |     0ms → 9.2ms | `0x361dd70` | `file:///opt/firefox/libxul.so`           |
|     new |  +9.22ms |  0.0% → 0.4% |     0ms → 9.2ms | `0x9f7f1d4` | `file:///opt/firefox/libxul.so`           |
|     new |  +9.07ms |  0.0% → 0.4% |     0ms → 9.1ms | `0x7e838`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|     new |  +8.47ms |  0.0% → 0.3% |     0ms → 8.5ms | `0x550b8`   | `file:///opt/firefox/firefox-bin`         |
| +982.5% |  +7.97ms | <0.1% → 0.4% |   0.8ms → 8.8ms | `0x3739aa0` | `file:///opt/firefox/libxul.so`           |
|     new |  +7.41ms |  0.0% → 0.3% |     0ms → 7.4ms | `0x3fecf54` | `file:///opt/firefox/libxul.so`           |
|     new |  +7.35ms |  0.0% → 0.3% |     0ms → 7.4ms | `0x333039c` | `file:///opt/firefox/libxul.so`           |
|     new |  +7.18ms |  0.0% → 0.3% |     0ms → 7.2ms | `0x3f37df4` | `file:///opt/firefox/libxul.so`           |

###### Standard library

|  Change |   Delta |           % |          Time | Function | Location              |
| ------: | ------: | ----------: | ------------: | -------- | --------------------- |
| +176.4% | +6.27ms | 0.1% → 0.4% | 3.6ms → 9.8ms | `next`   | `self-hosted:354:27`  |
|     new | +1.65ms | 0.0% → 0.1% |   0ms → 1.6ms | `slice`  | `self-hosted:4588:22` |

##### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time | Function    | Location                                               |
| ------: | --------: | ------------: | ----------------: | ----------- | ------------------------------------------------------ |
|  -28.9% | -116.01ms | 10.0% → 11.5% | 401.0ms → 285.0ms | `Fc.visit`  | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |
|  -44.7% |  -78.47ms |   4.4% → 3.9% |  175.7ms → 97.2ms | `g`         | `./node_modules/d3/dist/d3.min.js:2:231166 → 2:231215` |
|  -30.4% |  -77.39ms |   6.4% → 7.2% | 254.5ms → 177.1ms | `h`         | `./node_modules/d3/dist/d3.min.js:2:233884 → 2:233933` |
|  -56.4% |  -49.46ms |   2.2% → 1.5% |   87.8ms → 38.3ms | `y/<`       | `./node_modules/d3/dist/d3.min.js:2:2114`              |
|  -90.9% |  -40.94ms |   1.1% → 0.2% |    45.1ms → 4.1ms | `0x331ab9c` | `file:///opt/firefox/libxul.so`                        |
|  -88.9% |  -40.93ms |   1.2% → 0.2% |    46.1ms → 5.1ms | `0x55588`   | `file:///opt/firefox/firefox-bin`                      |
|  -57.7% |  -39.46ms |   1.7% → 1.2% |   68.4ms → 29.0ms | `kc`        | `./node_modules/d3/dist/d3.min.js:2:101413 → 2:101394` |
|  -10.9% |  -37.23ms |  8.5% → 12.3% | 341.2ms → 304.0ms | `iu/o/<`    | `./node_modules/d3/dist/d3.min.js:2:77113`             |
|  -81.1% |  -30.53ms |   0.9% → 0.3% |    37.7ms → 7.1ms | `0x353e764` | `file:///opt/firefox/libxul.so`                        |
|  -27.3% |  -26.16ms |   2.4% → 2.8% |   96.0ms → 69.8ms | `0xe1c40`   | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
|  -60.1% |  -26.07ms |   1.1% → 0.7% |   43.4ms → 17.3ms | `0x39ab9cc` | `file:///opt/firefox/libxul.so`                        |
|  -68.8% |  -25.17ms |   0.9% → 0.5% |   36.6ms → 11.4ms | `0x362002c` | `file:///opt/firefox/libxul.so`                        |
|  -26.0% |  -23.84ms |   2.3% → 2.7% |   91.9ms → 68.0ms | `0xe7c28`   | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
| removed |  -21.78ms |   0.5% → 0.0% |      21.8ms → 0ms | `0x389fcb4` | `file:///opt/firefox/libxul.so`                        |
| removed |  -21.66ms |   0.5% → 0.0% |      21.7ms → 0ms | `0x373ba78` | `file:///opt/firefox/libxul.so`                        |
| removed |  -20.03ms |   0.5% → 0.0% |      20.0ms → 0ms | `0x83c3758` | `file:///opt/firefox/libxul.so`                        |
| removed |  -19.70ms |   0.5% → 0.0% |      19.7ms → 0ms | `0x3d47dd0` | `file:///opt/firefox/libxul.so`                        |
|  -88.6% |  -19.37ms |   0.5% → 0.1% |    21.9ms → 2.5ms | `0x9d200`   | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
|  -87.9% |  -18.57ms |   0.5% → 0.1% |    21.1ms → 2.6ms | `Ot/<`      | `./node_modules/d3/dist/d3.min.js:2:16259`             |
| removed |  -16.19ms |   0.4% → 0.0% |      16.2ms → 0ms | `0x33b93c4` | `file:///opt/firefox/libxul.so`                        |

###### Third-party

|  Change |     Delta |             % |              Time | Function                   | Location                                               |
| ------: | --------: | ------------: | ----------------: | -------------------------- | ------------------------------------------------------ |
|  -28.9% | -116.01ms | 10.0% → 11.5% | 401.0ms → 285.0ms | `Fc.visit`                 | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |
|  -44.7% |  -78.47ms |   4.4% → 3.9% |  175.7ms → 97.2ms | `g`                        | `./node_modules/d3/dist/d3.min.js:2:231166 → 2:231215` |
|  -30.4% |  -77.39ms |   6.4% → 7.2% | 254.5ms → 177.1ms | `h`                        | `./node_modules/d3/dist/d3.min.js:2:233884 → 2:233933` |
|  -56.4% |  -49.46ms |   2.2% → 1.5% |   87.8ms → 38.3ms | `y/<`                      | `./node_modules/d3/dist/d3.min.js:2:2114`              |
|  -57.7% |  -39.46ms |   1.7% → 1.2% |   68.4ms → 29.0ms | `kc`                       | `./node_modules/d3/dist/d3.min.js:2:101413 → 2:101394` |
|  -10.9% |  -37.23ms |  8.5% → 12.3% | 341.2ms → 304.0ms | `iu/o/<`                   | `./node_modules/d3/dist/d3.min.js:2:77113`             |
|  -87.9% |  -18.57ms |   0.5% → 0.1% |    21.1ms → 2.6ms | `Ot/<`                     | `./node_modules/d3/dist/d3.min.js:2:16259`             |
| removed |  -15.20ms |   0.4% → 0.0% |      15.2ms → 0ms | `l`                        | `./node_modules/d3/dist/d3.min.js:2:232102`            |
| removed |  -12.45ms |   0.3% → 0.0% |      12.5ms → 0ms | `t.treemap/s.paddingRight` | `./node_modules/d3/dist/d3.min.js:2:270687`            |
| removed |  -10.50ms |   0.3% → 0.0% |      10.5ms → 0ms | `Fg`                       | `./node_modules/d3/dist/d3.min.js:2:156969`            |
|  -93.4% |   -9.49ms |  0.3% → <0.1% |    10.2ms → 0.7ms | `au`                       | `./node_modules/d3/dist/d3.min.js:2:79111 → 2:79110`   |
|  -31.4% |   -8.24ms |          0.7% |   26.2ms → 18.0ms | `p`                        | `./node_modules/d3/dist/d3.min.js:2:77577 → 2:77576`   |
| removed |   -6.35ms |   0.2% → 0.0% |       6.3ms → 0ms | `render`                   | `./node_modules/d3/dist/d3.min.js:2:88990 → 2:88971`   |
|  -55.4% |   -6.17ms |   0.3% → 0.2% |    11.1ms → 5.0ms | `data`                     | `./node_modules/d3/dist/d3.min.js:2:23459`             |
|  -84.2% |   -5.97ms |  0.2% → <0.1% |     7.1ms → 1.1ms | `each`                     | `./node_modules/d3/dist/d3.min.js:2:25558`             |
| removed |   -5.66ms |   0.1% → 0.0% |       5.7ms → 0ms | `get`                      | `./node_modules/d3/dist/d3.min.js:2:3756`              |
| removed |   -5.31ms |   0.1% → 0.0% |       5.3ms → 0ms | `Gd`                       | `./node_modules/d3/dist/d3.min.js:2:140014`            |
| removed |   -4.99ms |   0.1% → 0.0% |       5.0ms → 0ms | `_regioncode`              | `./node_modules/d3/dist/d3.min.js:2:93845`             |
| removed |   -4.91ms |   0.1% → 0.0% |       4.9ms → 0ms | `i`                        | `./node_modules/d3/dist/d3.min.js:2:152428`            |
| removed |   -3.98ms |   0.1% → 0.0% |       4.0ms → 0ms | `A`                        | `./node_modules/d3/dist/d3.min.js:2:4192`              |

###### Native

|  Change |    Delta |            % |            Time | Function    | Location                                  |
| ------: | -------: | -----------: | --------------: | ----------- | ----------------------------------------- |
|  -90.9% | -40.94ms |  1.1% → 0.2% |  45.1ms → 4.1ms | `0x331ab9c` | `file:///opt/firefox/libxul.so`           |
|  -88.9% | -40.93ms |  1.2% → 0.2% |  46.1ms → 5.1ms | `0x55588`   | `file:///opt/firefox/firefox-bin`         |
|  -81.1% | -30.53ms |  0.9% → 0.3% |  37.7ms → 7.1ms | `0x353e764` | `file:///opt/firefox/libxul.so`           |
|  -27.3% | -26.16ms |  2.4% → 2.8% | 96.0ms → 69.8ms | `0xe1c40`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  -60.1% | -26.07ms |  1.1% → 0.7% | 43.4ms → 17.3ms | `0x39ab9cc` | `file:///opt/firefox/libxul.so`           |
|  -68.8% | -25.17ms |  0.9% → 0.5% | 36.6ms → 11.4ms | `0x362002c` | `file:///opt/firefox/libxul.so`           |
|  -26.0% | -23.84ms |  2.3% → 2.7% | 91.9ms → 68.0ms | `0xe7c28`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| removed | -21.78ms |  0.5% → 0.0% |    21.8ms → 0ms | `0x389fcb4` | `file:///opt/firefox/libxul.so`           |
| removed | -21.66ms |  0.5% → 0.0% |    21.7ms → 0ms | `0x373ba78` | `file:///opt/firefox/libxul.so`           |
| removed | -20.03ms |  0.5% → 0.0% |    20.0ms → 0ms | `0x83c3758` | `file:///opt/firefox/libxul.so`           |
| removed | -19.70ms |  0.5% → 0.0% |    19.7ms → 0ms | `0x3d47dd0` | `file:///opt/firefox/libxul.so`           |
|  -88.6% | -19.37ms |  0.5% → 0.1% |  21.9ms → 2.5ms | `0x9d200`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| removed | -16.19ms |  0.4% → 0.0% |    16.2ms → 0ms | `0x33b93c4` | `file:///opt/firefox/libxul.so`           |
|  -86.4% | -15.86ms |  0.5% → 0.1% |  18.4ms → 2.5ms | `0x850f6f0` | `file:///opt/firefox/libxul.so`           |
| removed | -15.69ms |  0.4% → 0.0% |    15.7ms → 0ms | `0x33fc880` | `file:///opt/firefox/libxul.so`           |
| removed | -15.55ms |  0.4% → 0.0% |    15.6ms → 0ms | `0x3551398` | `file:///opt/firefox/libxul.so`           |
|  -99.6% | -15.40ms | 0.4% → <0.1% |  15.5ms → 0.1ms | `0xe7e4c`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  -93.3% | -15.18ms | 0.4% → <0.1% |  16.3ms → 1.1ms | `0x38a1bc0` | `file:///opt/firefox/libxul.so`           |
| removed | -14.85ms |  0.4% → 0.0% |    14.9ms → 0ms | `0x3f704`   | `file:///opt/firefox/firefox-bin`         |
| removed | -13.68ms |  0.3% → 0.0% |    13.7ms → 0ms | `0x36c0b80` | `file:///opt/firefox/libxul.so`           |

###### JIT

| Change |    Delta |           % |              Time | Function           | Location    |
| -----: | -------: | ----------: | ----------------: | ------------------ | ----------- |
|  -6.7% | -13.43ms | 5.0% → 7.6% | 200.4ms → 187.0ms | `(generated code)` | `<unknown>` |

###### Standard library

|  Change |   Delta |            % |              Time | Function                              | Location                                                         |
| ------: | ------: | -----------: | ----------------: | ------------------------------------- | ---------------------------------------------------------------- |
| removed | -6.86ms |  0.2% → 0.0% |       6.9ms → 0ms | `96/b.prototype._createToken`         | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:7219`     |
| removed | -3.72ms |  0.1% → 0.0% |       3.7ms → 0ms | `from`                                | `self-hosted:475:19`                                             |
| removed | -3.05ms |  0.1% → 0.0% |       3.1ms → 0ms | `substring`                           | `self-hosted:4534:26`                                            |
|   -1.4% | -2.42ms |  4.4% → 7.0% | 176.1ms → 173.7ms | `forEach`                             | `self-hosted:107:22`                                             |
| removed | -2.02ms |  0.1% → 0.0% |       2.0ms → 0ms | `isNaN`                               | `self-hosted:2623:22`                                            |
| removed | -1.53ms | <0.1% → 0.0% |       1.5ms → 0ms | `forEach`                             | `self-hosted:2503:20`                                            |
| removed | -1.37ms | <0.1% → 0.0% |       1.4ms → 0ms | `loadMessagesForProvider/<.messages<` | `resource:///modules/asrouter/ASRouter.sys.mjs:655:14`           |
| removed | -1.19ms | <0.1% → 0.0% |       1.2ms → 0ms | `map`                                 | `self-hosted:125:18`                                             |
| removed | -1.17ms | <0.1% → 0.0% |       1.2ms → 0ms | `94/e.prototype.eval`                 | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4286`     |
| removed | -1.01ms | <0.1% → 0.0% |       1.0ms → 0ms | `createContextWithTimeout`            | `resource://messaging-system/targeting/Targeting.sys.mjs:107:27` |
| removed | -0.30ms | <0.1% → 0.0% |       0.3ms → 0ms | `_setTimeoutOrIsInterval`             | `resource://gre/modules/Timer.sys.mjs:37:33`                     |

##### Lines

Lines with the largest change in contribution to each function's self time.

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

| Change |    Delta |             % |         Time | Location                             |
| -----: | -------: | ------------: | -----------: | ------------------------------------ |
|    new | +11.13ms | 0.0% → 100.0% | 0ms → 11.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

| Change |    Delta |             % |         Time | Location                             |
| -----: | -------: | ------------: | -----------: | ------------------------------------ |
|    new | +10.28ms | 0.0% → 100.0% | 0ms → 10.3ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `_legalize` (`./node_modules/d3/dist/d3.min.js:2:85279`)

|  Change |   Delta |      % |          Time | Location                             |
| ------: | ------: | -----: | ------------: | ------------------------------------ |
| +334.1% | +7.56ms | 100.0% | 2.3ms → 9.8ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `t.contourDensity/d/<` (`./node_modules/d3/dist/d3.min.js:2:223683`)

| Change |   Delta |             % |        Time | Location                             |
| -----: | ------: | ------------: | ----------: | ------------------------------------ |
|    new | +6.87ms | 0.0% → 100.0% | 0ms → 6.9ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

| Change |   Delta |             % |        Time | Location                             |
| -----: | ------: | ------------: | ----------: | ------------------------------------ |
|    new | +6.45ms | 0.0% → 100.0% | 0ms → 6.5ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|  Change |   Delta |      % |          Time | Location                             |
| ------: | ------: | -----: | ------------: | ------------------------------------ |
| +528.7% | +5.54ms | 100.0% | 1.0ms → 6.6ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `u` (`./node_modules/d3/dist/d3.min.js:2:231519`)

|  Change |   Delta |      % |          Time | Location                             |
| ------: | ------: | -----: | ------------: | ------------------------------------ |
| +238.8% | +4.10ms | 100.0% | 1.7ms → 5.8ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `nn` (`./node_modules/d3/dist/d3.min.js:2:17115`)

| Change |   Delta |             % |        Time | Location                             |
| -----: | ------: | ------------: | ----------: | ------------------------------------ |
|    new | +3.80ms | 0.0% → 100.0% | 0ms → 3.8ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `t.forceLink` (`./node_modules/d3/dist/d3.min.js:2:232033`)

| Change |   Delta |             % |        Time | Location                             |
| -----: | ------: | ------------: | ----------: | ------------------------------------ |
|    new | +3.10ms | 0.0% → 100.0% | 0ms → 3.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

| Change |   Delta |      % |            Time | Location                             |
| -----: | ------: | -----: | --------------: | ------------------------------------ |
| +10.0% | +2.56ms | 100.0% | 25.5ms → 28.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `t.forceLink/h/l<` (`./node_modules/d3/dist/d3.min.js:2:232471`)

| Change |   Delta |             % |        Time | Location                             |
| -----: | ------: | ------------: | ----------: | ------------------------------------ |
|    new | +2.25ms | 0.0% → 100.0% | 0ms → 2.3ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `en` (`./node_modules/d3/dist/d3.min.js:2:17247`)

| Change |   Delta |             % |        Time | Location                             |
| -----: | ------: | ------------: | ----------: | ------------------------------------ |
|    new | +2.14ms | 0.0% → 100.0% | 0ms → 2.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `remove` (`./node_modules/d3/dist/d3.min.js:2:27077`)

| Change |   Delta |             % |        Time | Location                             |
| -----: | ------: | ------------: | ----------: | ------------------------------------ |
|    new | +1.38ms | 0.0% → 100.0% | 0ms → 1.4ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Tg` (`./node_modules/d3/dist/d3.min.js:2:154650`)

| Change |   Delta |             % |        Time | Location                             |
| -----: | ------: | ------------: | ----------: | ------------------------------------ |
|    new | +1.35ms | 0.0% → 100.0% | 0ms → 1.3ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Ic` (`./node_modules/d3/dist/d3.min.js:2:102458`)

| Change |   Delta |             % |        Time | Location                             |
| -----: | ------: | ------------: | ----------: | ------------------------------------ |
|    new | +1.32ms | 0.0% → 100.0% | 0ms → 1.3ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `iu/o/</<` (`./node_modules/d3/dist/d3.min.js:2:78161`)

| Change |   Delta |             % |        Time | Location                             |
| -----: | ------: | ------------: | ----------: | ------------------------------------ |
|    new | +1.30ms | 0.0% → 100.0% | 0ms → 1.3ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Vn` (`./node_modules/d3/dist/d3.min.js:2:22051`)

| Change |   Delta |             % |        Time | Location                             |
| -----: | ------: | ------------: | ----------: | ------------------------------------ |
|    new | +1.30ms | 0.0% → 100.0% | 0ms → 1.3ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `selection` (`./node_modules/d3/dist/d3.min.js:2:24683`)

| Change |   Delta |             % |        Time | Location                             |
| -----: | ------: | ------------: | ----------: | ------------------------------------ |
|    new | +0.70ms | 0.0% → 100.0% | 0ms → 0.7ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Yt` (`./node_modules/d3/dist/d3.min.js:2:16505`)

| Change |   Delta |             % |        Time | Location                             |
| -----: | ------: | ------------: | ----------: | ------------------------------------ |
|    new | +0.49ms | 0.0% → 100.0% | 0ms → 0.5ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`)

| Change |   Delta |      % |             Time | Location                             |
| -----: | ------: | -----: | ---------------: | ------------------------------------ |
|  +0.3% | +0.31ms | 100.0% | 99.8ms → 100.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `next` (`self-hosted:354:27`)

|  Change |   Delta |      % |          Time | Location          |
| ------: | ------: | -----: | ------------: | ----------------- |
| +176.4% | +6.27ms | 100.0% | 3.6ms → 9.8ms | `self-hosted:354` |

###### `slice` (`self-hosted:4588:22`)

| Change |   Delta |             % |        Time | Location           |
| -----: | ------: | ------------: | ----------: | ------------------ |
|    new | +1.65ms | 0.0% → 100.0% | 0ms → 1.6ms | `self-hosted:4588` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

| Change |     Delta |      % |              Time | Location                             |
| -----: | --------: | -----: | ----------------: | ------------------------------------ |
| -28.9% | -116.01ms | 100.0% | 401.0ms → 285.0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

| Change |    Delta |      % |             Time | Location                             |
| -----: | -------: | -----: | ---------------: | ------------------------------------ |
| -44.7% | -78.47ms | 100.0% | 175.7ms → 97.2ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

| Change |    Delta |      % |              Time | Location                             |
| -----: | -------: | -----: | ----------------: | ------------------------------------ |
| -30.4% | -77.39ms | 100.0% | 254.5ms → 177.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

| Change |    Delta |      % |            Time | Location                             |
| -----: | -------: | -----: | --------------: | ------------------------------------ |
| -56.4% | -49.46ms | 100.0% | 87.8ms → 38.3ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`)

| Change |    Delta |      % |            Time | Location                             |
| -----: | -------: | -----: | --------------: | ------------------------------------ |
| -57.7% | -39.46ms | 100.0% | 68.4ms → 29.0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

| Change |    Delta |      % |              Time | Location                             |
| -----: | -------: | -----: | ----------------: | ------------------------------------ |
| -10.9% | -37.23ms | 100.0% | 341.2ms → 304.0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

| Change |    Delta |      % |           Time | Location                             |
| -----: | -------: | -----: | -------------: | ------------------------------------ |
| -87.9% | -18.57ms | 100.0% | 21.1ms → 2.6ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:232102`)

|  Change |    Delta |             % |         Time | Location                             |
| ------: | -------: | ------------: | -----------: | ------------------------------------ |
| removed | -15.20ms | 100.0% → 0.0% | 15.2ms → 0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `t.treemap/s.paddingRight` (`./node_modules/d3/dist/d3.min.js:2:270687`)

|  Change |    Delta |             % |         Time | Location                             |
| ------: | -------: | ------------: | -----------: | ------------------------------------ |
| removed | -12.45ms | 100.0% → 0.0% | 12.5ms → 0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fg` (`./node_modules/d3/dist/d3.min.js:2:156969`)

|  Change |    Delta |             % |         Time | Location                             |
| ------: | -------: | ------------: | -----------: | ------------------------------------ |
| removed | -10.50ms | 100.0% → 0.0% | 10.5ms → 0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `au` (`./node_modules/d3/dist/d3.min.js:2:79110`)

| Change |   Delta |      % |           Time | Location                             |
| -----: | ------: | -----: | -------------: | ------------------------------------ |
| -93.4% | -9.49ms | 100.0% | 10.2ms → 0.7ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

| Change |   Delta |      % |            Time | Location                             |
| -----: | ------: | -----: | --------------: | ------------------------------------ |
| -31.4% | -8.24ms | 100.0% | 26.2ms → 18.0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `render` (`./node_modules/d3/dist/d3.min.js:2:88971`)

|  Change |   Delta |             % |        Time | Location                             |
| ------: | ------: | ------------: | ----------: | ------------------------------------ |
| removed | -6.35ms | 100.0% → 0.0% | 6.3ms → 0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `data` (`./node_modules/d3/dist/d3.min.js:2:23459`)

| Change |   Delta |      % |           Time | Location                             |
| -----: | ------: | -----: | -------------: | ------------------------------------ |
| -55.4% | -6.17ms | 100.0% | 11.1ms → 5.0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

| Change |   Delta |      % |          Time | Location                             |
| -----: | ------: | -----: | ------------: | ------------------------------------ |
| -84.2% | -5.97ms | 100.0% | 7.1ms → 1.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `get` (`./node_modules/d3/dist/d3.min.js:2:3756`)

|  Change |   Delta |             % |        Time | Location                             |
| ------: | ------: | ------------: | ----------: | ------------------------------------ |
| removed | -5.66ms | 100.0% → 0.0% | 5.7ms → 0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Gd` (`./node_modules/d3/dist/d3.min.js:2:140014`)

|  Change |   Delta |             % |        Time | Location                             |
| ------: | ------: | ------------: | ----------: | ------------------------------------ |
| removed | -5.31ms | 100.0% → 0.0% | 5.3ms → 0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `_regioncode` (`./node_modules/d3/dist/d3.min.js:2:93845`)

|  Change |   Delta |             % |        Time | Location                             |
| ------: | ------: | ------------: | ----------: | ------------------------------------ |
| removed | -4.99ms | 100.0% → 0.0% | 5.0ms → 0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:152428`)

|  Change |   Delta |             % |        Time | Location                             |
| ------: | ------: | ------------: | ----------: | ------------------------------------ |
| removed | -4.91ms | 100.0% → 0.0% | 4.9ms → 0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `A` (`./node_modules/d3/dist/d3.min.js:2:4192`)

|  Change |   Delta |             % |        Time | Location                             |
| ------: | ------: | ------------: | ----------: | ------------------------------------ |
| removed | -3.98ms | 100.0% → 0.0% | 4.0ms → 0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `96/b.prototype._createToken` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:7219`)

|  Change |   Delta |             % |        Time | Location                                                |
| ------: | ------: | ------------: | ----------: | ------------------------------------------------------- |
| removed | -6.86ms | 100.0% → 0.0% | 6.9ms → 0ms | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1` |

###### `from` (`self-hosted:475:19`)

|  Change |   Delta |             % |        Time | Location          |
| ------: | ------: | ------------: | ----------: | ----------------- |
| removed | -3.72ms | 100.0% → 0.0% | 3.7ms → 0ms | `self-hosted:475` |

###### `substring` (`self-hosted:4534:26`)

|  Change |   Delta |             % |        Time | Location           |
| ------: | ------: | ------------: | ----------: | ------------------ |
| removed | -3.05ms | 100.0% → 0.0% | 3.1ms → 0ms | `self-hosted:4534` |

###### `forEach` (`self-hosted:107:22`)

| Change |   Delta |      % |              Time | Location          |
| -----: | ------: | -----: | ----------------: | ----------------- |
|  -1.4% | -2.42ms | 100.0% | 176.1ms → 173.7ms | `self-hosted:107` |

###### `isNaN` (`self-hosted:2623:22`)

|  Change |   Delta |             % |        Time | Location           |
| ------: | ------: | ------------: | ----------: | ------------------ |
| removed | -2.02ms | 100.0% → 0.0% | 2.0ms → 0ms | `self-hosted:2623` |

###### `forEach` (`self-hosted:2503:20`)

|  Change |   Delta |             % |        Time | Location           |
| ------: | ------: | ------------: | ----------: | ------------------ |
| removed | -1.53ms | 100.0% → 0.0% | 1.5ms → 0ms | `self-hosted:2503` |

###### `loadMessagesForProvider/<.messages<` (`resource:///modules/asrouter/ASRouter.sys.mjs:655:14`)

|  Change |   Delta |             % |        Time | Location                                            |
| ------: | ------: | ------------: | ----------: | --------------------------------------------------- |
| removed | -1.37ms | 100.0% → 0.0% | 1.4ms → 0ms | `resource:///modules/asrouter/ASRouter.sys.mjs:660` |

###### `map` (`self-hosted:125:18`)

|  Change |   Delta |             % |        Time | Location          |
| ------: | ------: | ------------: | ----------: | ----------------- |
| removed | -1.19ms | 100.0% → 0.0% | 1.2ms → 0ms | `self-hosted:125` |

###### `94/e.prototype.eval` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4286`)

|  Change |   Delta |             % |        Time | Location                                                |
| ------: | ------: | ------------: | ----------: | ------------------------------------------------------- |
| removed | -1.17ms | 100.0% → 0.0% | 1.2ms → 0ms | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1` |

###### `createContextWithTimeout` (`resource://messaging-system/targeting/Targeting.sys.mjs:107:27`)

|  Change |   Delta |             % |        Time | Location                                                      |
| ------: | ------: | ------------: | ----------: | ------------------------------------------------------------- |
| removed | -1.01ms | 100.0% → 0.0% | 1.0ms → 0ms | `resource://messaging-system/targeting/Targeting.sys.mjs:109` |

###### `_setTimeoutOrIsInterval` (`resource://gre/modules/Timer.sys.mjs:37:33`)

|  Change |   Delta |             % |        Time | Location                                  |
| ------: | ------: | ------------: | ----------: | ----------------------------------------- |
| removed | -0.30ms | 100.0% → 0.0% | 0.3ms → 0ms | `resource://gre/modules/Timer.sys.mjs:37` |

##### Callers

Callers with the largest change in contribution to each function's self time. Inlining can make caller attribution imprecise.

###### `0x9d208` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|  Change |    Delta |            % |           Time | Caller      | Location                          |
| ------: | -------: | -----------: | -------------: | ----------- | --------------------------------- |
| +237.3% | +13.02ms | 7.5% → 19.4% | 5.5ms → 18.5ms | `0x851c1ec` | `file:///opt/firefox/libxul.so`   |
| +361.7% | +12.25ms | 4.6% → 16.4% | 3.4ms → 15.6ms | `0x440304c` | `file:///opt/firefox/libxul.so`   |
|     new |  +8.83ms |  0.0% → 9.2% |    0ms → 8.8ms | `0x33be100` | `file:///opt/firefox/libxul.so`   |
|  -77.2% |  -6.82ms | 12.0% → 2.1% |  8.8ms → 2.0ms | `0x6e144`   | `file:///opt/firefox/firefox-bin` |
| removed |  -4.30ms |  5.8% → 0.0% |    4.3ms → 0ms | `0x4033b98` | `file:///opt/firefox/libxul.so`   |

###### `0x373bd48` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +16.65ms | 0.0% → 100.0% | 0ms → 16.6ms | `0x36c72ac` | `file:///opt/firefox/libxul.so` |

###### `0x3a0958c` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +14.77ms | 0.0% → 100.0% | 0ms → 14.8ms | `0x3f8f6c4` | `file:///opt/firefox/libxul.so` |

###### `0x6119d50` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +13.01ms | 0.0% → 100.0% | 0ms → 13.0ms | `0x3479abc` | `file:///opt/firefox/libxul.so` |

###### `0x3554b2c` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller             | Location    |
| -----: | -------: | ------------: | -----------: | ------------------ | ----------- |
|    new | +12.23ms | 0.0% → 100.0% | 0ms → 12.2ms | `(generated code)` | `<unknown>` |

###### `0x52004` (`file:///opt/firefox/firefox-bin`)

| Change |    Delta |             % |         Time | Caller    | Location                          |
| -----: | -------: | ------------: | -----------: | --------- | --------------------------------- |
|    new | +12.00ms | 0.0% → 100.0% | 0ms → 12.0ms | `0x51f78` | `file:///opt/firefox/firefox-bin` |

###### `0x3391728` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +11.44ms | 0.0% → 100.0% | 0ms → 11.4ms | `0x854d39c` | `file:///opt/firefox/libxul.so` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

| Change |    Delta |             % |         Time | Caller   | Location                                   |
| -----: | -------: | ------------: | -----------: | -------- | ------------------------------------------ |
|    new | +11.13ms | 0.0% → 100.0% | 0ms → 11.1ms | `append` | `./node_modules/d3/dist/d3.min.js:2:26726` |

###### `0x59f9d90` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +10.39ms | 0.0% → 100.0% | 0ms → 10.4ms | `0x35db670` | `file:///opt/firefox/libxul.so` |

###### `0x358ef10` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller             | Location    |
| -----: | -------: | ------------: | -----------: | ------------------ | ----------- |
|    new | +10.38ms | 0.0% → 100.0% | 0ms → 10.4ms | `(generated code)` | `<unknown>` |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

| Change |    Delta |             % |         Time | Caller  | Location                                               |
| -----: | -------: | ------------: | -----------: | ------- | ------------------------------------------------------ |
|    new | +10.28ms | 0.0% → 100.0% | 0ms → 10.3ms | `point` | `./node_modules/d3/dist/d3.min.js:2:131561 → 2:131542` |

###### `0xe67c0` (`file:///opt/firefox/firefox-bin`)

| Change |   Delta |             % |        Time | Caller    | Location                          |
| -----: | ------: | ------------: | ----------: | --------- | --------------------------------- |
|    new | +9.74ms | 0.0% → 100.0% | 0ms → 9.7ms | `0x52528` | `file:///opt/firefox/firefox-bin` |

###### `0x39eb6d0` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |             % |        Time | Caller      | Location                        |
| -----: | ------: | ------------: | ----------: | ----------- | ------------------------------- |
|    new | +9.36ms | 0.0% → 100.0% | 0ms → 9.4ms | `0x4a11c7c` | `file:///opt/firefox/libxul.so` |

###### `0x35ac740` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |             % |        Time | Caller      | Location                        |
| -----: | ------: | ------------: | ----------: | ----------- | ------------------------------- |
|    new | +9.36ms | 0.0% → 100.0% | 0ms → 9.4ms | `0x35a2b9c` | `file:///opt/firefox/libxul.so` |

###### `0x361dd70` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |             % |        Time | Caller             | Location    |
| -----: | ------: | ------------: | ----------: | ------------------ | ----------- |
|    new | +9.25ms | 0.0% → 100.0% | 0ms → 9.2ms | `(generated code)` | `<unknown>` |

###### `0x9f7f1d4` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |             % |        Time | Caller      | Location                        |
| -----: | ------: | ------------: | ----------: | ----------- | ------------------------------- |
|    new | +9.22ms | 0.0% → 100.0% | 0ms → 9.2ms | `0x9f66474` | `file:///opt/firefox/libxul.so` |

###### `0x7e838` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Caller    | Location                                  |
| -----: | ------: | ------------: | ----------: | --------- | ----------------------------------------- |
|    new | +9.07ms | 0.0% → 100.0% | 0ms → 9.1ms | `0x81388` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x550b8` (`file:///opt/firefox/firefox-bin`)

| Change |   Delta |             % |        Time | Caller      | Location                        |
| -----: | ------: | ------------: | ----------: | ----------- | ------------------------------- |
|    new | +8.47ms | 0.0% → 100.0% | 0ms → 8.5ms | `0x4c211b8` | `file:///opt/firefox/libxul.so` |

###### `0x3739aa0` (`file:///opt/firefox/libxul.so`)

|  Change |   Delta |      % |          Time | Caller      | Location                        |
| ------: | ------: | -----: | ------------: | ----------- | ------------------------------- |
| +982.5% | +7.97ms | 100.0% | 0.8ms → 8.8ms | `0x36c72ac` | `file:///opt/firefox/libxul.so` |

###### `_legalize` (`./node_modules/d3/dist/d3.min.js:2:85279`)

|  Change |   Delta |      % |          Time | Caller   | Location                                             |
| ------: | ------: | -----: | ------------: | -------- | ---------------------------------------------------- |
| +334.1% | +7.56ms | 100.0% | 2.3ms → 9.8ms | `update` | `./node_modules/d3/dist/d3.min.js:2:82533 → 2:82523` |

###### `t.contourDensity/d/<` (`./node_modules/d3/dist/d3.min.js:2:223683`)

| Change |   Delta |             % |        Time | Caller | Location             |
| -----: | ------: | ------------: | ----------: | ------ | -------------------- |
|    new | +6.87ms | 0.0% → 100.0% | 0ms → 6.9ms | `map`  | `self-hosted:125:18` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

| Change |   Delta |             % |        Time | Caller | Location                                               |
| -----: | ------: | ------------: | ----------: | ------ | ------------------------------------------------------ |
|    new | +6.45ms | 0.0% → 100.0% | 0ms → 6.5ms | `d`    | `./node_modules/d3/dist/d3.min.js:2:223501 → 2:223550` |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|  Change |   Delta |      % |          Time | Caller                  | Location                                               |
| ------: | ------: | -----: | ------------: | ----------------------- | ------------------------------------------------------ |
| +528.7% | +5.54ms | 100.0% | 1.0ms → 6.6ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702 → 2:235751` |

###### `u` (`./node_modules/d3/dist/d3.min.js:2:231519`)

|  Change |   Delta |      % |          Time | Caller          | Location                                               |
| ------: | ------: | -----: | ------------: | --------------- | ------------------------------------------------------ |
| +238.8% | +4.10ms | 100.0% | 1.7ms → 5.8ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106068 → 2:106049` |

###### `nn` (`./node_modules/d3/dist/d3.min.js:2:17115`)

| Change |   Delta |             % |        Time | Caller | Location                                   |
| -----: | ------: | ------------: | ----------: | ------ | ------------------------------------------ |
|    new | +3.80ms | 0.0% → 100.0% | 0ms → 3.8ms | `rn`   | `./node_modules/d3/dist/d3.min.js:2:17402` |

###### `t.forceLink` (`./node_modules/d3/dist/d3.min.js:2:232033`)

| Change |   Delta |             % |        Time | Caller         | Location                |
| -----: | ------: | ------------: | ----------: | -------------- | ----------------------- |
|    new | +3.10ms | 0.0% → 100.0% | 0ms → 3.1ms | `chartLayouts` | `./workload.mjs:116:24` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

| Change |   Delta |             % |            Time | Caller | Location                                               |
| -----: | ------: | ------------: | --------------: | ------ | ------------------------------------------------------ |
| +12.7% | +2.06ms | 63.5% → 65.0% | 16.2ms → 18.3ms | `f`    | `./node_modules/d3/dist/d3.min.js:2:233452 → 2:233501` |
|  +5.3% | +0.50ms | 36.5% → 35.0% |   9.3ms → 9.8ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231005 → 2:231054` |

###### `t.forceLink/h/l<` (`./node_modules/d3/dist/d3.min.js:2:232471`)

| Change |   Delta |             % |        Time | Caller | Location             |
| -----: | ------: | ------------: | ----------: | ------ | -------------------- |
|    new | +2.25ms | 0.0% → 100.0% | 0ms → 2.3ms | `map`  | `self-hosted:125:18` |

###### `en` (`./node_modules/d3/dist/d3.min.js:2:17247`)

| Change |   Delta |             % |        Time | Caller | Location                                   |
| -----: | ------: | ------------: | ----------: | ------ | ------------------------------------------ |
|    new | +2.14ms | 0.0% → 100.0% | 0ms → 2.1ms | `data` | `./node_modules/d3/dist/d3.min.js:2:23459` |

###### `remove` (`./node_modules/d3/dist/d3.min.js:2:27077`)

| Change |   Delta |             % |        Time | Caller                         | Location              |
| -----: | ------: | ------------: | ----------: | ------------------------------ | --------------------- |
|    new | +1.38ms | 0.0% → 100.0% | 0ms → 1.4ms | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32` |

###### `Tg` (`./node_modules/d3/dist/d3.min.js:2:154650`)

| Change |   Delta |             % |        Time | Caller     | Location                                    |
| -----: | ------: | ------------: | ----------: | ---------- | ------------------------------------------- |
|    new | +1.35ms | 0.0% → 100.0% | 0ms → 1.3ms | `t/n.copy` | `./node_modules/d3/dist/d3.min.js:2:257567` |

###### `Ic` (`./node_modules/d3/dist/d3.min.js:2:102458`)

| Change |   Delta |             % |        Time | Caller | Location                                    |
| -----: | ------: | ------------: | ----------: | ------ | ------------------------------------------- |
|    new | +1.32ms | 0.0% → 100.0% | 0ms → 1.3ms | `kc`   | `./node_modules/d3/dist/d3.min.js:2:101394` |

###### `iu/o/</<` (`./node_modules/d3/dist/d3.min.js:2:78161`)

| Change |   Delta |             % |        Time | Caller   | Location                                   |
| -----: | ------: | ------------: | ----------: | -------- | ------------------------------------------ |
|    new | +1.30ms | 0.0% → 100.0% | 0ms → 1.3ms | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:78140` |

###### `Vn` (`./node_modules/d3/dist/d3.min.js:2:22051`)

| Change |   Delta |             % |        Time | Caller      | Location                                   |
| -----: | ------: | ------------: | ----------: | ----------- | ------------------------------------------ |
|    new | +1.30ms | 0.0% → 100.0% | 0ms → 1.3ms | `selectAll` | `./node_modules/d3/dist/d3.min.js:2:22626` |

###### `selection` (`./node_modules/d3/dist/d3.min.js:2:24683`)

| Change |   Delta |             % |        Time | Caller  | Location                                   |
| -----: | ------: | ------------: | ----------: | ------- | ------------------------------------------ |
|    new | +0.70ms | 0.0% → 100.0% | 0ms → 0.7ms | `merge` | `./node_modules/d3/dist/d3.min.js:2:24384` |

###### `Yt` (`./node_modules/d3/dist/d3.min.js:2:16505`)

| Change |   Delta |             % |        Time | Caller   | Location                                   |
| -----: | ------: | ------------: | ----------: | -------- | ------------------------------------------ |
|    new | +0.49ms | 0.0% → 100.0% | 0ms → 0.5ms | `append` | `./node_modules/d3/dist/d3.min.js:2:26726` |

###### `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`)

| Change |   Delta |              % |            Time | Caller          | Location                                               |
| -----: | ------: | -------------: | --------------: | --------------- | ------------------------------------------------------ |
|    new | +0.90ms |    0.0% → 0.9% |     0ms → 0.9ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049`            |
|  -0.6% | -0.59ms | 100.0% → 99.1% | 99.8ms → 99.2ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |

###### `0x3fecf54` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |             % |        Time | Caller      | Location                        |
| -----: | ------: | ------------: | ----------: | ----------- | ------------------------------- |
|    new | +7.41ms | 0.0% → 100.0% | 0ms → 7.4ms | `0x3febdf4` | `file:///opt/firefox/libxul.so` |

###### `0x333039c` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |             % |        Time | Caller      | Location                        |
| -----: | ------: | ------------: | ----------: | ----------- | ------------------------------- |
|    new | +7.35ms | 0.0% → 100.0% | 0ms → 7.4ms | `0x389fd38` | `file:///opt/firefox/libxul.so` |

###### `0x3f37df4` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |             % |        Time | Caller      | Location                        |
| -----: | ------: | ------------: | ----------: | ----------- | ------------------------------- |
|    new | +7.18ms | 0.0% → 100.0% | 0ms → 7.2ms | `0x3f49580` | `file:///opt/firefox/libxul.so` |

###### `next` (`self-hosted:354:27`)

| Change |   Delta |              % |          Time | Caller        | Location                                    |
| -----: | ------: | -------------: | ------------: | ------------- | ------------------------------------------- |
|    new | +6.30ms |   0.0% → 64.1% |   0ms → 6.3ms | `J`           | `./node_modules/d3/dist/d3.min.js:2:8205`   |
| -65.2% | -2.32ms | 100.0% → 12.6% | 3.6ms → 1.2ms | `from`        | `self-hosted:475:19`                        |
|    new | +2.29ms |   0.0% → 23.3% |   0ms → 2.3ms | `yg/e.domain` | `./node_modules/d3/dist/d3.min.js:2:153221` |

###### `slice` (`self-hosted:4588:22`)

| Change |   Delta |             % |        Time | Caller      | Location                        |
| -----: | ------: | ------------: | ----------: | ----------- | ------------------------------- |
|    new | +1.65ms | 0.0% → 100.0% | 0ms → 1.6ms | `0x35af834` | `file:///opt/firefox/libxul.so` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

| Change |    Delta |             % |              Time | Caller | Location                                               |
| -----: | -------: | ------------: | ----------------: | ------ | ------------------------------------------------------ |
| -31.4% | -80.72ms | 64.1% → 61.9% | 257.1ms → 176.3ms | `f`    | `./node_modules/d3/dist/d3.min.js:2:233452 → 2:233501` |
| -24.5% | -35.29ms | 35.9% → 38.1% | 144.0ms → 108.7ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231005 → 2:231054` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

| Change |    Delta |      % |             Time | Caller     | Location                                               |
| -----: | -------: | -----: | ---------------: | ---------- | ------------------------------------------------------ |
| -44.7% | -78.47ms | 100.0% | 175.7ms → 97.2ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

| Change |    Delta |      % |              Time | Caller     | Location                                               |
| -----: | -------: | -----: | ----------------: | ---------- | ------------------------------------------------------ |
| -30.4% | -77.39ms | 100.0% | 254.5ms → 177.1ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

| Change |    Delta |             % |            Time | Caller | Location                                  |
| -----: | -------: | ------------: | --------------: | ------ | ----------------------------------------- |
| -60.6% | -35.54ms | 66.8% → 60.2% | 58.6ms → 23.1ms | `p`    | `./node_modules/d3/dist/d3.min.js:2:1697` |
| -47.8% | -13.93ms | 33.2% → 39.8% | 29.2ms → 15.2ms | `g`    | `./node_modules/d3/dist/d3.min.js:2:1758` |

###### `0x331ab9c` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |              % |          Time | Caller      | Location                        |
| ------: | -------: | -------------: | ------------: | ----------- | ------------------------------- |
| removed | -36.88ms |   81.9% → 0.0% |  36.9ms → 0ms | `0x373d4a8` | `file:///opt/firefox/libxul.so` |
| removed |  -2.63ms |    5.8% → 0.0% |   2.6ms → 0ms | `0x373b710` | `file:///opt/firefox/libxul.so` |
|  -25.7% |  -1.43ms | 12.3% → 100.0% | 5.5ms → 4.1ms | `0x37366bc` | `file:///opt/firefox/libxul.so` |

###### `0x55588` (`file:///opt/firefox/firefox-bin`)

|  Change |    Delta |             % |          Time | Caller      | Location                        |
| ------: | -------: | ------------: | ------------: | ----------- | ------------------------------- |
| removed | -45.31ms |  98.4% → 0.0% |  45.3ms → 0ms | `0x373a104` | `file:///opt/firefox/libxul.so` |
| +582.3% |  +4.37ms | 1.6% → 100.0% | 0.8ms → 5.1ms | `0x38a1bb8` | `file:///opt/firefox/libxul.so` |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`)

| Change |    Delta |      % |            Time | Caller      | Location                                               |
| -----: | -------: | -----: | --------------: | ----------- | ------------------------------------------------------ |
| -57.7% | -39.46ms | 100.0% | 68.4ms → 29.0ms | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103106 → 2:103087` |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

| Change |    Delta |      % |              Time | Caller | Location                                   |
| -----: | -------: | -----: | ----------------: | ------ | ------------------------------------------ |
| -10.9% | -37.23ms | 100.0% | 341.2ms → 304.0ms | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `0x353e764` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |             % |           Time | Caller      | Location                        |
| ------: | -------: | ------------: | -------------: | ----------- | ------------------------------- |
|  -79.2% | -14.80ms | 49.6% → 54.7% | 18.7ms → 3.9ms | `0x3543f68` | `file:///opt/firefox/libxul.so` |
| removed |  -9.60ms |  25.5% → 0.0% |    9.6ms → 0ms | `0x353cd74` | `file:///opt/firefox/libxul.so` |
| removed |  -5.34ms |  14.2% → 0.0% |    5.3ms → 0ms | `0x3543b98` | `file:///opt/firefox/libxul.so` |
| removed |  -4.03ms |  10.7% → 0.0% |    4.0ms → 0ms | `0x3547774` | `file:///opt/firefox/libxul.so` |
|     new |  +3.23ms |  0.0% → 45.3% |    0ms → 3.2ms | `0x3543d54` | `file:///opt/firefox/libxul.so` |

###### `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change |    Delta |      % |            Time | Caller      | Location                        |
| -----: | -------: | -----: | --------------: | ----------- | ------------------------------- |
| -27.3% | -26.16ms | 100.0% | 96.0ms → 69.8ms | `0x3689b10` | `file:///opt/firefox/libxul.so` |

###### `0x39ab9cc` (`file:///opt/firefox/libxul.so`)

|  Change |   Delta |              % |            Time | Caller      | Location                        |
| ------: | ------: | -------------: | --------------: | ----------- | ------------------------------- |
| removed | -9.16ms |   21.1% → 0.0% |     9.2ms → 0ms | `0x39925a0` | `file:///opt/firefox/libxul.so` |
|  -26.4% | -6.19ms | 54.2% → 100.0% | 23.5ms → 17.3ms | `0x3994178` | `file:///opt/firefox/libxul.so` |
| removed | -5.58ms |   12.9% → 0.0% |     5.6ms → 0ms | `0x3994504` | `file:///opt/firefox/libxul.so` |
| removed | -3.33ms |    7.7% → 0.0% |     3.3ms → 0ms | `0x3993578` | `file:///opt/firefox/libxul.so` |
| removed | -0.93ms |    2.1% → 0.0% |     0.9ms → 0ms | `0x39aa124` | `file:///opt/firefox/libxul.so` |

###### `0x362002c` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |              % |           Time | Caller      | Location                        |
| -----: | -------: | -------------: | -------------: | ----------- | ------------------------------- |
| -73.2% | -26.78ms | 100.0% → 85.9% | 36.6ms → 9.8ms | `0x361fea4` | `file:///opt/firefox/libxul.so` |
|    new |  +1.61ms |   0.0% → 14.1% |    0ms → 1.6ms | `0x35550e8` | `file:///opt/firefox/libxul.so` |

###### `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|  Change |    Delta |            % |           Time | Caller      | Location                        |
| ------: | -------: | -----------: | -------------: | ----------- | ------------------------------- |
|  -76.5% | -21.48ms | 30.6% → 9.7% | 28.1ms → 6.6ms | `0x3682a30` | `file:///opt/firefox/libxul.so` |
|     new | +11.17ms | 0.0% → 16.4% |   0ms → 11.2ms | `0x5799ba0` | `file:///opt/firefox/libxul.so` |
| removed |  -9.02ms |  9.8% → 0.0% |    9.0ms → 0ms | `0x36827b8` | `file:///opt/firefox/libxul.so` |
| removed |  -8.76ms |  9.5% → 0.0% |    8.8ms → 0ms | `0x5425a24` | `file:///opt/firefox/libxul.so` |
| +180.6% |  +6.16ms | 3.7% → 14.1% |  3.4ms → 9.6ms | `0x8049898` | `file:///opt/firefox/libxul.so` |

###### `0x389fcb4` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |             % |         Time | Caller      | Location                        |
| ------: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
| removed | -21.78ms | 100.0% → 0.0% | 21.8ms → 0ms | `0x3f49580` | `file:///opt/firefox/libxul.so` |

###### `0x373ba78` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |             % |         Time | Caller      | Location                        |
| ------: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
| removed | -21.66ms | 100.0% → 0.0% | 21.7ms → 0ms | `0x36c72f4` | `file:///opt/firefox/libxul.so` |

###### `0x83c3758` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |             % |         Time | Caller      | Location                        |
| ------: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
| removed | -20.03ms | 100.0% → 0.0% | 20.0ms → 0ms | `0x4ef6bb0` | `file:///opt/firefox/libxul.so` |

###### `0x3d47dd0` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |             % |         Time | Caller      | Location                        |
| ------: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
| removed | -19.70ms | 100.0% → 0.0% | 19.7ms → 0ms | `0x3d47800` | `file:///opt/firefox/libxul.so` |

###### `0x9d200` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |          Time | Caller      | Location                        |
| ------: | ------: | ------------: | ------------: | ----------- | ------------------------------- |
|  -94.6% | -6.31ms | 30.5% → 14.6% | 6.7ms → 0.4ms | `0x440304c` | `file:///opt/firefox/libxul.so` |
| removed | -5.98ms |  27.3% → 0.0% |   6.0ms → 0ms | `0x440159c` | `file:///opt/firefox/libxul.so` |
| removed | -3.29ms |  15.1% → 0.0% |   3.3ms → 0ms | `0x851c1ec` | `file:///opt/firefox/libxul.so` |
| removed | -3.13ms |  14.3% → 0.0% |   3.1ms → 0ms | `0x4400d58` | `file:///opt/firefox/libxul.so` |
| removed | -2.79ms |  12.8% → 0.0% |   2.8ms → 0ms | `0x440136c` | `file:///opt/firefox/libxul.so` |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

| Change |    Delta |      % |           Time | Caller          | Location    |
| -----: | -------: | -----: | -------------: | --------------- | ----------- |
| -87.9% | -18.57ms | 100.0% | 21.1ms → 2.6ms | `js::RunScript` | `<unknown>` |

###### `0x33b93c4` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |             % |         Time | Caller      | Location                        |
| ------: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
| removed | -16.19ms | 100.0% → 0.0% | 16.2ms → 0ms | `0x530ce70` | `file:///opt/firefox/libxul.so` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:232102`)

|  Change |    Delta |             % |         Time | Caller                  | Location                                    |
| ------: | -------: | ------------: | -----------: | ----------------------- | ------------------------------------------- |
| removed | -15.20ms | 100.0% → 0.0% | 15.2ms → 0ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702` |

###### `t.treemap/s.paddingRight` (`./node_modules/d3/dist/d3.min.js:2:270687`)

|  Change |    Delta |             % |         Time | Caller                     | Location                                    |
| ------: | -------: | ------------: | -----------: | -------------------------- | ------------------------------------------- |
| removed | -12.45ms | 100.0% → 0.0% | 12.5ms → 0ms | `t.treemap/s.paddingOuter` | `./node_modules/d3/dist/d3.min.js:2:270468` |

###### `Fg` (`./node_modules/d3/dist/d3.min.js:2:156969`)

|  Change |    Delta |             % |         Time | Caller | Location                                    |
| ------: | -------: | ------------: | -----------: | ------ | ------------------------------------------- |
| removed | -10.50ms | 100.0% → 0.0% | 10.5ms → 0ms | `t`    | `./node_modules/d3/dist/d3.min.js:2:257469` |

###### `au` (`./node_modules/d3/dist/d3.min.js:2:79110`)

| Change |   Delta |      % |           Time | Caller   | Location                                   |
| -----: | ------: | -----: | -------------: | -------- | ------------------------------------------ |
| -93.4% | -9.49ms | 100.0% | 10.2ms → 0.7ms | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

| Change |   Delta |      % |            Time | Caller    | Location             |
| -----: | ------: | -----: | --------------: | --------- | -------------------- |
| -31.4% | -8.24ms | 100.0% | 26.2ms → 18.0ms | `forEach` | `self-hosted:107:22` |

###### `render` (`./node_modules/d3/dist/d3.min.js:2:88971`)

|  Change |   Delta |             % |        Time | Caller         | Location                |
| ------: | ------: | ------------: | ----------: | -------------- | ----------------------- |
| removed | -6.35ms | 100.0% → 0.0% | 6.3ms → 0ms | `chartLayouts` | `./workload.mjs:116:24` |

###### `data` (`./node_modules/d3/dist/d3.min.js:2:23459`)

|  Change |    Delta |             % |         Time | Caller         | Location                                   |
| ------: | -------: | ------------: | -----------: | -------------- | ------------------------------------------ |
| removed | -11.14ms | 100.0% → 0.0% | 11.1ms → 0ms | `chartLayouts` | `./workload.mjs:116:24`                    |
|     new |  +4.97ms | 0.0% → 100.0% |  0ms → 5.0ms | `h`            | `./node_modules/d3/dist/d3.min.js:2:12208` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|  Change |   Delta |             % |        Time | Caller   | Location                                   |
| ------: | ------: | ------------: | ----------: | -------- | ------------------------------------------ |
| removed | -7.09ms | 100.0% → 0.0% | 7.1ms → 0ms | `attr`   | `./node_modules/d3/dist/d3.min.js:2:25709` |
|     new | +1.12ms | 0.0% → 100.0% | 0ms → 1.1ms | `remove` | `./node_modules/d3/dist/d3.min.js:2:27077` |

###### `get` (`./node_modules/d3/dist/d3.min.js:2:3756`)

|  Change |   Delta |             % |        Time | Caller | Location                                  |
| ------: | ------: | ------------: | ----------: | ------ | ----------------------------------------- |
| removed | -5.66ms | 100.0% → 0.0% | 5.7ms → 0ms | `t`    | `./node_modules/d3/dist/d3.min.js:2:4909` |

###### `Gd` (`./node_modules/d3/dist/d3.min.js:2:140014`)

|  Change |   Delta |             % |        Time | Caller         | Location                |
| ------: | ------: | ------------: | ----------: | -------------- | ----------------------- |
| removed | -5.31ms | 100.0% → 0.0% | 5.3ms → 0ms | `chartLayouts` | `./workload.mjs:116:24` |

###### `_regioncode` (`./node_modules/d3/dist/d3.min.js:2:93845`)

|  Change |   Delta |             % |        Time | Caller           | Location                                   |
| ------: | ------: | ------------: | ----------: | ---------------- | ------------------------------------------ |
| removed | -4.99ms | 100.0% → 0.0% | 5.0ms → 0ms | `_renderSegment` | `./node_modules/d3/dist/d3.min.js:2:90138` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:152428`)

|  Change |   Delta |             % |        Time | Caller                             | Location                |
| ------: | ------: | ------------: | ----------: | ---------------------------------- | ----------------------- |
| removed | -4.91ms | 100.0% → 0.0% | 4.9ms → 0ms | `globalThis.buildAndRetainDom/</<` | `./workload.mjs:199:25` |

###### `A` (`./node_modules/d3/dist/d3.min.js:2:4192`)

|  Change |   Delta |             % |        Time | Caller | Location                                  |
| ------: | ------: | ------------: | ----------: | ------ | ----------------------------------------- |
| removed | -3.98ms | 100.0% → 0.0% | 4.0ms → 0ms | `get`  | `./node_modules/d3/dist/d3.min.js:2:3756` |

###### `0x850f6f0` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |      % |           Time | Caller             | Location    |
| -----: | -------: | -----: | -------------: | ------------------ | ----------- |
| -86.4% | -15.86ms | 100.0% | 18.4ms → 2.5ms | `(generated code)` | `<unknown>` |

###### `0x33fc880` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |             % |         Time | Caller      | Location                        |
| ------: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
| removed | -15.69ms | 100.0% → 0.0% | 15.7ms → 0ms | `0x33fb72c` | `file:///opt/firefox/libxul.so` |

###### `0x3551398` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |             % |         Time | Caller      | Location                        |
| ------: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
| removed | -15.55ms | 100.0% → 0.0% | 15.6ms → 0ms | `0x35441fc` | `file:///opt/firefox/libxul.so` |

###### `0xe7e4c` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change |    Delta |      % |           Time | Caller      | Location                        |
| -----: | -------: | -----: | -------------: | ----------- | ------------------------------- |
| -99.6% | -15.40ms | 100.0% | 15.5ms → 0.1ms | `0x3aea178` | `file:///opt/firefox/libxul.so` |

###### `0x38a1bc0` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |      % |           Time | Caller      | Location                        |
| -----: | -------: | -----: | -------------: | ----------- | ------------------------------- |
| -93.3% | -15.18ms | 100.0% | 16.3ms → 1.1ms | `0x389f3b8` | `file:///opt/firefox/libxul.so` |

###### `0x3f704` (`file:///opt/firefox/firefox-bin`)

|  Change |   Delta |            % |        Time | Caller      | Location                          |
| ------: | ------: | -----------: | ----------: | ----------- | --------------------------------- |
| removed | -8.70ms | 58.6% → 0.0% | 8.7ms → 0ms | `0x3f318`   | `file:///opt/firefox/firefox-bin` |
| removed | -3.41ms | 22.9% → 0.0% | 3.4ms → 0ms | `0x3d12e38` | `file:///opt/firefox/libxul.so`   |
| removed | -2.75ms | 18.5% → 0.0% | 2.7ms → 0ms | `0x40a3f7c` | `file:///opt/firefox/libxul.so`   |

###### `0x36c0b80` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |             % |         Time | Caller             | Location    |
| ------: | -------: | ------------: | -----------: | ------------------ | ----------- |
| removed | -13.68ms | 100.0% → 0.0% | 13.7ms → 0ms | `(generated code)` | `<unknown>` |

###### `(generated code)` (`<unknown>`)

|  Change |    Delta |            % |           Time | Caller      | Location                                               |
| ------: | -------: | -----------: | -------------: | ----------- | ------------------------------------------------------ |
| +548.9% | +24.26ms | 2.2% → 15.3% | 4.4ms → 28.7ms | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103106 → 2:103087` |
|     new | +14.77ms |  0.0% → 7.9% |   0ms → 14.8ms | `p`         | `./node_modules/d3/dist/d3.min.js:2:77577 → 2:77576`   |
| removed | -14.57ms |  7.3% → 0.0% |   14.6ms → 0ms | `from`      | `./node_modules/d3/dist/d3.min.js:2:94301`             |
| removed | -14.00ms |  7.0% → 0.0% |   14.0ms → 0ms | `hv/w/<`    | `./node_modules/d3/dist/d3.min.js:2:165835`            |
|     new | +13.85ms |  0.0% → 7.4% |   0ms → 13.9ms | `point`     | `./node_modules/d3/dist/d3.min.js:2:131542`            |

###### `96/b.prototype._createToken` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:7219`)

|  Change |   Delta |             % |        Time | Caller                     | Location                                                     |
| ------: | ------: | ------------: | ----------: | -------------------------- | ------------------------------------------------------------ |
| removed | -6.86ms | 100.0% → 0.0% | 6.9ms → 0ms | `96/b.prototype.getTokens` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:6860` |

###### `from` (`self-hosted:475:19`)

|  Change |   Delta |             % |        Time | Caller        | Location                                    |
| ------: | ------: | ------------: | ----------: | ------------- | ------------------------------------------- |
| removed | -3.72ms | 100.0% → 0.0% | 3.7ms → 0ms | `Ag/l.domain` | `./node_modules/d3/dist/d3.min.js:2:155200` |

###### `substring` (`self-hosted:4534:26`)

|  Change |   Delta |             % |        Time | Caller  | Location                                    |
| ------: | ------: | ------------: | ----------: | ------- | ------------------------------------------- |
| removed | -3.05ms | 100.0% → 0.0% | 3.1ms → 0ms | `cf/r<` | `./node_modules/d3/dist/d3.min.js:2:109041` |

###### `forEach` (`self-hosted:107:22`)

|  Change |   Delta |             % |              Time | Caller   | Location                                               |
| ------: | ------: | ------------: | ----------------: | -------- | ------------------------------------------------------ |
|   -5.5% | -9.57ms | 99.5% → 95.3% | 175.2ms → 165.6ms | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113`             |
|     new | +6.10ms |   0.0% → 3.5% |       0ms → 6.1ms | `u`      | `./node_modules/d3/dist/d3.min.js:2:78515 → 2:78514`   |
| +112.3% | +1.05ms |   0.5% → 1.1% |     0.9ms → 2.0ms | `y`      | `./node_modules/d3/dist/d3.min.js:2:223767 → 2:223816` |

###### `isNaN` (`self-hosted:2623:22`)

|  Change |   Delta |             % |        Time | Caller  | Location              |
| ------: | ------: | ------------: | ----------: | ------- | --------------------- |
| removed | -2.02ms | 100.0% → 0.0% | 2.0ms → 0ms | `isNaN` | `self-hosted:2646:22` |

###### `forEach` (`self-hosted:2503:20`)

|  Change |   Delta |             % |        Time | Caller         | Location                |
| ------: | ------: | ------------: | ----------: | -------------- | ----------------------- |
| removed | -1.53ms | 100.0% → 0.0% | 1.5ms → 0ms | `chartLayouts` | `./workload.mjs:116:24` |

###### `loadMessagesForProvider/<.messages<` (`resource:///modules/asrouter/ASRouter.sys.mjs:655:14`)

|  Change |   Delta |             % |        Time | Caller | Location             |
| ------: | ------: | ------------: | ----------: | ------ | -------------------- |
| removed | -1.37ms | 100.0% → 0.0% | 1.4ms → 0ms | `map`  | `self-hosted:125:18` |

###### `map` (`self-hosted:125:18`)

|  Change |   Delta |             % |        Time | Caller | Location                                               |
| ------: | ------: | ------------: | ----------: | ------ | ------------------------------------------------------ |
| removed | -1.19ms | 100.0% → 0.0% | 1.2ms → 0ms | `h`    | `./node_modules/d3/dist/d3.min.js:2:232366 → 2:232415` |

###### `94/e.prototype.eval` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4286`)

|  Change |   Delta |             % |        Time | Caller            | Location                                                     |
| ------: | ------: | ------------: | ----------: | ----------------- | ------------------------------------------------------------ |
| removed | -1.17ms | 100.0% → 0.0% | 1.2ms → 0ms | `95/b.Identifier` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:5705` |

###### `createContextWithTimeout` (`resource://messaging-system/targeting/Targeting.sys.mjs:107:27`)

|  Change |   Delta |             % |        Time | Caller            | Location                                                         |
| ------: | ------: | ------------: | ----------: | ----------------- | ---------------------------------------------------------------- |
| removed | -1.01ms | 100.0% → 0.0% | 1.0ms → 0ms | `evalWithDefault` | `resource://messaging-system/targeting/Targeting.sys.mjs:221:18` |

###### `_setTimeoutOrIsInterval` (`resource://gre/modules/Timer.sys.mjs:37:33`)

|  Change |   Delta |             % |        Time | Caller       | Location                                     |
| ------: | ------: | ------------: | ----------: | ------------ | -------------------------------------------- |
| removed | -0.30ms | 100.0% → 0.0% | 0.3ms → 0ms | `setTimeout` | `resource://gre/modules/Timer.sys.mjs:96:27` |

#### Total time

##### Regressions

Functions with the largest increase in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|   Change |    Delta |            % |            Time | Function                                          | Location                                                      |
| -------: | -------: | -----------: | --------------: | ------------------------------------------------- | ------------------------------------------------------------- |
|  +472.0% | +31.16ms |  0.2% → 1.5% |  6.6ms → 37.8ms | `a`                                               | `./node_modules/d3/dist/d3.min.js:2:244444 → 2:244493`        |
|  +472.0% | +31.16ms |  0.2% → 1.5% |  6.6ms → 37.8ms | `point`                                           | `./node_modules/d3/dist/d3.min.js:2:131561 → 2:131542`        |
|  +472.0% | +31.16ms |  0.2% → 1.5% |  6.6ms → 37.8ms | `Bf`                                              | `./node_modules/d3/dist/d3.min.js:2:112719 → 2:112700`        |
|  +472.0% | +31.16ms |  0.2% → 1.5% |  6.6ms → 37.8ms | `Yf`                                              | `./node_modules/d3/dist/d3.min.js:2:112830 → 2:112811`        |
|  +472.0% | +31.16ms |  0.2% → 1.5% |  6.6ms → 37.8ms | `MultiPolygon`                                    | `./node_modules/d3/dist/d3.min.js:2:112551 → 2:112532`        |
|  +472.0% | +31.16ms |  0.2% → 1.5% |  6.6ms → 37.8ms | `Uf`                                              | `./node_modules/d3/dist/d3.min.js:2:111948 → 2:111929`        |
|  +472.0% | +31.16ms |  0.2% → 1.5% |  6.6ms → 37.8ms | `Lf`                                              | `./node_modules/d3/dist/d3.min.js:2:112923 → 2:112904`        |
|   +29.9% | +21.98ms |  1.8% → 3.9% | 73.6ms → 95.6ms | `0x9d208`                                         | `file:///lib/aarch64-linux-gnu/libc.so.6`                     |
|  +162.5% | +20.66ms |  0.3% → 1.3% | 12.7ms → 33.4ms | `0x3f8f6c4`                                       | `file:///opt/firefox/libxul.so`                               |
|  +162.5% | +20.66ms |  0.3% → 1.3% | 12.7ms → 33.4ms | `0x4ef68e4`                                       | `file:///opt/firefox/libxul.so`                               |
|  +343.8% | +18.52ms |  0.1% → 1.0% |  5.4ms → 23.9ms | `Jh`                                              | `./node_modules/d3/dist/d3.min.js:2:131237 → 2:131218`        |
|      new | +16.65ms |  0.0% → 0.7% |    0ms → 16.6ms | `0x373bd48`                                       | `file:///opt/firefox/libxul.so`                               |
| +3012.0% | +16.11ms | <0.1% → 0.7% |  0.5ms → 16.6ms | `fromPacket`                                      | `chrome://remote/content/marionette/message.sys.mjs:187:20`   |
| +3012.0% | +16.11ms | <0.1% → 0.7% |  0.5ms → 16.6ms | `fromPacket`                                      | `chrome://remote/content/marionette/message.sys.mjs:49:20`    |
| +3012.0% | +16.11ms | <0.1% → 0.7% |  0.5ms → 16.6ms | `onPacket`                                        | `chrome://remote/content/marionette/server.sys.mjs:243:11`    |
| +3012.0% | +16.11ms | <0.1% → 0.7% |  0.5ms → 16.6ms | `_onJSONObjectReady/<`                            | `chrome://remote/content/marionette/transport.sys.mjs:489:38` |
| +3012.0% | +16.11ms | <0.1% → 0.7% |  0.5ms → 16.6ms | `Task _onJSONObjectReady/<[transport.sys.mjs]:JS` | `<unknown>`                                                   |
|  +191.3% | +16.06ms |  0.2% → 1.0% |  8.4ms → 24.4ms | `Su`                                              | `./node_modules/d3/dist/d3.min.js:2:82035 → 2:82034`          |
|      new | +14.77ms |  0.0% → 0.6% |    0ms → 14.8ms | `0x3a0958c`                                       | `file:///opt/firefox/libxul.so`                               |
| +2687.7% | +14.38ms | <0.1% → 0.6% |  0.5ms → 14.9ms | `Command`                                         | `chrome://remote/content/marionette/message.sys.mjs:135:14`   |

###### Third-party

|  Change |    Delta |            % |            Time | Function          | Location                                               |
| ------: | -------: | -----------: | --------------: | ----------------- | ------------------------------------------------------ |
| +472.0% | +31.16ms |  0.2% → 1.5% |  6.6ms → 37.8ms | `a`               | `./node_modules/d3/dist/d3.min.js:2:244444 → 2:244493` |
| +472.0% | +31.16ms |  0.2% → 1.5% |  6.6ms → 37.8ms | `point`           | `./node_modules/d3/dist/d3.min.js:2:131561 → 2:131542` |
| +472.0% | +31.16ms |  0.2% → 1.5% |  6.6ms → 37.8ms | `Bf`              | `./node_modules/d3/dist/d3.min.js:2:112719 → 2:112700` |
| +472.0% | +31.16ms |  0.2% → 1.5% |  6.6ms → 37.8ms | `Yf`              | `./node_modules/d3/dist/d3.min.js:2:112830 → 2:112811` |
| +472.0% | +31.16ms |  0.2% → 1.5% |  6.6ms → 37.8ms | `MultiPolygon`    | `./node_modules/d3/dist/d3.min.js:2:112551 → 2:112532` |
| +472.0% | +31.16ms |  0.2% → 1.5% |  6.6ms → 37.8ms | `Uf`              | `./node_modules/d3/dist/d3.min.js:2:111948 → 2:111929` |
| +472.0% | +31.16ms |  0.2% → 1.5% |  6.6ms → 37.8ms | `Lf`              | `./node_modules/d3/dist/d3.min.js:2:112923 → 2:112904` |
| +343.8% | +18.52ms |  0.1% → 1.0% |  5.4ms → 23.9ms | `Jh`              | `./node_modules/d3/dist/d3.min.js:2:131237 → 2:131218` |
| +191.3% | +16.06ms |  0.2% → 1.0% |  8.4ms → 24.4ms | `Su`              | `./node_modules/d3/dist/d3.min.js:2:82035 → 2:82034`   |
| +362.0% | +14.06ms |  0.1% → 0.7% |  3.9ms → 17.9ms | `update`          | `./node_modules/d3/dist/d3.min.js:2:82533 → 2:82523`   |
|     new | +13.21ms |  0.0% → 0.5% |    0ms → 13.2ms | `Ot`              | `./node_modules/d3/dist/d3.min.js:2:16240`             |
| +192.1% | +12.98ms |  0.2% → 0.8% |  6.8ms → 19.7ms | `remove`          | `./node_modules/d3/dist/d3.min.js:2:27077`             |
| +106.2% | +12.59ms |  0.3% → 1.0% | 11.9ms → 24.4ms | `Lu`              | `./node_modules/d3/dist/d3.min.js:2:94637 → 2:94618`   |
| +761.8% | +12.11ms | <0.1% → 0.6% |  1.6ms → 13.7ms | `Yt`              | `./node_modules/d3/dist/d3.min.js:2:16505`             |
|     new | +11.44ms |  0.0% → 0.5% |    0ms → 11.4ms | `Fg/e.ticks`      | `./node_modules/d3/dist/d3.min.js:2:157381`            |
|     new | +11.44ms |  0.0% → 0.5% |    0ms → 11.4ms | `Fg/e.tickFormat` | `./node_modules/d3/dist/d3.min.js:2:157843`            |
| +461.7% | +10.45ms |  0.1% → 0.5% |  2.3ms → 12.7ms | `_legalize`       | `./node_modules/d3/dist/d3.min.js:2:85298 → 2:85279`   |
|     new |  +9.36ms |  0.0% → 0.4% |     0ms → 9.4ms | `t`               | `./node_modules/d3/dist/d3.min.js:2:257411`            |
|     new |  +9.36ms |  0.0% → 0.4% |     0ms → 9.4ms | `Ag`              | `./node_modules/d3/dist/d3.min.js:2:154779`            |
|     new |  +9.36ms |  0.0% → 0.4% |     0ms → 9.4ms | `Sg`              | `./node_modules/d3/dist/d3.min.js:2:155611`            |

###### Native

|   Change |    Delta |            % |            Time | Function                                          | Location                                  |
| -------: | -------: | -----------: | --------------: | ------------------------------------------------- | ----------------------------------------- |
|   +29.9% | +21.98ms |  1.8% → 3.9% | 73.6ms → 95.6ms | `0x9d208`                                         | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  +162.5% | +20.66ms |  0.3% → 1.3% | 12.7ms → 33.4ms | `0x3f8f6c4`                                       | `file:///opt/firefox/libxul.so`           |
|  +162.5% | +20.66ms |  0.3% → 1.3% | 12.7ms → 33.4ms | `0x4ef68e4`                                       | `file:///opt/firefox/libxul.so`           |
|      new | +16.65ms |  0.0% → 0.7% |    0ms → 16.6ms | `0x373bd48`                                       | `file:///opt/firefox/libxul.so`           |
| +3012.0% | +16.11ms | <0.1% → 0.7% |  0.5ms → 16.6ms | `Task _onJSONObjectReady/<[transport.sys.mjs]:JS` | `<unknown>`                               |
|      new | +14.77ms |  0.0% → 0.6% |    0ms → 14.8ms | `0x3a0958c`                                       | `file:///opt/firefox/libxul.so`           |
|  +698.8% | +13.53ms | <0.1% → 0.6% |  1.9ms → 15.5ms | `Task ChromeUtils::IdleDispatch`                  | `<unknown>`                               |
|      new | +13.01ms |  0.0% → 0.5% |    0ms → 13.0ms | `0x6119d50`                                       | `file:///opt/firefox/libxul.so`           |
|      new | +13.01ms |  0.0% → 0.5% |    0ms → 13.0ms | `0x3479abc`                                       | `file:///opt/firefox/libxul.so`           |
|      new | +13.01ms |  0.0% → 0.5% |    0ms → 13.0ms | `0x3f7cb04`                                       | `file:///opt/firefox/libxul.so`           |
|      new | +13.01ms |  0.0% → 0.5% |    0ms → 13.0ms | `0x3f7c804`                                       | `file:///opt/firefox/libxul.so`           |
|      new | +13.01ms |  0.0% → 0.5% |    0ms → 13.0ms | `0x3f7c768`                                       | `file:///opt/firefox/libxul.so`           |
|      new | +12.64ms |  0.0% → 0.5% |    0ms → 12.6ms | `0x3f8b780`                                       | `file:///opt/firefox/libxul.so`           |
|      new | +12.64ms |  0.0% → 0.5% |    0ms → 12.6ms | `0x4ef69f4`                                       | `file:///opt/firefox/libxul.so`           |
|      new | +12.23ms |  0.0% → 0.5% |    0ms → 12.2ms | `0x3554b2c`                                       | `file:///opt/firefox/libxul.so`           |
|   +84.5% | +12.19ms |  0.4% → 1.1% | 14.4ms → 26.6ms | `0x51f78`                                         | `file:///opt/firefox/firefox-bin`         |
|   +84.5% | +12.19ms |  0.4% → 1.1% | 14.4ms → 26.6ms | `0x3dc1360`                                       | `file:///opt/firefox/libxul.so`           |
|      new | +12.00ms |  0.0% → 0.5% |    0ms → 12.0ms | `0x52004`                                         | `file:///opt/firefox/firefox-bin`         |
|  +463.3% | +11.99ms |  0.1% → 0.6% |  2.6ms → 14.6ms | `0x389fd38`                                       | `file:///opt/firefox/libxul.so`           |
|  +463.3% | +11.99ms |  0.1% → 0.6% |  2.6ms → 14.6ms | `JSRope::flatten`                                 | `<unknown>`                               |

###### Standard library

|   Change |    Delta |            % |           Time | Function                     | Location                                                         |
| -------: | -------: | -----------: | -------------: | ---------------------------- | ---------------------------------------------------------------- |
| +3012.0% | +16.11ms | <0.1% → 0.7% | 0.5ms → 16.6ms | `fromPacket`                 | `chrome://remote/content/marionette/message.sys.mjs:187:20`      |
| +3012.0% | +16.11ms | <0.1% → 0.7% | 0.5ms → 16.6ms | `fromPacket`                 | `chrome://remote/content/marionette/message.sys.mjs:49:20`       |
| +3012.0% | +16.11ms | <0.1% → 0.7% | 0.5ms → 16.6ms | `onPacket`                   | `chrome://remote/content/marionette/server.sys.mjs:243:11`       |
| +3012.0% | +16.11ms | <0.1% → 0.7% | 0.5ms → 16.6ms | `_onJSONObjectReady/<`       | `chrome://remote/content/marionette/transport.sys.mjs:489:38`    |
| +2687.7% | +14.38ms | <0.1% → 0.6% | 0.5ms → 14.9ms | `Command`                    | `chrome://remote/content/marionette/message.sys.mjs:135:14`      |
|      new | +13.71ms |  0.0% → 0.6% |   0ms → 13.7ms | `assert.object`              | `chrome://remote/content/shared/webdriver/Assert.sys.mjs:447:26` |
|  +586.4% | +11.35ms | <0.1% → 0.5% | 1.9ms → 13.3ms | `#timerCallback`             | `resource://gre/modules/DeferredTask.sys.mjs:366:17`             |
|  +586.4% | +11.35ms | <0.1% → 0.5% | 1.9ms → 13.3ms | `#startTimer/callback/<`     | `resource://gre/modules/DeferredTask.sys.mjs:221:33`             |
|  +521.8% | +10.10ms | <0.1% → 0.5% | 1.9ms → 12.0ms | `#runTask`                   | `resource://gre/modules/DeferredTask.sys.mjs:407:17`             |
|  +521.8% | +10.10ms | <0.1% → 0.5% | 1.9ms → 12.0ms | `#timerCallback/<`           | `resource://gre/modules/DeferredTask.sys.mjs:379:14`             |
|      new |  +9.57ms |  0.0% → 0.4% |    0ms → 9.6ms | `#delayedCapture/timeoutId<` | `moz-src:///browser/modules/BrowserThumbnails.sys.mjs:185:45`    |
|      new |  +9.36ms |  0.0% → 0.4% |    0ms → 9.4ms | `FlattenIntoArray`           | `self-hosted:616:26`                                             |
|      new |  +9.36ms |  0.0% → 0.4% |    0ms → 9.4ms | `flatMap`                    | `self-hosted:594:22`                                             |
|      new |  +8.30ms |  0.0% → 0.3% |    0ms → 8.3ms | `_saveNow`                   | `resource://gre/modules/ExtensionParent.sys.mjs:2482:17`         |
|      new |  +8.30ms |  0.0% → 0.3% |    0ms → 8.3ms | `save/this._saveTask<`       | `resource://gre/modules/ExtensionParent.sys.mjs:2507:46`         |
|  +703.7% |  +7.42ms | <0.1% → 0.3% |  1.1ms → 8.5ms | `exec`                       | `self-hosted:4036:31`                                            |
|  +426.1% |  +3.31ms | <0.1% → 0.2% |  0.8ms → 4.1ms | `defineLazy`                 | `resource://gre/modules/XPCOMUtils.sys.mjs:336:13`               |
|  +426.1% |  +3.31ms | <0.1% → 0.2% |  0.8ms → 4.1ms | `declareLazy`                | `resource://gre/modules/XPCOMUtils.sys.mjs:380:14`               |
|      new |  +1.82ms |  0.0% → 0.1% |    0ms → 1.8ms | `truncateToHours`            | `resource://gre/modules/TelemetryUtils.sys.mjs:145:18`           |
|      new |  +1.82ms |  0.0% → 0.1% |    0ms → 1.8ms | `getMetadata`                | `resource://gre/modules/TelemetrySession.sys.mjs:567:36`         |

##### Improvements

Functions with the largest decrease in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

###### Third-party

| Change |     Delta |             % |              Time | Function                | Location                                               |
| -----: | --------: | ------------: | ----------------: | ----------------------- | ------------------------------------------------------ |
| -27.5% | -371.92ms | 33.8% → 39.7% |   1.35s → 982.3ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702 → 2:235751` |
| -27.3% | -371.18ms | 33.9% → 39.9% |   1.36s → 987.6ms | `h`                     | `./node_modules/d3/dist/d3.min.js:2:235607 → 2:235656` |
| -29.7% | -344.53ms | 29.0% → 33.0% |   1.16s → 816.7ms | `Fc.visit`              | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |
| -29.0% | -246.21ms | 21.2% → 24.3% | 848.8ms → 602.6ms | `f`                     | `./node_modules/d3/dist/d3.min.js:2:233452 → 2:233501` |
| -24.0% | -208.17ms | 21.7% → 26.7% | 869.1ms → 660.9ms | `d`                     | `./node_modules/d3/dist/d3.min.js:2:223501 → 2:223550` |
| -70.9% | -190.93ms |   6.7% → 3.2% |  269.4ms → 78.5ms | `select`                | `./node_modules/d3/dist/d3.min.js:2:22328`             |
| -76.2% | -188.97ms |   6.2% → 2.4% |  248.2ms → 59.2ms | `append/<`              | `./node_modules/d3/dist/d3.min.js:2:26793`             |
| -77.0% | -178.21ms |   5.8% → 2.2% |  231.5ms → 53.3ms | `Ot/<`                  | `./node_modules/d3/dist/d3.min.js:2:16259`             |
| -63.7% | -168.33ms |   6.6% → 3.9% |  264.1ms → 95.8ms | `append`                | `./node_modules/d3/dist/d3.min.js:2:26726`             |
| -78.4% | -163.86ms |   5.2% → 1.8% |  208.9ms → 45.0ms | `join`                  | `./node_modules/d3/dist/d3.min.js:2:24162`             |
| -21.9% | -156.45ms | 17.9% → 22.6% | 715.9ms → 559.5ms | `o`                     | `./node_modules/d3/dist/d3.min.js:2:77004`             |
| -21.9% | -156.45ms | 17.9% → 22.6% | 715.9ms → 559.5ms | `iu/i/<`                | `./node_modules/d3/dist/d3.min.js:2:76982`             |
| -20.8% | -148.80ms | 17.9% → 22.9% | 715.9ms → 567.1ms | `i`                     | `./node_modules/d3/dist/d3.min.js:2:76807`             |
| -20.9% | -147.95ms | 17.7% → 22.6% | 707.4ms → 559.5ms | `iu/o/<`                | `./node_modules/d3/dist/d3.min.js:2:77113`             |
| -36.0% | -126.51ms |   8.8% → 9.1% | 351.0ms → 224.5ms | `each`                  | `./node_modules/d3/dist/d3.min.js:2:25558`             |
| -22.5% | -110.51ms | 12.2% → 15.3% | 490.2ms → 379.7ms | `a`                     | `./node_modules/d3/dist/d3.min.js:2:231005 → 2:231054` |
| -36.3% | -104.39ms |   7.2% → 7.4% | 287.4ms → 183.0ms | `attr`                  | `./node_modules/d3/dist/d3.min.js:2:25709`             |
| -46.2% |  -91.33ms |   4.9% → 4.3% | 197.5ms → 106.2ms | `call`                  | `./node_modules/d3/dist/d3.min.js:2:25192`             |
| -49.8% |  -84.36ms |   4.2% → 3.4% |  169.5ms → 85.2ms | `p`                     | `./node_modules/d3/dist/d3.min.js:2:77577 → 2:77576`   |
| -44.7% |  -78.47ms |   4.4% → 3.9% |  175.7ms → 97.2ms | `g`                     | `./node_modules/d3/dist/d3.min.js:2:231166 → 2:231215` |

###### Native

| Change |     Delta |             % |          Time | Function               | Location                                  |
| -----: | --------: | ------------: | ------------: | ---------------------- | ----------------------------------------- |
| -38.2% |   -1.528s |         99.9% | 4.00s → 2.47s | `0x27744`              | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| -38.2% |   -1.528s |         99.9% | 4.00s → 2.47s | `0x27818`              | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| -38.2% |   -1.528s |         99.9% | 4.00s → 2.47s | `0xbe998`              | `file:///opt/firefox/firefox-bin`         |
| -38.4% |   -1.526s | 99.4% → 99.1% | 3.98s → 2.45s | `0x48ad430`            | `file:///opt/firefox/libxul.so`           |
| -38.4% |   -1.526s | 99.4% → 99.1% | 3.98s → 2.45s | `0x48ad2bc`            | `file:///opt/firefox/libxul.so`           |
| -38.3% |   -1.525s | 99.4% → 99.1% | 3.98s → 2.45s | `0x48b1654`            | `file:///opt/firefox/libxul.so`           |
| -37.4% |   -1.417s | 94.7% → 96.0% | 3.79s → 2.38s | `0x368623c`            | `file:///opt/firefox/libxul.so`           |
| -37.2% |   -1.405s | 94.4% → 96.0% | 3.78s → 2.38s | `0x3ae1854`            | `file:///opt/firefox/libxul.so`           |
| -34.7% |   -1.222s | 87.9% → 92.8% | 3.52s → 2.30s | `0x5984f1c`            | `file:///opt/firefox/libxul.so`           |
| -34.3% |   -1.165s | 84.9% → 90.3% | 3.40s → 2.23s | `0xb356c`              | `file:///opt/firefox/firefox-bin`         |
| -34.2% |   -1.164s | 85.0% → 90.4% | 3.40s → 2.24s | `XRE_InitChildProcess` | `<unknown>`                               |
| -34.3% |   -1.164s | 84.8% → 90.0% | 3.39s → 2.23s | `0x368574c`            | `file:///opt/firefox/libxul.so`           |
| -34.4% |   -1.163s | 84.4% → 89.5% | 3.38s → 2.22s | `0x4479404`            | `file:///opt/firefox/libxul.so`           |
| -34.4% |   -1.162s | 84.4% → 89.5% | 3.38s → 2.22s | `0x4ca27c4`            | `file:///opt/firefox/libxul.so`           |
| -34.3% |   -1.152s | 84.0% → 89.3% | 3.36s → 2.21s | `js::RunScript`        | `<unknown>`                               |
| -34.3% |   -1.139s | 82.9% → 88.1% | 3.32s → 2.18s | `0x4551000`            | `file:///opt/firefox/libxul.so`           |
| -33.4% |   -1.084s | 81.0% → 87.2% | 3.24s → 2.16s | `0x3adfdc4`            | `file:///opt/firefox/libxul.so`           |
| -33.4% |   -1.084s | 81.0% → 87.2% | 3.24s → 2.16s | `0x3adfe30`            | `file:///opt/firefox/libxul.so`           |
| -32.7% |   -1.007s | 77.0% → 83.8% | 3.08s → 2.07s | `0x35a9f6c`            | `file:///opt/firefox/libxul.so`           |
| -31.7% | -994.31ms | 78.4% → 86.6% | 3.14s → 2.14s | `0x410e398`            | `file:///opt/firefox/libxul.so`           |

###### JIT

| Change |     Delta |             % |            Time | Function           | Location    |
| -----: | --------: | ------------: | --------------: | ------------------ | ----------- |
| -45.4% | -637.30ms | 35.1% → 31.0% | 1.40s → 767.4ms | `(generated code)` | `<unknown>` |

###### Standard library

|  Change |     Delta |             % |              Time | Function                         | Location                                                                           |
| ------: | --------: | ------------: | ----------------: | -------------------------------- | ---------------------------------------------------------------------------------- |
|  -31.6% | -985.94ms | 78.0% → 86.2% |     3.12s → 2.13s | `receiveMessage`                 | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23` |
|  -31.6% | -985.87ms | 78.0% → 86.2% |     3.12s → 2.13s | `evaluate.sandbox`               | `chrome://remote/content/marionette/evaluate.sys.mjs:77:29`                        |
|  -31.6% | -985.87ms | 78.0% → 86.2% |     3.12s → 2.13s | `executeScript`                  | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22` |
|  -31.5% | -981.32ms | 77.8% → 86.2% |     3.12s → 2.13s | `evaluate.sandbox/promise<`      | `chrome://remote/content/marionette/evaluate.sys.mjs:103:29`                       |
|  -27.7% | -376.53ms | 33.9% → 39.7% |   1.36s → 982.3ms | `forEach`                        | `self-hosted:2503:20`                                                              |
|  -23.6% | -177.73ms | 18.9% → 23.3% | 754.6ms → 576.9ms | `map`                            | `self-hosted:125:18`                                                               |
|  -32.3% | -121.36ms |  9.4% → 10.3% | 375.4ms → 254.1ms | `forEach`                        | `self-hosted:107:22`                                                               |
| removed |  -59.59ms |   1.5% → 0.0% |      59.6ms → 0ms | `loadMessagesFromAllProviders`   | `resource:///modules/asrouter/ASRouter.sys.mjs:1033:37`                            |
| removed |  -30.70ms |   0.8% → 0.0% |      30.7ms → 0ms | `95/b.Identifier`                | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:5705`                       |
| removed |  -30.70ms |   0.8% → 0.0% |      30.7ms → 0ms | `94/e.prototype.eval/<`          | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4339`                       |
| removed |  -29.54ms |   0.7% → 0.0% |      29.5ms → 0ms | `createContextWithTimeout/get/<` | `resource://messaging-system/targeting/Targeting.sys.mjs:118:34`                   |
| removed |  -29.53ms |   0.7% → 0.0% |      29.5ms → 0ms | `get`                            | `resource://messaging-system/targeting/Targeting.sys.mjs:116:10`                   |
|  -92.6% |  -24.43ms |   0.7% → 0.1% |    26.4ms → 2.0ms | `#execute`                       | `chrome://remote/content/marionette/driver.sys.mjs:4427:17`                        |
| removed |  -24.06ms |   0.6% → 0.0% |      24.1ms → 0ms | `93/d.prototype._eval/<`         | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:3655`                       |
| removed |  -19.62ms |   0.5% → 0.0% |      19.6ms → 0ms | `get`                            | `resource://messaging-system/targeting/Targeting.sys.mjs:173:12`                   |
| removed |  -19.62ms |   0.5% → 0.0% |      19.6ms → 0ms | `get`                            | `resource://messaging-system/targeting/Targeting.sys.mjs:69:14`                    |
| removed |  -13.98ms |   0.3% → 0.0% |      14.0ms → 0ms | `97/d.prototype.addToken`        | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:8512`                       |
| removed |  -13.98ms |   0.3% → 0.0% |      14.0ms → 0ms | `97/d.prototype.addTokens`       | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:9171`                       |
| removed |  -12.90ms |   0.3% → 0.0% |      12.9ms → 0ms | `findMatchingMessage`            | `resource:///modules/asrouter/ASRouterTargeting.sys.mjs:2178:28`                   |
| removed |  -12.35ms |   0.3% → 0.0% |      12.4ms → 0ms | `sendTriggerMessage`             | `resource:///modules/asrouter/ASRouter.sys.mjs:2647:27`                            |

##### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `a` (`./node_modules/d3/dist/d3.min.js:2:244493`)

|  Change |    Delta |      % |           Time | Caller | Location                                   |
| ------: | -------: | -----: | -------------: | ------ | ------------------------------------------ |
| +472.0% | +31.16ms | 100.0% | 6.6ms → 37.8ms | `hn/<` | `./node_modules/d3/dist/d3.min.js:2:18176` |

###### `point` (`./node_modules/d3/dist/d3.min.js:2:131542`)

|  Change |    Delta |      % |           Time | Caller | Location                                               |
| ------: | -------: | -----: | -------------: | ------ | ------------------------------------------------------ |
| +472.0% | +31.16ms | 100.0% | 6.6ms → 37.8ms | `Bf`   | `./node_modules/d3/dist/d3.min.js:2:112719 → 2:112700` |

###### `Bf` (`./node_modules/d3/dist/d3.min.js:2:112700`)

|  Change |    Delta |      % |           Time | Caller | Location                                               |
| ------: | -------: | -----: | -------------: | ------ | ------------------------------------------------------ |
| +472.0% | +31.16ms | 100.0% | 6.6ms → 37.8ms | `Yf`   | `./node_modules/d3/dist/d3.min.js:2:112830 → 2:112811` |

###### `Yf` (`./node_modules/d3/dist/d3.min.js:2:112811`)

|  Change |    Delta |      % |           Time | Caller         | Location                                               |
| ------: | -------: | -----: | -------------: | -------------- | ------------------------------------------------------ |
| +472.0% | +31.16ms | 100.0% | 6.6ms → 37.8ms | `MultiPolygon` | `./node_modules/d3/dist/d3.min.js:2:112551 → 2:112532` |

###### `MultiPolygon` (`./node_modules/d3/dist/d3.min.js:2:112532`)

|  Change |    Delta |      % |           Time | Caller | Location                                               |
| ------: | -------: | -----: | -------------: | ------ | ------------------------------------------------------ |
| +472.0% | +31.16ms | 100.0% | 6.6ms → 37.8ms | `Uf`   | `./node_modules/d3/dist/d3.min.js:2:111948 → 2:111929` |

###### `Uf` (`./node_modules/d3/dist/d3.min.js:2:111929`)

|  Change |    Delta |      % |           Time | Caller | Location                                               |
| ------: | -------: | -----: | -------------: | ------ | ------------------------------------------------------ |
| +472.0% | +31.16ms | 100.0% | 6.6ms → 37.8ms | `Lf`   | `./node_modules/d3/dist/d3.min.js:2:112923 → 2:112904` |

###### `Lf` (`./node_modules/d3/dist/d3.min.js:2:112904`)

|  Change |    Delta |      % |           Time | Caller | Location                                               |
| ------: | -------: | -----: | -------------: | ------ | ------------------------------------------------------ |
| +472.0% | +31.16ms | 100.0% | 6.6ms → 37.8ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:244444 → 2:244493` |

###### `0x9d208` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|  Change |    Delta |            % |           Time | Caller      | Location                          |
| ------: | -------: | -----------: | -------------: | ----------- | --------------------------------- |
| +237.3% | +13.02ms | 7.5% → 19.4% | 5.5ms → 18.5ms | `0x851c1ec` | `file:///opt/firefox/libxul.so`   |
| +361.7% | +12.25ms | 4.6% → 16.4% | 3.4ms → 15.6ms | `0x440304c` | `file:///opt/firefox/libxul.so`   |
|     new |  +8.83ms |  0.0% → 9.2% |    0ms → 8.8ms | `0x33be100` | `file:///opt/firefox/libxul.so`   |
|  -77.2% |  -6.82ms | 12.0% → 2.1% |  8.8ms → 2.0ms | `0x6e144`   | `file:///opt/firefox/firefox-bin` |
| removed |  -4.30ms |  5.8% → 0.0% |    4.3ms → 0ms | `0x4033b98` | `file:///opt/firefox/libxul.so`   |

###### `0x3f8f6c4` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |      % |            Time | Caller      | Location                        |
| ------: | -------: | -----: | --------------: | ----------- | ------------------------------- |
| +162.5% | +20.66ms | 100.0% | 12.7ms → 33.4ms | `0x4ef68e4` | `file:///opt/firefox/libxul.so` |

###### `0x4ef68e4` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |      % |            Time | Caller      | Location                        |
| ------: | -------: | -----: | --------------: | ----------- | ------------------------------- |
| +162.5% | +20.66ms | 100.0% | 12.7ms → 33.4ms | `0x3f87d40` | `file:///opt/firefox/libxul.so` |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

|  Change |    Delta |      % |           Time | Caller  | Location                                               |
| ------: | -------: | -----: | -------------: | ------- | ------------------------------------------------------ |
| +343.8% | +18.52ms | 100.0% | 5.4ms → 23.9ms | `point` | `./node_modules/d3/dist/d3.min.js:2:131561 → 2:131542` |

###### `0x373bd48` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +16.65ms | 0.0% → 100.0% | 0ms → 16.6ms | `0x36c72ac` | `file:///opt/firefox/libxul.so` |

###### `fromPacket` (`chrome://remote/content/marionette/message.sys.mjs:187:20`)

|   Change |    Delta |      % |           Time | Caller       | Location                                                   |
| -------: | -------: | -----: | -------------: | ------------ | ---------------------------------------------------------- |
| +3012.0% | +16.11ms | 100.0% | 0.5ms → 16.6ms | `fromPacket` | `chrome://remote/content/marionette/message.sys.mjs:49:20` |

###### `fromPacket` (`chrome://remote/content/marionette/message.sys.mjs:49:20`)

|   Change |    Delta |      % |           Time | Caller     | Location                                                   |
| -------: | -------: | -----: | -------------: | ---------- | ---------------------------------------------------------- |
| +3012.0% | +16.11ms | 100.0% | 0.5ms → 16.6ms | `onPacket` | `chrome://remote/content/marionette/server.sys.mjs:243:11` |

###### `onPacket` (`chrome://remote/content/marionette/server.sys.mjs:243:11`)

|   Change |    Delta |      % |           Time | Caller                 | Location                                                      |
| -------: | -------: | -----: | -------------: | ---------------------- | ------------------------------------------------------------- |
| +3012.0% | +16.11ms | 100.0% | 0.5ms → 16.6ms | `_onJSONObjectReady/<` | `chrome://remote/content/marionette/transport.sys.mjs:489:38` |

###### `_onJSONObjectReady/<` (`chrome://remote/content/marionette/transport.sys.mjs:489:38`)

|   Change |    Delta |      % |           Time | Caller          | Location    |
| -------: | -------: | -----: | -------------: | --------------- | ----------- |
| +3012.0% | +16.11ms | 100.0% | 0.5ms → 16.6ms | `js::RunScript` | `<unknown>` |

###### `Task _onJSONObjectReady/<[transport.sys.mjs]:JS` (`<unknown>`)

|   Change |    Delta |      % |           Time | Caller      | Location                        |
| -------: | -------: | -----: | -------------: | ----------- | ------------------------------- |
| +3012.0% | +16.11ms | 100.0% | 0.5ms → 16.6ms | `0x3ae046c` | `file:///opt/firefox/libxul.so` |

###### `Su` (`./node_modules/d3/dist/d3.min.js:2:82034`)

|  Change |    Delta |      % |           Time | Caller | Location                                             |
| ------: | -------: | -----: | -------------: | ------ | ---------------------------------------------------- |
| +191.3% | +16.06ms | 100.0% | 8.4ms → 24.4ms | `Lu`   | `./node_modules/d3/dist/d3.min.js:2:94637 → 2:94618` |

###### `0x3a0958c` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +14.77ms | 0.0% → 100.0% | 0ms → 14.8ms | `0x3f8f6c4` | `file:///opt/firefox/libxul.so` |

###### `Command` (`chrome://remote/content/marionette/message.sys.mjs:135:14`)

|   Change |    Delta |      % |           Time | Caller       | Location                                                    |
| -------: | -------: | -----: | -------------: | ------------ | ----------------------------------------------------------- |
| +2687.7% | +14.38ms | 100.0% | 0.5ms → 14.9ms | `fromPacket` | `chrome://remote/content/marionette/message.sys.mjs:187:20` |

###### `update` (`./node_modules/d3/dist/d3.min.js:2:82523`)

|   Change |    Delta |              % |           Time | Caller      | Location                                   |
| -------: | -------: | -------------: | -------------: | ----------- | ------------------------------------------ |
| +1007.2% | +16.32ms | 41.7% → 100.0% | 1.6ms → 17.9ms | `0x35a9f6c` | `file:///opt/firefox/libxul.so`            |
|  removed |  -2.26ms |   58.3% → 0.0% |    2.3ms → 0ms | `Su`        | `./node_modules/d3/dist/d3.min.js:2:82035` |

###### `Ot` (`./node_modules/d3/dist/d3.min.js:2:16240`)

| Change |    Delta |             % |         Time | Caller | Location                                   |
| -----: | -------: | ------------: | -----------: | ------ | ------------------------------------------ |
|    new | +13.21ms | 0.0% → 100.0% | 0ms → 13.2ms | `Yt`   | `./node_modules/d3/dist/d3.min.js:2:16505` |

###### `remove` (`./node_modules/d3/dist/d3.min.js:2:27077`)

|  Change |    Delta |      % |           Time | Caller                         | Location              |
| ------: | -------: | -----: | -------------: | ------------------------------ | --------------------- |
| +192.1% | +12.98ms | 100.0% | 6.8ms → 19.7ms | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32` |

###### `Lu` (`./node_modules/d3/dist/d3.min.js:2:94618`)

|  Change |    Delta |      % |            Time | Caller | Location                                             |
| ------: | -------: | -----: | --------------: | ------ | ---------------------------------------------------- |
| +106.2% | +12.59ms | 100.0% | 11.9ms → 24.4ms | `from` | `./node_modules/d3/dist/d3.min.js:2:94301 → 2:94282` |

###### `Yt` (`./node_modules/d3/dist/d3.min.js:2:16505`)

|  Change |    Delta |      % |           Time | Caller   | Location                                   |
| ------: | -------: | -----: | -------------: | -------- | ------------------------------------------ |
| +761.8% | +12.11ms | 100.0% | 1.6ms → 13.7ms | `append` | `./node_modules/d3/dist/d3.min.js:2:26726` |

###### `Fg/e.ticks` (`./node_modules/d3/dist/d3.min.js:2:157381`)

| Change |    Delta |             % |         Time | Caller      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +11.44ms | 0.0% → 100.0% | 0ms → 11.4ms | `0x35af834` | `file:///opt/firefox/libxul.so` |

###### `Fg/e.tickFormat` (`./node_modules/d3/dist/d3.min.js:2:157843`)

| Change |    Delta |             % |         Time | Caller          | Location    |
| -----: | -------: | ------------: | -----------: | --------------- | ----------- |
|    new | +11.44ms | 0.0% → 100.0% | 0ms → 11.4ms | `js::RunScript` | `<unknown>` |

###### `_legalize` (`./node_modules/d3/dist/d3.min.js:2:85279`)

|  Change |    Delta |      % |           Time | Caller   | Location                                             |
| ------: | -------: | -----: | -------------: | -------- | ---------------------------------------------------- |
| +461.7% | +10.45ms | 100.0% | 2.3ms → 12.7ms | `update` | `./node_modules/d3/dist/d3.min.js:2:82533 → 2:82523` |

###### `t` (`./node_modules/d3/dist/d3.min.js:2:257411`)

| Change |   Delta |             % |        Time | Caller     | Location                                    |
| -----: | ------: | ------------: | ----------: | ---------- | ------------------------------------------- |
|    new | +9.36ms | 0.0% → 100.0% | 0ms → 9.4ms | `t/n.copy` | `./node_modules/d3/dist/d3.min.js:2:257447` |

###### `Ag` (`./node_modules/d3/dist/d3.min.js:2:154779`)

| Change |   Delta |             % |        Time | Caller | Location                                    |
| -----: | ------: | ------------: | ----------: | ------ | ------------------------------------------- |
|    new | +9.36ms | 0.0% → 100.0% | 0ms → 9.4ms | `Sg`   | `./node_modules/d3/dist/d3.min.js:2:155611` |

###### `Sg` (`./node_modules/d3/dist/d3.min.js:2:155611`)

| Change |   Delta |             % |        Time | Caller | Location                                    |
| -----: | ------: | ------------: | ----------: | ------ | ------------------------------------------- |
|    new | +9.36ms | 0.0% → 100.0% | 0ms → 9.4ms | `t`    | `./node_modules/d3/dist/d3.min.js:2:257411` |

###### `Task ChromeUtils::IdleDispatch` (`<unknown>`)

|  Change |    Delta |      % |           Time | Caller      | Location                        |
| ------: | -------: | -----: | -------------: | ----------- | ------------------------------- |
| +698.8% | +13.53ms | 100.0% | 1.9ms → 15.5ms | `0x3ae06c0` | `file:///opt/firefox/libxul.so` |

###### `0x6119d50` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +13.01ms | 0.0% → 100.0% | 0ms → 13.0ms | `0x3479abc` | `file:///opt/firefox/libxul.so` |

###### `0x3479abc` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +13.01ms | 0.0% → 100.0% | 0ms → 13.0ms | `0x3f7cb04` | `file:///opt/firefox/libxul.so` |

###### `0x3f7cb04` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +13.01ms | 0.0% → 100.0% | 0ms → 13.0ms | `0x3f7c804` | `file:///opt/firefox/libxul.so` |

###### `0x3f7c804` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +13.01ms | 0.0% → 100.0% | 0ms → 13.0ms | `0x3f7c768` | `file:///opt/firefox/libxul.so` |

###### `0x3f7c768` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +13.01ms | 0.0% → 100.0% | 0ms → 13.0ms | `0x35d9004` | `file:///opt/firefox/libxul.so` |

###### `0x3f8b780` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +12.64ms | 0.0% → 100.0% | 0ms → 12.6ms | `0x4ef69f4` | `file:///opt/firefox/libxul.so` |

###### `0x4ef69f4` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +12.64ms | 0.0% → 100.0% | 0ms → 12.6ms | `0x3f87d40` | `file:///opt/firefox/libxul.so` |

###### `0x3554b2c` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Caller             | Location    |
| -----: | -------: | ------------: | -----------: | ------------------ | ----------- |
|    new | +12.23ms | 0.0% → 100.0% | 0ms → 12.2ms | `(generated code)` | `<unknown>` |

###### `0x51f78` (`file:///opt/firefox/firefox-bin`)

| Change |    Delta |      % |            Time | Caller      | Location                        |
| -----: | -------: | -----: | --------------: | ----------- | ------------------------------- |
| +84.5% | +12.19ms | 100.0% | 14.4ms → 26.6ms | `0x3dc1360` | `file:///opt/firefox/libxul.so` |

###### `0x3dc1360` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |      % |            Time | Caller      | Location                        |
| -----: | -------: | -----: | --------------: | ----------- | ------------------------------- |
| +84.5% | +12.19ms | 100.0% | 14.4ms → 26.6ms | `0x530ce50` | `file:///opt/firefox/libxul.so` |

###### `0x52004` (`file:///opt/firefox/firefox-bin`)

| Change |    Delta |             % |         Time | Caller    | Location                          |
| -----: | -------: | ------------: | -----------: | --------- | --------------------------------- |
|    new | +12.00ms | 0.0% → 100.0% | 0ms → 12.0ms | `0x51f78` | `file:///opt/firefox/firefox-bin` |

###### `0x389fd38` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |      % |           Time | Caller      | Location                        |
| ------: | -------: | -----: | -------------: | ----------- | ------------------------------- |
| +463.3% | +11.99ms | 100.0% | 2.6ms → 14.6ms | `0x3f49580` | `file:///opt/firefox/libxul.so` |

###### `JSRope::flatten` (`<unknown>`)

|  Change |    Delta |      % |           Time | Caller                 | Location    |
| ------: | -------: | -----: | -------------: | ---------------------- | ----------- |
| +463.3% | +11.99ms | 100.0% | 2.6ms → 14.6ms | `Element.setAttribute` | `<unknown>` |

###### `assert.object` (`chrome://remote/content/shared/webdriver/Assert.sys.mjs:447:26`)

| Change |    Delta |             % |         Time | Caller    | Location                                                    |
| -----: | -------: | ------------: | -----------: | --------- | ----------------------------------------------------------- |
|    new | +13.71ms | 0.0% → 100.0% | 0ms → 13.7ms | `Command` | `chrome://remote/content/marionette/message.sys.mjs:135:14` |

###### `#timerCallback` (`resource://gre/modules/DeferredTask.sys.mjs:366:17`)

|  Change |    Delta |              % |           Time | Caller                   | Location                                             |
| ------: | -------: | -------------: | -------------: | ------------------------ | ---------------------------------------------------- |
| +521.8% | +10.10ms | 100.0% → 90.6% | 1.9ms → 12.0ms | `#startTimer/callback/<` | `resource://gre/modules/DeferredTask.sys.mjs:221:33` |
|     new |  +1.25ms |    0.0% → 9.4% |    0ms → 1.3ms | `js::RunScript`          | `<unknown>`                                          |

###### `#startTimer/callback/<` (`resource://gre/modules/DeferredTask.sys.mjs:221:33`)

|  Change |    Delta |             % |         Time | Caller          | Location                        |
| ------: | -------: | ------------: | -----------: | --------------- | ------------------------------- |
|     new | +13.29ms | 0.0% → 100.0% | 0ms → 13.3ms | `0x35a2a54`     | `file:///opt/firefox/libxul.so` |
| removed |  -1.94ms | 100.0% → 0.0% |  1.9ms → 0ms | `js::RunScript` | `<unknown>`                     |

###### `#runTask` (`resource://gre/modules/DeferredTask.sys.mjs:407:17`)

|  Change |    Delta |      % |           Time | Caller             | Location                                             |
| ------: | -------: | -----: | -------------: | ------------------ | ---------------------------------------------------- |
| +521.8% | +10.10ms | 100.0% | 1.9ms → 12.0ms | `#timerCallback/<` | `resource://gre/modules/DeferredTask.sys.mjs:379:14` |

###### `#timerCallback/<` (`resource://gre/modules/DeferredTask.sys.mjs:379:14`)

| Change |   Delta |              % |          Time | Caller           | Location                                             |
| -----: | ------: | -------------: | ------------: | ---------------- | ---------------------------------------------------- |
|    new | +8.30ms |   0.0% → 69.0% |   0ms → 8.3ms | `js::RunScript`  | `<unknown>`                                          |
| +93.0% | +1.80ms | 100.0% → 31.0% | 1.9ms → 3.7ms | `#timerCallback` | `resource://gre/modules/DeferredTask.sys.mjs:366:17` |

###### `#delayedCapture/timeoutId<` (`moz-src:///browser/modules/BrowserThumbnails.sys.mjs:185:45`)

| Change |   Delta |             % |        Time | Caller          | Location    |
| -----: | ------: | ------------: | ----------: | --------------- | ----------- |
|    new | +9.57ms | 0.0% → 100.0% | 0ms → 9.6ms | `js::RunScript` | `<unknown>` |

###### `FlattenIntoArray` (`self-hosted:616:26`)

| Change |   Delta |             % |        Time | Caller      | Location                        |
| -----: | ------: | ------------: | ----------: | ----------- | ------------------------------- |
|    new | +9.36ms | 0.0% → 100.0% | 0ms → 9.4ms | `0x35a9f6c` | `file:///opt/firefox/libxul.so` |

###### `flatMap` (`self-hosted:594:22`)

| Change |   Delta |             % |        Time | Caller                         | Location              |
| -----: | ------: | ------------: | ----------: | ------------------------------ | --------------------- |
|    new | +9.36ms | 0.0% → 100.0% | 0ms → 9.4ms | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32` |

###### `_saveNow` (`resource://gre/modules/ExtensionParent.sys.mjs:2482:17`)

| Change |   Delta |             % |        Time | Caller                 | Location                                                 |
| -----: | ------: | ------------: | ----------: | ---------------------- | -------------------------------------------------------- |
|    new | +8.30ms | 0.0% → 100.0% | 0ms → 8.3ms | `save/this._saveTask<` | `resource://gre/modules/ExtensionParent.sys.mjs:2507:46` |

###### `save/this._saveTask<` (`resource://gre/modules/ExtensionParent.sys.mjs:2507:46`)

| Change |   Delta |             % |        Time | Caller          | Location    |
| -----: | ------: | ------------: | ----------: | --------------- | ----------- |
|    new | +8.30ms | 0.0% → 100.0% | 0ms → 8.3ms | `js::RunScript` | `<unknown>` |

###### `exec` (`self-hosted:4036:31`)

|  Change |   Delta |             % |        Time | Caller          | Location                                    |
| ------: | ------: | ------------: | ----------: | --------------- | ------------------------------------------- |
|     new | +8.47ms | 0.0% → 100.0% | 0ms → 8.5ms | `Jc`            | `./node_modules/d3/dist/d3.min.js:2:107030` |
| removed | -1.05ms | 100.0% → 0.0% | 1.1ms → 0ms | `js::RunScript` | `<unknown>`                                 |

###### `defineLazy` (`resource://gre/modules/XPCOMUtils.sys.mjs:336:13`)

|  Change |   Delta |             % |        Time | Caller        | Location                                           |
| ------: | ------: | ------------: | ----------: | ------------- | -------------------------------------------------- |
|     new | +4.08ms | 0.0% → 100.0% | 0ms → 4.1ms | `0x35a9f6c`   | `file:///opt/firefox/libxul.so`                    |
| removed | -0.78ms | 100.0% → 0.0% | 0.8ms → 0ms | `declareLazy` | `resource://gre/modules/XPCOMUtils.sys.mjs:380:14` |

###### `declareLazy` (`resource://gre/modules/XPCOMUtils.sys.mjs:380:14`)

|  Change |   Delta |             % |        Time | Caller        | Location                                                |
| ------: | ------: | ------------: | ----------: | ------------- | ------------------------------------------------------- |
|     new | +4.08ms | 0.0% → 100.0% | 0ms → 4.1ms | `(anonymous)` | `resource://gre/modules/ExtensionProcessScript.sys.mjs` |
| removed | -0.78ms | 100.0% → 0.0% | 0.8ms → 0ms | `(anonymous)` | `resource://gre/modules/ExtensionUtils.sys.mjs`         |

###### `truncateToHours` (`resource://gre/modules/TelemetryUtils.sys.mjs:145:18`)

| Change |   Delta |             % |        Time | Caller        | Location                                                 |
| -----: | ------: | ------------: | ----------: | ------------- | -------------------------------------------------------- |
|    new | +1.82ms | 0.0% → 100.0% | 0ms → 1.8ms | `getMetadata` | `resource://gre/modules/TelemetrySession.sys.mjs:567:36` |

###### `getMetadata` (`resource://gre/modules/TelemetrySession.sys.mjs:567:36`)

| Change |   Delta |             % |        Time | Caller        | Location                                                 |
| -----: | ------: | ------------: | ----------: | ------------- | -------------------------------------------------------- |
|    new | +1.82ms | 0.0% → 100.0% | 0ms → 1.8ms | `getMetadata` | `resource://gre/modules/TelemetrySession.sys.mjs:200:14` |

###### `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |      % |          Time | Caller    | Location                                  |
| -----: | ------: | -----: | ------------: | --------- | ----------------------------------------- |
| -38.2% | -1.528s | 100.0% | 4.00s → 2.47s | `0x27818` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x27818` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |      % |          Time | Caller    | Location                          |
| -----: | ------: | -----: | ------------: | --------- | --------------------------------- |
| -38.2% | -1.528s | 100.0% | 4.00s → 2.47s | `0xbe998` | `file:///opt/firefox/firefox-bin` |

###### `0x48ad430` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |      % |          Time | Caller      | Location                        |
| -----: | ------: | -----: | ------------: | ----------- | ------------------------------- |
| -38.4% | -1.526s | 100.0% | 3.98s → 2.45s | `0x48ad2bc` | `file:///opt/firefox/libxul.so` |

###### `0x48ad2bc` (`file:///opt/firefox/libxul.so`)

| Change |     Delta |             % |              Time | Caller      | Location                        |
| -----: | --------: | ------------: | ----------------: | ----------- | ------------------------------- |
| -34.4% |   -1.163s | 84.9% → 90.3% |     3.38s → 2.22s | `0x4479404` | `file:///opt/firefox/libxul.so` |
| -60.5% | -363.40ms |  15.1% → 9.7% | 601.0ms → 237.5ms | `0x4e126d8` | `file:///opt/firefox/libxul.so` |

###### `0x48b1654` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |             % |          Time | Caller      | Location                        |
| -----: | ------: | ------------: | ------------: | ----------- | ------------------------------- |
| -38.4% | -1.526s |        100.0% | 3.98s → 2.45s | `0x48ad430` | `file:///opt/firefox/libxul.so` |
| -34.4% | -1.162s | 84.9% → 90.3% | 3.38s → 2.22s | `0x4ca27c4` | `file:///opt/firefox/libxul.so` |

###### `0x368623c` (`file:///opt/firefox/libxul.so`)

| Change |     Delta |             % |              Time | Caller      | Location                        |
| -----: | --------: | ------------: | ----------------: | ----------- | ------------------------------- |
| -33.4% |   -1.084s | 85.5% → 90.9% |     3.24s → 2.16s | `0x368574c` | `file:///opt/firefox/libxul.so` |
| -60.6% | -332.85ms |  14.5% → 9.1% | 549.1ms → 216.3ms | `0x36856a8` | `file:///opt/firefox/libxul.so` |

###### `0x3ae1854` (`file:///opt/firefox/libxul.so`)

|  Change |     Delta |             % |             Time | Caller                                       | Location    |
| ------: | --------: | ------------: | ---------------: | -------------------------------------------- | ----------- |
|  -31.5% | -983.10ms | 82.5% → 89.8% |    3.12s → 2.13s | `Task PWindowGlobal::Msg_RawMessage`         | `<unknown>` |
|  -76.1% | -126.37ms |   4.4% → 1.7% | 166.2ms → 39.8ms | `Task CCGCScheduler::EnsureGCRunner`         | `<unknown>` |
| removed | -101.51ms |   2.7% → 0.0% |    101.5ms → 0ms | `Task PBackgroundIDBRequest::Msg___delete__` | `<unknown>` |
|  -60.8% |  -57.41ms |   2.5% → 1.6% |  94.4ms → 36.9ms | `Task nsThreadSyncDispatch`                  | `<unknown>` |
|  -69.3% |  -49.86ms |   1.9% → 0.9% |  72.0ms → 22.1ms | `Task EnsureCCRunner::CCRunnerFired`         | `<unknown>` |

###### `0x5984f1c` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |      % |          Time | Caller      | Location                        |
| -----: | ------: | -----: | ------------: | ----------- | ------------------------------- |
| -34.7% | -1.222s | 100.0% | 3.52s → 2.30s | `0x3ae1854` | `file:///opt/firefox/libxul.so` |

###### `0xb356c` (`file:///opt/firefox/firefox-bin`)

| Change |   Delta |      % |          Time | Caller    | Location                                  |
| -----: | ------: | -----: | ------------: | --------- | ----------------------------------------- |
| -34.3% | -1.165s | 100.0% | 3.40s → 2.23s | `0x27744` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `XRE_InitChildProcess` (`<unknown>`)

| Change |   Delta |     % |          Time | Caller    | Location                          |
| -----: | ------: | ----: | ------------: | --------- | --------------------------------- |
| -34.3% | -1.165s | 99.9% | 3.40s → 2.23s | `0xb356c` | `file:///opt/firefox/firefox-bin` |

###### `0x368574c` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |      % |          Time | Caller      | Location                        |
| -----: | ------: | -----: | ------------: | ----------- | ------------------------------- |
| -34.3% | -1.164s | 100.0% | 3.39s → 2.23s | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x4479404` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |      % |          Time | Caller      | Location                        |
| -----: | ------: | -----: | ------------: | ----------- | ------------------------------- |
| -34.4% | -1.163s | 100.0% | 3.38s → 2.22s | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x4ca27c4` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |      % |          Time | Caller                 | Location    |
| -----: | ------: | -----: | ------------: | ---------------------- | ----------- |
| -34.4% | -1.162s | 100.0% | 3.38s → 2.22s | `XRE_InitChildProcess` | `<unknown>` |

###### `js::RunScript` (`<unknown>`)

| Change |     Delta |             % |             Time | Caller      | Location                                   |
| -----: | --------: | ------------: | ---------------: | ----------- | ------------------------------------------ |
| -31.6% | -989.77ms | 93.2% → 97.0% |    3.13s → 2.14s | `0x410e398` | `file:///opt/firefox/libxul.so`            |
| -31.5% | -983.36ms | 92.7% → 96.5% |    3.12s → 2.13s | `0x3b7c620` | `file:///opt/firefox/libxul.so`            |
| -31.4% | -978.55ms | 92.6% → 96.5% |    3.11s → 2.13s | `0x359f9bc` | `file:///opt/firefox/libxul.so`            |
| -31.1% | -974.32ms | 93.1% → 97.6% |    3.13s → 2.16s | `0x35a0cfc` | `file:///opt/firefox/libxul.so`            |
| -76.3% | -171.96ms |   6.7% → 2.4% | 225.3ms → 53.3ms | `append/<`  | `./node_modules/d3/dist/d3.min.js:2:26793` |

###### `0x4551000` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |      % |          Time | Caller      | Location                        |
| -----: | ------: | -----: | ------------: | ----------- | ------------------------------- |
| -34.3% | -1.139s | 100.0% | 3.32s → 2.18s | `0x5984f1c` | `file:///opt/firefox/libxul.so` |

###### `0x3adfdc4` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |      % |          Time | Caller      | Location                        |
| -----: | ------: | -----: | ------------: | ----------- | ------------------------------- |
| -33.4% | -1.084s | 100.0% | 3.24s → 2.16s | `0x368623c` | `file:///opt/firefox/libxul.so` |

###### `0x3adfe30` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |      % |          Time | Caller      | Location                        |
| -----: | ------: | -----: | ------------: | ----------- | ------------------------------- |
| -33.4% | -1.084s | 100.0% | 3.24s → 2.16s | `0x3adfdc4` | `file:///opt/firefox/libxul.so` |

###### `0x35a9f6c` (`file:///opt/firefox/libxul.so`)

|  Change |     Delta |              % |          Time | Caller      | Location                        |
| ------: | --------: | -------------: | ------------: | ----------- | ------------------------------- |
|  -31.7% | -961.37ms | 98.5% → 100.0% | 3.04s → 2.07s | `0x410d548` | `file:///opt/firefox/libxul.so` |
| removed |  -45.20ms |    1.5% → 0.0% |  45.2ms → 0ms | `0x35bfee4` | `file:///opt/firefox/libxul.so` |
|     new |   +0.53ms |   0.0% → <0.1% |   0ms → 0.5ms | `0x381a238` | `file:///opt/firefox/libxul.so` |

###### `0x410e398` (`file:///opt/firefox/libxul.so`)

| Change |     Delta |             % |            Time | Caller      | Location                        |
| -----: | --------: | ------------: | --------------: | ----------- | ------------------------------- |
| -31.4% | -978.55ms | 99.2% → 99.5% |   3.11s → 2.13s | `0x3d57c58` | `file:///opt/firefox/libxul.so` |
| -31.3% | -966.86ms | 98.4% → 99.0% |   3.09s → 2.12s | `0x410e0d0` | `file:///opt/firefox/libxul.so` |
| -59.9% |  -15.76ms |   0.8% → 0.5% | 26.3ms → 10.5ms | `0x410e5fc` | `file:///opt/firefox/libxul.so` |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235751`)

| Change |     Delta |              % |            Time | Caller          | Location              |
| -----: | --------: | -------------: | --------------: | --------------- | --------------------- |
| -27.6% | -374.35ms | 100.0% → 99.8% | 1.35s → 979.9ms | `forEach`       | `self-hosted:2503:20` |
|    new |   +2.43ms |    0.0% → 0.2% |     0ms → 2.4ms | `js::RunScript` | `<unknown>`           |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235656`)

|  Change |     Delta |             % |            Time | Caller          | Location                        |
| ------: | --------: | ------------: | --------------: | --------------- | ------------------------------- |
|  -30.5% | -401.92ms | 97.0% → 92.8% | 1.32s → 916.3ms | `chartLayouts`  | `./workload.mjs:116:24`         |
| +102.5% |  +20.20ms |   1.5% → 4.0% | 19.7ms → 39.9ms | `0x35a9f6c`     | `file:///opt/firefox/libxul.so` |
|  +50.6% |  +10.53ms |   1.5% → 3.2% | 20.8ms → 31.4ms | `js::RunScript` | `<unknown>`                     |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

| Change |     Delta |             % |              Time | Caller | Location                                               |
| -----: | --------: | ------------: | ----------------: | ------ | ------------------------------------------------------ |
| -31.6% | -228.78ms | 62.4% → 60.8% | 725.0ms → 496.2ms | `f`    | `./node_modules/d3/dist/d3.min.js:2:233452 → 2:233501` |
| -26.5% | -115.76ms | 37.6% → 39.2% | 436.2ms → 320.5ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231005 → 2:231054` |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|  Change |     Delta |           % |              Time | Caller                  | Location                                               |
| ------: | --------: | ----------: | ----------------: | ----------------------- | ------------------------------------------------------ |
|  -29.0% | -245.48ms |       99.7% | 846.1ms → 600.6ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702 → 2:235751` |
| removed |   -2.18ms | 0.3% → 0.0% |       2.2ms → 0ms | `0x35a9f6c`             | `file:///opt/firefox/libxul.so`                        |
| +258.7% |   +1.45ms | 0.1% → 0.3% |     0.6ms → 2.0ms | `js::RunScript`         | `<unknown>`                                            |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223550`)

| Change |     Delta |             % |              Time | Caller          | Location                |
| -----: | --------: | ------------: | ----------------: | --------------- | ----------------------- |
| -22.9% | -190.93ms | 96.0% → 97.4% | 834.7ms → 643.8ms | `chartLayouts`  | `./workload.mjs:116:24` |
| -50.2% |  -17.25ms |   4.0% → 2.6% |   34.4ms → 17.1ms | `js::RunScript` | `<unknown>`             |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|  Change |     Delta |             % |             Time | Caller                           | Location                                   |
| ------: | --------: | ------------: | ---------------: | -------------------------------- | ------------------------------------------ |
|  -71.5% | -183.33ms | 95.1% → 93.0% | 256.3ms → 73.0ms | `append`                         | `./node_modules/d3/dist/d3.min.js:2:26726` |
| removed |   -6.23ms |   2.3% → 0.0% |      6.2ms → 0ms | `0x35af834`                      | `file:///opt/firefox/libxul.so`            |
| removed |   -2.08ms |   0.8% → 0.0% |      2.1ms → 0ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |
|  +15.0% |   +0.71ms |   1.8% → 7.0% |    4.8ms → 5.5ms | `insert`                         | `./node_modules/d3/dist/d3.min.js:2:26864` |

###### `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`)

|  Change |     Delta |              % |             Time | Caller          | Location                                   |
| ------: | --------: | -------------: | ---------------: | --------------- | ------------------------------------------ |
|  -75.5% | -182.74ms | 97.5% → 100.0% | 241.9ms → 59.2ms | `select`        | `./node_modules/d3/dist/d3.min.js:2:22328` |
| removed |   -6.23ms |    2.5% → 0.0% |      6.2ms → 0ms | `js::RunScript` | `<unknown>`                                |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

|  Change |     Delta |              % |             Time | Caller          | Location                                   |
| ------: | --------: | -------------: | ---------------: | --------------- | ------------------------------------------ |
|  -76.2% | -170.67ms | 96.7% → 100.0% | 224.0ms → 53.3ms | `js::RunScript` | `<unknown>`                                |
| removed |   -4.78ms |    2.1% → 0.0% |      4.8ms → 0ms | `insert/<`      | `./node_modules/d3/dist/d3.min.js:2:26975` |
| removed |   -2.76ms |    1.2% → 0.0% |      2.8ms → 0ms | `append/<`      | `./node_modules/d3/dist/d3.min.js:2:26793` |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

| Change |     Delta |             % |             Time | Caller                           | Location                                   |
| -----: | --------: | ------------: | ---------------: | -------------------------------- | ------------------------------------------ |
| -88.1% | -127.29ms | 54.7% → 17.9% | 144.4ms → 17.2ms | `join`                           | `./node_modules/d3/dist/d3.min.js:2:24162` |
| -60.8% |  -35.60ms | 22.2% → 24.0% |  58.6ms → 23.0ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:185:13`                    |
|    new |  +17.52ms |  0.0% → 18.3% |     0ms → 17.5ms | `chartBreakdowns`                | `./workload.mjs:39:27`                     |
| -35.1% |  -14.18ms | 15.3% → 27.4% |  40.5ms → 26.3ms | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
| -47.7% |   -7.29ms |   5.8% → 8.4% |   15.3ms → 8.0ms | `globalThis.buildAndRetainDom`   | `./workload.mjs:1:32`                      |

###### `join` (`./node_modules/d3/dist/d3.min.js:2:24162`)

|  Change |     Delta |             % |             Time | Caller                         | Location                |
| ------: | --------: | ------------: | ---------------: | ------------------------------ | ----------------------- |
|  -90.7% | -124.36ms | 65.6% → 28.3% | 137.1ms → 12.7ms | `chartLayouts`                 | `./workload.mjs:116:24` |
|  -58.7% |  -36.16ms | 29.5% → 56.5% |  61.6ms → 25.4ms | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32`   |
| removed |   -3.92ms |   1.9% → 0.0% |      3.9ms → 0ms | `js::RunScript`                | `<unknown>`             |
|   +9.3% |   +0.58ms |  3.0% → 15.2% |    6.3ms → 6.8ms | `chartBreakdowns`              | `./workload.mjs:39:27`  |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

| Change |     Delta |      % |              Time | Caller   | Location                                   |
| -----: | --------: | -----: | ----------------: | -------- | ------------------------------------------ |
| -21.9% | -156.45ms | 100.0% | 715.9ms → 559.5ms | `iu/i/<` | `./node_modules/d3/dist/d3.min.js:2:76982` |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

| Change |     Delta |             % |              Time | Caller          | Location             |
| -----: | --------: | ------------: | ----------------: | --------------- | -------------------- |
| -21.4% | -149.92ms | 97.8% → 98.4% | 700.2ms → 550.3ms | `map`           | `self-hosted:125:18` |
| -41.6% |   -6.53ms |   2.2% → 1.6% |    15.7ms → 9.2ms | `js::RunScript` | `<unknown>`          |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

| Change |     Delta |             % |              Time | Caller          | Location                                               |
| -----: | --------: | ------------: | ----------------: | --------------- | ------------------------------------------------------ |
| -20.7% | -143.80ms | 96.9% → 97.0% | 693.8ms → 550.0ms | `d`             | `./node_modules/d3/dist/d3.min.js:2:223501 → 2:223550` |
| -22.6% |   -5.00ms |   3.1% → 3.0% |   22.1ms → 17.1ms | `js::RunScript` | `<unknown>`                                            |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

| Change |     Delta |      % |              Time | Caller | Location                                   |
| -----: | --------: | -----: | ----------------: | ------ | ------------------------------------------ |
| -20.9% | -147.95ms | 100.0% | 707.4ms → 559.5ms | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|  Change |     Delta |             % |              Time | Caller      | Location                                   |
| ------: | --------: | ------------: | ----------------: | ----------- | ------------------------------------------ |
|  -36.1% | -103.21ms |         81.5% | 286.2ms → 183.0ms | `attr`      | `./node_modules/d3/dist/d3.min.js:2:25709` |
|  -56.3% |  -29.80ms | 15.1% → 10.3% |   52.9ms → 23.1ms | `text`      | `./node_modules/d3/dist/d3.min.js:2:26408` |
| +171.7% |  +11.60ms |   1.9% → 8.2% |    6.8ms → 18.4ms | `remove`    | `./node_modules/d3/dist/d3.min.js:2:27077` |
| removed |   -5.11ms |   1.5% → 0.0% |       5.1ms → 0ms | `0x35af834` | `file:///opt/firefox/libxul.so`            |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231054`)

| Change |     Delta |             % |              Time | Caller                  | Location                                               |
| -----: | --------: | ------------: | ----------------: | ----------------------- | ------------------------------------------------------ |
| -21.7% | -105.13ms | 98.6% → 99.7% | 483.5ms → 378.4ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702 → 2:235751` |
| -80.7% |   -5.38ms |   1.4% → 0.3% |     6.7ms → 1.3ms | `js::RunScript`         | `<unknown>`                                            |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|  Change |    Delta |             % |              Time | Caller                           | Location                                   |
| ------: | -------: | ------------: | ----------------: | -------------------------------- | ------------------------------------------ |
|  -34.5% | -68.93ms | 69.4% → 71.4% | 199.5ms → 130.6ms | `chartLayouts`                   | `./workload.mjs:116:24`                    |
|  -60.0% | -27.51ms | 16.0% → 10.0% |   45.9ms → 18.4ms | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
|  -75.2% | -11.48ms |   5.3% → 2.1% |    15.3ms → 3.8ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |
| +197.7% |  +4.59ms |   0.8% → 3.8% |     2.3ms → 6.9ms | `chartBreakdowns`                | `./workload.mjs:39:27`                     |
|   -7.0% |  -1.35ms |   6.7% → 9.8% |   19.3ms → 18.0ms | `globalThis.buildAndRetainDom`   | `./workload.mjs:1:32`                      |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

|  Change |    Delta |             % |             Time | Caller                         | Location               |
| ------: | -------: | ------------: | ---------------: | ------------------------------ | ---------------------- |
|  -52.7% | -96.21ms | 92.4% → 81.3% | 182.5ms → 86.3ms | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32`  |
| +212.3% | +13.50ms |  3.2% → 18.7% |   6.4ms → 19.9ms | `chartBreakdowns`              | `./workload.mjs:39:27` |
| removed |  -8.62ms |   4.4% → 0.0% |      8.6ms → 0ms | `js::RunScript`                | `<unknown>`            |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

| Change |    Delta |      % |             Time | Caller    | Location             |
| -----: | -------: | -----: | ---------------: | --------- | -------------------- |
| -49.8% | -84.36ms | 100.0% | 169.5ms → 85.2ms | `forEach` | `self-hosted:107:22` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

| Change |    Delta |      % |             Time | Caller     | Location                                               |
| -----: | -------: | -----: | ---------------: | ---------- | ------------------------------------------------------ |
| -44.7% | -78.47ms | 100.0% | 175.7ms → 97.2ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |

###### `(generated code)` (`<unknown>`)

|  Change |     Delta |             % |              Time | Caller                     | Location                                             |
| ------: | --------: | ------------: | ----------------: | -------------------------- | ---------------------------------------------------- |
|  -75.6% | -145.13ms |  13.7% → 6.1% |  192.1ms → 46.9ms | `Document.createElementNS` | `<unknown>`                                          |
|  -54.1% | -135.20ms | 17.8% → 14.9% | 249.8ms → 114.6ms | `Element.setAttribute`     | `<unknown>`                                          |
|  -64.3% |  -66.50ms |   7.4% → 4.8% |  103.4ms → 36.9ms | `Minor GC`                 | `<unknown>`                                          |
|  -58.2% |  -65.22ms |   8.0% → 6.1% |  112.0ms → 46.8ms | `p`                        | `./node_modules/d3/dist/d3.min.js:2:77577 → 2:77576` |
| removed |  -23.85ms |   1.7% → 0.0% |      23.8ms → 0ms | `stencil instantiate`      | `<unknown>`                                          |

###### `receiveMessage` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23`)

| Change |     Delta |      % |          Time | Caller          | Location    |
| -----: | --------: | -----: | ------------: | --------------- | ----------- |
| -31.6% | -985.94ms | 100.0% | 3.12s → 2.13s | `js::RunScript` | `<unknown>` |

###### `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`)

| Change |     Delta |      % |          Time | Caller          | Location                                                                           |
| -----: | --------: | -----: | ------------: | --------------- | ---------------------------------------------------------------------------------- |
| -31.6% | -985.87ms | 100.0% | 3.12s → 2.13s | `executeScript` | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22` |

###### `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`)

| Change |     Delta |      % |          Time | Caller           | Location                                                                           |
| -----: | --------: | -----: | ------------: | ---------------- | ---------------------------------------------------------------------------------- |
| -31.6% | -985.87ms | 100.0% | 3.12s → 2.13s | `receiveMessage` | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23` |

###### `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`)

| Change |     Delta |      % |          Time | Caller          | Location    |
| -----: | --------: | -----: | ------------: | --------------- | ----------- |
| -31.5% | -981.32ms | 100.0% | 3.12s → 2.13s | `js::RunScript` | `<unknown>` |

###### `forEach` (`self-hosted:2503:20`)

|  Change |     Delta |             % |            Time | Caller          | Location                                               |
| ------: | --------: | ------------: | --------------: | --------------- | ------------------------------------------------------ |
|  -27.8% | -377.44ms | 99.9% → 99.8% | 1.36s → 979.9ms | `h`             | `./node_modules/d3/dist/d3.min.js:2:235607 → 2:235656` |
|     new |   +2.43ms |   0.0% → 0.2% |     0ms → 2.4ms | `js::RunScript` | `<unknown>`                                            |
| removed |   -1.53ms |   0.1% → 0.0% |     1.5ms → 0ms | `chartLayouts`  | `./workload.mjs:116:24`                                |

###### `map` (`self-hosted:125:18`)

| Change |     Delta |             % |              Time | Caller          | Location                                               |
| -----: | --------: | ------------: | ----------------: | --------------- | ------------------------------------------------------ |
| -20.2% | -136.52ms | 89.5% → 93.4% | 675.0ms → 538.5ms | `i`             | `./node_modules/d3/dist/d3.min.js:2:76807`             |
| -48.2% |  -16.06ms |   4.4% → 3.0% |   33.3ms → 17.3ms | `0x35af834`     | `file:///opt/firefox/libxul.so`                        |
| -52.8% |   -9.83ms |   2.5% → 1.5% |    18.6ms → 8.8ms | `js::RunScript` | `<unknown>`                                            |
| -87.4% |   -8.13ms |   1.2% → 0.2% |     9.3ms → 1.2ms | `chartLayouts`  | `./workload.mjs:116:24`                                |
| -43.8% |   -6.90ms |   2.1% → 1.5% |    15.8ms → 8.9ms | `d`             | `./node_modules/d3/dist/d3.min.js:2:223501 → 2:223550` |

###### `forEach` (`self-hosted:107:22`)

|  Change |    Delta |             % |              Time | Caller                     | Location                                                     |
| ------: | -------: | ------------: | ----------------: | -------------------------- | ------------------------------------------------------------ |
|  -26.9% | -92.63ms | 91.8% → 99.2% | 344.7ms → 252.1ms | `iu/o/<`                   | `./node_modules/d3/dist/d3.min.js:2:77113`                   |
| removed | -13.98ms |   3.7% → 0.0% |      14.0ms → 0ms | `97/d.prototype.addTokens` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:9171` |
|  -87.4% | -13.77ms |   4.2% → 0.8% |    15.8ms → 2.0ms | `p`                        | `./node_modules/d3/dist/d3.min.js:2:223692 → 2:223741`       |
|  -84.1% | -10.46ms |   3.3% → 0.8% |    12.4ms → 2.0ms | `g`                        | `./node_modules/d3/dist/d3.min.js:2:223740 → 2:223789`       |
|  +51.7% |  +2.08ms |   1.1% → 2.4% |     4.0ms → 6.1ms | `u`                        | `./node_modules/d3/dist/d3.min.js:2:78515 → 2:78514`         |

###### `loadMessagesFromAllProviders` (`resource:///modules/asrouter/ASRouter.sys.mjs:1033:37`)

|  Change |    Delta |            % |         Time | Caller          | Location                                                |
| ------: | -------: | -----------: | -----------: | --------------- | ------------------------------------------------------- |
| removed | -34.70ms | 58.2% → 0.0% | 34.7ms → 0ms | `0x35a9f6c`     | `file:///opt/firefox/libxul.so`                         |
| removed | -11.39ms | 19.1% → 0.0% | 11.4ms → 0ms | `0x35bfe8c`     | `file:///opt/firefox/libxul.so`                         |
| removed |  -9.68ms | 16.2% → 0.0% |  9.7ms → 0ms | `js::RunScript` | `<unknown>`                                             |
| removed |  -3.82ms |  6.4% → 0.0% |  3.8ms → 0ms | `init`          | `resource:///modules/asrouter/ASRouter.sys.mjs:1171:13` |

###### `95/b.Identifier` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:5705`)

|  Change |    Delta |             % |         Time | Caller                  | Location                                                     |
| ------: | -------: | ------------: | -----------: | ----------------------- | ------------------------------------------------------------ |
| removed | -30.70ms | 100.0% → 0.0% | 30.7ms → 0ms | `94/e.prototype.eval/<` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4339` |

###### `94/e.prototype.eval/<` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4339`)

|  Change |    Delta |             % |         Time | Caller      | Location                        |
| ------: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
| removed | -30.70ms | 100.0% → 0.0% | 30.7ms → 0ms | `0x35a2a54` | `file:///opt/firefox/libxul.so` |

###### `createContextWithTimeout/get/<` (`resource://messaging-system/targeting/Targeting.sys.mjs:118:34`)

|  Change |    Delta |            % |         Time | Caller          | Location                        |
| ------: | -------: | -----------: | -----------: | --------------- | ------------------------------- |
| removed | -24.73ms | 83.7% → 0.0% | 24.7ms → 0ms | `js::RunScript` | `<unknown>`                     |
| removed |  -4.81ms | 16.3% → 0.0% |  4.8ms → 0ms | `0x35bfe8c`     | `file:///opt/firefox/libxul.so` |

###### `get` (`resource://messaging-system/targeting/Targeting.sys.mjs:116:10`)

|  Change |    Delta |             % |         Time | Caller          | Location    |
| ------: | -------: | ------------: | -----------: | --------------- | ----------- |
| removed | -29.53ms | 100.0% → 0.0% | 29.5ms → 0ms | `js::RunScript` | `<unknown>` |

###### `#execute` (`chrome://remote/content/marionette/driver.sys.mjs:4427:17`)

| Change |    Delta |      % |           Time | Caller          | Location    |
| -----: | -------: | -----: | -------------: | --------------- | ----------- |
| -92.6% | -24.43ms | 100.0% | 26.4ms → 2.0ms | `js::RunScript` | `<unknown>` |

###### `93/d.prototype._eval/<` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:3655`)

|  Change |    Delta |             % |         Time | Caller      | Location                        |
| ------: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
| removed | -24.06ms | 100.0% → 0.0% | 24.1ms → 0ms | `0x35a2a54` | `file:///opt/firefox/libxul.so` |

###### `get` (`resource://messaging-system/targeting/Targeting.sys.mjs:173:12`)

|  Change |    Delta |             % |         Time | Caller | Location                                                        |
| ------: | -------: | ------------: | -----------: | ------ | --------------------------------------------------------------- |
| removed | -19.62ms | 100.0% → 0.0% | 19.6ms → 0ms | `get`  | `resource://messaging-system/targeting/Targeting.sys.mjs:69:14` |

###### `get` (`resource://messaging-system/targeting/Targeting.sys.mjs:69:14`)

|  Change |    Delta |             % |         Time | Caller          | Location    |
| ------: | -------: | ------------: | -----------: | --------------- | ----------- |
| removed | -19.62ms | 100.0% → 0.0% | 19.6ms → 0ms | `js::RunScript` | `<unknown>` |

###### `97/d.prototype.addToken` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:8512`)

|  Change |    Delta |             % |         Time | Caller                    | Location                                                     |
| ------: | -------: | ------------: | -----------: | ------------------------- | ------------------------------------------------------------ |
| removed | -13.98ms | 100.0% → 0.0% | 14.0ms → 0ms | `forEach`                 | `self-hosted:107:22`                                         |
| removed | -12.76ms |  91.3% → 0.0% | 12.8ms → 0ms | `97/d.prototype.addToken` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:8512` |

###### `97/d.prototype.addTokens` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:9171`)

|  Change |    Delta |             % |         Time | Caller                   | Location                                                     |
| ------: | -------: | ------------: | -----------: | ------------------------ | ------------------------------------------------------------ |
| removed | -13.98ms | 100.0% → 0.0% | 14.0ms → 0ms | `93/d.prototype._eval/<` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:3655` |

###### `findMatchingMessage` (`resource:///modules/asrouter/ASRouterTargeting.sys.mjs:2178:28`)

|  Change |    Delta |            % |         Time | Caller                 | Location                                                |
| ------: | -------: | -----------: | -----------: | ---------------------- | ------------------------------------------------------- |
| removed | -11.94ms | 92.6% → 0.0% | 11.9ms → 0ms | `0x35bfe8c`            | `file:///opt/firefox/libxul.so`                         |
| removed |  -0.96ms |  7.4% → 0.0% |  1.0ms → 0ms | `handleMessageRequest` | `resource:///modules/asrouter/ASRouter.sys.mjs:2146:23` |

###### `sendTriggerMessage` (`resource:///modules/asrouter/ASRouter.sys.mjs:2647:27`)

|  Change |    Delta |            % |         Time | Caller                       | Location                                                |
| ------: | -------: | -----------: | -----------: | ---------------------------- | ------------------------------------------------------- |
| removed | -11.39ms | 92.2% → 0.0% | 11.4ms → 0ms | `_fireMessagesLoadedTrigger` | `resource:///modules/asrouter/ASRouter.sys.mjs:1108:35` |
| removed |  -0.96ms |  7.8% → 0.0% |  1.0ms → 0ms | `js::RunScript`              | `<unknown>`                                             |

##### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `a` (`./node_modules/d3/dist/d3.min.js:2:244493`)

|  Change |    Delta |      % |           Time | Callee | Location                                               |
| ------: | -------: | -----: | -------------: | ------ | ------------------------------------------------------ |
| +472.0% | +31.16ms | 100.0% | 6.6ms → 37.8ms | `Lf`   | `./node_modules/d3/dist/d3.min.js:2:112923 → 2:112904` |

###### `point` (`./node_modules/d3/dist/d3.min.js:2:131542`)

|  Change |    Delta |             % |           Time | Callee             | Location                                               |
| ------: | -------: | ------------: | -------------: | ------------------ | ------------------------------------------------------ |
| +343.8% | +18.52ms | 81.6% → 63.3% | 5.4ms → 23.9ms | `Jh`               | `./node_modules/d3/dist/d3.min.js:2:131237 → 2:131218` |
|     new | +13.85ms |  0.0% → 36.7% |   0ms → 13.9ms | `(generated code)` | `<unknown>`                                            |

###### `Bf` (`./node_modules/d3/dist/d3.min.js:2:112700`)

|  Change |    Delta |      % |           Time | Callee  | Location                                               |
| ------: | -------: | -----: | -------------: | ------- | ------------------------------------------------------ |
| +472.0% | +31.16ms | 100.0% | 6.6ms → 37.8ms | `point` | `./node_modules/d3/dist/d3.min.js:2:131561 → 2:131542` |

###### `Yf` (`./node_modules/d3/dist/d3.min.js:2:112811`)

|  Change |    Delta |      % |           Time | Callee | Location                                               |
| ------: | -------: | -----: | -------------: | ------ | ------------------------------------------------------ |
| +472.0% | +31.16ms | 100.0% | 6.6ms → 37.8ms | `Bf`   | `./node_modules/d3/dist/d3.min.js:2:112719 → 2:112700` |

###### `MultiPolygon` (`./node_modules/d3/dist/d3.min.js:2:112532`)

|  Change |    Delta |      % |           Time | Callee | Location                                               |
| ------: | -------: | -----: | -------------: | ------ | ------------------------------------------------------ |
| +472.0% | +31.16ms | 100.0% | 6.6ms → 37.8ms | `Yf`   | `./node_modules/d3/dist/d3.min.js:2:112830 → 2:112811` |

###### `Uf` (`./node_modules/d3/dist/d3.min.js:2:111929`)

|  Change |    Delta |      % |           Time | Callee         | Location                                               |
| ------: | -------: | -----: | -------------: | -------------- | ------------------------------------------------------ |
| +472.0% | +31.16ms | 100.0% | 6.6ms → 37.8ms | `MultiPolygon` | `./node_modules/d3/dist/d3.min.js:2:112551 → 2:112532` |

###### `Lf` (`./node_modules/d3/dist/d3.min.js:2:112904`)

|  Change |    Delta |      % |           Time | Callee | Location                                               |
| ------: | -------: | -----: | -------------: | ------ | ------------------------------------------------------ |
| +472.0% | +31.16ms | 100.0% | 6.6ms → 37.8ms | `Uf`   | `./node_modules/d3/dist/d3.min.js:2:111948 → 2:111929` |

###### `0x3f8f6c4` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |             % |            Time | Callee      | Location                        |
| ------: | -------: | ------------: | --------------: | ----------- | ------------------------------- |
|     new | +14.77ms |  0.0% → 44.3% |    0ms → 14.8ms | `0x3a0958c` | `file:///opt/firefox/libxul.so` |
|  +68.5% |  +7.56ms | 86.8% → 55.7% | 11.0ms → 18.6ms | `0x3a096dc` | `file:///opt/firefox/libxul.so` |
| removed |  -1.68ms |  13.2% → 0.0% |     1.7ms → 0ms | `0x3a095c0` | `file:///opt/firefox/libxul.so` |

###### `0x4ef68e4` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |      % |            Time | Callee      | Location                        |
| ------: | -------: | -----: | --------------: | ----------- | ------------------------------- |
| +162.5% | +20.66ms | 100.0% | 12.7ms → 33.4ms | `0x3f8f6c4` | `file:///opt/firefox/libxul.so` |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

|  Change |   Delta |              % |           Time | Callee             | Location    |
| ------: | ------: | -------------: | -------------: | ------------------ | ----------- |
| +153.0% | +8.24ms | 100.0% → 57.0% | 5.4ms → 13.6ms | `(generated code)` | `<unknown>` |

###### `fromPacket` (`chrome://remote/content/marionette/message.sys.mjs:187:20`)

|   Change |    Delta |              % |           Time | Callee      | Location                                                    |
| -------: | -------: | -------------: | -------------: | ----------- | ----------------------------------------------------------- |
| +2687.7% | +14.38ms | 100.0% → 89.6% | 0.5ms → 14.9ms | `Command`   | `chrome://remote/content/marionette/message.sys.mjs:135:14` |
|      new |  +1.74ms |   0.0% → 10.4% |    0ms → 1.7ms | `0x35a2b9c` | `file:///opt/firefox/libxul.so`                             |

###### `fromPacket` (`chrome://remote/content/marionette/message.sys.mjs:49:20`)

|   Change |    Delta |      % |           Time | Callee       | Location                                                    |
| -------: | -------: | -----: | -------------: | ------------ | ----------------------------------------------------------- |
| +3012.0% | +16.11ms | 100.0% | 0.5ms → 16.6ms | `fromPacket` | `chrome://remote/content/marionette/message.sys.mjs:187:20` |

###### `onPacket` (`chrome://remote/content/marionette/server.sys.mjs:243:11`)

|   Change |    Delta |      % |           Time | Callee       | Location                                                   |
| -------: | -------: | -----: | -------------: | ------------ | ---------------------------------------------------------- |
| +3012.0% | +16.11ms | 100.0% | 0.5ms → 16.6ms | `fromPacket` | `chrome://remote/content/marionette/message.sys.mjs:49:20` |

###### `_onJSONObjectReady/<` (`chrome://remote/content/marionette/transport.sys.mjs:489:38`)

|   Change |    Delta |      % |           Time | Callee     | Location                                                   |
| -------: | -------: | -----: | -------------: | ---------- | ---------------------------------------------------------- |
| +3012.0% | +16.11ms | 100.0% | 0.5ms → 16.6ms | `onPacket` | `chrome://remote/content/marionette/server.sys.mjs:243:11` |

###### `Task _onJSONObjectReady/<[transport.sys.mjs]:JS` (`<unknown>`)

|   Change |    Delta |      % |           Time | Callee      | Location                        |
| -------: | -------: | -----: | -------------: | ----------- | ------------------------------- |
| +3012.0% | +16.11ms | 100.0% | 0.5ms → 16.6ms | `0x3ae1854` | `file:///opt/firefox/libxul.so` |

###### `Su` (`./node_modules/d3/dist/d3.min.js:2:82034`)

|   Change |    Delta |             % |           Time | Callee             | Location                                   |
| -------: | -------: | ------------: | -------------: | ------------------ | ------------------------------------------ |
| +1094.2% | +17.73ms | 19.3% → 79.1% | 1.6ms → 19.3ms | `0x410d548`        | `file:///opt/firefox/libxul.so`            |
|  removed |  -2.26ms |  27.0% → 0.0% |    2.3ms → 0ms | `update`           | `./node_modules/d3/dist/d3.min.js:2:82533` |
|   +13.1% |  +0.59ms | 53.7% → 20.9% |  4.5ms → 5.1ms | `(generated code)` | `<unknown>`                                |

###### `Command` (`chrome://remote/content/marionette/message.sys.mjs:135:14`)

|  Change |    Delta |             % |          Time | Callee          | Location                                                         |
| ------: | -------: | ------------: | ------------: | --------------- | ---------------------------------------------------------------- |
|     new | +13.71ms |  0.0% → 92.0% |  0ms → 13.7ms | `assert.object` | `chrome://remote/content/shared/webdriver/Assert.sys.mjs:447:26` |
| +124.0% |  +0.66ms | 100.0% → 8.0% | 0.5ms → 1.2ms | `0x35a2b9c`     | `file:///opt/firefox/libxul.so`                                  |

###### `update` (`./node_modules/d3/dist/d3.min.js:2:82523`)

|  Change |    Delta |             % |           Time | Callee                        | Location                                             |
| ------: | -------: | ------------: | -------------: | ----------------------------- | ---------------------------------------------------- |
| +461.7% | +10.45ms | 58.3% → 70.8% | 2.3ms → 12.7ms | `_legalize`                   | `./node_modules/d3/dist/d3.min.js:2:85298 → 2:85279` |
|  +78.6% |  +1.27ms | 41.7% → 16.1% |  1.6ms → 2.9ms | `Baseline script compilation` | `<unknown>`                                          |
|     new |  +1.23ms |   0.0% → 6.8% |    0ms → 1.2ms | `(generated code)`            | `<unknown>`                                          |
|     new |  +1.11ms |   0.0% → 6.2% |    0ms → 1.1ms | `js::RunScript`               | `<unknown>`                                          |

###### `Ot` (`./node_modules/d3/dist/d3.min.js:2:16240`)

| Change |    Delta |             % |         Time | Callee                        | Location    |
| -----: | -------: | ------------: | -----------: | ----------------------------- | ----------- |
|    new | +13.21ms | 0.0% → 100.0% | 0ms → 13.2ms | `Baseline script compilation` | `<unknown>` |

###### `remove` (`./node_modules/d3/dist/d3.min.js:2:27077`)

|  Change |    Delta |              % |           Time | Callee | Location                                   |
| ------: | -------: | -------------: | -------------: | ------ | ------------------------------------------ |
| +171.7% | +11.60ms | 100.0% → 93.0% | 6.8ms → 18.4ms | `each` | `./node_modules/d3/dist/d3.min.js:2:25558` |

###### `Lu` (`./node_modules/d3/dist/d3.min.js:2:94618`)

|  Change |    Delta |              % |           Time | Callee      | Location                                             |
| ------: | -------: | -------------: | -------------: | ----------- | ---------------------------------------------------- |
| +191.3% | +16.06ms | 70.8% → 100.0% | 8.4ms → 24.4ms | `Su`        | `./node_modules/d3/dist/d3.min.js:2:82035 → 2:82034` |
| removed |  -2.24ms |   18.9% → 0.0% |    2.2ms → 0ms | `_init`     | `./node_modules/d3/dist/d3.min.js:2:94865`           |
| removed |  -1.23ms |   10.4% → 0.0% |    1.2ms → 0ms | `0x410d548` | `file:///opt/firefox/libxul.so`                      |

###### `Yt` (`./node_modules/d3/dist/d3.min.js:2:16505`)

|  Change |    Delta |             % |         Time | Callee | Location                                   |
| ------: | -------: | ------------: | -----------: | ------ | ------------------------------------------ |
|     new | +13.21ms |  0.0% → 96.4% | 0ms → 13.2ms | `Ot`   | `./node_modules/d3/dist/d3.min.js:2:16240` |
| removed |  -1.59ms | 100.0% → 0.0% |  1.6ms → 0ms | `It`   | `./node_modules/d3/dist/d3.min.js:2:16093` |

###### `Fg/e.ticks` (`./node_modules/d3/dist/d3.min.js:2:157381`)

| Change |    Delta |             % |         Time | Callee                        | Location    |
| -----: | -------: | ------------: | -----------: | ----------------------------- | ----------- |
|    new | +11.44ms | 0.0% → 100.0% | 0ms → 11.4ms | `Baseline script compilation` | `<unknown>` |

###### `Fg/e.tickFormat` (`./node_modules/d3/dist/d3.min.js:2:157843`)

| Change |    Delta |             % |         Time | Callee      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +11.44ms | 0.0% → 100.0% | 0ms → 11.4ms | `0x35a2b9c` | `file:///opt/firefox/libxul.so` |

###### `_legalize` (`./node_modules/d3/dist/d3.min.js:2:85279`)

| Change |   Delta |            % |        Time | Callee | Location                                   |
| -----: | ------: | -----------: | ----------: | ------ | ------------------------------------------ |
|    new | +2.89ms | 0.0% → 22.7% | 0ms → 2.9ms | `Nu`   | `./node_modules/d3/dist/d3.min.js:2:86190` |

###### `t` (`./node_modules/d3/dist/d3.min.js:2:257411`)

| Change |   Delta |             % |        Time | Callee | Location                                    |
| -----: | ------: | ------------: | ----------: | ------ | ------------------------------------------- |
|    new | +9.36ms | 0.0% → 100.0% | 0ms → 9.4ms | `Sg`   | `./node_modules/d3/dist/d3.min.js:2:155611` |

###### `Ag` (`./node_modules/d3/dist/d3.min.js:2:154779`)

| Change |   Delta |             % |        Time | Callee      | Location                        |
| -----: | ------: | ------------: | ----------: | ----------- | ------------------------------- |
|    new | +9.36ms | 0.0% → 100.0% | 0ms → 9.4ms | `0x35a2b9c` | `file:///opt/firefox/libxul.so` |

###### `Sg` (`./node_modules/d3/dist/d3.min.js:2:155611`)

| Change |   Delta |             % |        Time | Callee | Location                                    |
| -----: | ------: | ------------: | ----------: | ------ | ------------------------------------------- |
|    new | +9.36ms | 0.0% → 100.0% | 0ms → 9.4ms | `Ag`   | `./node_modules/d3/dist/d3.min.js:2:154779` |

###### `Task ChromeUtils::IdleDispatch` (`<unknown>`)

|  Change |    Delta |      % |           Time | Callee      | Location                        |
| ------: | -------: | -----: | -------------: | ----------- | ------------------------------- |
| +698.8% | +13.53ms | 100.0% | 1.9ms → 15.5ms | `0x3ae1854` | `file:///opt/firefox/libxul.so` |

###### `0x3479abc` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Callee      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +13.01ms | 0.0% → 100.0% | 0ms → 13.0ms | `0x6119d50` | `file:///opt/firefox/libxul.so` |

###### `0x3f7cb04` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Callee      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +13.01ms | 0.0% → 100.0% | 0ms → 13.0ms | `0x3479abc` | `file:///opt/firefox/libxul.so` |

###### `0x3f7c804` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Callee      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +13.01ms | 0.0% → 100.0% | 0ms → 13.0ms | `0x3f7cb04` | `file:///opt/firefox/libxul.so` |

###### `0x3f7c768` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Callee      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +13.01ms | 0.0% → 100.0% | 0ms → 13.0ms | `0x3f7c804` | `file:///opt/firefox/libxul.so` |

###### `0x3f8b780` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Callee      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +12.64ms | 0.0% → 100.0% | 0ms → 12.6ms | `0x3f8b8bc` | `file:///opt/firefox/libxul.so` |

###### `0x4ef69f4` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |             % |         Time | Callee      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +12.64ms | 0.0% → 100.0% | 0ms → 12.6ms | `0x3f8b780` | `file:///opt/firefox/libxul.so` |

###### `0x51f78` (`file:///opt/firefox/firefox-bin`)

|  Change |    Delta |             % |            Time | Callee    | Location                          |
| ------: | -------: | ------------: | --------------: | --------- | --------------------------------- |
|     new | +12.00ms |  0.0% → 45.1% |    0ms → 12.0ms | `0x52004` | `file:///opt/firefox/firefox-bin` |
|  +11.4% |  +1.50ms | 91.0% → 54.9% | 13.1ms → 14.6ms | `0x52528` | `file:///opt/firefox/firefox-bin` |
| removed |  -1.30ms |   9.0% → 0.0% |     1.3ms → 0ms | `0x52434` | `file:///opt/firefox/firefox-bin` |

###### `0x3dc1360` (`file:///opt/firefox/libxul.so`)

| Change |    Delta |      % |            Time | Callee    | Location                          |
| -----: | -------: | -----: | --------------: | --------- | --------------------------------- |
| +84.5% | +12.19ms | 100.0% | 14.4ms → 26.6ms | `0x51f78` | `file:///opt/firefox/firefox-bin` |

###### `0x389fd38` (`file:///opt/firefox/libxul.so`)

|  Change |   Delta |             % |        Time | Callee      | Location                        |
| ------: | ------: | ------------: | ----------: | ----------- | ------------------------------- |
|     new | +7.35ms |  0.0% → 50.4% | 0ms → 7.4ms | `0x333039c` | `file:///opt/firefox/libxul.so` |
|     new | +5.17ms |  0.0% → 35.5% | 0ms → 5.2ms | `0x3330630` | `file:///opt/firefox/libxul.so` |
| removed | -2.59ms | 100.0% → 0.0% | 2.6ms → 0ms | `0x33304c4` | `file:///opt/firefox/libxul.so` |
|     new | +2.06ms |  0.0% → 14.1% | 0ms → 2.1ms | `0x3330710` | `file:///opt/firefox/libxul.so` |

###### `JSRope::flatten` (`<unknown>`)

|  Change |    Delta |      % |           Time | Callee             | Location    |
| ------: | -------: | -----: | -------------: | ------------------ | ----------- |
| +463.3% | +11.99ms | 100.0% | 2.6ms → 14.6ms | `(generated code)` | `<unknown>` |

###### `assert.object` (`chrome://remote/content/shared/webdriver/Assert.sys.mjs:447:26`)

| Change |    Delta |             % |         Time | Callee      | Location                        |
| -----: | -------: | ------------: | -----------: | ----------- | ------------------------------- |
|    new | +13.71ms | 0.0% → 100.0% | 0ms → 13.7ms | `0x35a2b9c` | `file:///opt/firefox/libxul.so` |

###### `#timerCallback` (`resource://gre/modules/DeferredTask.sys.mjs:366:17`)

| Change |   Delta |              % |          Time | Callee             | Location                                             |
| -----: | ------: | -------------: | ------------: | ------------------ | ---------------------------------------------------- |
|    new | +8.30ms |   0.0% → 62.5% |   0ms → 8.3ms | `js::RunScript`    | `<unknown>`                                          |
| +93.0% | +1.80ms | 100.0% → 28.1% | 1.9ms → 3.7ms | `#timerCallback/<` | `resource://gre/modules/DeferredTask.sys.mjs:379:14` |
|    new | +1.25ms |    0.0% → 9.4% |   0ms → 1.3ms | `(generated code)` | `<unknown>`                                          |

###### `#startTimer/callback/<` (`resource://gre/modules/DeferredTask.sys.mjs:221:33`)

|  Change |    Delta |              % |           Time | Callee           | Location                                             |
| ------: | -------: | -------------: | -------------: | ---------------- | ---------------------------------------------------- |
| +521.8% | +10.10ms | 100.0% → 90.6% | 1.9ms → 12.0ms | `#timerCallback` | `resource://gre/modules/DeferredTask.sys.mjs:366:17` |
|     new |  +1.25ms |    0.0% → 9.4% |    0ms → 1.3ms | `js::RunScript`  | `<unknown>`                                          |

###### `#runTask` (`resource://gre/modules/DeferredTask.sys.mjs:407:17`)

|  Change |    Delta |             % |         Time | Callee                                                                 | Location                                                        |
| ------: | -------: | ------------: | -----------: | ---------------------------------------------------------------------- | --------------------------------------------------------------- |
|     new | +12.04ms | 0.0% → 100.0% | 0ms → 12.0ms | `js::RunScript`                                                        | `<unknown>`                                                     |
| removed |  -1.94ms | 100.0% → 0.0% |  1.9ms → 0ms | `scheduleUpdateTrainhopAddonState/this._updateAddonStateDeferredTask<` | `resource:///modules/AboutNewTabResourceMapping.sys.mjs:679:15` |

###### `#timerCallback/<` (`resource://gre/modules/DeferredTask.sys.mjs:379:14`)

|  Change |    Delta |      % |           Time | Callee     | Location                                             |
| ------: | -------: | -----: | -------------: | ---------- | ---------------------------------------------------- |
| +521.8% | +10.10ms | 100.0% | 1.9ms → 12.0ms | `#runTask` | `resource://gre/modules/DeferredTask.sys.mjs:407:17` |

###### `#delayedCapture/timeoutId<` (`moz-src:///browser/modules/BrowserThumbnails.sys.mjs:185:45`)

| Change |   Delta |             % |        Time | Callee      | Location                        |
| -----: | ------: | ------------: | ----------: | ----------- | ------------------------------- |
|    new | +9.57ms | 0.0% → 100.0% | 0ms → 9.6ms | `0x35a2b9c` | `file:///opt/firefox/libxul.so` |

###### `FlattenIntoArray` (`self-hosted:616:26`)

| Change |   Delta |             % |        Time | Callee             | Location    |
| -----: | ------: | ------------: | ----------: | ------------------ | ----------- |
|    new | +9.36ms | 0.0% → 100.0% | 0ms → 9.4ms | `(generated code)` | `<unknown>` |

###### `flatMap` (`self-hosted:594:22`)

| Change |   Delta |             % |        Time | Callee      | Location                        |
| -----: | ------: | ------------: | ----------: | ----------- | ------------------------------- |
|    new | +9.36ms | 0.0% → 100.0% | 0ms → 9.4ms | `0x410d548` | `file:///opt/firefox/libxul.so` |

###### `_saveNow` (`resource://gre/modules/ExtensionParent.sys.mjs:2482:17`)

| Change |   Delta |             % |        Time | Callee                              | Location    |
| -----: | ------: | ------------: | ----------: | ----------------------------------- | ----------- |
|    new | +8.30ms | 0.0% → 100.0% | 0ms → 8.3ms | `amIAddonManagerStartup.encodeBlob` | `<unknown>` |

###### `save/this._saveTask<` (`resource://gre/modules/ExtensionParent.sys.mjs:2507:46`)

| Change |   Delta |             % |        Time | Callee     | Location                                                 |
| -----: | ------: | ------------: | ----------: | ---------- | -------------------------------------------------------- |
|    new | +8.30ms | 0.0% → 100.0% | 0ms → 8.3ms | `_saveNow` | `resource://gre/modules/ExtensionParent.sys.mjs:2482:17` |

###### `exec` (`self-hosted:4036:31`)

|  Change |   Delta |      % |          Time | Callee             | Location    |
| ------: | ------: | -----: | ------------: | ------------------ | ----------- |
| +703.7% | +7.42ms | 100.0% | 1.1ms → 8.5ms | `(generated code)` | `<unknown>` |

###### `defineLazy` (`resource://gre/modules/XPCOMUtils.sys.mjs:336:13`)

|  Change |   Delta |             % |        Time | Callee             | Location             |
| ------: | ------: | ------------: | ----------: | ------------------ | -------------------- |
|     new | +4.08ms | 0.0% → 100.0% | 0ms → 4.1ms | `(generated code)` | `<unknown>`          |
| removed | -0.78ms | 100.0% → 0.0% | 0.8ms → 0ms | `values`           | `self-hosted:402:22` |

###### `declareLazy` (`resource://gre/modules/XPCOMUtils.sys.mjs:380:14`)

|  Change |   Delta |             % |        Time | Callee       | Location                                           |
| ------: | ------: | ------------: | ----------: | ------------ | -------------------------------------------------- |
|     new | +4.08ms | 0.0% → 100.0% | 0ms → 4.1ms | `0x410d548`  | `file:///opt/firefox/libxul.so`                    |
| removed | -0.78ms | 100.0% → 0.0% | 0.8ms → 0ms | `defineLazy` | `resource://gre/modules/XPCOMUtils.sys.mjs:336:13` |

###### `truncateToHours` (`resource://gre/modules/TelemetryUtils.sys.mjs:145:18`)

| Change |   Delta |             % |        Time | Callee      | Location                        |
| -----: | ------: | ------------: | ----------: | ----------- | ------------------------------- |
|    new | +1.82ms | 0.0% → 100.0% | 0ms → 1.8ms | `0x35a2b9c` | `file:///opt/firefox/libxul.so` |

###### `getMetadata` (`resource://gre/modules/TelemetrySession.sys.mjs:567:36`)

| Change |   Delta |             % |        Time | Callee            | Location                                               |
| -----: | ------: | ------------: | ----------: | ----------------- | ------------------------------------------------------ |
|    new | +1.82ms | 0.0% → 100.0% | 0ms → 1.8ms | `truncateToHours` | `resource://gre/modules/TelemetryUtils.sys.mjs:145:18` |

###### `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change |     Delta |             % |              Time | Callee    | Location                          |
| -----: | --------: | ------------: | ----------------: | --------- | --------------------------------- |
| -34.3% |   -1.165s | 85.0% → 90.4% |     3.40s → 2.23s | `0xb356c` | `file:///opt/firefox/firefox-bin` |
| -60.5% | -363.40ms |  15.0% → 9.6% | 601.0ms → 237.5ms | `0xb36a0` | `file:///opt/firefox/firefox-bin` |

###### `0x27818` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |      % |          Time | Callee    | Location                                  |
| -----: | ------: | -----: | ------------: | --------- | ----------------------------------------- |
| -38.2% | -1.528s | 100.0% | 4.00s → 2.47s | `0x27744` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0xbe998` (`file:///opt/firefox/firefox-bin`)

| Change |   Delta |      % |          Time | Callee    | Location                                  |
| -----: | ------: | -----: | ------------: | --------- | ----------------------------------------- |
| -38.2% | -1.528s | 100.0% | 4.00s → 2.47s | `0x27818` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x48ad430` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |      % |          Time | Callee      | Location                        |
| -----: | ------: | -----: | ------------: | ----------- | ------------------------------- |
| -38.4% | -1.526s | 100.0% | 3.98s → 2.45s | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x48ad2bc` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |      % |          Time | Callee      | Location                        |
| -----: | ------: | -----: | ------------: | ----------- | ------------------------------- |
| -38.4% | -1.526s | 100.0% | 3.98s → 2.45s | `0x48ad430` | `file:///opt/firefox/libxul.so` |

###### `0x48b1654` (`file:///opt/firefox/libxul.so`)

|  Change |     Delta |             % |              Time | Callee      | Location                        |
| ------: | --------: | ------------: | ----------------: | ----------- | ------------------------------- |
|  -34.3% |   -1.164s | 85.3% → 90.8% |     3.39s → 2.23s | `0x368574c` | `file:///opt/firefox/libxul.so` |
|  -34.4% |   -1.163s | 84.9% → 90.3% |     3.38s → 2.22s | `0x4479404` | `file:///opt/firefox/libxul.so` |
|  -61.8% | -362.17ms |  14.7% → 9.1% | 586.1ms → 223.9ms | `0x36856a8` | `file:///opt/firefox/libxul.so` |
|     new |   +0.70ms |  0.0% → <0.1% |       0ms → 0.7ms | `0x44793e8` | `file:///opt/firefox/libxul.so` |
| removed |   -0.12ms |  <0.1% → 0.0% |       0.1ms → 0ms | `0x3685688` | `file:///opt/firefox/libxul.so` |

###### `0x368623c` (`file:///opt/firefox/libxul.so`)

|  Change |     Delta |             % |              Time | Callee      | Location                        |
| ------: | --------: | ------------: | ----------------: | ----------- | ------------------------------- |
|  -33.4% |   -1.084s | 85.5% → 90.9% |     3.24s → 2.16s | `0x3adfdc4` | `file:///opt/firefox/libxul.so` |
|  -64.8% | -186.35ms |   7.6% → 4.3% | 287.4ms → 101.0ms | `0x3ae06c0` | `file:///opt/firefox/libxul.so` |
|  -55.2% | -142.29ms |   6.8% → 4.9% | 257.6ms → 115.3ms | `0x3ae046c` | `file:///opt/firefox/libxul.so` |
| removed |   -3.03ms |   0.1% → 0.0% |       3.0ms → 0ms | `0x3ae06e8` | `file:///opt/firefox/libxul.so` |
| removed |   -1.18ms |  <0.1% → 0.0% |       1.2ms → 0ms | `0x3ae0558` | `file:///opt/firefox/libxul.so` |

###### `0x3ae1854` (`file:///opt/firefox/libxul.so`)

|  Change |     Delta |             % |             Time | Callee      | Location                        |
| ------: | --------: | ------------: | ---------------: | ----------- | ------------------------------- |
|  -34.7% |   -1.222s | 93.1% → 96.7% |    3.52s → 2.30s | `0x5984f1c` | `file:///opt/firefox/libxul.so` |
|  -74.0% | -175.84ms |   6.3% → 2.6% | 237.7ms → 61.9ms | `0x3ae32c0` | `file:///opt/firefox/libxul.so` |
| removed |   -6.86ms |   0.2% → 0.0% |      6.9ms → 0ms | `0x4a60994` | `file:///opt/firefox/libxul.so` |
|   -4.0% |   -0.70ms |   0.5% → 0.7% |  17.3ms → 16.6ms | `0x4a60774` | `file:///opt/firefox/libxul.so` |
| +159.3% |   +0.23ms |         <0.1% |    0.1ms → 0.4ms | `0x5984f34` | `file:///opt/firefox/libxul.so` |

###### `0x5984f1c` (`file:///opt/firefox/libxul.so`)

|   Change |    Delta |             % |            Time | Callee      | Location                        |
| -------: | -------: | ------------: | --------------: | ----------- | ------------------------------- |
|   -34.3% |  -1.139s | 94.4% → 95.0% |   3.32s → 2.18s | `0x4551000` | `file:///opt/firefox/libxul.so` |
|   -60.8% | -57.41ms |   2.7% → 1.6% | 94.4ms → 36.9ms | `0x4b52dbc` | `file:///opt/firefox/libxul.so` |
|   -54.1% | -24.72ms |   1.3% → 0.9% | 45.7ms → 21.0ms | `0x3b9e080` | `file:///opt/firefox/libxul.so` |
| +3012.0% | +16.11ms |  <0.1% → 0.7% |  0.5ms → 16.6ms | `0x53fd768` | `file:///opt/firefox/libxul.so` |
|  removed | -13.54ms |   0.4% → 0.0% |    13.5ms → 0ms | `0x4506bb4` | `file:///opt/firefox/libxul.so` |

###### `0xb356c` (`file:///opt/firefox/firefox-bin`)

| Change |   Delta |      % |          Time | Callee                 | Location    |
| -----: | ------: | -----: | ------------: | ---------------------- | ----------- |
| -34.3% | -1.165s | 100.0% | 3.40s → 2.23s | `XRE_InitChildProcess` | `<unknown>` |

###### `XRE_InitChildProcess` (`<unknown>`)

|  Change |   Delta |             % |            Time | Callee                               | Location                        |
| ------: | ------: | ------------: | --------------: | ------------------------------------ | ------------------------------- |
|  -34.4% | -1.162s | 99.3% → 99.0% |   3.38s → 2.22s | `0x4ca27c4`                          | `file:///opt/firefox/libxul.so` |
|   -8.9% | -1.82ms |   0.6% → 0.8% | 20.5ms → 18.6ms | `0x4ca2774`                          | `file:///opt/firefox/libxul.so` |
| removed | -1.09ms |  <0.1% → 0.0% |     1.1ms → 0ms | `0x4ca26d0`                          | `file:///opt/firefox/libxul.so` |
|     new | +1.06ms |  0.0% → <0.1% |     0ms → 1.1ms | `Task PWindowGlobal::Msg_RawMessage` | `<unknown>`                     |
|  -14.6% | -0.36ms |          0.1% |   2.5ms → 2.1ms | `PollWrapper`                        | `<unknown>`                     |

###### `0x368574c` (`file:///opt/firefox/libxul.so`)

|  Change |    Delta |             % |            Time | Callee      | Location                        |
| ------: | -------: | ------------: | --------------: | ----------- | ------------------------------- |
|  -33.4% |  -1.084s | 95.6% → 96.9% |   3.24s → 2.16s | `0x368623c` | `file:///opt/firefox/libxul.so` |
| removed | -50.63ms |   1.5% → 0.0% |    50.6ms → 0ms | `0x36866dc` | `file:///opt/firefox/libxul.so` |
|  -29.6% | -29.35ms |   2.9% → 3.1% | 99.2ms → 69.8ms | `0x3687120` | `file:///opt/firefox/libxul.so` |
| removed |  -0.14ms |  <0.1% → 0.0% |     0.1ms → 0ms | `0x3687a48` | `file:///opt/firefox/libxul.so` |

###### `0x4479404` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |      % |          Time | Callee      | Location                        |
| -----: | ------: | -----: | ------------: | ----------- | ------------------------------- |
| -34.4% | -1.163s | 100.0% | 3.38s → 2.22s | `0x48ad2bc` | `file:///opt/firefox/libxul.so` |

###### `0x4ca27c4` (`file:///opt/firefox/libxul.so`)

| Change |   Delta |      % |          Time | Callee      | Location                        |
| -----: | ------: | -----: | ------------: | ----------- | ------------------------------- |
| -34.4% | -1.162s | 100.0% | 3.38s → 2.22s | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `js::RunScript` (`<unknown>`)

| Change |     Delta |             % |          Time | Callee                      | Location                                                                           |
| -----: | --------: | ------------: | ------------: | --------------------------- | ---------------------------------------------------------------------------------- |
| -31.6% | -985.94ms | 92.8% → 96.6% | 3.12s → 2.13s | `receiveMessage`            | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23` |
| -31.5% | -981.32ms | 92.7% → 96.6% | 3.12s → 2.13s | `evaluate.sandbox/promise<` | `chrome://remote/content/marionette/evaluate.sys.mjs:103:29`                       |
| -31.4% | -977.49ms | 92.6% → 96.6% | 3.11s → 2.13s | `(anonymous)`               | `./:1:10`                                                                          |
| -31.4% | -977.49ms | 92.6% → 96.6% | 3.11s → 2.13s | `(anonymous)`               | `./`                                                                               |
| -31.3% | -965.80ms | 91.9% → 96.0% | 3.09s → 2.12s | `(anonymous)`               | `./ line 4 > injectedScript`                                                       |

###### `0x4551000` (`file:///opt/firefox/libxul.so`)

|  Change |     Delta |             % |            Time | Callee                                    | Location                        |
| ------: | --------: | ------------: | --------------: | ----------------------------------------- | ------------------------------- |
|  -31.5% | -983.10ms | 93.9% → 97.8% |   3.12s → 2.13s | `0x49156c0`                               | `file:///opt/firefox/libxul.so` |
| removed | -102.57ms |   3.1% → 0.0% |   102.6ms → 0ms | `0x4551f90`                               | `file:///opt/firefox/libxul.so` |
|  -72.7% |  -20.50ms |   0.8% → 0.4% |  28.2ms → 7.7ms | `PContent::Msg_SetXPCOMProcessAttributes` | `<unknown>`                     |
|  -53.2% |  -14.45ms |   0.8% → 0.6% | 27.2ms → 12.7ms | `PContent::Msg_AsyncMessage`              | `<unknown>`                     |
|  -38.6% |   -9.00ms |          0.7% | 23.3ms → 14.3ms | `PContent::Msg_LoadProcessScript`         | `<unknown>`                     |

###### `0x3adfdc4` (`file:///opt/firefox/libxul.so`)

|  Change |   Delta |            % |          Time | Callee      | Location                        |
| ------: | ------: | -----------: | ------------: | ----------- | ------------------------------- |
|  -33.4% | -1.084s |       100.0% | 3.24s → 2.16s | `0x3adfe30` | `file:///opt/firefox/libxul.so` |
| removed | -0.07ms | <0.1% → 0.0% |   0.1ms → 0ms | `0x3ae009c` | `file:///opt/firefox/libxul.so` |

###### `0x3adfe30` (`file:///opt/firefox/libxul.so`)

|  Change |     Delta |             % |            Time | Callee                                       | Location    |
| ------: | --------: | ------------: | --------------: | -------------------------------------------- | ----------- |
|  -31.5% | -983.10ms | 96.1% → 98.8% |   3.12s → 2.13s | `Task PWindowGlobal::Msg_RawMessage`         | `<unknown>` |
| removed |  -94.09ms |   2.9% → 0.0% |    94.1ms → 0ms | `Task PBackgroundIDBRequest::Msg___delete__` | `<unknown>` |
|  -53.2% |  -14.45ms |   0.8% → 0.6% | 27.2ms → 12.7ms | `Task PContent::Msg_AsyncMessage`            | `<unknown>` |
|     new |   +9.57ms |   0.0% → 0.4% |     0ms → 9.6ms | `Task TimeoutExecutor Runnable`              | `<unknown>` |
|  -87.6% |   -2.65ms |  0.1% → <0.1% |   3.0ms → 0.4ms | `Task nsPipeInputStream AsyncWait Callback`  | `<unknown>` |

###### `0x35a9f6c` (`file:///opt/firefox/libxul.so`)

|   Change |    Delta |             % |            Time | Callee                         | Location                                                |
| -------: | -------: | ------------: | --------------: | ------------------------------ | ------------------------------------------------------- |
|   -33.5% |  -1.005s | 97.4% → 96.2% |   3.00s → 2.00s | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32`                                   |
|  removed | -34.70ms |   1.1% → 0.0% |    34.7ms → 0ms | `loadMessagesFromAllProviders` | `resource:///modules/asrouter/ASRouter.sys.mjs:1033:37` |
|  +102.5% | +20.20ms |   0.6% → 1.9% | 19.7ms → 39.9ms | `h`                            | `./node_modules/d3/dist/d3.min.js:2:235607 → 2:235656`  |
| +1007.2% | +16.32ms |   0.1% → 0.9% |  1.6ms → 17.9ms | `update`                       | `./node_modules/d3/dist/d3.min.js:2:82533 → 2:82523`    |
|      new |  +9.36ms |   0.0% → 0.5% |     0ms → 9.4ms | `FlattenIntoArray`             | `self-hosted:616:26`                                    |

###### `0x410e398` (`file:///opt/firefox/libxul.so`)

|  Change |     Delta |              % |          Time | Callee          | Location                        |
| ------: | --------: | -------------: | ------------: | --------------- | ------------------------------- |
|  -31.6% | -989.77ms | 99.9% → 100.0% | 3.13s → 2.14s | `js::RunScript` | `<unknown>`                     |
| removed |   -4.54ms |    0.1% → 0.0% |   4.5ms → 0ms | `0x410d548`     | `file:///opt/firefox/libxul.so` |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235751`)

|  Change |     Delta |             % |              Time | Callee          | Location                                               |
| ------: | --------: | ------------: | ----------------: | --------------- | ------------------------------------------------------ |
|  -29.0% | -245.48ms | 62.5% → 61.1% | 846.1ms → 600.6ms | `f`             | `./node_modules/d3/dist/d3.min.js:2:233452 → 2:233501` |
|  -21.7% | -105.13ms | 35.7% → 38.5% | 483.5ms → 378.4ms | `a`             | `./node_modules/d3/dist/d3.min.js:2:231005 → 2:231054` |
| removed |  -15.20ms |   1.1% → 0.0% |      15.2ms → 0ms | `l`             | `./node_modules/d3/dist/d3.min.js:2:232102`            |
|  -54.4% |   -3.93ms |   0.5% → 0.3% |     7.2ms → 3.3ms | `js::RunScript` | `<unknown>`                                            |
| removed |   -2.18ms |   0.2% → 0.0% |       2.2ms → 0ms | `0x410d548`     | `file:///opt/firefox/libxul.so`                        |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235656`)

| Change |     Delta |             % |            Time | Callee                        | Location              |
| -----: | --------: | ------------: | --------------: | ----------------------------- | --------------------- |
| -27.8% | -377.44ms | 99.9% → 99.2% | 1.36s → 979.9ms | `forEach`                     | `self-hosted:2503:20` |
|    new |   +5.30ms |   0.0% → 0.5% |     0ms → 5.3ms | `Baseline script compilation` | `<unknown>`           |
|    new |   +2.43ms |   0.0% → 0.2% |     0ms → 2.4ms | `js::RunScript`               | `<unknown>`           |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

| Change |    Delta |             % |              Time | Callee             | Location                                               |
| -----: | -------: | ------------: | ----------------: | ------------------ | ------------------------------------------------------ |
| -44.7% | -78.47ms | 15.1% → 11.9% |  175.7ms → 97.2ms | `g`                | `./node_modules/d3/dist/d3.min.js:2:231166 → 2:231215` |
| -29.6% | -75.91ms |         22.1% | 256.6ms → 180.7ms | `h`                | `./node_modules/d3/dist/d3.min.js:2:233884 → 2:233933` |
| -63.4% | -57.40ms |   7.8% → 4.1% |   90.6ms → 33.2ms | `Minor GC`         | `<unknown>`                                            |
| -11.8% | -16.16ms | 11.8% → 14.9% | 137.5ms → 121.3ms | `(generated code)` | `<unknown>`                                            |
|  -0.6% |  -0.59ms |  8.6% → 12.2% |   99.8ms → 99.2ms | `Cc`               | `./node_modules/d3/dist/d3.min.js:2:101940 → 2:101921` |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|  Change |     Delta |             % |              Time | Callee          | Location                                               |
| ------: | --------: | ------------: | ----------------: | --------------- | ------------------------------------------------------ |
|  -31.6% | -228.78ms | 85.4% → 82.3% | 725.0ms → 496.2ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |
|  -31.1% |  -21.19ms |   8.0% → 7.8% |   68.2ms → 47.0ms | `$c`            | `./node_modules/d3/dist/d3.min.js:2:102069 → 2:102050` |
|   -2.3% |   -1.22ms |   6.4% → 8.8% |   54.1ms → 52.8ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106068 → 2:106049` |
| removed |   -0.56ms |   0.1% → 0.0% |       0.6ms → 0ms | `js::RunScript` | `<unknown>`                                            |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223550`)

| Change |     Delta |             % |              Time | Callee          | Location                                               |
| -----: | --------: | ------------: | ----------------: | --------------- | ------------------------------------------------------ |
| -20.7% | -143.80ms | 79.8% → 83.2% | 693.8ms → 550.0ms | `i`             | `./node_modules/d3/dist/d3.min.js:2:76807`             |
| -37.8% |  -45.99ms | 14.0% → 11.5% |  121.7ms → 75.7ms | `h`             | `./node_modules/d3/dist/d3.min.js:2:223150 → 2:223199` |
| -44.8% |  -13.94ms |   3.6% → 2.6% |   31.1ms → 17.1ms | `js::RunScript` | `<unknown>`                                            |
| -43.8% |   -6.90ms |   1.8% → 1.3% |    15.8ms → 8.9ms | `map`           | `self-hosted:125:18`                                   |
| +90.8% |   +3.00ms |   0.4% → 1.0% |     3.3ms → 6.3ms | `J`             | `./node_modules/d3/dist/d3.min.js:2:8205`              |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|  Change |     Delta |             % |             Time | Callee             | Location                                   |
| ------: | --------: | ------------: | ---------------: | ------------------ | ------------------------------------------ |
|  -75.5% | -182.74ms | 89.8% → 75.4% | 241.9ms → 59.2ms | `append/<`         | `./node_modules/d3/dist/d3.min.js:2:26793` |
|  -81.5% |  -11.71ms |   5.3% → 3.4% |   14.4ms → 2.7ms | `(generated code)` | `<unknown>`                                |
| removed |   -6.23ms |   2.3% → 0.0% |      6.2ms → 0ms | `js::RunScript`    | `<unknown>`                                |
| removed |   -2.08ms |   0.8% → 0.0% |      2.1ms → 0ms | `jt/<`             | `./node_modules/d3/dist/d3.min.js:2:16602` |
|  +15.0% |   +0.71ms |   1.8% → 7.0% |    4.8ms → 5.5ms | `insert/<`         | `./node_modules/d3/dist/d3.min.js:2:26975` |

###### `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`)

|  Change |     Delta |             % |             Time | Callee             | Location                                   |
| ------: | --------: | ------------: | ---------------: | ------------------ | ------------------------------------------ |
|  -76.3% | -171.96ms | 90.8% → 90.1% | 225.3ms → 53.3ms | `js::RunScript`    | `<unknown>`                                |
| removed |  -10.06ms |   4.1% → 0.0% |     10.1ms → 0ms | `appendChild`      | `./node_modules/d3/dist/d3.min.js:2:21447` |
|  -81.2% |   -5.14ms |   2.6% → 2.0% |    6.3ms → 1.2ms | `Node.appendChild` | `<unknown>`                                |
| removed |   -2.76ms |   1.1% → 0.0% |      2.8ms → 0ms | `Ot/<`             | `./node_modules/d3/dist/d3.min.js:2:16259` |
| +134.7% |   +2.67ms |   0.8% → 7.9% |    2.0ms → 4.7ms | `(generated code)` | `<unknown>`                                |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

| Change |     Delta |             % |             Time | Callee                     | Location    |
| -----: | --------: | ------------: | ---------------: | -------------------------- | ----------- |
| -75.6% | -145.13ms | 83.0% → 88.0% | 192.1ms → 46.9ms | `Document.createElementNS` | `<unknown>` |
| -79.1% |  -14.51ms |   7.9% → 7.2% |   18.4ms → 3.8ms | `(generated code)`         | `<unknown>` |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

|  Change |     Delta |             % |             Time | Callee             | Location                                   |
| ------: | --------: | ------------: | ---------------: | ------------------ | ------------------------------------------ |
|  -71.5% | -183.33ms | 97.0% → 76.2% | 256.3ms → 73.0ms | `select`           | `./node_modules/d3/dist/d3.min.js:2:22328` |
| +761.8% |  +12.11ms |  0.6% → 14.3% |   1.6ms → 13.7ms | `Yt`               | `./node_modules/d3/dist/d3.min.js:2:16505` |
|     new |   +9.12ms |   0.0% → 9.5% |      0ms → 9.1ms | `(generated code)` | `<unknown>`                                |
| removed |   -6.23ms |   2.4% → 0.0% |      6.2ms → 0ms | `0x410d548`        | `file:///opt/firefox/libxul.so`            |

###### `join` (`./node_modules/d3/dist/d3.min.js:2:24162`)

|  Change |     Delta |             % |             Time | Callee                           | Location                                   |
| ------: | --------: | ------------: | ---------------: | -------------------------------- | ------------------------------------------ |
|  -88.1% | -127.29ms | 69.2% → 38.1% | 144.4ms → 17.2ms | `append`                         | `./node_modules/d3/dist/d3.min.js:2:26726` |
|  -60.3% |  -35.00ms | 27.8% → 51.1% |  58.0ms → 23.0ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:185:13`                    |
| removed |   -3.67ms |   1.8% → 0.0% |      3.7ms → 0ms | `order`                          | `./node_modules/d3/dist/d3.min.js:2:24713` |
|  +93.4% |   +2.01ms |   1.0% → 9.3% |    2.2ms → 4.2ms | `0x410d548`                      | `file:///opt/firefox/libxul.so`            |
|     new |   +0.70ms |   0.0% → 1.5% |      0ms → 0.7ms | `merge`                          | `./node_modules/d3/dist/d3.min.js:2:24384` |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

|  Change |     Delta |              % |              Time | Callee             | Location                                   |
| ------: | --------: | -------------: | ----------------: | ------------------ | ------------------------------------------ |
|  -20.9% | -147.95ms | 98.8% → 100.0% | 707.4ms → 559.5ms | `iu/o/<`           | `./node_modules/d3/dist/d3.min.js:2:77113` |
| removed |   -8.50ms |    1.2% → 0.0% |       8.5ms → 0ms | `(generated code)` | `<unknown>`                                |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

| Change |     Delta |      % |              Time | Callee | Location                                   |
| -----: | --------: | -----: | ----------------: | ------ | ------------------------------------------ |
| -21.9% | -156.45ms | 100.0% | 715.9ms → 559.5ms | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

| Change |     Delta |             % |              Time | Callee          | Location                        |
| -----: | --------: | ------------: | ----------------: | --------------- | ------------------------------- |
| -20.2% | -136.52ms | 94.3% → 95.0% | 675.0ms → 538.5ms | `map`           | `self-hosted:125:18`            |
| -53.1% |   -9.89ms |   2.6% → 1.5% |    18.6ms → 8.7ms | `js::RunScript` | `<unknown>`                     |
| -39.8% |   -8.85ms |   3.1% → 2.4% |   22.3ms → 13.4ms | `0x410d548`     | `file:///opt/firefox/libxul.so` |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

| Change |    Delta |             % |              Time | Callee                   | Location                                             |
| -----: | -------: | ------------: | ----------------: | ------------------------ | ---------------------------------------------------- |
| -26.9% | -92.63ms | 48.7% → 45.1% | 344.7ms → 252.1ms | `forEach`                | `self-hosted:107:22`                                 |
| -90.8% | -10.30ms |   1.6% → 0.2% |    11.3ms → 1.0ms | `(generated code)`       | `<unknown>`                                          |
| -93.4% |  -9.49ms |   1.4% → 0.1% |    10.2ms → 0.7ms | `au`                     | `./node_modules/d3/dist/d3.min.js:2:79111 → 2:79110` |
|    new |  +1.70ms |   0.0% → 0.3% |       0ms → 1.7ms | `Ion script compilation` | `<unknown>`                                          |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|  Change |    Delta |             % |              Time | Callee             | Location                                   |
| ------: | -------: | ------------: | ----------------: | ------------------ | ------------------------------------------ |
|  -63.4% | -54.99ms | 24.7% → 14.1% |   86.7ms → 31.7ms | `sn/<`             | `./node_modules/d3/dist/d3.min.js:2:18042` |
|  -21.4% | -41.13ms | 54.8% → 67.4% | 192.4ms → 151.3ms | `hn/<`             | `./node_modules/d3/dist/d3.min.js:2:18176` |
|  -60.2% | -34.90ms | 16.5% → 10.3% |   58.0ms → 23.1ms | `zn/<`             | `./node_modules/d3/dist/d3.min.js:2:19664` |
| +110.6% |  +7.47ms |   1.9% → 6.3% |    6.8ms → 14.2ms | `In`               | `./node_modules/d3/dist/d3.min.js:2:20104` |
|     new |  +3.01ms |   0.0% → 1.3% |       0ms → 3.0ms | `(generated code)` | `<unknown>`                                |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231054`)

| Change |     Delta |             % |              Time | Callee             | Location                                               |
| -----: | --------: | ------------: | ----------------: | ------------------ | ------------------------------------------------------ |
| -26.5% | -115.76ms | 89.0% → 84.4% | 436.2ms → 320.5ms | `Fc.visit`         | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |
|    new |   +4.45ms |   0.0% → 1.2% |       0ms → 4.4ms | `(generated code)` | `<unknown>`                                            |
| +10.5% |   +3.09ms |   6.0% → 8.5% |   29.3ms → 32.4ms | `Fc.visitAfter`    | `./node_modules/d3/dist/d3.min.js:2:106068 → 2:106049` |
|  -9.3% |   -2.29ms |   5.0% → 5.9% |   24.7ms → 22.4ms | `$c`               | `./node_modules/d3/dist/d3.min.js:2:102069 → 2:102050` |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|  Change |     Delta |              % |              Time | Callee             | Location                                   |
| ------: | --------: | -------------: | ----------------: | ------------------ | ------------------------------------------ |
|  -36.1% | -103.21ms | 99.6% → 100.0% | 286.2ms → 183.0ms | `each`             | `./node_modules/d3/dist/d3.min.js:2:25558` |
| removed |   -1.18ms |    0.4% → 0.0% |       1.2ms → 0ms | `(generated code)` | `<unknown>`                                |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

| Change |    Delta |             % |             Time | Callee                           | Location                                   |
| -----: | -------: | ------------: | ---------------: | -------------------------------- | ------------------------------------------ |
| -87.0% | -38.91ms |  22.6% → 5.5% |   44.7ms → 5.8ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:201:13`                    |
| -31.6% | -35.02ms | 56.1% → 71.4% | 110.8ms → 75.8ms | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
| -84.1% | -14.26ms |   8.6% → 2.5% |   17.0ms → 2.7ms | `js::RunScript`                  | `<unknown>`                                |
| +84.2% |  +9.51ms |  5.7% → 19.6% |  11.3ms → 20.8ms | `0x410d548`                      | `file:///opt/firefox/libxul.so`            |
| -87.5% |  -7.65ms |   4.4% → 1.0% |    8.7ms → 1.1ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

|  Change |    Delta |             % |             Time | Callee                    | Location                                             |
| ------: | -------: | ------------: | ---------------: | ------------------------- | ---------------------------------------------------- |
|  -58.2% | -65.22ms | 66.1% → 54.9% | 112.0ms → 46.8ms | `(generated code)`        | `<unknown>`                                          |
|  -84.8% | -12.57ms |   8.7% → 2.7% |   14.8ms → 2.3ms | `Array.prototype.concat`  | `<unknown>`                                          |
| +169.4% |  +6.77ms |  2.4% → 12.6% |   4.0ms → 10.8ms | `Array.prototype.unshift` | `<unknown>`                                          |
| removed |  -3.64ms |   2.1% → 0.0% |      3.6ms → 0ms | `Minor GC`                | `<unknown>`                                          |
|  +93.2% |  +3.57ms |   2.3% → 8.7% |    3.8ms → 7.4ms | `iu/o/<`                  | `./node_modules/d3/dist/d3.min.js:2:78141 → 2:78140` |

###### `(generated code)` (`<unknown>`)

| Change |     Delta |             % |              Time | Callee      | Location                        |
| -----: | --------: | ------------: | ----------------: | ----------- | ------------------------------- |
| -50.8% | -158.48ms | 22.2% → 20.0% | 312.2ms → 153.7ms | `0x3f49580` | `file:///opt/firefox/libxul.so` |
| -72.7% | -114.85ms |  11.3% → 5.6% |  158.0ms → 43.2ms | `0x36c0bc0` | `file:///opt/firefox/libxul.so` |
| -42.1% |  -52.07ms |   8.8% → 9.3% |  123.6ms → 71.5ms | `0x3718c54` | `file:///opt/firefox/libxul.so` |
| -89.7% |  -35.29ms |   2.8% → 0.5% |    39.3ms → 4.1ms | `0x382aaa8` | `file:///opt/firefox/libxul.so` |
| -64.9% |  -32.53ms |   3.6% → 2.3% |   50.2ms → 17.6ms | `0x3558418` | `file:///opt/firefox/libxul.so` |

###### `receiveMessage` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23`)

|  Change |     Delta |            % |          Time | Callee          | Location                                                                           |
| ------: | --------: | -----------: | ------------: | --------------- | ---------------------------------------------------------------------------------- |
|  -31.6% | -985.87ms |       100.0% | 3.12s → 2.13s | `executeScript` | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22` |
| removed |   -0.07ms | <0.1% → 0.0% |   0.1ms → 0ms | `0x35bfee4`     | `file:///opt/firefox/libxul.so`                                                    |

###### `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`)

|  Change |     Delta |              % |          Time | Callee          | Location                        |
| ------: | --------: | -------------: | ------------: | --------------- | ------------------------------- |
|  -31.5% | -982.38ms | 99.9% → 100.0% | 3.12s → 2.13s | `0x35a2b9c`     | `file:///opt/firefox/libxul.so` |
| removed |   -4.55ms |    0.1% → 0.0% |   4.5ms → 0ms | `finally`       | `self-hosted:2881:25`           |
|     new |   +1.06ms |   0.0% → <0.1% |   0ms → 1.1ms | `js::RunScript` | `<unknown>`                     |

###### `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`)

| Change |     Delta |      % |          Time | Callee             | Location                                                    |
| -----: | --------: | -----: | ------------: | ------------------ | ----------------------------------------------------------- |
| -31.6% | -985.87ms | 100.0% | 3.12s → 2.13s | `evaluate.sandbox` | `chrome://remote/content/marionette/evaluate.sys.mjs:77:29` |

###### `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`)

|  Change |     Delta |              % |          Time | Callee                                 | Location                                                     |
| ------: | --------: | -------------: | ------------: | -------------------------------------- | ------------------------------------------------------------ |
|  -31.4% | -978.55ms | 99.9% → 100.0% | 3.11s → 2.13s | `0x35a2b9c`                            | `file:///opt/firefox/libxul.so`                              |
| removed |   -3.84ms |    0.1% → 0.0% |   3.8ms → 0ms | `sandbox.cloneInto`                    | `chrome://remote/content/marionette/evaluate.sys.mjs:205:30` |
|     new |   +1.06ms |   0.0% → <0.1% |   0ms → 1.1ms | `nsIXPCComponents_Utils.evalInSandbox` | `<unknown>`                                                  |

###### `forEach` (`self-hosted:2503:20`)

|  Change |     Delta |             % |            Time | Callee                  | Location                                               |
| ------: | --------: | ------------: | --------------: | ----------------------- | ------------------------------------------------------ |
|  -27.6% | -374.35ms | 99.7% → 99.8% | 1.35s → 979.9ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702 → 2:235751` |
| removed |   -3.09ms |   0.2% → 0.0% |     3.1ms → 0ms | `(generated code)`      | `<unknown>`                                            |
|     new |   +2.43ms |   0.0% → 0.2% |     0ms → 2.4ms | `js::RunScript`         | `<unknown>`                                            |

###### `map` (`self-hosted:125:18`)

|  Change |     Delta |             % |              Time | Callee                                              | Location                                               |
| ------: | --------: | ------------: | ----------------: | --------------------------------------------------- | ------------------------------------------------------ |
|  -21.4% | -149.92ms | 92.8% → 95.4% | 700.2ms → 550.3ms | `iu/i/<`                                            | `./node_modules/d3/dist/d3.min.js:2:76982`             |
|  -87.4% |  -13.77ms |   2.1% → 0.3% |    15.8ms → 2.0ms | `t.contourDensity/d/<`                              | `./node_modules/d3/dist/d3.min.js:2:223652 → 2:223701` |
|  -39.7% |   -9.38ms |   3.1% → 2.5% |   23.6ms → 14.2ms | `js::RunScript`                                     | `<unknown>`                                            |
|     new |   +6.87ms |   0.0% → 1.2% |       0ms → 6.9ms | `t.contourDensity/d/<`                              | `./node_modules/d3/dist/d3.min.js:2:223683`            |
| removed |   -5.32ms |   0.7% → 0.0% |       5.3ms → 0ms | `globalThis.buildAndRetainDom/chartLayouts/points<` | `./workload.mjs:157:29`                                |

###### `forEach` (`self-hosted:107:22`)

|  Change |    Delta |             % |             Time | Callee                    | Location                                                     |
| ------: | -------: | ------------: | ---------------: | ------------------------- | ------------------------------------------------------------ |
|  -49.8% | -84.36ms | 45.2% → 33.5% | 169.5ms → 85.2ms | `p`                       | `./node_modules/d3/dist/d3.min.js:2:77577 → 2:77576`         |
| removed | -13.98ms |   3.7% → 0.0% |     14.0ms → 0ms | `97/d.prototype.addToken` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:8512` |
|  -87.4% | -13.77ms |   4.2% → 0.8% |   15.8ms → 2.0ms | `g`                       | `./node_modules/d3/dist/d3.min.js:2:223740 → 2:223789`       |
|  -88.8% | -10.22ms |   3.1% → 0.5% |   11.5ms → 1.3ms | `(generated code)`        | `<unknown>`                                                  |
| removed |  -4.02ms |   1.1% → 0.0% |      4.0ms → 0ms | `iu/u/<`                  | `./node_modules/d3/dist/d3.min.js:2:78542`                   |

###### `loadMessagesFromAllProviders` (`resource:///modules/asrouter/ASRouter.sys.mjs:1033:37`)

|  Change |    Delta |            % |         Time | Callee                    | Location                                                |
| ------: | -------: | -----------: | -----------: | ------------------------- | ------------------------------------------------------- |
| removed | -22.17ms | 37.2% → 0.0% | 22.2ms → 0ms | `stencil instantiate`     | `<unknown>`                                             |
| removed | -14.85ms | 24.9% → 0.0% | 14.9ms → 0ms | `js::RunScript`           | `<unknown>`                                             |
| removed |  -8.42ms | 14.1% → 0.0% |  8.4ms → 0ms | `(generated code)`        | `<unknown>`                                             |
| removed |  -6.89ms | 11.6% → 0.0% |  6.9ms → 0ms | `loadMessagesForProvider` | `resource:///modules/asrouter/ASRouter.sys.mjs:644:32`  |
| removed |  -3.82ms |  6.4% → 0.0% |  3.8ms → 0ms | `loadAllMessageGroups`    | `resource:///modules/asrouter/ASRouter.sys.mjs:1003:29` |

###### `95/b.Identifier` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:5705`)

|  Change |    Delta |            % |         Time | Callee                | Location                                                     |
| ------: | -------: | -----------: | -----------: | --------------------- | ------------------------------------------------------------ |
| removed | -29.53ms | 96.2% → 0.0% | 29.5ms → 0ms | `js::RunScript`       | `<unknown>`                                                  |
| removed |  -1.17ms |  3.8% → 0.0% |  1.2ms → 0ms | `94/e.prototype.eval` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4286` |

###### `94/e.prototype.eval/<` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:4339`)

|  Change |    Delta |             % |         Time | Callee            | Location                                                     |
| ------: | -------: | ------------: | -----------: | ----------------- | ------------------------------------------------------------ |
| removed | -30.70ms | 100.0% → 0.0% | 30.7ms → 0ms | `95/b.Identifier` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:5705` |

###### `createContextWithTimeout/get/<` (`resource://messaging-system/targeting/Targeting.sys.mjs:118:34`)

|  Change |    Delta |            % |         Time | Callee             | Location                                     |
| ------: | -------: | -----------: | -----------: | ------------------ | -------------------------------------------- |
| removed | -19.62ms | 66.4% → 0.0% | 19.6ms → 0ms | `js::RunScript`    | `<unknown>`                                  |
| removed |  -5.11ms | 17.3% → 0.0% |  5.1ms → 0ms | `setTimeout`       | `resource://gre/modules/Timer.sys.mjs:96:27` |
| removed |  -4.81ms | 16.3% → 0.0% |  4.8ms → 0ms | `(generated code)` | `<unknown>`                                  |

###### `get` (`resource://messaging-system/targeting/Targeting.sys.mjs:116:10`)

|  Change |    Delta |            % |         Time | Callee          | Location    |
| ------: | -------: | -----------: | -----------: | --------------- | ----------- |
| removed | -27.72ms | 93.9% → 0.0% | 27.7ms → 0ms | `js::RunScript` | `<unknown>` |
| removed |  -1.81ms |  6.1% → 0.0% |  1.8ms → 0ms | `Minor GC`      | `<unknown>` |

###### `#execute` (`chrome://remote/content/marionette/driver.sys.mjs:4427:17`)

|  Change |    Delta |              % |           Time | Callee                                  | Location                                                                            |
| ------: | -------: | -------------: | -------------: | --------------------------------------- | ----------------------------------------------------------------------------------- |
|  -90.5% | -18.70ms | 78.3% → 100.0% | 20.7ms → 2.0ms | `0x35bfee4`                             | `file:///opt/firefox/libxul.so`                                                     |
| removed |  -5.72ms |   21.7% → 0.0% |    5.7ms → 0ms | `getMarionetteCommandsActorProxy/get/<` | `chrome://remote/content/marionette/actors/MarionetteCommandsParent.sys.mjs:465:22` |

###### `93/d.prototype._eval/<` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:3655`)

|  Change |    Delta |            % |         Time | Callee                     | Location                                                     |
| ------: | -------: | -----------: | -----------: | -------------------------- | ------------------------------------------------------------ |
| removed | -13.98ms | 58.1% → 0.0% | 14.0ms → 0ms | `97/d.prototype.addTokens` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:9171` |
| removed |  -9.13ms | 38.0% → 0.0% |  9.1ms → 0ms | `96/b.prototype.tokenize`  | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:7130` |
| removed |  -0.95ms |  4.0% → 0.0% |  1.0ms → 0ms | `js::RunScript`            | `<unknown>`                                                  |

###### `get` (`resource://messaging-system/targeting/Targeting.sys.mjs:173:12`)

|  Change |    Delta |             % |         Time | Callee          | Location    |
| ------: | -------: | ------------: | -----------: | --------------- | ----------- |
| removed | -19.62ms | 100.0% → 0.0% | 19.6ms → 0ms | `js::RunScript` | `<unknown>` |

###### `get` (`resource://messaging-system/targeting/Targeting.sys.mjs:69:14`)

|  Change |    Delta |             % |         Time | Callee | Location                                                         |
| ------: | -------: | ------------: | -----------: | ------ | ---------------------------------------------------------------- |
| removed | -19.62ms | 100.0% → 0.0% | 19.6ms → 0ms | `get`  | `resource://messaging-system/targeting/Targeting.sys.mjs:173:12` |

###### `97/d.prototype.addToken` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:8512`)

|  Change |    Delta |            % |         Time | Callee                    | Location                                                     |
| ------: | -------: | -----------: | -----------: | ------------------------- | ------------------------------------------------------------ |
| removed | -12.76ms | 91.3% → 0.0% | 12.8ms → 0ms | `97/d.prototype.addToken` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:8512` |
| removed |  -7.53ms | 53.9% → 0.0% |  7.5ms → 0ms | `65/b.dot`                | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:1037` |
| removed |  -2.44ms | 17.5% → 0.0% |  2.4ms → 0ms | `65/b.binaryOp`           | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:728`  |
| removed |  -1.25ms |  9.0% → 0.0% |  1.3ms → 0ms | `(generated code)`        | `<unknown>`                                                  |
| removed |  -1.04ms |  7.5% → 0.0% |  1.0ms → 0ms | `Ion script compilation`  | `<unknown>`                                                  |

###### `97/d.prototype.addTokens` (`moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:9171`)

|  Change |    Delta |             % |         Time | Callee    | Location             |
| ------: | -------: | ------------: | -----------: | --------- | -------------------- |
| removed | -13.98ms | 100.0% → 0.0% | 14.0ms → 0ms | `forEach` | `self-hosted:107:22` |

###### `findMatchingMessage` (`resource:///modules/asrouter/ASRouterTargeting.sys.mjs:2178:28`)

|  Change |    Delta |            % |         Time | Callee              | Location                                                         |
| ------: | -------: | -----------: | -----------: | ------------------- | ---------------------------------------------------------------- |
| removed | -10.92ms | 84.7% → 0.0% | 10.9ms → 0ms | `js::RunScript`     | `<unknown>`                                                      |
| removed |  -1.01ms |  7.9% → 0.0% |  1.0ms → 0ms | `isMatch`           | `resource:///modules/asrouter/ASRouterTargeting.sys.mjs:2201:21` |
| removed |  -0.96ms |  7.4% → 0.0% |  1.0ms → 0ms | `getSortedMessages` | `resource:///modules/asrouter/ASRouterTargeting.sys.mjs:638:34`  |

###### `sendTriggerMessage` (`resource:///modules/asrouter/ASRouter.sys.mjs:2647:27`)

|  Change |    Delta |            % |         Time | Callee             | Location                        |
| ------: | -------: | -----------: | -----------: | ------------------ | ------------------------------- |
| removed | -10.44ms | 84.5% → 0.0% | 10.4ms → 0ms | `js::RunScript`    | `<unknown>`                     |
| removed |  -0.96ms |  7.8% → 0.0% |  1.0ms → 0ms | `0x35bfee4`        | `file:///opt/firefox/libxul.so` |
| removed |  -0.95ms |  7.7% → 0.0% |  1.0ms → 0ms | `(generated code)` | `<unknown>`                     |

### Hottest call stacks

#### Regressions

Call stacks with the largest increase in time spent in their leaf frame.

Common call stack: `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)

|  Change |    Delta |           % |            Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------: | -------: | ----------: | --------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +688.5% | +21.80ms | 0.1% → 1.0% |  3.2ms → 25.0ms | `(generated code)` ← `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103087`) ← `$c` (2:102050) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                 |
|  +91.1% | +16.82ms | 0.5% → 1.4% | 18.5ms → 35.3ms | `(generated code)` ← `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                    |
|     new | +14.77ms | 0.0% → 0.6% |    0ms → 14.8ms | `0x3a0958c` (`file:///opt/firefox/libxul.so`) ← `0x3f8f6c4` ← `0x4ef68e4` ← `0x3f87d40` ← `0x39bffa0` ← `0x361ff18` ← `0x3718c54` ← `(generated code)` ← `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                |
|     new | +14.77ms | 0.0% → 0.6% |    0ms → 14.8ms | `(generated code)` ← `p` (`./node_modules/d3/dist/d3.min.js:2:77576`) ← `forEach` (`self-hosted:107:22`) ← `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                       |
|     new | +13.85ms | 0.0% → 0.6% |    0ms → 13.9ms | `(generated code)` ← `point` (`./node_modules/d3/dist/d3.min.js:2:131542`) ← `Bf` (2:112700) ← `Yf` (2:112811) ← `MultiPolygon` (2:112532) ← `Uf` (2:111929) ← `Lf` (2:112904) ← `a` (2:244493) ← `hn/<` (2:18176) ← `each` (2:25558) ← `attr` (2:25709) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                       |
| +455.9% | +13.26ms | 0.1% → 0.7% |  2.9ms → 16.2ms | `0xe7f4c` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x9fb2c` (`file:///opt/firefox/firefox-bin`) ← `0x9f570` ← `0x4a60774` (`file:///opt/firefox/libxul.so`) ← `0x3ae1854` ← `Task LazyPurge` ← `0x3ae046c` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|     new | +13.21ms | 0.0% → 0.5% |    0ms → 13.2ms | `0x9d208` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x851c1ec` (`file:///opt/firefox/libxul.so`) ← `0x3aeabf0` ← `0x3aea480` ← `0x3d4df10` ← `0x3d4d504` ← `(generated code)` ← `Baseline script compilation` ← `Ot` (`./node_modules/d3/dist/d3.min.js:2:16240`) ← `Yt` (2:16505) ← `append` (2:26726) ← `chartBreakdowns` (`./workload.mjs:39:27`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                              |
|     new | +13.17ms | 0.0% → 0.5% |    0ms → 13.2ms | `(generated code)` ← `globalThis.buildAndRetainDom/chartBreakdowns/<` (`./workload.mjs:111:13`) ← `zn/<` (`./node_modules/d3/dist/d3.min.js:2:19664`) ← `each` (2:25558) ← `text` (2:26408) ← `chartBreakdowns` (`./workload.mjs:39:27`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                  |
|     new | +13.01ms | 0.0% → 0.5% |    0ms → 13.0ms | `0x6119d50` (`file:///opt/firefox/libxul.so`) ← `0x3479abc` ← `0x3f7cb04` ← `0x3f7c804` ← `0x3f7c768` ← `0x35d9004` ← `0x3de9738` ← `CC (Free Snow White)` ← `0x3de9374` (`file:///opt/firefox/libxul.so`) ← `AsyncFreeSnowWhite::Run` ← `Incremental CC` ← `0x3b9e080` (`file:///opt/firefox/libxul.so`) ← `0x5984f1c` ← `0x3ae1854` ← `Task IdleRunnableWrapper for AsyncFreeSnowWhite` ← `0x3ae06c0` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|     new | +12.64ms | 0.0% → 0.5% |    0ms → 12.6ms | `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x10a744` (`file:///opt/firefox/firefox-bin`) ← `0x3f8b8bc` (`file:///opt/firefox/libxul.so`) ← `0x3f8b780` ← `0x4ef69f4` ← `0x3f87d40` ← `0x39bffa0` ← `0x361ff18` ← `0x3718c54` ← `(generated code)` ← `Minor GC` ← `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                       |
| +361.7% | +12.25ms | 0.1% → 0.6% |  3.4ms → 15.6ms | `0x9d208` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x440304c` (`file:///opt/firefox/libxul.so`) ← `0x4402c48` ← `0x4402c84` ← `0x440124c` ← `0x4400178` ← `0x41d6b58` ← `0x41d6da8` ← `0x52564bc` ← `0x400f2ec` ← `0x4b52dbc` ← `0x5984f1c` ← `0x3ae1854` ← `Task nsThreadSyncDispatch` ← `0x3ae046c` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|     new | +12.23ms | 0.0% → 0.5% |    0ms → 12.2ms | `0x3554b2c` (`file:///opt/firefox/libxul.so`) ← `(generated code)` ← `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `js::RunScript` ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                          |
|     new | +12.00ms | 0.0% → 0.5% |    0ms → 12.0ms | `0x52004` (`file:///opt/firefox/firefox-bin`) ← `0x51f78` ← `0x3dc1360` (`file:///opt/firefox/libxul.so`) ← `0x530ce50` ← `0x38a0ec8` ← `0x389f3b8` ← `0x3f49580` ← `(generated code)` ← `Element.setAttribute` ← `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`) ← `each` (2:25558) ← `attr` (2:25709) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                    |
| +132.2% | +11.61ms | 0.2% → 0.8% |  8.8ms → 20.4ms | `forEach` (`self-hosted:107:22`) ← `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                            |
|     new | +11.48ms | 0.0% → 0.5% |    0ms → 11.5ms | `0x9d208` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x7df30` (`file:///opt/firefox/firefox-bin`) ← `0x7d2f0` ← `0x3b3a8e8` (`file:///opt/firefox/libxul.so`) ← `0x3b3a124` ← `0x3b3bb04` ← `(generated code)` ← `JSON.stringify` ← `prettyObject` (`chrome://remote/content/shared/Format.sys.mjs:81:24`) ← `pretty` (42:18) ← `pprint` (41:23) ← `0x35af834` (`file:///opt/firefox/libxul.so`) ← `0x35a2b9c` ← `assert.object` (`chrome://remote/content/shared/webdriver/Assert.sys.mjs:447:26`) ← `Command` (`chrome://remote/content/marionette/message.sys.mjs:135:14`) ← `fromPacket` (187:20) ← `fromPacket` (49:20) ← `onPacket` (`chrome://remote/content/marionette/server.sys.mjs:243:11`) ← `_onJSONObjectReady/<` (`chrome://remote/content/marionette/transport.sys.mjs:489:38`) ← `js::RunScript` ← `0x38ca974` (`file:///opt/firefox/libxul.so`) ← `0x38c9460` ← `XPCWrappedJS method call` ← `0x5996df8` (`file:///opt/firefox/libxul.so`) ← `0x53fd768` ← `0x5984f1c` ← `0x3ae1854` ← `Task _onJSONObjectReady/<[transport.sys.mjs]:JS` ← `0x3ae046c` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|     new | +11.44ms | 0.0% → 0.5% |    0ms → 11.4ms | `0x3391728` (`file:///opt/firefox/libxul.so`) ← `0x854d39c` ← `0x3381fd4` ← `0x3aea2b4` ← `0x3d4df10` ← `0x3d4d504` ← `(generated code)` ← `Baseline script compilation` ← `Fg/e.ticks` (`./node_modules/d3/dist/d3.min.js:2:157381`) ← `0x35af834` (`file:///opt/firefox/libxul.so`) ← `0x35a2b9c` ← `Fg/e.tickFormat` (`./node_modules/d3/dist/d3.min.js:2:157843`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `h` (`./node_modules/d3/dist/d3.min.js:2:12208`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `call` (`./node_modules/d3/dist/d3.min.js:2:25192`) ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) |
|     new | +11.17ms | 0.0% → 0.5% |    0ms → 11.2ms | `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x5799ba0` (`file:///opt/firefox/libxul.so`) ← `0x589bb7c` ← `AddMarkerToBuffer` ← `0x58711c0` (`file:///opt/firefox/libxul.so`) ← `profiler_add_marker` ← `0x4080f90` (`file:///opt/firefox/libxul.so`) ← `0x40804d0` ← `0x408043c` ← `0x331f9bc` ← `0x3f26024` ← `CC (Free Snow White)` ← `0x48d8ef8` (`file:///opt/firefox/libxul.so`) ← `Incremental CC` ← `0x48d8750` (`file:///opt/firefox/libxul.so`) ← `nsCycleCollector_collectSlice` ← `0x48d7cf4` (`file:///opt/firefox/libxul.so`) ← `Incremental CC` ← `0x3ae33f0` (`file:///opt/firefox/libxul.so`) ← `0x3ae32c0` ← `0x3ae1854` ← `Task EnsureCCRunner::CCRunnerFired` ← `0x3ae06c0` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|     new | +10.39ms | 0.0% → 0.4% |    0ms → 10.4ms | `0x59f9d90` (`file:///opt/firefox/libxul.so`) ← `0x35db670` ← `0x48d8238` ← `0x48d7bb0` ← `Incremental CC` ← `0x3ae33f0` (`file:///opt/firefox/libxul.so`) ← `0x3ae32c0` ← `0x3ae1854` ← `Task EnsureCCRunner::CCRunnerFired` ← `0x3ae06c0` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|     new | +10.38ms | 0.0% → 0.4% |    0ms → 10.4ms | `0x358ef10` (`file:///opt/firefox/libxul.so`) ← `(generated code)` ← `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`) ← `point` (2:131542) ← `Bf` (2:112700) ← `Yf` (2:112811) ← `MultiPolygon` (2:112532) ← `Uf` (2:111929) ← `Lf` (2:112904) ← `a` (2:244493) ← `hn/<` (2:18176) ← `each` (2:25558) ← `attr` (2:25709) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                     |
|     new | +10.28ms | 0.0% → 0.4% |    0ms → 10.3ms | `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`) ← `point` (2:131542) ← `Bf` (2:112700) ← `Yf` (2:112811) ← `MultiPolygon` (2:112532) ← `Uf` (2:111929) ← `Lf` (2:112904) ← `a` (2:244493) ← `hn/<` (2:18176) ← `each` (2:25558) ← `attr` (2:25709) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                          |

#### Improvements

Call stacks with the largest decrease in time spent in their leaf frame.

Common call stack: `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)

|  Change |    Delta |            % |              Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------: | -------: | -----------: | ----------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -31.2% | -72.85ms |  5.8% → 6.5% | 233.2ms → 160.3ms | `h` (`./node_modules/d3/dist/d3.min.js:2:233933`) ← `Fc.visit` (2:105681) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                        |
|  -45.0% | -67.54ms |  3.8% → 3.3% |  150.2ms → 82.7ms | `g` (`./node_modules/d3/dist/d3.min.js:2:231215`) ← `Fc.visit` (2:105681) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                        |
|  -26.0% | -52.18ms |  5.0% → 6.0% | 200.8ms → 148.6ms | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                         |
|  -16.2% | -49.69ms | 7.7% → 10.4% | 306.5ms → 256.8ms | `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                  |
| removed | -28.59ms |  0.7% → 0.0% |      28.6ms → 0ms | `0x331ab9c` (`file:///opt/firefox/libxul.so`) ← `0x373d4a8` ← `0x373d428` ← `0x36c72ac` ← `0x36c192c` ← `0x36c0bc0` ← `(generated code)` ← `Document.createElementNS` ← `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`) ← `js::RunScript` ← `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`) ← `select` (2:22328) ← `append` (2:26726) ← `join` (2:24162) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                           |
|  -63.7% | -28.32ms |  1.1% → 0.7% |   44.5ms → 16.2ms | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                      |
|  -54.9% | -24.77ms |  1.1% → 0.8% |   45.1ms → 20.3ms | `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`) ← `Fc.addAll` (2:103087) ← `$c` (2:102050) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                    |
|  -50.8% | -23.88ms |  1.2% → 0.9% |   47.0ms → 23.1ms | `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`) ← `p` (2:1697) ← `d/<` (2:1144) ← `h` (2:223199) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                            |
|  -48.6% | -23.17ms |  1.2% → 1.0% |   47.7ms → 24.5ms | `(generated code)` ← `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                    |
| removed | -21.78ms |  0.5% → 0.0% |      21.8ms → 0ms | `0x389fcb4` (`file:///opt/firefox/libxul.so`) ← `0x3f49580` ← `(generated code)` ← `Element.setAttribute` ← `sn/<` (`./node_modules/d3/dist/d3.min.js:2:18042`) ← `each` (2:25558) ← `attr` (2:25709) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                          |
| removed | -21.66ms |  0.5% → 0.0% |      21.7ms → 0ms | `0x373ba78` (`file:///opt/firefox/libxul.so`) ← `0x36c72f4` ← `0x36c192c` ← `0x36c0bc0` ← `(generated code)` ← `Document.createElementNS` ← `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`) ← `js::RunScript` ← `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`) ← `select` (2:22328) ← `append` (2:26726) ← `join` (2:24162) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                       |
| removed | -20.55ms |  0.5% → 0.0% |      20.5ms → 0ms | `0x55588` (`file:///opt/firefox/firefox-bin`) ← `0x373a104` (`file:///opt/firefox/libxul.so`) ← `0x373d41c` ← `0x36c72ac` ← `0x36c192c` ← `0x36c0bc0` ← `(generated code)` ← `Document.createElementNS` ← `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`) ← `js::RunScript` ← `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`) ← `select` (2:22328) ← `append` (2:26726) ← `join` (2:24162) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                         |
| removed | -20.03ms |  0.5% → 0.0% |      20.0ms → 0ms | `0x83c3758` (`file:///opt/firefox/libxul.so`) ← `0x4ef6bb0` ← `0x3f87d40` ← `0x39bffa0` ← `0x361ff18` ← `0x3718c54` ← `(generated code)` ← `Minor GC` ← `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`) ← `f` (2:233452) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                 |
| removed | -19.70ms |  0.5% → 0.0% |      19.7ms → 0ms | `0x3d47dd0` (`file:///opt/firefox/libxul.so`) ← `0x3d47800` ← `0x3d52e60` ← `0x3d529c8` ← `0x3d5221c` ← `0x3d52020` ← `0x3d58930` ← `0x4037324` ← `0x35d0bb4` ← `0x3aabc34` ← `0x3db17f0` ← `0x35a7974` ← `0x334c410` ← `0x382aaa8` ← `(generated code)` ← `stencil instantiate` ← `loadMessagesFromAllProviders` (`resource:///modules/asrouter/ASRouter.sys.mjs:1033:37`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x35bfee4` ← `js::RunScript` ← `0x35c19e4` (`file:///opt/firefox/libxul.so`) ← `promise callback` ← `0x368a9ec` (`file:///opt/firefox/libxul.so`) ← `0x36866dc` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed | -18.53ms |  0.5% → 0.0% |      18.5ms → 0ms | `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`) ← `js::RunScript` ← `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`) ← `select` (2:22328) ← `append` (2:26726) ← `h` (2:12208) ← `call` (2:25192) ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                             |
| removed | -18.23ms |  0.5% → 0.0% |      18.2ms → 0ms | `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3682a30` (`file:///opt/firefox/libxul.so`) ← `0x368202c` ← `0x3a20e70` ← `0x39abc60` ← `0x3994178` ← `0x4ef7214` ← `0x3f87d40` ← `0x39bffa0` ← `0x361ff18` ← `0x3718c54` ← `(generated code)` ← `Minor GC` ← `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`) ← `f` (2:233452) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) |
| removed | -16.89ms |  0.4% → 0.0% |      16.9ms → 0ms | `(generated code)` ← `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105700`) ← `a` (2:231005) ← `t.forceSimulation/h/<` (2:235702) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235607`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                 |
|  -28.3% | -16.73ms |  1.5% → 1.7% |   59.2ms → 42.5ms | `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3689b10` (`file:///opt/firefox/libxul.so`) ← `PollWrapper` ← `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`) ← `0x57004` ← `0x368479c` (`file:///opt/firefox/libxul.so`) ← `0x3687120` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -14.7% | -16.23ms |  2.8% → 3.8% |  110.2ms → 94.0ms | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                         |
| removed | -16.19ms |  0.4% → 0.0% |      16.2ms → 0ms | `0x33b93c4` (`file:///opt/firefox/libxul.so`) ← `0x530ce70` ← `0x38a0ec8` ← `0x389f3b8` ← `0x3f49580` ← `(generated code)` ← `Element.setAttribute` ← `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`) ← `each` (2:25558) ← `attr` (2:25709) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                |

## Sampling

### Hottest functions

#### Self samples

##### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|    Change |  Delta |             % |   Samples | Function    | Location                                               |
| --------: | -----: | ------------: | --------: | ----------- | ------------------------------------------------------ |
| +20671.4% | +1,447 | <0.1% → 11.9% | 7 → 1,454 | `0x9d200`   | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
|  +1230.2% |   +529 |   0.3% → 4.7% |  43 → 572 | `0xe7c28`   | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
|       new |   +424 |   0.0% → 3.5% |   0 → 424 | `0x762c294` | `file:///opt/firefox/libxul.so`                        |
|    +10.5% |     +4 |   0.2% → 0.3% |   38 → 42 | `forEach`   | `self-hosted:107:22`                                   |
|    +23.5% |     +4 |   0.1% → 0.2% |   17 → 21 | `0x9d208`   | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
|   +300.0% |     +3 |         <0.1% |     1 → 4 | `next`      | `self-hosted:354:27`                                   |
|       new |     +3 |  0.0% → <0.1% |     0 → 3 | `Jh`        | `./node_modules/d3/dist/d3.min.js:2:131237 → 2:131218` |
|   +300.0% |     +3 |         <0.1% |     1 → 4 | `0x3739aa0` | `file:///opt/firefox/libxul.so`                        |
|       new |     +2 |  0.0% → <0.1% |     0 → 2 | `select`    | `./node_modules/d3/dist/d3.min.js:2:22328`             |
|    +66.7% |     +2 |         <0.1% |     3 → 5 | `p`         | `./node_modules/d3/dist/d3.min.js:2:77577 → 2:77576`   |
|       new |     +2 |  0.0% → <0.1% |     0 → 2 | `0x35d82ac` | `file:///opt/firefox/libxul.so`                        |
|       new |     +2 |  0.0% → <0.1% |     0 → 2 | `0x7d840`   | `file:///opt/firefox/firefox-bin`                      |
|       new |     +2 |  0.0% → <0.1% |     0 → 2 | `0x373bd48` | `file:///opt/firefox/libxul.so`                        |
|       new |     +2 |  0.0% → <0.1% |     0 → 2 | `0x3fe62bc` | `file:///opt/firefox/libxul.so`                        |
|       new |     +2 |  0.0% → <0.1% |     0 → 2 | `0xbd34c`   | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
|       new |     +2 |  0.0% → <0.1% |     0 → 2 | `0x7e838`   | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
|       new |     +2 |  0.0% → <0.1% |     0 → 2 | `0x440266c` | `file:///opt/firefox/libxul.so`                        |
|   +100.0% |     +1 |         <0.1% |     1 → 2 | `0x9d1a0`   | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
|       new |     +1 |  0.0% → <0.1% |     0 → 1 | `0x3dd9c`   | `file:///opt/firefox/firefox-bin`                      |
|       new |     +1 |  0.0% → <0.1% |     0 → 1 | `i`         | `./node_modules/d3/dist/d3.min.js:2:76807`             |

###### Native

|    Change |  Delta |             % |   Samples | Function    | Location                                  |
| --------: | -----: | ------------: | --------: | ----------- | ----------------------------------------- |
| +20671.4% | +1,447 | <0.1% → 11.9% | 7 → 1,454 | `0x9d200`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  +1230.2% |   +529 |   0.3% → 4.7% |  43 → 572 | `0xe7c28`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|       new |   +424 |   0.0% → 3.5% |   0 → 424 | `0x762c294` | `file:///opt/firefox/libxul.so`           |
|    +23.5% |     +4 |   0.1% → 0.2% |   17 → 21 | `0x9d208`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|   +300.0% |     +3 |         <0.1% |     1 → 4 | `0x3739aa0` | `file:///opt/firefox/libxul.so`           |
|       new |     +2 |  0.0% → <0.1% |     0 → 2 | `0x35d82ac` | `file:///opt/firefox/libxul.so`           |
|       new |     +2 |  0.0% → <0.1% |     0 → 2 | `0x7d840`   | `file:///opt/firefox/firefox-bin`         |
|       new |     +2 |  0.0% → <0.1% |     0 → 2 | `0x373bd48` | `file:///opt/firefox/libxul.so`           |
|       new |     +2 |  0.0% → <0.1% |     0 → 2 | `0x3fe62bc` | `file:///opt/firefox/libxul.so`           |
|       new |     +2 |  0.0% → <0.1% |     0 → 2 | `0xbd34c`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|       new |     +2 |  0.0% → <0.1% |     0 → 2 | `0x7e838`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|       new |     +2 |  0.0% → <0.1% |     0 → 2 | `0x440266c` | `file:///opt/firefox/libxul.so`           |
|   +100.0% |     +1 |         <0.1% |     1 → 2 | `0x9d1a0`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|       new |     +1 |  0.0% → <0.1% |     0 → 1 | `0x3dd9c`   | `file:///opt/firefox/firefox-bin`         |
|   +100.0% |     +1 |         <0.1% |     1 → 2 | `0x38999a0` | `file:///opt/firefox/libxul.so`           |
|       new |     +1 |  0.0% → <0.1% |     0 → 1 | `0x3c031c4` | `file:///opt/firefox/libxul.so`           |
|       new |     +1 |  0.0% → <0.1% |     0 → 1 | `0x3bd9434` | `file:///opt/firefox/libxul.so`           |
|       new |     +1 |  0.0% → <0.1% |     0 → 1 | `0x338e618` | `file:///opt/firefox/libxul.so`           |
|       new |     +1 |  0.0% → <0.1% |     0 → 1 | `0x3824214` | `file:///opt/firefox/libxul.so`           |
|       new |     +1 |  0.0% → <0.1% |     0 → 1 | `0x9d85f5c` | `file:///opt/firefox/libxul.so`           |

###### Third-party

|  Change | Delta |            % | Samples | Function               | Location                                               |
| ------: | ----: | -----------: | ------: | ---------------------- | ------------------------------------------------------ |
|     new |    +3 | 0.0% → <0.1% |   0 → 3 | `Jh`                   | `./node_modules/d3/dist/d3.min.js:2:131237 → 2:131218` |
|     new |    +2 | 0.0% → <0.1% |   0 → 2 | `select`               | `./node_modules/d3/dist/d3.min.js:2:22328`             |
|  +66.7% |    +2 |        <0.1% |   3 → 5 | `p`                    | `./node_modules/d3/dist/d3.min.js:2:77577 → 2:77576`   |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `i`                    | `./node_modules/d3/dist/d3.min.js:2:76807`             |
| +100.0% |    +1 |        <0.1% |   1 → 2 | `u`                    | `./node_modules/d3/dist/d3.min.js:2:231470 → 2:231519` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `Yt`                   | `./node_modules/d3/dist/d3.min.js:2:16505`             |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `t.contourDensity/d/<` | `./node_modules/d3/dist/d3.min.js:2:223683`            |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `remove`               | `./node_modules/d3/dist/d3.min.js:2:27077`             |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `Tg`                   | `./node_modules/d3/dist/d3.min.js:2:154671 → 2:154650` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `Ic`                   | `./node_modules/d3/dist/d3.min.js:2:102458`            |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `nn`                   | `./node_modules/d3/dist/d3.min.js:2:17115`             |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `en`                   | `./node_modules/d3/dist/d3.min.js:2:17247`             |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `t.forceLink`          | `./node_modules/d3/dist/d3.min.js:2:232033`            |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `iu/o/</<`             | `./node_modules/d3/dist/d3.min.js:2:78161`             |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `Vn`                   | `./node_modules/d3/dist/d3.min.js:2:22051`             |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `selection`            | `./node_modules/d3/dist/d3.min.js:2:24683`             |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `t.forceLink/h/l<`     | `./node_modules/d3/dist/d3.min.js:2:232471`            |

##### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change |  Delta |             % |        Samples | Function           | Location                                               |
| ------: | -----: | ------------: | -------------: | ------------------ | ------------------------------------------------------ |
|  -33.8% | -4,641 | 83.5% → 74.3% | 13,714 → 9,073 | `0xe1c40`          | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
| removed |   -705 |   4.3% → 0.0% |        705 → 0 | `0x56b2750`        | `file:///opt/firefox/libxul.so`                        |
| removed |   -639 |   3.9% → 0.0% |        639 → 0 | `0x9e6d0`          | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
|  -95.7% |   -177 |   1.1% → 0.1% |        185 → 8 | `0xe7f4c`          | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
| removed |    -28 |   0.2% → 0.0% |         28 → 0 | `0x3a7f4`          | `file:///opt/firefox/libmozsandbox.so`                 |
|  -95.5% |    -21 |  0.1% → <0.1% |         22 → 1 | `0xe7e4c`          | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
|  -26.5% |    -18 |          0.4% |        68 → 50 | `h`                | `./node_modules/d3/dist/d3.min.js:2:233884 → 2:233933` |
|  -64.0% |    -16 |   0.2% → 0.1% |         25 → 9 | `y/<`              | `./node_modules/d3/dist/d3.min.js:2:2114`              |
|  -30.0% |    -15 |          0.3% |        50 → 35 | `g`                | `./node_modules/d3/dist/d3.min.js:2:231166 → 2:231215` |
|  -12.3% |    -13 |   0.6% → 0.8% |       106 → 93 | `Fc.visit`         | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |
|  -21.8% |    -12 |   0.3% → 0.4% |        55 → 43 | `(generated code)` | `<unknown>`                                            |
|  -52.6% |    -10 |          0.1% |         19 → 9 | `0xe7c24`          | `file:///lib/aarch64-linux-gnu/libc.so.6`              |
|  -75.0% |     -9 |  0.1% → <0.1% |         12 → 3 | `0x353e764`        | `file:///opt/firefox/libxul.so`                        |
|  -69.2% |     -9 |  0.1% → <0.1% |         13 → 4 | `0x39ab9cc`        | `file:///opt/firefox/libxul.so`                        |
|  -72.7% |     -8 |  0.1% → <0.1% |         11 → 3 | `0x362002c`        | `file:///opt/firefox/libxul.so`                        |
|  -80.0% |     -8 |  0.1% → <0.1% |         10 → 2 | `0x55588`          | `file:///opt/firefox/firefox-bin`                      |
|  -87.5% |     -7 |         <0.1% |          8 → 1 | `0x331ab9c`        | `file:///opt/firefox/libxul.so`                        |
| removed |     -6 |  <0.1% → 0.0% |          6 → 0 | `0x389fcb4`        | `file:///opt/firefox/libxul.so`                        |
| removed |     -5 |  <0.1% → 0.0% |          5 → 0 | `0x3327258`        | `file:///opt/firefox/libxul.so`                        |
|   -6.0% |     -5 |   0.5% → 0.6% |        83 → 78 | `iu/o/<`           | `./node_modules/d3/dist/d3.min.js:2:77113`             |

###### Native

|  Change |  Delta |             % |        Samples | Function    | Location                                  |
| ------: | -----: | ------------: | -------------: | ----------- | ----------------------------------------- |
|  -33.8% | -4,641 | 83.5% → 74.3% | 13,714 → 9,073 | `0xe1c40`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| removed |   -705 |   4.3% → 0.0% |        705 → 0 | `0x56b2750` | `file:///opt/firefox/libxul.so`           |
| removed |   -639 |   3.9% → 0.0% |        639 → 0 | `0x9e6d0`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  -95.7% |   -177 |   1.1% → 0.1% |        185 → 8 | `0xe7f4c`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| removed |    -28 |   0.2% → 0.0% |         28 → 0 | `0x3a7f4`   | `file:///opt/firefox/libmozsandbox.so`    |
|  -95.5% |    -21 |  0.1% → <0.1% |         22 → 1 | `0xe7e4c`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  -52.6% |    -10 |          0.1% |         19 → 9 | `0xe7c24`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  -75.0% |     -9 |  0.1% → <0.1% |         12 → 3 | `0x353e764` | `file:///opt/firefox/libxul.so`           |
|  -69.2% |     -9 |  0.1% → <0.1% |         13 → 4 | `0x39ab9cc` | `file:///opt/firefox/libxul.so`           |
|  -72.7% |     -8 |  0.1% → <0.1% |         11 → 3 | `0x362002c` | `file:///opt/firefox/libxul.so`           |
|  -80.0% |     -8 |  0.1% → <0.1% |         10 → 2 | `0x55588`   | `file:///opt/firefox/firefox-bin`         |
|  -87.5% |     -7 |         <0.1% |          8 → 1 | `0x331ab9c` | `file:///opt/firefox/libxul.so`           |
| removed |     -6 |  <0.1% → 0.0% |          6 → 0 | `0x389fcb4` | `file:///opt/firefox/libxul.so`           |
| removed |     -5 |  <0.1% → 0.0% |          5 → 0 | `0x3327258` | `file:///opt/firefox/libxul.so`           |
| removed |     -4 |  <0.1% → 0.0% |          4 → 0 | `0x406819c` | `file:///opt/firefox/libxul.so`           |
|  -66.7% |     -4 |         <0.1% |          6 → 2 | `0x9e620`   | `file:///lib/aarch64-linux-gnu/libc.so.6` |
| removed |     -4 |  <0.1% → 0.0% |          4 → 0 | `0x35463f4` | `file:///opt/firefox/libxul.so`           |
| removed |     -4 |  <0.1% → 0.0% |          4 → 0 | `0x373d580` | `file:///opt/firefox/libxul.so`           |
| removed |     -3 |  <0.1% → 0.0% |          3 → 0 | `0x3aec5dc` | `file:///opt/firefox/libxul.so`           |
| removed |     -3 |  <0.1% → 0.0% |          3 → 0 | `0x44006f0` | `file:///opt/firefox/libxul.so`           |

###### Third-party

|  Change | Delta |            % |  Samples | Function    | Location                                               |
| ------: | ----: | -----------: | -------: | ----------- | ------------------------------------------------------ |
|  -26.5% |   -18 |         0.4% |  68 → 50 | `h`         | `./node_modules/d3/dist/d3.min.js:2:233884 → 2:233933` |
|  -64.0% |   -16 |  0.2% → 0.1% |   25 → 9 | `y/<`       | `./node_modules/d3/dist/d3.min.js:2:2114`              |
|  -30.0% |   -15 |         0.3% |  50 → 35 | `g`         | `./node_modules/d3/dist/d3.min.js:2:231166 → 2:231215` |
|  -12.3% |   -13 |  0.6% → 0.8% | 106 → 93 | `Fc.visit`  | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |
|   -6.0% |    -5 |  0.5% → 0.6% |  83 → 78 | `iu/o/<`    | `./node_modules/d3/dist/d3.min.js:2:77113`             |
|  -23.1% |    -3 |         0.1% |  13 → 10 | `kc`        | `./node_modules/d3/dist/d3.min.js:2:101413 → 2:101394` |
|  -66.7% |    -2 |        <0.1% |    3 → 1 | `Ot/<`      | `./node_modules/d3/dist/d3.min.js:2:16259`             |
| removed |    -2 | <0.1% → 0.0% |    2 → 0 | `h`         | `./node_modules/d3/dist/d3.min.js:2:223150 → 2:223199` |
|  -66.7% |    -2 |        <0.1% |    3 → 1 | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103106 → 2:103087` |
|  -40.0% |    -2 |        <0.1% |    5 → 3 | `l`         | `./node_modules/d3/dist/d3.min.js:2:233647 → 2:233696` |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `append/<`  | `./node_modules/d3/dist/d3.min.js:2:26793`             |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `cf/r<`     | `./node_modules/d3/dist/d3.min.js:2:109041`            |
|  -50.0% |    -1 |        <0.1% |    2 → 1 | `data`      | `./node_modules/d3/dist/d3.min.js:2:23459`             |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `h`         | `./node_modules/d3/dist/d3.min.js:2:235607 → 2:235656` |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `i`         | `./node_modules/d3/dist/d3.min.js:2:152428`            |
|  -50.0% |    -1 |        <0.1% |    2 → 1 | `au`        | `./node_modules/d3/dist/d3.min.js:2:79111 → 2:79110`   |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `g`         | `./node_modules/d3/dist/d3.min.js:2:223740 → 2:223789` |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `l`         | `./node_modules/d3/dist/d3.min.js:2:232102`            |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `point`     | `./node_modules/d3/dist/d3.min.js:2:131561 → 2:131542` |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `point`     | `./node_modules/d3/dist/d3.min.js:2:213641`            |

##### Lines

Lines with the largest change in contribution to each function's self samples.

###### `forEach` (`self-hosted:107:22`)

| Change | Delta |      % | Samples | Location          |
| -----: | ----: | -----: | ------: | ----------------- |
| +10.5% |    +4 | 100.0% | 38 → 42 | `self-hosted:107` |

###### `next` (`self-hosted:354:27`)

|  Change | Delta |      % | Samples | Location          |
| ------: | ----: | -----: | ------: | ----------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `self-hosted:354` |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `./node_modules/d3/dist/d3.min.js:2` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `./node_modules/d3/dist/d3.min.js:2` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

| Change | Delta |      % | Samples | Location                             |
| -----: | ----: | -----: | ------: | ------------------------------------ |
| +66.7% |    +2 | 100.0% |   3 → 5 | `./node_modules/d3/dist/d3.min.js:2` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `u` (`./node_modules/d3/dist/d3.min.js:2:231519`)

|  Change | Delta |      % | Samples | Location                             |
| ------: | ----: | -----: | ------: | ------------------------------------ |
| +100.0% |    +1 | 100.0% |   1 → 2 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Yt` (`./node_modules/d3/dist/d3.min.js:2:16505`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `t.contourDensity/d/<` (`./node_modules/d3/dist/d3.min.js:2:223683`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `remove` (`./node_modules/d3/dist/d3.min.js:2:27077`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Tg` (`./node_modules/d3/dist/d3.min.js:2:154650`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Ic` (`./node_modules/d3/dist/d3.min.js:2:102458`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `nn` (`./node_modules/d3/dist/d3.min.js:2:17115`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `en` (`./node_modules/d3/dist/d3.min.js:2:17247`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `t.forceLink` (`./node_modules/d3/dist/d3.min.js:2:232033`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `iu/o/</<` (`./node_modules/d3/dist/d3.min.js:2:78161`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Vn` (`./node_modules/d3/dist/d3.min.js:2:22051`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `selection` (`./node_modules/d3/dist/d3.min.js:2:24683`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `t.forceLink/h/l<` (`./node_modules/d3/dist/d3.min.js:2:232471`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

| Change | Delta |      % | Samples | Location                             |
| -----: | ----: | -----: | ------: | ------------------------------------ |
| -26.5% |   -18 | 100.0% | 68 → 50 | `./node_modules/d3/dist/d3.min.js:2` |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

| Change | Delta |      % | Samples | Location                             |
| -----: | ----: | -----: | ------: | ------------------------------------ |
| -64.0% |   -16 | 100.0% |  25 → 9 | `./node_modules/d3/dist/d3.min.js:2` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

| Change | Delta |      % | Samples | Location                             |
| -----: | ----: | -----: | ------: | ------------------------------------ |
| -30.0% |   -15 | 100.0% | 50 → 35 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

| Change | Delta |      % |  Samples | Location                             |
| -----: | ----: | -----: | -------: | ------------------------------------ |
| -12.3% |   -13 | 100.0% | 106 → 93 | `./node_modules/d3/dist/d3.min.js:2` |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

| Change | Delta |      % | Samples | Location                             |
| -----: | ----: | -----: | ------: | ------------------------------------ |
|  -6.0% |    -5 | 100.0% | 83 → 78 | `./node_modules/d3/dist/d3.min.js:2` |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`)

| Change | Delta |      % | Samples | Location                             |
| -----: | ----: | -----: | ------: | ------------------------------------ |
| -23.1% |    -3 | 100.0% | 13 → 10 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

| Change | Delta |      % | Samples | Location                             |
| -----: | ----: | -----: | ------: | ------------------------------------ |
| -66.7% |    -2 | 100.0% |   3 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:223199`)

|  Change | Delta |             % | Samples | Location                             |
| ------: | ----: | ------------: | ------: | ------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103087`)

| Change | Delta |      % | Samples | Location                             |
| -----: | ----: | -----: | ------: | ------------------------------------ |
| -66.7% |    -2 | 100.0% |   3 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:233696`)

| Change | Delta |      % | Samples | Location                             |
| -----: | ----: | -----: | ------: | ------------------------------------ |
| -40.0% |    -2 | 100.0% |   5 → 3 | `./node_modules/d3/dist/d3.min.js:2` |

###### `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`)

|  Change | Delta |             % | Samples | Location                             |
| ------: | ----: | ------------: | ------: | ------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `./node_modules/d3/dist/d3.min.js:2` |

###### `cf/r<` (`./node_modules/d3/dist/d3.min.js:2:109041`)

|  Change | Delta |             % | Samples | Location                             |
| ------: | ----: | ------------: | ------: | ------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `./node_modules/d3/dist/d3.min.js:2` |

###### `data` (`./node_modules/d3/dist/d3.min.js:2:23459`)

| Change | Delta |      % | Samples | Location                             |
| -----: | ----: | -----: | ------: | ------------------------------------ |
| -50.0% |    -1 | 100.0% |   2 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235656`)

|  Change | Delta |             % | Samples | Location                             |
| ------: | ----: | ------------: | ------: | ------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `./node_modules/d3/dist/d3.min.js:2` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:152428`)

|  Change | Delta |             % | Samples | Location                             |
| ------: | ----: | ------------: | ------: | ------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `./node_modules/d3/dist/d3.min.js:2` |

###### `au` (`./node_modules/d3/dist/d3.min.js:2:79110`)

| Change | Delta |      % | Samples | Location                             |
| -----: | ----: | -----: | ------: | ------------------------------------ |
| -50.0% |    -1 | 100.0% |   2 → 1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:223789`)

|  Change | Delta |             % | Samples | Location                             |
| ------: | ----: | ------------: | ------: | ------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `./node_modules/d3/dist/d3.min.js:2` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:232102`)

|  Change | Delta |             % | Samples | Location                             |
| ------: | ----: | ------------: | ------: | ------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `./node_modules/d3/dist/d3.min.js:2` |

###### `point` (`./node_modules/d3/dist/d3.min.js:2:131542`)

|  Change | Delta |             % | Samples | Location                             |
| ------: | ----: | ------------: | ------: | ------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `./node_modules/d3/dist/d3.min.js:2` |

###### `point` (`./node_modules/d3/dist/d3.min.js:2:213641`)

|  Change | Delta |             % | Samples | Location                             |
| ------: | ----: | ------------: | ------: | ------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `./node_modules/d3/dist/d3.min.js:2` |

##### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

###### `0x9d200` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|  Change |  Delta |            % |   Samples | Caller      | Location                               |
| ------: | -----: | -----------: | --------: | ----------- | -------------------------------------- |
|     new | +1,453 | 0.0% → 99.9% | 0 → 1,453 | `0x3a848`   | `file:///opt/firefox/libmozsandbox.so` |
|  -66.7% |     -2 | 42.9% → 0.1% |     3 → 1 | `0x440304c` | `file:///opt/firefox/libxul.so`        |
| removed |     -1 | 14.3% → 0.0% |     1 → 0 | `0x440159c` | `file:///opt/firefox/libxul.so`        |
| removed |     -1 | 14.3% → 0.0% |     1 → 0 | `0x4400d58` | `file:///opt/firefox/libxul.so`        |
| removed |     -1 | 14.3% → 0.0% |     1 → 0 | `0x440136c` | `file:///opt/firefox/libxul.so`        |

###### `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|    Change | Delta |            % | Samples | Caller      | Location                          |
| --------: | ----: | -----------: | ------: | ----------- | --------------------------------- |
| +27450.0% |  +549 | 4.7% → 96.3% | 2 → 551 | `0x7a834`   | `file:///opt/firefox/firefox-bin` |
|    -60.0% |    -9 | 34.9% → 1.0% |  15 → 6 | `0x10a744`  | `file:///opt/firefox/firefox-bin` |
|   removed |    -6 | 14.0% → 0.0% |   6 → 0 | `0x3dc18`   | `file:///opt/firefox/firefox-bin` |
|   removed |    -3 |  7.0% → 0.0% |   3 → 0 | `0x36827b8` | `file:///opt/firefox/libxul.so`   |
|    +66.7% |    +2 |  7.0% → 0.9% |   3 → 5 | `0x10a574`  | `file:///opt/firefox/firefox-bin` |

###### `0x762c294` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x8011788` | `file:///opt/firefox/libxul.so` |

###### `forEach` (`self-hosted:107:22`)

|  Change | Delta |             % | Samples | Caller   | Location                                               |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------ |
|   +5.4% |    +2 | 97.4% → 92.9% | 37 → 39 | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113`             |
|     new |    +1 |   0.0% → 2.4% |   0 → 1 | `u`      | `./node_modules/d3/dist/d3.min.js:2:78515 → 2:78514`   |
| +100.0% |    +1 |   2.6% → 4.8% |   1 → 2 | `y`      | `./node_modules/d3/dist/d3.min.js:2:223767 → 2:223816` |

###### `0x9d208` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|  Change | Delta |             % | Samples | Caller      | Location                          |
| ------: | ----: | ------------: | ------: | ----------- | --------------------------------- |
| +400.0% |    +4 |  5.9% → 23.8% |   1 → 5 | `0x7df30`   | `file:///opt/firefox/firefox-bin` |
|  -37.5% |    -3 | 47.1% → 23.8% |   8 → 5 | `0x3ff5794` | `file:///opt/firefox/libxul.so`   |
| +100.0% |    +2 | 11.8% → 19.0% |   2 → 4 | `0x440304c` | `file:///opt/firefox/libxul.so`   |
| removed |    -1 |   5.9% → 0.0% |   1 → 0 | `0x3348f30` | `file:///opt/firefox/libxul.so`   |
| removed |    -1 |   5.9% → 0.0% |   1 → 0 | `0x4033b98` | `file:///opt/firefox/libxul.so`   |

###### `next` (`self-hosted:354:27`)

| Change | Delta |            % | Samples | Caller        | Location                                    |
| -----: | ----: | -----------: | ------: | ------------- | ------------------------------------------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `J`           | `./node_modules/d3/dist/d3.min.js:2:8205`   |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `yg/e.domain` | `./node_modules/d3/dist/d3.min.js:2:153221` |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

| Change | Delta |             % | Samples | Caller  | Location                                               |
| -----: | ----: | ------------: | ------: | ------- | ------------------------------------------------------ |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `point` | `./node_modules/d3/dist/d3.min.js:2:131561 → 2:131542` |

###### `0x3739aa0` (`file:///opt/firefox/libxul.so`)

|  Change | Delta |      % | Samples | Caller      | Location                        |
| ------: | ----: | -----: | ------: | ----------- | ------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `0x36c72ac` | `file:///opt/firefox/libxul.so` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

| Change | Delta |             % | Samples | Caller   | Location                                   |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `append` | `./node_modules/d3/dist/d3.min.js:2:26726` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

| Change | Delta |      % | Samples | Caller    | Location             |
| -----: | ----: | -----: | ------: | --------- | -------------------- |
| +66.7% |    +2 | 100.0% |   3 → 5 | `forEach` | `self-hosted:107:22` |

###### `0x35d82ac` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `0x35d8454` | `file:///opt/firefox/libxul.so` |

###### `0x7d840` (`file:///opt/firefox/firefox-bin`)

| Change | Delta |             % | Samples | Caller    | Location                          |
| -----: | ----: | ------------: | ------: | --------- | --------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `0x7d2f0` | `file:///opt/firefox/firefox-bin` |

###### `0x373bd48` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `0x36c72ac` | `file:///opt/firefox/libxul.so` |

###### `0x3fe62bc` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `0x48b5038` | `file:///opt/firefox/libxul.so` |

###### `0xbd34c` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |             % | Samples | Caller    | Location                          |
| -----: | ----: | ------------: | ------: | --------- | --------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `0x27c90` | `file:///opt/firefox/libnspr4.so` |

###### `0x7e838` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |             % | Samples | Caller    | Location                                  |
| -----: | ----: | ------------: | ------: | --------- | ----------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `0x81388` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x440266c` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `0x3dff58c` | `file:///opt/firefox/libxul.so` |

###### `0x9d1a0` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|  Change | Delta |             % | Samples | Caller      | Location                          |
| ------: | ----: | ------------: | ------: | ----------- | --------------------------------- |
|     new |    +2 | 0.0% → 100.0% |   0 → 2 | `0x33b93e0` | `file:///opt/firefox/libxul.so`   |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `0x6e144`   | `file:///opt/firefox/firefox-bin` |

###### `0x3dd9c` (`file:///opt/firefox/firefox-bin`)

| Change | Delta |             % | Samples | Caller    | Location                                           |
| -----: | ----: | ------------: | ------: | --------- | -------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `0x2a668` | `file:///lib/aarch64-linux-gnu/libfontconfig.so.1` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

| Change | Delta |             % | Samples | Caller | Location                                               |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `d`    | `./node_modules/d3/dist/d3.min.js:2:223501 → 2:223550` |

###### `0x38999a0` (`file:///opt/firefox/libxul.so`)

|  Change | Delta |      % | Samples | Caller      | Location                        |
| ------: | ----: | -----: | ------: | ----------- | ------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `0x38a1000` | `file:///opt/firefox/libxul.so` |

###### `0x3c031c4` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `0x3f9baa4` | `file:///opt/firefox/libxul.so` |

###### `0x3bd9434` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `0x3bd861c` | `file:///opt/firefox/libxul.so` |

###### `0x338e618` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `0x3393308` | `file:///opt/firefox/libxul.so` |

###### `0x3824214` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `0x38240b0` | `file:///opt/firefox/libxul.so` |

###### `0x9d85f5c` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `0x3402914` | `file:///opt/firefox/libxul.so` |

###### `u` (`./node_modules/d3/dist/d3.min.js:2:231519`)

|  Change | Delta |      % | Samples | Caller          | Location                                               |
| ------: | ----: | -----: | ------: | --------------- | ------------------------------------------------------ |
| +100.0% |    +1 | 100.0% |   1 → 2 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106068 → 2:106049` |

###### `Yt` (`./node_modules/d3/dist/d3.min.js:2:16505`)

| Change | Delta |             % | Samples | Caller   | Location                                   |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `append` | `./node_modules/d3/dist/d3.min.js:2:26726` |

###### `t.contourDensity/d/<` (`./node_modules/d3/dist/d3.min.js:2:223683`)

| Change | Delta |             % | Samples | Caller | Location             |
| -----: | ----: | ------------: | ------: | ------ | -------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `map`  | `self-hosted:125:18` |

###### `remove` (`./node_modules/d3/dist/d3.min.js:2:27077`)

| Change | Delta |             % | Samples | Caller                         | Location              |
| -----: | ----: | ------------: | ------: | ------------------------------ | --------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32` |

###### `Tg` (`./node_modules/d3/dist/d3.min.js:2:154650`)

| Change | Delta |             % | Samples | Caller     | Location                                    |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `t/n.copy` | `./node_modules/d3/dist/d3.min.js:2:257567` |

###### `Ic` (`./node_modules/d3/dist/d3.min.js:2:102458`)

| Change | Delta |             % | Samples | Caller | Location                                    |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `kc`   | `./node_modules/d3/dist/d3.min.js:2:101394` |

###### `nn` (`./node_modules/d3/dist/d3.min.js:2:17115`)

| Change | Delta |             % | Samples | Caller | Location                                   |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `rn`   | `./node_modules/d3/dist/d3.min.js:2:17402` |

###### `en` (`./node_modules/d3/dist/d3.min.js:2:17247`)

| Change | Delta |             % | Samples | Caller | Location                                   |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `data` | `./node_modules/d3/dist/d3.min.js:2:23459` |

###### `t.forceLink` (`./node_modules/d3/dist/d3.min.js:2:232033`)

| Change | Delta |             % | Samples | Caller         | Location                |
| -----: | ----: | ------------: | ------: | -------------- | ----------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `chartLayouts` | `./workload.mjs:116:24` |

###### `iu/o/</<` (`./node_modules/d3/dist/d3.min.js:2:78161`)

| Change | Delta |             % | Samples | Caller   | Location                                   |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:78140` |

###### `Vn` (`./node_modules/d3/dist/d3.min.js:2:22051`)

| Change | Delta |             % | Samples | Caller      | Location                                   |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `selectAll` | `./node_modules/d3/dist/d3.min.js:2:22626` |

###### `selection` (`./node_modules/d3/dist/d3.min.js:2:24683`)

| Change | Delta |             % | Samples | Caller  | Location                                   |
| -----: | ----: | ------------: | ------: | ------- | ------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `merge` | `./node_modules/d3/dist/d3.min.js:2:24384` |

###### `t.forceLink/h/l<` (`./node_modules/d3/dist/d3.min.js:2:232471`)

| Change | Delta |             % | Samples | Caller | Location             |
| -----: | ----: | ------------: | ------: | ------ | -------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `map`  | `self-hosted:125:18` |

###### `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change |  Delta |      % |        Samples | Caller      | Location                        |
| -----: | -----: | -----: | -------------: | ----------- | ------------------------------- |
| -33.8% | -4,641 | 100.0% | 13,714 → 9,073 | `0x3689b10` | `file:///opt/firefox/libxul.so` |

###### `0x56b2750` (`file:///opt/firefox/libxul.so`)

|  Change | Delta |             % | Samples | Caller      | Location                        |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------- |
| removed |  -705 | 100.0% → 0.0% | 705 → 0 | `0x3685c14` | `file:///opt/firefox/libxul.so` |

###### `0x9e6d0` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|  Change | Delta |             % | Samples | Caller      | Location                        |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------- |
| removed |  -639 | 100.0% → 0.0% | 639 → 0 | `0x4a60994` | `file:///opt/firefox/libxul.so` |

###### `0xe7f4c` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |      % | Samples | Caller    | Location                          |
| -----: | ----: | -----: | ------: | --------- | --------------------------------- |
| -95.7% |  -177 | 100.0% | 185 → 8 | `0x9fb2c` | `file:///opt/firefox/firefox-bin` |

###### `0x3a7f4` (`file:///opt/firefox/libmozsandbox.so`)

|  Change | Delta |             % | Samples | Caller  | Location          |
| ------: | ----: | ------------: | ------: | ------- | ----------------- |
| removed |   -28 | 100.0% → 0.0% |  28 → 0 | `0x800` | `linux-vdso.so.1` |

###### `0xe7e4c` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |      % | Samples | Caller      | Location                        |
| -----: | ----: | -----: | ------: | ----------- | ------------------------------- |
| -95.5% |   -21 | 100.0% |  22 → 1 | `0x3aea178` | `file:///opt/firefox/libxul.so` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

| Change | Delta |      % | Samples | Caller     | Location                                               |
| -----: | ----: | -----: | ------: | ---------- | ------------------------------------------------------ |
| -26.5% |   -18 | 100.0% | 68 → 50 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

| Change | Delta |             % | Samples | Caller | Location                                  |
| -----: | ----: | ------------: | ------: | ------ | ----------------------------------------- |
| -73.3% |   -11 | 60.0% → 44.4% |  15 → 4 | `p`    | `./node_modules/d3/dist/d3.min.js:2:1697` |
| -50.0% |    -5 | 40.0% → 55.6% |  10 → 5 | `g`    | `./node_modules/d3/dist/d3.min.js:2:1758` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

| Change | Delta |      % | Samples | Caller     | Location                                               |
| -----: | ----: | -----: | ------: | ---------- | ------------------------------------------------------ |
| -30.0% |   -15 | 100.0% | 50 → 35 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

| Change | Delta |             % | Samples | Caller | Location                                               |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------------------------------ |
| -16.7% |   -11 | 62.3% → 59.1% | 66 → 55 | `f`    | `./node_modules/d3/dist/d3.min.js:2:233452 → 2:233501` |
|  -5.0% |    -2 | 37.7% → 40.9% | 40 → 38 | `a`    | `./node_modules/d3/dist/d3.min.js:2:231005 → 2:231054` |

###### `(generated code)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location                                                     |
| ------: | ----: | ------------: | ------: | ------------------------- | ------------------------------------------------------------ |
|  -28.0% |    -7 | 45.5% → 41.9% | 25 → 18 | `Fc.visit`                | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681`       |
| +200.0% |    +4 |  3.6% → 14.0% |   2 → 6 | `Fc.addAll`               | `./node_modules/d3/dist/d3.min.js:2:103106 → 2:103087`       |
|  -75.0% |    -3 |   7.3% → 2.3% |   4 → 1 | `iu/o/<`                  | `./node_modules/d3/dist/d3.min.js:2:77113`                   |
| removed |    -2 |   3.6% → 0.0% |   2 → 0 | `97/d.prototype.addToken` | `moz-src:///toolkit/components/utils/mozjexl.sys.mjs:1:8512` |
|     new |    +2 |   0.0% → 4.7% |   0 → 2 | `Nu`                      | `./node_modules/d3/dist/d3.min.js:2:86190`                   |

###### `0xe7c24` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |             % | Samples | Caller     | Location                          |
| -----: | ----: | ------------: | ------: | ---------- | --------------------------------- |
| -76.9% |   -10 | 68.4% → 33.3% |  13 → 3 | `0x10a744` | `file:///opt/firefox/firefox-bin` |
| -66.7% |    -2 | 15.8% → 11.1% |   3 → 1 | `0x3dc18`  | `file:///opt/firefox/firefox-bin` |
| +66.7% |    +2 | 15.8% → 55.6% |   3 → 5 | `0x10a574` | `file:///opt/firefox/firefox-bin` |

###### `0x353e764` (`file:///opt/firefox/libxul.so`)

|  Change | Delta |             % | Samples | Caller      | Location                        |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------- |
| removed |    -4 |  33.3% → 0.0% |   4 → 0 | `0x353cd74` | `file:///opt/firefox/libxul.so` |
|  -60.0% |    -3 | 41.7% → 66.7% |   5 → 2 | `0x3543f68` | `file:///opt/firefox/libxul.so` |
| removed |    -2 |  16.7% → 0.0% |   2 → 0 | `0x3547774` | `file:///opt/firefox/libxul.so` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `0x3543b98` | `file:///opt/firefox/libxul.so` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `0x3543d54` | `file:///opt/firefox/libxul.so` |

###### `0x39ab9cc` (`file:///opt/firefox/libxul.so`)

|  Change | Delta |              % | Samples | Caller      | Location                        |
| ------: | ----: | -------------: | ------: | ----------- | ------------------------------- |
|  -50.0% |    -4 | 61.5% → 100.0% |   8 → 4 | `0x3994178` | `file:///opt/firefox/libxul.so` |
| removed |    -1 |    7.7% → 0.0% |   1 → 0 | `0x399290c` | `file:///opt/firefox/libxul.so` |
| removed |    -1 |    7.7% → 0.0% |   1 → 0 | `0x39aa124` | `file:///opt/firefox/libxul.so` |
| removed |    -1 |    7.7% → 0.0% |   1 → 0 | `0x3993578` | `file:///opt/firefox/libxul.so` |
| removed |    -1 |    7.7% → 0.0% |   1 → 0 | `0x3994504` | `file:///opt/firefox/libxul.so` |

###### `0x362002c` (`file:///opt/firefox/libxul.so`)

| Change | Delta |              % | Samples | Caller      | Location                        |
| -----: | ----: | -------------: | ------: | ----------- | ------------------------------- |
| -81.8% |    -9 | 100.0% → 66.7% |  11 → 2 | `0x361fea4` | `file:///opt/firefox/libxul.so` |
|    new |    +1 |   0.0% → 33.3% |   0 → 1 | `0x35550e8` | `file:///opt/firefox/libxul.so` |

###### `0x55588` (`file:///opt/firefox/firefox-bin`)

|  Change | Delta |              % | Samples | Caller      | Location                        |
| ------: | ----: | -------------: | ------: | ----------- | ------------------------------- |
| removed |    -9 |   90.0% → 0.0% |   9 → 0 | `0x373a104` | `file:///opt/firefox/libxul.so` |
| +100.0% |    +1 | 10.0% → 100.0% |   1 → 2 | `0x38a1bb8` | `file:///opt/firefox/libxul.so` |

###### `0x331ab9c` (`file:///opt/firefox/libxul.so`)

|  Change | Delta |              % | Samples | Caller      | Location                        |
| ------: | ----: | -------------: | ------: | ----------- | ------------------------------- |
| removed |    -4 |   50.0% → 0.0% |   4 → 0 | `0x373d4a8` | `file:///opt/firefox/libxul.so` |
| removed |    -2 |   25.0% → 0.0% |   2 → 0 | `0x373b710` | `file:///opt/firefox/libxul.so` |
|  -50.0% |    -1 | 25.0% → 100.0% |   2 → 1 | `0x37366bc` | `file:///opt/firefox/libxul.so` |

###### `0x389fcb4` (`file:///opt/firefox/libxul.so`)

|  Change | Delta |             % | Samples | Caller      | Location                        |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `0x3f49580` | `file:///opt/firefox/libxul.so` |

###### `0x3327258` (`file:///opt/firefox/libxul.so`)

|  Change | Delta |             % | Samples | Caller      | Location                        |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `0x3326610` | `file:///opt/firefox/libxul.so` |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

| Change | Delta |      % | Samples | Caller | Location                                   |
| -----: | ----: | -----: | ------: | ------ | ------------------------------------------ |
|  -6.0% |    -5 | 100.0% | 83 → 78 | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `0x406819c` (`file:///opt/firefox/libxul.so`)

|  Change | Delta |             % | Samples | Caller      | Location                        |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `0x40692dc` | `file:///opt/firefox/libxul.so` |

###### `0x9e620` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|  Change | Delta |             % | Samples | Caller      | Location                          |
| ------: | ----: | ------------: | ------: | ----------- | --------------------------------- |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `0x3dd9c`   | `file:///opt/firefox/firefox-bin` |
|  -50.0% |    -1 | 33.3% → 50.0% |   2 → 1 | `0x39bf8e8` | `file:///opt/firefox/libxul.so`   |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `0x64788`   | `file:///opt/firefox/firefox-bin` |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `0x7bebc`   | `file:///opt/firefox/firefox-bin` |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `0x3551ce4` | `file:///opt/firefox/libxul.so`   |

###### `0x35463f4` (`file:///opt/firefox/libxul.so`)

|  Change | Delta |             % | Samples | Caller             | Location    |
| ------: | ----: | ------------: | ------: | ------------------ | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `(generated code)` | `<unknown>` |

###### `0x373d580` (`file:///opt/firefox/libxul.so`)

|  Change | Delta |             % | Samples | Caller      | Location                        |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `0x373d428` | `file:///opt/firefox/libxul.so` |

###### `0x3aec5dc` (`file:///opt/firefox/libxul.so`)

|  Change | Delta |            % | Samples | Caller      | Location                        |
| ------: | ----: | -----------: | ------: | ----------- | ------------------------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `0x3aea104` | `file:///opt/firefox/libxul.so` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `0x3aed388` | `file:///opt/firefox/libxul.so` |

###### `0x44006f0` (`file:///opt/firefox/libxul.so`)

|  Change | Delta |             % | Samples | Caller      | Location                        |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `0x4400178` | `file:///opt/firefox/libxul.so` |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`)

| Change | Delta |      % | Samples | Caller      | Location                                               |
| -----: | ----: | -----: | ------: | ----------- | ------------------------------------------------------ |
| -23.1% |    -3 | 100.0% | 13 → 10 | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103106 → 2:103087` |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

| Change | Delta |      % | Samples | Caller          | Location    |
| -----: | ----: | -----: | ------: | --------------- | ----------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `js::RunScript` | `<unknown>` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:223199`)

|  Change | Delta |             % | Samples | Caller | Location                                               |
| ------: | ----: | ------------: | ------: | ------ | ------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `d`    | `./node_modules/d3/dist/d3.min.js:2:223501 → 2:223550` |

###### `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103087`)

| Change | Delta |      % | Samples | Caller | Location                                               |
| -----: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| -66.7% |    -2 | 100.0% |   3 → 1 | `$c`   | `./node_modules/d3/dist/d3.min.js:2:102069 → 2:102050` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:233696`)

| Change | Delta |      % | Samples | Caller          | Location                                               |
| -----: | ----: | -----: | ------: | --------------- | ------------------------------------------------------ |
| -40.0% |    -2 | 100.0% |   5 → 3 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106068 → 2:106049` |

###### `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`)

|  Change | Delta |             % | Samples | Caller   | Location                                   |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `select` | `./node_modules/d3/dist/d3.min.js:2:22328` |

###### `cf/r<` (`./node_modules/d3/dist/d3.min.js:2:109041`)

|  Change | Delta |             % | Samples | Caller | Location                                    |
| ------: | ----: | ------------: | ------: | ------ | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `M`    | `./node_modules/d3/dist/d3.min.js:2:109958` |

###### `data` (`./node_modules/d3/dist/d3.min.js:2:23459`)

|  Change | Delta |             % | Samples | Caller         | Location                                   |
| ------: | ----: | ------------: | ------: | -------------- | ------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `chartLayouts` | `./workload.mjs:116:24`                    |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `h`            | `./node_modules/d3/dist/d3.min.js:2:12208` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235656`)

|  Change | Delta |             % | Samples | Caller         | Location                |
| ------: | ----: | ------------: | ------: | -------------- | ----------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `chartLayouts` | `./workload.mjs:116:24` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:152428`)

|  Change | Delta |             % | Samples | Caller                             | Location                |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `globalThis.buildAndRetainDom/</<` | `./workload.mjs:199:25` |

###### `au` (`./node_modules/d3/dist/d3.min.js:2:79110`)

| Change | Delta |      % | Samples | Caller   | Location                                   |
| -----: | ----: | -----: | ------: | -------- | ------------------------------------------ |
| -50.0% |    -1 | 100.0% |   2 → 1 | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:223789`)

|  Change | Delta |             % | Samples | Caller    | Location             |
| ------: | ----: | ------------: | ------: | --------- | -------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `forEach` | `self-hosted:107:22` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:232102`)

|  Change | Delta |             % | Samples | Caller                  | Location                                    |
| ------: | ----: | ------------: | ------: | ----------------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702` |

###### `point` (`./node_modules/d3/dist/d3.min.js:2:131542`)

|  Change | Delta |             % | Samples | Caller | Location                                               |
| ------: | ----: | ------------: | ------: | ------ | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Bf`   | `./node_modules/d3/dist/d3.min.js:2:112719 → 2:112700` |

###### `point` (`./node_modules/d3/dist/d3.min.js:2:213641`)

|  Change | Delta |             % | Samples | Caller | Location                                    |
| ------: | ----: | ------------: | ------: | ------ | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `u`    | `./node_modules/d3/dist/d3.min.js:2:193676` |

#### Total samples

##### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

###### Native

|    Change |  Delta |             % |    Samples | Function                               | Location                                  |
| --------: | -----: | ------------: | ---------: | -------------------------------------- | ----------------------------------------- |
|       new | +1,453 |  0.0% → 11.9% |  0 → 1,453 | `0x3a848`                              | `file:///opt/firefox/libmozsandbox.so`    |
| +20671.4% | +1,447 | <0.1% → 11.9% |  7 → 1,454 | `0x9d200`                              | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|  +5089.3% | +1,425 |  0.2% → 11.9% | 28 → 1,453 | `0x800`                                | `linux-vdso.so.1`                         |
| +27450.0% |   +549 |  <0.1% → 4.5% |    2 → 551 | `0x7a834`                              | `file:///opt/firefox/firefox-bin`         |
| +27450.0% |   +549 |  <0.1% → 4.5% |    2 → 551 | `0x7a2e0`                              | `file:///opt/firefox/firefox-bin`         |
| +27450.0% |   +549 |  <0.1% → 4.5% |    2 → 551 | `0x7a1d8`                              | `file:///opt/firefox/firefox-bin`         |
| +27450.0% |   +549 |  <0.1% → 4.5% |    2 → 551 | `0xa0588`                              | `file:///opt/firefox/firefox-bin`         |
|  +1230.2% |   +529 |   0.3% → 4.7% |   43 → 572 | `0xe7c28`                              | `file:///lib/aarch64-linux-gnu/libc.so.6` |
|       new |   +425 |   0.0% → 3.5% |    0 → 425 | `0x4f50bb8`                            | `file:///opt/firefox/libxul.so`           |
|       new |   +424 |   0.0% → 3.5% |    0 → 424 | `0x762c294`                            | `file:///opt/firefox/libxul.so`           |
|       new |   +424 |   0.0% → 3.5% |    0 → 424 | `0x8011788`                            | `file:///opt/firefox/libxul.so`           |
|       new |   +424 |   0.0% → 3.5% |    0 → 424 | `0x80116c8`                            | `file:///opt/firefox/libxul.so`           |
|       new |   +424 |   0.0% → 3.5% |    0 → 424 | `0x8011040`                            | `file:///opt/firefox/libxul.so`           |
|       new |   +424 |   0.0% → 3.5% |    0 → 424 | `0x7ffc314`                            | `file:///opt/firefox/libxul.so`           |
|       new |   +424 |   0.0% → 3.5% |    0 → 424 | `0x3e19bd0`                            | `file:///opt/firefox/libxul.so`           |
|       new |   +424 |   0.0% → 3.5% |    0 → 424 | `0x3e19600`                            | `file:///opt/firefox/libxul.so`           |
|       new |   +424 |   0.0% → 3.5% |    0 → 424 | `0x4f50860`                            | `file:///opt/firefox/libxul.so`           |
|       new |   +424 |   0.0% → 3.5% |    0 → 424 | `0x49c3168`                            | `file:///opt/firefox/libxul.so`           |
|       new |   +424 |   0.0% → 3.5% |    0 → 424 | `PFOGTransport::Msg_FlushFOGData`      | `<unknown>`                               |
|       new |   +424 |   0.0% → 3.5% |    0 → 424 | `Task PFOGTransport::Msg_FlushFOGData` | `<unknown>`                               |

###### Third-party

|  Change | Delta |            % | Samples | Function                   | Location                                               |
| ------: | ----: | -----------: | ------: | -------------------------- | ------------------------------------------------------ |
| +200.0% |    +6 | <0.1% → 0.1% |   3 → 9 | `Su`                       | `./node_modules/d3/dist/d3.min.js:2:82035 → 2:82034`   |
| +250.0% |    +5 | <0.1% → 0.1% |   2 → 7 | `update`                   | `./node_modules/d3/dist/d3.min.js:2:82533 → 2:82523`   |
| +250.0% |    +5 | <0.1% → 0.1% |   2 → 7 | `remove`                   | `./node_modules/d3/dist/d3.min.js:2:27077`             |
| +133.3% |    +4 | <0.1% → 0.1% |   3 → 7 | `a`                        | `./node_modules/d3/dist/d3.min.js:2:244444 → 2:244493` |
|  +80.0% |    +4 | <0.1% → 0.1% |   5 → 9 | `Lu`                       | `./node_modules/d3/dist/d3.min.js:2:94637 → 2:94618`   |
| +133.3% |    +4 | <0.1% → 0.1% |   3 → 7 | `point`                    | `./node_modules/d3/dist/d3.min.js:2:131561 → 2:131542` |
| +133.3% |    +4 | <0.1% → 0.1% |   3 → 7 | `Bf`                       | `./node_modules/d3/dist/d3.min.js:2:112719 → 2:112700` |
| +133.3% |    +4 | <0.1% → 0.1% |   3 → 7 | `Yf`                       | `./node_modules/d3/dist/d3.min.js:2:112830 → 2:112811` |
| +133.3% |    +4 | <0.1% → 0.1% |   3 → 7 | `MultiPolygon`             | `./node_modules/d3/dist/d3.min.js:2:112551 → 2:112532` |
| +133.3% |    +4 | <0.1% → 0.1% |   3 → 7 | `Uf`                       | `./node_modules/d3/dist/d3.min.js:2:111948 → 2:111929` |
| +133.3% |    +4 | <0.1% → 0.1% |   3 → 7 | `Lf`                       | `./node_modules/d3/dist/d3.min.js:2:112923 → 2:112904` |
| +200.0% |    +4 |        <0.1% |   2 → 6 | `Jh`                       | `./node_modules/d3/dist/d3.min.js:2:131237 → 2:131218` |
|  +50.0% |    +3 | <0.1% → 0.1% |   6 → 9 | `from`                     | `./node_modules/d3/dist/d3.min.js:2:94301 → 2:94282`   |
| +150.0% |    +3 |        <0.1% |   2 → 5 | `p`                        | `./node_modules/d3/dist/d3.min.js:2:236084 → 2:236133` |
| +150.0% |    +3 |        <0.1% |   2 → 5 | `force`                    | `./node_modules/d3/dist/d3.min.js:2:236696 → 2:236745` |
| +100.0% |    +2 |        <0.1% |   2 → 4 | `h`                        | `./node_modules/d3/dist/d3.min.js:2:232366 → 2:232415` |
| +100.0% |    +2 |        <0.1% |   2 → 4 | `t.forceLink/l.initialize` | `./node_modules/d3/dist/d3.min.js:2:233001 → 2:233050` |
| +200.0% |    +2 |        <0.1% |   1 → 3 | `_legalize`                | `./node_modules/d3/dist/d3.min.js:2:85298 → 2:85279`   |
| +100.0% |    +2 |        <0.1% |   2 → 4 | `J`                        | `./node_modules/d3/dist/d3.min.js:2:8205`              |
|     new |    +2 | 0.0% → <0.1% |   0 → 2 | `Nu`                       | `./node_modules/d3/dist/d3.min.js:2:86190`             |

##### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

###### Native

|  Change |  Delta |             % |         Samples | Function               | Location                                         |
| ------: | -----: | ------------: | --------------: | ---------------------- | ------------------------------------------------ |
|  -34.5% | -5,646 | 99.8% → 88.0% | 16,388 → 10,742 | `0x48ad430`            | `file:///opt/firefox/libxul.so`                  |
|  -34.5% | -5,646 | 99.8% → 88.0% | 16,388 → 10,742 | `0x48ad2bc`            | `file:///opt/firefox/libxul.so`                  |
|  -34.4% | -5,645 | 99.8% → 88.0% | 16,388 → 10,743 | `0x48b1654`            | `file:///opt/firefox/libxul.so`                  |
|  -34.4% | -5,642 | 99.8% → 88.1% | 16,395 → 10,753 | `0x27744`              | `file:///lib/aarch64-linux-gnu/libc.so.6`        |
|  -34.4% | -5,642 | 99.8% → 88.1% | 16,395 → 10,753 | `0x27818`              | `file:///lib/aarch64-linux-gnu/libc.so.6`        |
|  -34.4% | -5,642 | 99.8% → 88.1% | 16,395 → 10,753 | `0xbe998`              | `file:///opt/firefox/firefox-bin`                |
|  -35.6% | -5,077 | 86.9% → 75.3% |  14,269 → 9,192 | `0x4479404`            | `file:///opt/firefox/libxul.so`                  |
|  -35.6% | -5,076 | 86.9% → 75.3% |  14,269 → 9,193 | `0x4ca27c4`            | `file:///opt/firefox/libxul.so`                  |
|  -35.5% | -5,073 | 86.9% → 75.4% |  14,276 → 9,203 | `0xb356c`              | `file:///opt/firefox/firefox-bin`                |
|  -33.8% | -4,643 | 83.5% → 74.3% |  13,717 → 9,074 | `0x57004`              | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |
|  -33.8% | -4,643 | 83.5% → 74.3% |  13,717 → 9,074 | `0x368479c`            | `file:///opt/firefox/libxul.so`                  |
|  -33.8% | -4,643 | 83.5% → 74.3% |  13,717 → 9,074 | `0x3687120`            | `file:///opt/firefox/libxul.so`                  |
|  -33.8% | -4,642 | 83.5% → 74.3% |  13,716 → 9,074 | `0x56ed0`              | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |
|  -33.8% | -4,641 | 83.5% → 74.3% |  13,714 → 9,073 | `0xe1c40`              | `file:///lib/aarch64-linux-gnu/libc.so.6`        |
|  -33.8% | -4,641 | 83.5% → 74.3% |  13,714 → 9,073 | `0x3689b10`            | `file:///opt/firefox/libxul.so`                  |
|  -30.9% | -4,522 | 89.0% → 82.7% | 14,621 → 10,099 | `0x368574c`            | `file:///opt/firefox/libxul.so`                  |
|  -25.5% | -3,647 | 87.1% → 87.3% | 14,304 → 10,657 | `XRE_InitChildProcess` | `<unknown>`                                      |
|  -23.4% | -3,217 | 83.7% → 86.2% | 13,743 → 10,526 | `PollWrapper`          | `<unknown>`                                      |
|  -63.5% | -1,121 |  10.7% → 5.3% |     1,764 → 643 | `0x36856a8`            | `file:///opt/firefox/libxul.so`                  |
| removed |   -705 |   4.3% → 0.0% |         705 → 0 | `0x56b2750`            | `file:///opt/firefox/libxul.so`                  |

###### Third-party

| Change | Delta |           % |   Samples | Function                | Location                                               |
| -----: | ----: | ----------: | --------: | ----------------------- | ------------------------------------------------------ |
| -21.7% |   -78 | 2.2% → 2.3% | 360 → 282 | `h`                     | `./node_modules/d3/dist/d3.min.js:2:235607 → 2:235656` |
| -21.5% |   -77 | 2.2% → 2.3% | 358 → 281 | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702 → 2:235751` |
| -22.9% |   -70 |        1.9% | 306 → 236 | `Fc.visit`              | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |
| -21.4% |   -46 | 1.3% → 1.4% | 215 → 169 | `f`                     | `./node_modules/d3/dist/d3.min.js:2:233452 → 2:233501` |
| -17.9% |   -37 | 1.3% → 1.4% | 207 → 170 | `d`                     | `./node_modules/d3/dist/d3.min.js:2:223501 → 2:223550` |
| -61.0% |   -36 | 0.4% → 0.2% |   59 → 23 | `select`                | `./node_modules/d3/dist/d3.min.js:2:22328`             |
| -66.0% |   -35 | 0.3% → 0.1% |   53 → 18 | `append/<`              | `./node_modules/d3/dist/d3.min.js:2:26793`             |
| -56.9% |   -33 | 0.4% → 0.2% |   58 → 25 | `append`                | `./node_modules/d3/dist/d3.min.js:2:26726`             |
| -66.7% |   -32 | 0.3% → 0.1% |   48 → 16 | `Ot/<`                  | `./node_modules/d3/dist/d3.min.js:2:16259`             |
| -21.1% |   -30 |        0.9% | 142 → 112 | `a`                     | `./node_modules/d3/dist/d3.min.js:2:231005 → 2:231054` |
| -31.9% |   -29 | 0.6% → 0.5% |   91 → 62 | `each`                  | `./node_modules/d3/dist/d3.min.js:2:25558`             |
| -63.6% |   -28 | 0.3% → 0.1% |   44 → 16 | `join`                  | `./node_modules/d3/dist/d3.min.js:2:24162`             |
| -32.1% |   -25 | 0.5% → 0.4% |   78 → 53 | `attr`                  | `./node_modules/d3/dist/d3.min.js:2:25709`             |
| -13.3% |   -22 | 1.0% → 1.2% | 165 → 143 | `o`                     | `./node_modules/d3/dist/d3.min.js:2:77004`             |
| -13.3% |   -22 | 1.0% → 1.2% | 165 → 143 | `iu/i/<`                | `./node_modules/d3/dist/d3.min.js:2:76982`             |
| -12.3% |   -20 | 1.0% → 1.2% | 163 → 143 | `iu/o/<`                | `./node_modules/d3/dist/d3.min.js:2:77113`             |
| -12.1% |   -20 | 1.0% → 1.2% | 165 → 145 | `i`                     | `./node_modules/d3/dist/d3.min.js:2:76807`             |
| -39.6% |   -19 | 0.3% → 0.2% |   48 → 29 | `call`                  | `./node_modules/d3/dist/d3.min.js:2:25192`             |
| -51.4% |   -19 | 0.2% → 0.1% |   37 → 18 | `h`                     | `./node_modules/d3/dist/d3.min.js:2:223150 → 2:223199` |
| -26.1% |   -18 |        0.4% |   69 → 51 | `h`                     | `./node_modules/d3/dist/d3.min.js:2:233884 → 2:233933` |

##### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x3a848` (`file:///opt/firefox/libmozsandbox.so`)

| Change |  Delta |             % |   Samples | Caller  | Location          |
| -----: | -----: | ------------: | --------: | ------- | ----------------- |
|    new | +1,453 | 0.0% → 100.0% | 0 → 1,453 | `0x800` | `linux-vdso.so.1` |

###### `0x9d200` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|  Change |  Delta |            % |   Samples | Caller      | Location                               |
| ------: | -----: | -----------: | --------: | ----------- | -------------------------------------- |
|     new | +1,453 | 0.0% → 99.9% | 0 → 1,453 | `0x3a848`   | `file:///opt/firefox/libmozsandbox.so` |
|  -66.7% |     -2 | 42.9% → 0.1% |     3 → 1 | `0x440304c` | `file:///opt/firefox/libxul.so`        |
| removed |     -1 | 14.3% → 0.0% |     1 → 0 | `0x440159c` | `file:///opt/firefox/libxul.so`        |
| removed |     -1 | 14.3% → 0.0% |     1 → 0 | `0x4400d58` | `file:///opt/firefox/libxul.so`        |
| removed |     -1 | 14.3% → 0.0% |     1 → 0 | `0x440136c` | `file:///opt/firefox/libxul.so`        |

###### `0x800` (`linux-vdso.so.1`)

|   Change |  Delta |      % |    Samples | Caller        | Location    |
| -------: | -----: | -----: | ---------: | ------------- | ----------- |
| +5089.3% | +1,425 | 100.0% | 28 → 1,453 | `PollWrapper` | `<unknown>` |

###### `0x7a834` (`file:///opt/firefox/firefox-bin`)

|    Change | Delta |      % | Samples | Caller    | Location                          |
| --------: | ----: | -----: | ------: | --------- | --------------------------------- |
| +27450.0% |  +549 | 100.0% | 2 → 551 | `0x7a2e0` | `file:///opt/firefox/firefox-bin` |

###### `0x7a2e0` (`file:///opt/firefox/firefox-bin`)

|    Change | Delta |      % | Samples | Caller    | Location                          |
| --------: | ----: | -----: | ------: | --------- | --------------------------------- |
| +27450.0% |  +549 | 100.0% | 2 → 551 | `0x7a1d8` | `file:///opt/firefox/firefox-bin` |

###### `0x7a1d8` (`file:///opt/firefox/firefox-bin`)

|    Change | Delta |      % | Samples | Caller    | Location                          |
| --------: | ----: | -----: | ------: | --------- | --------------------------------- |
| +27450.0% |  +549 | 100.0% | 2 → 551 | `0xa0588` | `file:///opt/firefox/firefox-bin` |

###### `0xa0588` (`file:///opt/firefox/firefox-bin`)

|    Change | Delta |      % | Samples | Caller    | Location                          |
| --------: | ----: | -----: | ------: | --------- | --------------------------------- |
| +27450.0% |  +549 | 100.0% | 2 → 551 | `0x9f570` | `file:///opt/firefox/firefox-bin` |

###### `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|    Change | Delta |            % | Samples | Caller      | Location                          |
| --------: | ----: | -----------: | ------: | ----------- | --------------------------------- |
| +27450.0% |  +549 | 4.7% → 96.3% | 2 → 551 | `0x7a834`   | `file:///opt/firefox/firefox-bin` |
|    -60.0% |    -9 | 34.9% → 1.0% |  15 → 6 | `0x10a744`  | `file:///opt/firefox/firefox-bin` |
|   removed |    -6 | 14.0% → 0.0% |   6 → 0 | `0x3dc18`   | `file:///opt/firefox/firefox-bin` |
|   removed |    -3 |  7.0% → 0.0% |   3 → 0 | `0x36827b8` | `file:///opt/firefox/libxul.so`   |
|    +66.7% |    +2 |  7.0% → 0.9% |   3 → 5 | `0x10a574`  | `file:///opt/firefox/firefox-bin` |

###### `0x4f50bb8` (`file:///opt/firefox/libxul.so`)

| Change | Delta |            % | Samples | Caller      | Location                        |
| -----: | ----: | -----------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 99.8% | 0 → 424 | `0x4f50860` | `file:///opt/firefox/libxul.so` |
|    new |    +1 |  0.0% → 0.2% |   0 → 1 | `0x4f4acb4` | `file:///opt/firefox/libxul.so` |

###### `0x762c294` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x8011788` | `file:///opt/firefox/libxul.so` |

###### `0x8011788` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x80116c8` | `file:///opt/firefox/libxul.so` |

###### `0x80116c8` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x8011040` | `file:///opt/firefox/libxul.so` |

###### `0x8011040` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `AddMarkerToBuffer` | `<unknown>` |

###### `0x7ffc314` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `profiler_add_marker` | `<unknown>` |

###### `0x3e19bd0` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x3e19600` | `file:///opt/firefox/libxul.so` |

###### `0x3e19600` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x4f50bb8` | `file:///opt/firefox/libxul.so` |

###### `0x4f50860` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x49c3168` | `file:///opt/firefox/libxul.so` |

###### `0x49c3168` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `PFOGTransport::Msg_FlushFOGData` | `<unknown>` |

###### `PFOGTransport::Msg_FlushFOGData` (`<unknown>`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x4551000` | `file:///opt/firefox/libxul.so` |

###### `Task PFOGTransport::Msg_FlushFOGData` (`<unknown>`)

| Change | Delta |             % | Samples | Caller      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x3adfe30` | `file:///opt/firefox/libxul.so` |

###### `Su` (`./node_modules/d3/dist/d3.min.js:2:82034`)

|  Change | Delta |      % | Samples | Caller | Location                                             |
| ------: | ----: | -----: | ------: | ------ | ---------------------------------------------------- |
| +200.0% |    +6 | 100.0% |   3 → 9 | `Lu`   | `./node_modules/d3/dist/d3.min.js:2:94637 → 2:94618` |

###### `update` (`./node_modules/d3/dist/d3.min.js:2:82523`)

|  Change | Delta |              % | Samples | Caller      | Location                                   |
| ------: | ----: | -------------: | ------: | ----------- | ------------------------------------------ |
| +600.0% |    +6 | 50.0% → 100.0% |   1 → 7 | `0x35a9f6c` | `file:///opt/firefox/libxul.so`            |
| removed |    -1 |   50.0% → 0.0% |   1 → 0 | `Su`        | `./node_modules/d3/dist/d3.min.js:2:82035` |

###### `remove` (`./node_modules/d3/dist/d3.min.js:2:27077`)

|  Change | Delta |      % | Samples | Caller                         | Location              |
| ------: | ----: | -----: | ------: | ------------------------------ | --------------------- |
| +250.0% |    +5 | 100.0% |   2 → 7 | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32` |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:244493`)

|  Change | Delta |      % | Samples | Caller | Location                                   |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------ |
| +133.3% |    +4 | 100.0% |   3 → 7 | `hn/<` | `./node_modules/d3/dist/d3.min.js:2:18176` |

###### `Lu` (`./node_modules/d3/dist/d3.min.js:2:94618`)

| Change | Delta |      % | Samples | Caller | Location                                             |
| -----: | ----: | -----: | ------: | ------ | ---------------------------------------------------- |
| +80.0% |    +4 | 100.0% |   5 → 9 | `from` | `./node_modules/d3/dist/d3.min.js:2:94301 → 2:94282` |

###### `point` (`./node_modules/d3/dist/d3.min.js:2:131542`)

|  Change | Delta |      % | Samples | Caller | Location                                               |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| +133.3% |    +4 | 100.0% |   3 → 7 | `Bf`   | `./node_modules/d3/dist/d3.min.js:2:112719 → 2:112700` |

###### `Bf` (`./node_modules/d3/dist/d3.min.js:2:112700`)

|  Change | Delta |      % | Samples | Caller | Location                                               |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| +133.3% |    +4 | 100.0% |   3 → 7 | `Yf`   | `./node_modules/d3/dist/d3.min.js:2:112830 → 2:112811` |

###### `Yf` (`./node_modules/d3/dist/d3.min.js:2:112811`)

|  Change | Delta |      % | Samples | Caller         | Location                                               |
| ------: | ----: | -----: | ------: | -------------- | ------------------------------------------------------ |
| +133.3% |    +4 | 100.0% |   3 → 7 | `MultiPolygon` | `./node_modules/d3/dist/d3.min.js:2:112551 → 2:112532` |

###### `MultiPolygon` (`./node_modules/d3/dist/d3.min.js:2:112532`)

|  Change | Delta |      % | Samples | Caller | Location                                               |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| +133.3% |    +4 | 100.0% |   3 → 7 | `Uf`   | `./node_modules/d3/dist/d3.min.js:2:111948 → 2:111929` |

###### `Uf` (`./node_modules/d3/dist/d3.min.js:2:111929`)

|  Change | Delta |      % | Samples | Caller | Location                                               |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| +133.3% |    +4 | 100.0% |   3 → 7 | `Lf`   | `./node_modules/d3/dist/d3.min.js:2:112923 → 2:112904` |

###### `Lf` (`./node_modules/d3/dist/d3.min.js:2:112904`)

|  Change | Delta |      % | Samples | Caller | Location                                               |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| +133.3% |    +4 | 100.0% |   3 → 7 | `a`    | `./node_modules/d3/dist/d3.min.js:2:244444 → 2:244493` |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

|  Change | Delta |      % | Samples | Caller  | Location                                               |
| ------: | ----: | -----: | ------: | ------- | ------------------------------------------------------ |
| +200.0% |    +4 | 100.0% |   2 → 6 | `point` | `./node_modules/d3/dist/d3.min.js:2:131561 → 2:131542` |

###### `from` (`./node_modules/d3/dist/d3.min.js:2:94282`)

| Change | Delta |      % | Samples | Caller         | Location                |
| -----: | ----: | -----: | ------: | -------------- | ----------------------- |
| +50.0% |    +3 | 100.0% |   6 → 9 | `chartLayouts` | `./workload.mjs:116:24` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:236133`)

|  Change | Delta |      % | Samples | Caller  | Location                                               |
| ------: | ----: | -----: | ------: | ------- | ------------------------------------------------------ |
| +150.0% |    +3 | 100.0% |   2 → 5 | `force` | `./node_modules/d3/dist/d3.min.js:2:236696 → 2:236745` |

###### `force` (`./node_modules/d3/dist/d3.min.js:2:236745`)

|  Change | Delta |      % | Samples | Caller         | Location                |
| ------: | ----: | -----: | ------: | -------------- | ----------------------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `chartLayouts` | `./workload.mjs:116:24` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:232415`)

|  Change | Delta |      % | Samples | Caller                     | Location                                               |
| ------: | ----: | -----: | ------: | -------------------------- | ------------------------------------------------------ |
| +100.0% |    +2 | 100.0% |   2 → 4 | `t.forceLink/l.initialize` | `./node_modules/d3/dist/d3.min.js:2:233001 → 2:233050` |

###### `t.forceLink/l.initialize` (`./node_modules/d3/dist/d3.min.js:2:233050`)

|  Change | Delta |      % | Samples | Caller | Location                                               |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| +100.0% |    +2 | 100.0% |   2 → 4 | `p`    | `./node_modules/d3/dist/d3.min.js:2:236084 → 2:236133` |

###### `_legalize` (`./node_modules/d3/dist/d3.min.js:2:85279`)

|  Change | Delta |      % | Samples | Caller   | Location                                             |
| ------: | ----: | -----: | ------: | -------- | ---------------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `update` | `./node_modules/d3/dist/d3.min.js:2:82533 → 2:82523` |

###### `J` (`./node_modules/d3/dist/d3.min.js:2:8205`)

| Change | Delta |            % | Samples | Caller            | Location                        |
| -----: | ----: | -----------: | ------: | ----------------- | ------------------------------- |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `0x35af834`       | `file:///opt/firefox/libxul.so` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `chartBreakdowns` | `./workload.mjs:39:27`          |

###### `Nu` (`./node_modules/d3/dist/d3.min.js:2:86190`)

| Change | Delta |             % | Samples | Caller      | Location                                   |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `_legalize` | `./node_modules/d3/dist/d3.min.js:2:85279` |

###### `0x48ad430` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |      % |         Samples | Caller      | Location                        |
| -----: | -----: | -----: | --------------: | ----------- | ------------------------------- |
| -34.5% | -5,646 | 100.0% | 16,388 → 10,742 | `0x48ad2bc` | `file:///opt/firefox/libxul.so` |

###### `0x48ad2bc` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |             % |        Samples | Caller      | Location                        |
| -----: | -----: | ------------: | -------------: | ----------- | ------------------------------- |
| -35.6% | -5,077 | 87.1% → 85.6% | 14,269 → 9,192 | `0x4479404` | `file:///opt/firefox/libxul.so` |
| -26.9% |   -569 | 12.9% → 14.4% |  2,119 → 1,550 | `0x4e126d8` | `file:///opt/firefox/libxul.so` |

###### `0x48b1654` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |             % |         Samples | Caller      | Location                        |
| -----: | -----: | ------------: | --------------: | ----------- | ------------------------------- |
| -34.5% | -5,646 |        100.0% | 16,388 → 10,742 | `0x48ad430` | `file:///opt/firefox/libxul.so` |
| -35.6% | -5,076 | 87.1% → 85.6% |  14,269 → 9,193 | `0x4ca27c4` | `file:///opt/firefox/libxul.so` |

###### `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change |  Delta |      % |         Samples | Caller    | Location                                  |
| -----: | -----: | -----: | --------------: | --------- | ----------------------------------------- |
| -34.4% | -5,642 | 100.0% | 16,395 → 10,753 | `0x27818` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x27818` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change |  Delta |      % |         Samples | Caller    | Location                          |
| -----: | -----: | -----: | --------------: | --------- | --------------------------------- |
| -34.4% | -5,642 | 100.0% | 16,395 → 10,753 | `0xbe998` | `file:///opt/firefox/firefox-bin` |

###### `0x4479404` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |      % |        Samples | Caller      | Location                        |
| -----: | -----: | -----: | -------------: | ----------- | ------------------------------- |
| -35.6% | -5,077 | 100.0% | 14,269 → 9,192 | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x4ca27c4` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |      % |        Samples | Caller                 | Location    |
| -----: | -----: | -----: | -------------: | ---------------------- | ----------- |
| -35.6% | -5,076 | 100.0% | 14,269 → 9,193 | `XRE_InitChildProcess` | `<unknown>` |

###### `0xb356c` (`file:///opt/firefox/firefox-bin`)

| Change |  Delta |      % |        Samples | Caller    | Location                                  |
| -----: | -----: | -----: | -------------: | --------- | ----------------------------------------- |
| -35.5% | -5,073 | 100.0% | 14,276 → 9,203 | `0x27744` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x57004` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`)

| Change |  Delta |      % |        Samples | Caller      | Location                        |
| -----: | -----: | -----: | -------------: | ----------- | ------------------------------- |
| -33.8% | -4,643 | 100.0% | 13,717 → 9,074 | `0x368479c` | `file:///opt/firefox/libxul.so` |

###### `0x368479c` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |      % |        Samples | Caller      | Location                        |
| -----: | -----: | -----: | -------------: | ----------- | ------------------------------- |
| -33.8% | -4,643 | 100.0% | 13,717 → 9,074 | `0x3687120` | `file:///opt/firefox/libxul.so` |

###### `0x3687120` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |      % |        Samples | Caller      | Location                        |
| -----: | -----: | -----: | -------------: | ----------- | ------------------------------- |
| -33.8% | -4,643 | 100.0% | 13,717 → 9,074 | `0x368574c` | `file:///opt/firefox/libxul.so` |

###### `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`)

| Change |  Delta |      % |        Samples | Caller    | Location                                         |
| -----: | -----: | -----: | -------------: | --------- | ------------------------------------------------ |
| -33.8% | -4,642 | 100.0% | 13,716 → 9,074 | `0x57004` | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |

###### `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change |  Delta |      % |        Samples | Caller      | Location                        |
| -----: | -----: | -----: | -------------: | ----------- | ------------------------------- |
| -33.8% | -4,641 | 100.0% | 13,714 → 9,073 | `0x3689b10` | `file:///opt/firefox/libxul.so` |

###### `0x3689b10` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |      % |        Samples | Caller        | Location    |
| -----: | -----: | -----: | -------------: | ------------- | ----------- |
| -33.8% | -4,641 | 100.0% | 13,714 → 9,073 | `PollWrapper` | `<unknown>` |

###### `0x368574c` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |      % |         Samples | Caller      | Location                        |
| -----: | -----: | -----: | --------------: | ----------- | ------------------------------- |
| -30.9% | -4,522 | 100.0% | 14,621 → 10,099 | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `XRE_InitChildProcess` (`<unknown>`)

| Change |  Delta |             % |        Samples | Caller    | Location                          |
| -----: | -----: | ------------: | -------------: | --------- | --------------------------------- |
| -35.5% | -5,073 | 99.8% → 86.4% | 14,276 → 9,203 | `0xb356c` | `file:///opt/firefox/firefox-bin` |

###### `PollWrapper` (`<unknown>`)

|   Change |  Delta |             % |        Samples | Caller                 | Location                                         |
| -------: | -----: | ------------: | -------------: | ---------------------- | ------------------------------------------------ |
|   -33.8% | -4,642 | 99.8% → 86.2% | 13,715 → 9,073 | `0x56ed0`              | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |
| +5089.3% | +1,425 |  0.2% → 13.8% |     28 → 1,453 | `XRE_InitChildProcess` | `<unknown>`                                      |

###### `0x36856a8` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |      % |     Samples | Caller      | Location                        |
| -----: | -----: | -----: | ----------: | ----------- | ------------------------------- |
| -63.5% | -1,121 | 100.0% | 1,764 → 643 | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x56b2750` (`file:///opt/firefox/libxul.so`)

|  Change | Delta |             % | Samples | Caller      | Location                        |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------- |
| removed |  -705 | 100.0% → 0.0% | 705 → 0 | `0x3685c14` | `file:///opt/firefox/libxul.so` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235656`)

|  Change | Delta |             % |   Samples | Caller          | Location                        |
| ------: | ----: | ------------: | --------: | --------------- | ------------------------------- |
|  -25.7% |   -88 | 95.0% → 90.1% | 342 → 254 | `chartLayouts`  | `./workload.mjs:116:24`         |
| +175.0% |   +14 |   2.2% → 7.8% |    8 → 22 | `0x35a9f6c`     | `file:///opt/firefox/libxul.so` |
|  -40.0% |    -4 |   2.8% → 2.1% |    10 → 6 | `js::RunScript` | `<unknown>`                     |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235751`)

| Change | Delta |              % |   Samples | Caller          | Location              |
| -----: | ----: | -------------: | --------: | --------------- | --------------------- |
| -21.8% |   -78 | 100.0% → 99.6% | 358 → 280 | `forEach`       | `self-hosted:2503:20` |
|    new |    +1 |    0.0% → 0.4% |     0 → 1 | `js::RunScript` | `<unknown>`           |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

| Change | Delta |             % |   Samples | Caller | Location                                               |
| -----: | ----: | ------------: | --------: | ------ | ------------------------------------------------------ |
| -22.4% |   -41 | 59.8% → 60.2% | 183 → 142 | `f`    | `./node_modules/d3/dist/d3.min.js:2:233452 → 2:233501` |
| -23.6% |   -29 | 40.2% → 39.8% |  123 → 94 | `a`    | `./node_modules/d3/dist/d3.min.js:2:231005 → 2:231054` |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|  Change | Delta |             % |   Samples | Caller                  | Location                                               |
| ------: | ----: | ------------: | --------: | ----------------------- | ------------------------------------------------------ |
|  -21.1% |   -45 | 99.1% → 99.4% | 213 → 168 | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702 → 2:235751` |
| removed |    -1 |   0.5% → 0.0% |     1 → 0 | `0x35a9f6c`             | `file:///opt/firefox/libxul.so`                        |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223550`)

| Change | Delta |             % |   Samples | Caller          | Location                |
| -----: | ----: | ------------: | --------: | --------------- | ----------------------- |
| -16.2% |   -32 | 95.2% → 97.1% | 197 → 165 | `chartLayouts`  | `./workload.mjs:116:24` |
| -50.0% |    -5 |   4.8% → 2.9% |    10 → 5 | `js::RunScript` | `<unknown>`             |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|  Change | Delta |             % | Samples | Caller                           | Location                                   |
| ------: | ----: | ------------: | ------: | -------------------------------- | ------------------------------------------ |
|  -60.7% |   -34 | 94.9% → 95.7% | 56 → 22 | `append`                         | `./node_modules/d3/dist/d3.min.js:2:26726` |
| removed |    -1 |   1.7% → 0.0% |   1 → 0 | `0x35af834`                      | `file:///opt/firefox/libxul.so`            |
| removed |    -1 |   1.7% → 0.0% |   1 → 0 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |

###### `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`)

|  Change | Delta |              % | Samples | Caller          | Location                                   |
| ------: | ----: | -------------: | ------: | --------------- | ------------------------------------------ |
|  -65.4% |   -34 | 98.1% → 100.0% | 52 → 18 | `select`        | `./node_modules/d3/dist/d3.min.js:2:22328` |
| removed |    -1 |    1.9% → 0.0% |   1 → 0 | `js::RunScript` | `<unknown>`                                |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

| Change | Delta |             % | Samples | Caller                           | Location                                   |
| -----: | ----: | ------------: | ------: | -------------------------------- | ------------------------------------------ |
| -86.7% |   -26 | 51.7% → 16.0% |  30 → 4 | `join`                           | `./node_modules/d3/dist/d3.min.js:2:24162` |
| -33.3% |    -4 | 20.7% → 32.0% |  12 → 8 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:185:13`                    |
| -30.0% |    -3 | 17.2% → 28.0% |  10 → 7 | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
|    new |    +2 |   0.0% → 8.0% |   0 → 2 | `chartBreakdowns`                | `./workload.mjs:39:27`                     |
| -50.0% |    -1 |   3.4% → 4.0% |   2 → 1 | `chartLayouts`                   | `./workload.mjs:116:24`                    |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

|  Change | Delta |              % | Samples | Caller          | Location                                   |
| ------: | ----: | -------------: | ------: | --------------- | ------------------------------------------ |
|  -64.4% |   -29 | 93.8% → 100.0% | 45 → 16 | `js::RunScript` | `<unknown>`                                |
| removed |    -2 |    4.2% → 0.0% |   2 → 0 | `append/<`      | `./node_modules/d3/dist/d3.min.js:2:26793` |
| removed |    -1 |    2.1% → 0.0% |   1 → 0 | `insert/<`      | `./node_modules/d3/dist/d3.min.js:2:26975` |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231054`)

| Change | Delta |             % |   Samples | Caller                  | Location                                               |
| -----: | ----: | ------------: | --------: | ----------------------- | ------------------------------------------------------ |
| -21.3% |   -30 | 99.3% → 99.1% | 141 → 111 | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235702 → 2:235751` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|  Change | Delta |             % | Samples | Caller      | Location                                   |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------------------ |
|  -31.2% |   -24 | 84.6% → 85.5% | 77 → 53 | `attr`      | `./node_modules/d3/dist/d3.min.js:2:25709` |
|  -70.0% |    -7 |  11.0% → 4.8% |  10 → 3 | `text`      | `./node_modules/d3/dist/d3.min.js:2:26408` |
| +200.0% |    +4 |   2.2% → 9.7% |   2 → 6 | `remove`    | `./node_modules/d3/dist/d3.min.js:2:27077` |
| removed |    -2 |   2.2% → 0.0% |   2 → 0 | `0x35af834` | `file:///opt/firefox/libxul.so`            |

###### `join` (`./node_modules/d3/dist/d3.min.js:2:24162`)

|  Change | Delta |             % | Samples | Caller                         | Location                |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------------------- |
|  -80.0% |   -20 | 56.8% → 31.3% |  25 → 5 | `chartLayouts`                 | `./workload.mjs:116:24` |
|  -35.7% |    -5 | 31.8% → 56.3% |  14 → 9 | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32`   |
| removed |    -2 |   4.5% → 0.0% |   2 → 0 | `js::RunScript`                | `<unknown>`             |
|  -33.3% |    -1 |  6.8% → 12.5% |   3 → 2 | `chartBreakdowns`              | `./workload.mjs:39:27`  |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|  Change | Delta |             % | Samples | Caller                         | Location                                   |
| ------: | ----: | ------------: | ------: | ------------------------------ | ------------------------------------------ |
|  -40.4% |   -21 | 66.7% → 58.5% | 52 → 31 | `chartLayouts`                 | `./workload.mjs:116:24`                    |
|  -55.6% |    -5 |  11.5% → 7.5% |   9 → 4 | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32`                      |
| +200.0% |    +2 |   1.3% → 5.7% |   1 → 3 | `0x35af834`                    | `file:///opt/firefox/libxul.so`            |
|  -18.2% |    -2 | 14.1% → 17.0% |  11 → 9 | `h`                            | `./node_modules/d3/dist/d3.min.js:2:12208` |
| +200.0% |    +2 |   1.3% → 5.7% |   1 → 3 | `chartBreakdowns`              | `./workload.mjs:39:27`                     |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

| Change | Delta |      % |   Samples | Caller   | Location                                   |
| -----: | ----: | -----: | --------: | -------- | ------------------------------------------ |
| -13.3% |   -22 | 100.0% | 165 → 143 | `iu/i/<` | `./node_modules/d3/dist/d3.min.js:2:76982` |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

| Change | Delta |             % |   Samples | Caller | Location             |
| -----: | ----: | ------------: | --------: | ------ | -------------------- |
| -13.8% |   -22 | 96.4% → 95.8% | 159 → 137 | `map`  | `self-hosted:125:18` |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

| Change | Delta |      % |   Samples | Caller | Location                                   |
| -----: | ----: | -----: | --------: | ------ | ------------------------------------------ |
| -12.3% |   -20 | 100.0% | 163 → 143 | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

| Change | Delta |             % |   Samples | Caller          | Location                                               |
| -----: | ----: | ------------: | --------: | --------------- | ------------------------------------------------------ |
| -11.4% |   -18 | 95.8% → 96.6% | 158 → 140 | `d`             | `./node_modules/d3/dist/d3.min.js:2:223501 → 2:223550` |
| -28.6% |    -2 |   4.2% → 3.4% |     7 → 5 | `js::RunScript` | `<unknown>`                                            |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

|  Change | Delta |             % | Samples | Caller                         | Location               |
| ------: | ----: | ------------: | ------: | ------------------------------ | ---------------------- |
|  -46.7% |   -21 | 93.8% → 82.8% | 45 → 24 | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32`  |
| +150.0% |    +3 |  4.2% → 17.2% |   2 → 5 | `chartBreakdowns`              | `./workload.mjs:39:27` |
| removed |    -1 |   2.1% → 0.0% |   1 → 0 | `js::RunScript`                | `<unknown>`            |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:223199`)

|  Change | Delta |             % | Samples | Caller          | Location                                               |
| ------: | ----: | ------------: | ------: | --------------- | ------------------------------------------------------ |
|  -55.9% |   -19 | 91.9% → 83.3% | 34 → 15 | `d`             | `./node_modules/d3/dist/d3.min.js:2:223501 → 2:223550` |
| +200.0% |    +2 |  2.7% → 16.7% |   1 → 3 | `0x35a9f6c`     | `file:///opt/firefox/libxul.so`                        |
| removed |    -2 |   5.4% → 0.0% |   2 → 0 | `js::RunScript` | `<unknown>`                                            |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

| Change | Delta |      % | Samples | Caller     | Location                                               |
| -----: | ----: | -----: | ------: | ---------- | ------------------------------------------------------ |
| -26.1% |   -18 | 100.0% | 69 → 51 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |

##### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x3a848` (`file:///opt/firefox/libmozsandbox.so`)

| Change |  Delta |             % |   Samples | Callee    | Location                                  |
| -----: | -----: | ------------: | --------: | --------- | ----------------------------------------- |
|    new | +1,453 | 0.0% → 100.0% | 0 → 1,453 | `0x9d200` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x800` (`linux-vdso.so.1`)

|  Change |  Delta |             % |   Samples | Callee    | Location                               |
| ------: | -----: | ------------: | --------: | --------- | -------------------------------------- |
|     new | +1,453 | 0.0% → 100.0% | 0 → 1,453 | `0x3a848` | `file:///opt/firefox/libmozsandbox.so` |
| removed |    -28 | 100.0% → 0.0% |    28 → 0 | `0x3a7f4` | `file:///opt/firefox/libmozsandbox.so` |

###### `0x7a834` (`file:///opt/firefox/firefox-bin`)

|    Change | Delta |      % | Samples | Callee    | Location                                  |
| --------: | ----: | -----: | ------: | --------- | ----------------------------------------- |
| +27450.0% |  +549 | 100.0% | 2 → 551 | `0xe7c28` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x7a2e0` (`file:///opt/firefox/firefox-bin`)

|    Change | Delta |      % | Samples | Callee    | Location                          |
| --------: | ----: | -----: | ------: | --------- | --------------------------------- |
| +27450.0% |  +549 | 100.0% | 2 → 551 | `0x7a834` | `file:///opt/firefox/firefox-bin` |

###### `0x7a1d8` (`file:///opt/firefox/firefox-bin`)

|    Change | Delta |      % | Samples | Callee    | Location                          |
| --------: | ----: | -----: | ------: | --------- | --------------------------------- |
| +27450.0% |  +549 | 100.0% | 2 → 551 | `0x7a2e0` | `file:///opt/firefox/firefox-bin` |

###### `0xa0588` (`file:///opt/firefox/firefox-bin`)

|    Change | Delta |      % | Samples | Callee    | Location                          |
| --------: | ----: | -----: | ------: | --------- | --------------------------------- |
| +27450.0% |  +549 | 100.0% | 2 → 551 | `0x7a1d8` | `file:///opt/firefox/firefox-bin` |

###### `0x4f50bb8` (`file:///opt/firefox/libxul.so`)

| Change | Delta |            % | Samples | Callee      | Location                        |
| -----: | ----: | -----------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 99.8% | 0 → 424 | `0x3e19600` | `file:///opt/firefox/libxul.so` |
|    new |    +1 |  0.0% → 0.2% |   0 → 1 | `0x3e196f4` | `file:///opt/firefox/libxul.so` |

###### `0x8011788` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Callee      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x762c294` | `file:///opt/firefox/libxul.so` |

###### `0x80116c8` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Callee      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x8011788` | `file:///opt/firefox/libxul.so` |

###### `0x8011040` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Callee      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x80116c8` | `file:///opt/firefox/libxul.so` |

###### `0x7ffc314` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Callee              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `AddMarkerToBuffer` | `<unknown>` |

###### `0x3e19bd0` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Callee                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `profiler_add_marker` | `<unknown>` |

###### `0x3e19600` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Callee      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x3e19bd0` | `file:///opt/firefox/libxul.so` |

###### `0x4f50860` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Callee      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x4f50bb8` | `file:///opt/firefox/libxul.so` |

###### `0x49c3168` (`file:///opt/firefox/libxul.so`)

| Change | Delta |             % | Samples | Callee      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x4f50860` | `file:///opt/firefox/libxul.so` |

###### `PFOGTransport::Msg_FlushFOGData` (`<unknown>`)

| Change | Delta |             % | Samples | Callee      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x49c3168` | `file:///opt/firefox/libxul.so` |

###### `Task PFOGTransport::Msg_FlushFOGData` (`<unknown>`)

| Change | Delta |             % | Samples | Callee      | Location                        |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------- |
|    new |  +424 | 0.0% → 100.0% | 0 → 424 | `0x3ae1854` | `file:///opt/firefox/libxul.so` |

###### `Su` (`./node_modules/d3/dist/d3.min.js:2:82034`)

|  Change | Delta |             % | Samples | Callee      | Location                                   |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------------------ |
| +700.0% |    +7 | 33.3% → 88.9% |   1 → 8 | `0x410d548` | `file:///opt/firefox/libxul.so`            |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `update`    | `./node_modules/d3/dist/d3.min.js:2:82533` |

###### `update` (`./node_modules/d3/dist/d3.min.js:2:82523`)

|  Change | Delta |             % | Samples | Callee                        | Location                                             |
| ------: | ----: | ------------: | ------: | ----------------------------- | ---------------------------------------------------- |
| +200.0% |    +2 | 50.0% → 42.9% |   1 → 3 | `_legalize`                   | `./node_modules/d3/dist/d3.min.js:2:85298 → 2:85279` |
| +100.0% |    +1 | 50.0% → 28.6% |   1 → 2 | `Baseline script compilation` | `<unknown>`                                          |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `js::RunScript`               | `<unknown>`                                          |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `(generated code)`            | `<unknown>`                                          |

###### `remove` (`./node_modules/d3/dist/d3.min.js:2:27077`)

|  Change | Delta |              % | Samples | Callee | Location                                   |
| ------: | ----: | -------------: | ------: | ------ | ------------------------------------------ |
| +200.0% |    +4 | 100.0% → 85.7% |   2 → 6 | `each` | `./node_modules/d3/dist/d3.min.js:2:25558` |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:244493`)

|  Change | Delta |      % | Samples | Callee | Location                                               |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| +133.3% |    +4 | 100.0% |   3 → 7 | `Lf`   | `./node_modules/d3/dist/d3.min.js:2:112923 → 2:112904` |

###### `Lu` (`./node_modules/d3/dist/d3.min.js:2:94618`)

|  Change | Delta |              % | Samples | Callee      | Location                                             |
| ------: | ----: | -------------: | ------: | ----------- | ---------------------------------------------------- |
| +200.0% |    +6 | 60.0% → 100.0% |   3 → 9 | `Su`        | `./node_modules/d3/dist/d3.min.js:2:82035 → 2:82034` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `0x410d548` | `file:///opt/firefox/libxul.so`                      |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `_init`     | `./node_modules/d3/dist/d3.min.js:2:94865`           |

###### `point` (`./node_modules/d3/dist/d3.min.js:2:131542`)

|  Change | Delta |             % | Samples | Callee             | Location                                               |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------------ |
| +200.0% |    +4 | 66.7% → 85.7% |   2 → 6 | `Jh`               | `./node_modules/d3/dist/d3.min.js:2:131237 → 2:131218` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `(generated code)` | `<unknown>`                                            |

###### `Bf` (`./node_modules/d3/dist/d3.min.js:2:112700`)

|  Change | Delta |      % | Samples | Callee  | Location                                               |
| ------: | ----: | -----: | ------: | ------- | ------------------------------------------------------ |
| +133.3% |    +4 | 100.0% |   3 → 7 | `point` | `./node_modules/d3/dist/d3.min.js:2:131561 → 2:131542` |

###### `Yf` (`./node_modules/d3/dist/d3.min.js:2:112811`)

|  Change | Delta |      % | Samples | Callee | Location                                               |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| +133.3% |    +4 | 100.0% |   3 → 7 | `Bf`   | `./node_modules/d3/dist/d3.min.js:2:112719 → 2:112700` |

###### `MultiPolygon` (`./node_modules/d3/dist/d3.min.js:2:112532`)

|  Change | Delta |      % | Samples | Callee | Location                                               |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| +133.3% |    +4 | 100.0% |   3 → 7 | `Yf`   | `./node_modules/d3/dist/d3.min.js:2:112830 → 2:112811` |

###### `Uf` (`./node_modules/d3/dist/d3.min.js:2:111929`)

|  Change | Delta |      % | Samples | Callee         | Location                                               |
| ------: | ----: | -----: | ------: | -------------- | ------------------------------------------------------ |
| +133.3% |    +4 | 100.0% |   3 → 7 | `MultiPolygon` | `./node_modules/d3/dist/d3.min.js:2:112551 → 2:112532` |

###### `Lf` (`./node_modules/d3/dist/d3.min.js:2:112904`)

|  Change | Delta |      % | Samples | Callee | Location                                               |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| +133.3% |    +4 | 100.0% |   3 → 7 | `Uf`   | `./node_modules/d3/dist/d3.min.js:2:111948 → 2:111929` |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

| Change | Delta |              % | Samples | Callee             | Location    |
| -----: | ----: | -------------: | ------: | ------------------ | ----------- |
| +50.0% |    +1 | 100.0% → 50.0% |   2 → 3 | `(generated code)` | `<unknown>` |

###### `from` (`./node_modules/d3/dist/d3.min.js:2:94282`)

|  Change | Delta |              % | Samples | Callee             | Location                                             |
| ------: | ----: | -------------: | ------: | ------------------ | ---------------------------------------------------- |
|  +80.0% |    +4 | 83.3% → 100.0% |   5 → 9 | `Lu`               | `./node_modules/d3/dist/d3.min.js:2:94637 → 2:94618` |
| removed |    -1 |   16.7% → 0.0% |   1 → 0 | `(generated code)` | `<unknown>`                                          |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:236133`)

|  Change | Delta |              % | Samples | Callee                        | Location                                               |
| ------: | ----: | -------------: | ------: | ----------------------------- | ------------------------------------------------------ |
| +100.0% |    +2 | 100.0% → 80.0% |   2 → 4 | `t.forceLink/l.initialize`    | `./node_modules/d3/dist/d3.min.js:2:233001 → 2:233050` |
|     new |    +1 |   0.0% → 20.0% |   0 → 1 | `t.forceCollide/a.initialize` | `./node_modules/d3/dist/d3.min.js:2:231783`            |

###### `force` (`./node_modules/d3/dist/d3.min.js:2:236745`)

|  Change | Delta |      % | Samples | Callee | Location                                               |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| +150.0% |    +3 | 100.0% |   2 → 5 | `p`    | `./node_modules/d3/dist/d3.min.js:2:236084 → 2:236133` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:232415`)

|  Change | Delta |             % | Samples | Callee             | Location    |
| ------: | ----: | ------------: | ------: | ------------------ | ----------- |
| +200.0% |    +2 | 50.0% → 75.0% |   1 → 3 | `(generated code)` | `<unknown>` |

###### `t.forceLink/l.initialize` (`./node_modules/d3/dist/d3.min.js:2:233050`)

|  Change | Delta |      % | Samples | Callee | Location                                               |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------ |
| +100.0% |    +2 | 100.0% |   2 → 4 | `h`    | `./node_modules/d3/dist/d3.min.js:2:232366 → 2:232415` |

###### `_legalize` (`./node_modules/d3/dist/d3.min.js:2:85279`)

| Change | Delta |            % | Samples | Callee | Location                                   |
| -----: | ----: | -----------: | ------: | ------ | ------------------------------------------ |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `Nu`   | `./node_modules/d3/dist/d3.min.js:2:86190` |

###### `J` (`./node_modules/d3/dist/d3.min.js:2:8205`)

| Change | Delta |            % | Samples | Callee | Location             |
| -----: | ----: | -----------: | ------: | ------ | -------------------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `next` | `self-hosted:354:27` |

###### `Nu` (`./node_modules/d3/dist/d3.min.js:2:86190`)

| Change | Delta |             % | Samples | Callee             | Location    |
| -----: | ----: | ------------: | ------: | ------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `(generated code)` | `<unknown>` |

###### `0x48ad430` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |      % |         Samples | Callee      | Location                        |
| -----: | -----: | -----: | --------------: | ----------- | ------------------------------- |
| -34.5% | -5,646 | 100.0% | 16,388 → 10,742 | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0x48ad2bc` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |      % |         Samples | Callee      | Location                        |
| -----: | -----: | -----: | --------------: | ----------- | ------------------------------- |
| -34.5% | -5,646 | 100.0% | 16,388 → 10,742 | `0x48ad430` | `file:///opt/firefox/libxul.so` |

###### `0x48b1654` (`file:///opt/firefox/libxul.so`)

|  Change |  Delta |             % |         Samples | Callee      | Location                        |
| ------: | -----: | ------------: | --------------: | ----------- | ------------------------------- |
|  -35.6% | -5,077 | 87.1% → 85.6% |  14,269 → 9,192 | `0x4479404` | `file:///opt/firefox/libxul.so` |
|  -30.9% | -4,522 | 89.2% → 94.0% | 14,621 → 10,099 | `0x368574c` | `file:///opt/firefox/libxul.so` |
|  -63.5% | -1,121 |  10.8% → 6.0% |     1,764 → 643 | `0x36856a8` | `file:///opt/firefox/libxul.so` |
| removed |     -3 |  <0.1% → 0.0% |           3 → 0 | `0x3685688` | `file:///opt/firefox/libxul.so` |
|     new |     +1 |  0.0% → <0.1% |           0 → 1 | `0x44793e8` | `file:///opt/firefox/libxul.so` |

###### `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change |  Delta |             % |        Samples | Callee    | Location                          |
| -----: | -----: | ------------: | -------------: | --------- | --------------------------------- |
| -35.5% | -5,073 | 87.1% → 85.6% | 14,276 → 9,203 | `0xb356c` | `file:///opt/firefox/firefox-bin` |
| -26.9% |   -569 | 12.9% → 14.4% |  2,119 → 1,550 | `0xb36a0` | `file:///opt/firefox/firefox-bin` |

###### `0x27818` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

| Change |  Delta |      % |         Samples | Callee    | Location                                  |
| -----: | -----: | -----: | --------------: | --------- | ----------------------------------------- |
| -34.4% | -5,642 | 100.0% | 16,395 → 10,753 | `0x27744` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0xbe998` (`file:///opt/firefox/firefox-bin`)

| Change |  Delta |      % |         Samples | Callee    | Location                                  |
| -----: | -----: | -----: | --------------: | --------- | ----------------------------------------- |
| -34.4% | -5,642 | 100.0% | 16,395 → 10,753 | `0x27818` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x4479404` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |      % |        Samples | Callee      | Location                        |
| -----: | -----: | -----: | -------------: | ----------- | ------------------------------- |
| -35.6% | -5,077 | 100.0% | 14,269 → 9,192 | `0x48ad2bc` | `file:///opt/firefox/libxul.so` |

###### `0x4ca27c4` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |      % |        Samples | Callee      | Location                        |
| -----: | -----: | -----: | -------------: | ----------- | ------------------------------- |
| -35.6% | -5,076 | 100.0% | 14,269 → 9,193 | `0x48b1654` | `file:///opt/firefox/libxul.so` |

###### `0xb356c` (`file:///opt/firefox/firefox-bin`)

| Change |  Delta |      % |        Samples | Callee                 | Location    |
| -----: | -----: | -----: | -------------: | ---------------------- | ----------- |
| -35.5% | -5,073 | 100.0% | 14,276 → 9,203 | `XRE_InitChildProcess` | `<unknown>` |

###### `0x57004` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`)

|  Change |  Delta |            % |        Samples | Callee    | Location                                         |
| ------: | -----: | -----------: | -------------: | --------- | ------------------------------------------------ |
|  -33.8% | -4,642 |       100.0% | 13,716 → 9,074 | `0x56ed0` | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |
| removed |     -1 | <0.1% → 0.0% |          1 → 0 | `0x56f58` | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |

###### `0x368479c` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |      % |        Samples | Callee    | Location                                         |
| -----: | -----: | -----: | -------------: | --------- | ------------------------------------------------ |
| -33.8% | -4,643 | 100.0% | 13,717 → 9,074 | `0x57004` | `file:///lib/aarch64-linux-gnu/libglib-2.0.so.0` |

###### `0x3687120` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |      % |        Samples | Callee      | Location                        |
| -----: | -----: | -----: | -------------: | ----------- | ------------------------------- |
| -33.8% | -4,643 | 100.0% | 13,717 → 9,074 | `0x368479c` | `file:///opt/firefox/libxul.so` |

###### `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`)

| Change |  Delta |      % |        Samples | Callee        | Location    |
| -----: | -----: | -----: | -------------: | ------------- | ----------- |
| -33.8% | -4,642 | 100.0% | 13,715 → 9,073 | `PollWrapper` | `<unknown>` |

###### `0x3689b10` (`file:///opt/firefox/libxul.so`)

| Change |  Delta |      % |        Samples | Callee    | Location                                  |
| -----: | -----: | -----: | -------------: | --------- | ----------------------------------------- |
| -33.8% | -4,641 | 100.0% | 13,714 → 9,073 | `0xe1c40` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `0x368574c` (`file:///opt/firefox/libxul.so`)

|  Change |  Delta |             % |        Samples | Callee      | Location                        |
| ------: | -----: | ------------: | -------------: | ----------- | ------------------------------- |
|  -33.8% | -4,643 | 93.8% → 89.9% | 13,717 → 9,074 | `0x3687120` | `file:///opt/firefox/libxul.so` |
|  +16.6% |   +146 |  6.0% → 10.1% |    879 → 1,025 | `0x368623c` | `file:///opt/firefox/libxul.so` |
| removed |    -22 |   0.2% → 0.0% |         22 → 0 | `0x36866dc` | `file:///opt/firefox/libxul.so` |
| removed |     -3 |  <0.1% → 0.0% |          3 → 0 | `0x3687a48` | `file:///opt/firefox/libxul.so` |

###### `XRE_InitChildProcess` (`<unknown>`)

|   Change |  Delta |             % |        Samples | Callee        | Location                        |
| -------: | -----: | ------------: | -------------: | ------------- | ------------------------------- |
|   -35.6% | -5,076 | 99.8% → 86.3% | 14,269 → 9,193 | `0x4ca27c4`   | `file:///opt/firefox/libxul.so` |
| +5089.3% | +1,425 |  0.2% → 13.6% |     28 → 1,453 | `PollWrapper` | `<unknown>`                     |
|   +60.0% |     +3 |  <0.1% → 0.1% |          5 → 8 | `0x4ca2774`   | `file:///opt/firefox/libxul.so` |
|      new |     +2 |  0.0% → <0.1% |          0 → 2 | `0x4ca21b4`   | `file:///opt/firefox/libxul.so` |
|  removed |     -1 |  <0.1% → 0.0% |          1 → 0 | `0x4ca1fa8`   | `file:///opt/firefox/libxul.so` |

###### `PollWrapper` (`<unknown>`)

|   Change |  Delta |             % |        Samples | Callee      | Location                        |
| -------: | -----: | ------------: | -------------: | ----------- | ------------------------------- |
|   -33.8% | -4,641 | 99.8% → 86.2% | 13,714 → 9,073 | `0x3689b10` | `file:///opt/firefox/libxul.so` |
| +5089.3% | +1,425 |  0.2% → 13.8% |     28 → 1,453 | `0x800`     | `linux-vdso.so.1`               |
|  removed |     -1 |  <0.1% → 0.0% |          1 → 0 | `0x3689dd8` | `file:///opt/firefox/libxul.so` |

###### `0x36856a8` (`file:///opt/firefox/libxul.so`)

|  Change | Delta |             % |     Samples | Callee      | Location                        |
| ------: | ----: | ------------: | ----------: | ----------- | ------------------------------- |
| removed |  -705 |  40.0% → 0.0% |     705 → 0 | `0x3685c14` | `file:///opt/firefox/libxul.so` |
|  -39.3% |  -412 | 59.5% → 99.1% | 1,049 → 637 | `0x368623c` | `file:///opt/firefox/libxul.so` |
|  -50.0% |    -4 |   0.5% → 0.6% |       8 → 4 | `0x36866dc` | `file:///opt/firefox/libxul.so` |
| removed |    -1 |   0.1% → 0.0% |       1 → 0 | `0x3685b98` | `file:///opt/firefox/libxul.so` |
|     new |    +1 |   0.0% → 0.2% |       0 → 1 | `0x3687a48` | `file:///opt/firefox/libxul.so` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235656`)

| Change | Delta |             % |   Samples | Callee                        | Location              |
| -----: | ----: | ------------: | --------: | ----------------------------- | --------------------- |
| -22.0% |   -79 | 99.7% → 99.3% | 359 → 280 | `forEach`                     | `self-hosted:2503:20` |
|    new |    +1 |   0.0% → 0.4% |     0 → 1 | `Baseline script compilation` | `<unknown>`           |
|    new |    +1 |   0.0% → 0.4% |     0 → 1 | `js::RunScript`               | `<unknown>`           |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235751`)

|  Change | Delta |             % |   Samples | Callee      | Location                                               |
| ------: | ----: | ------------: | --------: | ----------- | ------------------------------------------------------ |
|  -21.1% |   -45 | 59.5% → 59.8% | 213 → 168 | `f`         | `./node_modules/d3/dist/d3.min.js:2:233452 → 2:233501` |
|  -21.3% |   -30 | 39.4% → 39.5% | 141 → 111 | `a`         | `./node_modules/d3/dist/d3.min.js:2:231005 → 2:231054` |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `0x410d548` | `file:///opt/firefox/libxul.so`                        |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `l`         | `./node_modules/d3/dist/d3.min.js:2:232102`            |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

| Change | Delta |             % | Samples | Callee             | Location                                               |
| -----: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------------ |
| -26.1% |   -18 | 22.5% → 21.6% | 69 → 51 | `h`                | `./node_modules/d3/dist/d3.min.js:2:233884 → 2:233933` |
| -30.0% |   -15 | 16.3% → 14.8% | 50 → 35 | `g`                | `./node_modules/d3/dist/d3.min.js:2:231166 → 2:231215` |
| -61.1% |   -11 |   5.9% → 3.0% |  18 → 7 | `Minor GC`         | `<unknown>`                                            |
| -26.8% |   -11 | 13.4% → 12.7% | 41 → 30 | `(generated code)` | `<unknown>`                                            |
|  -9.1% |    -2 |   7.2% → 8.5% | 22 → 20 | `Cc`               | `./node_modules/d3/dist/d3.min.js:2:101940 → 2:101921` |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|  Change | Delta |             % |   Samples | Callee          | Location                                               |
| ------: | ----: | ------------: | --------: | --------------- | ------------------------------------------------------ |
|  -22.4% |   -41 | 85.1% → 84.0% | 183 → 142 | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |
|  -21.4% |    -3 |          6.5% |   14 → 11 | `$c`            | `./node_modules/d3/dist/d3.min.js:2:102069 → 2:102050` |
| removed |    -1 |   0.5% → 0.0% |     1 → 0 | `js::RunScript` | `<unknown>`                                            |
|   -6.3% |    -1 |   7.4% → 8.9% |   16 → 15 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106068 → 2:106049` |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223550`)

|  Change | Delta |             % |   Samples | Callee          | Location                                               |
| ------: | ----: | ------------: | --------: | --------------- | ------------------------------------------------------ |
|  -55.9% |   -19 |  16.4% → 8.8% |   34 → 15 | `h`             | `./node_modules/d3/dist/d3.min.js:2:223150 → 2:223199` |
|  -11.4% |   -18 | 76.3% → 82.4% | 158 → 140 | `i`             | `./node_modules/d3/dist/d3.min.js:2:76807`             |
| +400.0% |    +4 |   0.5% → 2.9% |     1 → 5 | `0x410d548`     | `file:///opt/firefox/libxul.so`                        |
|  -44.4% |    -4 |   4.3% → 2.9% |     9 → 5 | `js::RunScript` | `<unknown>`                                            |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|  Change | Delta |             % | Samples | Callee             | Location                                   |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------ |
|  -65.4% |   -34 | 88.1% → 78.3% | 52 → 18 | `append/<`         | `./node_modules/d3/dist/d3.min.js:2:26793` |
|  -50.0% |    -2 |   6.8% → 8.7% |   4 → 2 | `(generated code)` | `<unknown>`                                |
| removed |    -1 |   1.7% → 0.0% |   1 → 0 | `js::RunScript`    | `<unknown>`                                |
| removed |    -1 |   1.7% → 0.0% |   1 → 0 | `jt/<`             | `./node_modules/d3/dist/d3.min.js:2:16602` |

###### `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`)

|  Change | Delta |             % | Samples | Callee          | Location                                   |
| ------: | ----: | ------------: | ------: | --------------- | ------------------------------------------ |
|  -65.2% |   -30 | 86.8% → 88.9% | 46 → 16 | `js::RunScript` | `<unknown>`                                |
| removed |    -2 |   3.8% → 0.0% |   2 → 0 | `Ot/<`          | `./node_modules/d3/dist/d3.min.js:2:16259` |
| removed |    -2 |   3.8% → 0.0% |   2 → 0 | `appendChild`   | `./node_modules/d3/dist/d3.min.js:2:21447` |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

|  Change | Delta |             % | Samples | Callee             | Location                                   |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------ |
|  -60.7% |   -34 | 96.6% → 88.0% | 56 → 22 | `select`           | `./node_modules/d3/dist/d3.min.js:2:22328` |
| removed |    -1 |   1.7% → 0.0% |   1 → 0 | `0x410d548`        | `file:///opt/firefox/libxul.so`            |
| +100.0% |    +1 |   1.7% → 8.0% |   1 → 2 | `Yt`               | `./node_modules/d3/dist/d3.min.js:2:16505` |
|     new |    +1 |   0.0% → 4.0% |   0 → 1 | `(generated code)` | `<unknown>`                                |

###### `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`)

|  Change | Delta |             % | Samples | Callee                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
|  -70.5% |   -31 | 91.7% → 81.3% | 44 → 13 | `Document.createElementNS` | `<unknown>` |
| +100.0% |    +1 |  2.1% → 12.5% |   1 → 2 | `(generated code)`         | `<unknown>` |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231054`)

| Change | Delta |             % |  Samples | Callee             | Location                                               |
| -----: | ----: | ------------: | -------: | ------------------ | ------------------------------------------------------ |
| -23.6% |   -29 | 86.6% → 83.9% | 123 → 94 | `Fc.visit`         | `./node_modules/d3/dist/d3.min.js:2:105700 → 2:105681` |
| -27.3% |    -3 |   7.7% → 7.1% |   11 → 8 | `Fc.visitAfter`    | `./node_modules/d3/dist/d3.min.js:2:106068 → 2:106049` |
| +12.5% |    +1 |   5.6% → 8.0% |    8 → 9 | `$c`               | `./node_modules/d3/dist/d3.min.js:2:102069 → 2:102050` |
|    new |    +1 |   0.0% → 0.9% |    0 → 1 | `(generated code)` | `<unknown>`                                            |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

| Change | Delta |             % | Samples | Callee             | Location                                   |
| -----: | ----: | ------------: | ------: | ------------------ | ------------------------------------------ |
| -58.3% |   -14 | 26.4% → 16.1% | 24 → 10 | `sn/<`             | `./node_modules/d3/dist/d3.min.js:2:18042` |
| -75.0% |    -9 |  13.2% → 4.8% |  12 → 3 | `zn/<`             | `./node_modules/d3/dist/d3.min.js:2:19664` |
| -17.3% |    -9 | 57.1% → 69.4% | 52 → 43 | `hn/<`             | `./node_modules/d3/dist/d3.min.js:2:18176` |
|    new |    +2 |   0.0% → 3.2% |   0 → 2 | `(generated code)` | `<unknown>`                                |
| +50.0% |    +1 |   2.2% → 4.8% |   2 → 3 | `In`               | `./node_modules/d3/dist/d3.min.js:2:20104` |

###### `join` (`./node_modules/d3/dist/d3.min.js:2:24162`)

|  Change | Delta |             % | Samples | Callee                           | Location                                   |
| ------: | ----: | ------------: | ------: | -------------------------------- | ------------------------------------------ |
|  -86.7% |   -26 | 68.2% → 25.0% |  30 → 4 | `append`                         | `./node_modules/d3/dist/d3.min.js:2:26726` |
|  -27.3% |    -3 | 25.0% → 50.0% |  11 → 8 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:185:13`                    |
| +200.0% |    +2 |  2.3% → 18.8% |   1 → 3 | `0x410d548`                      | `file:///opt/firefox/libxul.so`            |
| removed |    -1 |   2.3% → 0.0% |   1 → 0 | `order`                          | `./node_modules/d3/dist/d3.min.js:2:24713` |
| removed |    -1 |   2.3% → 0.0% |   1 → 0 | `js::RunScript`                  | `<unknown>`                                |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|  Change | Delta |              % | Samples | Callee             | Location                                   |
| ------: | ----: | -------------: | ------: | ------------------ | ------------------------------------------ |
|  -31.2% |   -24 | 98.7% → 100.0% | 77 → 53 | `each`             | `./node_modules/d3/dist/d3.min.js:2:25558` |
| removed |    -1 |    1.3% → 0.0% |   1 → 0 | `(generated code)` | `<unknown>`                                |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

|  Change | Delta |              % |   Samples | Callee             | Location                                   |
| ------: | ----: | -------------: | --------: | ------------------ | ------------------------------------------ |
|  -12.3% |   -20 | 98.8% → 100.0% | 163 → 143 | `iu/o/<`           | `./node_modules/d3/dist/d3.min.js:2:77113` |
| removed |    -2 |    1.2% → 0.0% |     2 → 0 | `(generated code)` | `<unknown>`                                |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

| Change | Delta |      % |   Samples | Callee | Location                                   |
| -----: | ----: | -----: | --------: | ------ | ------------------------------------------ |
| -13.3% |   -22 | 100.0% | 165 → 143 | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

| Change | Delta |             % | Samples | Callee                   | Location                                             |
| -----: | ----: | ------------: | ------: | ------------------------ | ---------------------------------------------------- |
| -15.1% |   -11 | 44.8% → 43.4% | 73 → 62 | `forEach`                | `self-hosted:107:22`                                 |
| -80.0% |    -4 |   3.1% → 0.7% |   5 → 1 | `(generated code)`       | `<unknown>`                                          |
| -50.0% |    -1 |   1.2% → 0.7% |   2 → 1 | `au`                     | `./node_modules/d3/dist/d3.min.js:2:79111 → 2:79110` |
|    new |    +1 |   0.0% → 0.7% |   0 → 1 | `Ion script compilation` | `<unknown>`                                          |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

| Change | Delta |             % |   Samples | Callee          | Location             |
| -----: | ----: | ------------: | --------: | --------------- | -------------------- |
| -12.3% |   -19 | 93.3% → 93.1% | 154 → 135 | `map`           | `self-hosted:125:18` |
| -66.7% |    -2 |   1.8% → 0.7% |     3 → 1 | `js::RunScript` | `<unknown>`          |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

| Change | Delta |             % | Samples | Callee                           | Location                                   |
| -----: | ----: | ------------: | ------: | -------------------------------- | ------------------------------------------ |
| -87.5% |    -7 |  16.7% → 3.4% |   8 → 1 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:201:13`                    |
| -83.3% |    -5 |  12.5% → 3.4% |   6 → 1 | `js::RunScript`                  | `<unknown>`                                |
| -50.0% |    -2 |   8.3% → 6.9% |   4 → 2 | `0x410d548`                      | `file:///opt/firefox/libxul.so`            |
|  -7.7% |    -2 | 54.2% → 82.8% | 26 → 24 | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
| -66.7% |    -2 |   6.3% → 3.4% |   3 → 1 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:223199`)

|  Change | Delta |             % | Samples | Callee             | Location                                  |
| ------: | ----: | ------------: | ------: | ------------------ | ----------------------------------------- |
|  -53.6% |   -15 | 75.7% → 72.2% | 28 → 13 | `d/<`              | `./node_modules/d3/dist/d3.min.js:2:1144` |
|  -33.3% |    -2 | 16.2% → 22.2% |   6 → 4 | `js::RunScript`    | `<unknown>`                               |
| removed |    -1 |   2.7% → 0.0% |   1 → 0 | `(generated code)` | `<unknown>`                               |
|     new |    +1 |   0.0% → 5.6% |   0 → 1 | `0x410d548`        | `file:///opt/firefox/libxul.so`           |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|  Change | Delta |           % | Samples | Callee                   | Location    |
| ------: | ----: | ----------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 1.4% → 0.0% |   1 → 0 | `Ion script compilation` | `<unknown>` |
|     new |    +1 | 0.0% → 2.0% |   0 → 1 | `(generated code)`       | `<unknown>` |

### Hottest call stacks

#### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

|    Change |  Delta |            % |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------: | -----: | -----------: | --------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|       new | +1,453 | 0.0% → 11.9% | 0 → 1,453 | `0x9d200` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3a848` (`file:///opt/firefox/libmozsandbox.so`) ← `0x800` (`linux-vdso.so.1`) ← `PollWrapper` ← `XRE_InitChildProcess`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| +27450.0% |   +549 | <0.1% → 4.5% |   2 → 551 | `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x7a834` (`file:///opt/firefox/firefox-bin`) ← `0x7a2e0` ← `0x7a1d8` ← `0xa0588` ← `0x9f570` ← `0x4a60774` (`file:///opt/firefox/libxul.so`) ← `0x3ae1854` ← `Task LazyPurge` ← `0x3ae046c` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|       new |   +424 |  0.0% → 3.5% |   0 → 424 | `0x762c294` (`file:///opt/firefox/libxul.so`) ← `0x8011788` ← `0x80116c8` ← `0x8011040` ← `AddMarkerToBuffer` ← `0x7ffc314` (`file:///opt/firefox/libxul.so`) ← `profiler_add_marker` ← `0x3e19bd0` (`file:///opt/firefox/libxul.so`) ← `0x3e19600` ← `0x4f50bb8` ← `0x4f50860` ← `0x49c3168` ← `PFOGTransport::Msg_FlushFOGData` ← `0x4551000` (`file:///opt/firefox/libxul.so`) ← `0x5984f1c` ← `0x3ae1854` ← `Task PFOGTransport::Msg_FlushFOGData` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|   +700.0% |     +7 | <0.1% → 0.1% |     1 → 8 | `0xe7f4c` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x9fb2c` (`file:///opt/firefox/firefox-bin`) ← `0x9f570` ← `0x4a60774` (`file:///opt/firefox/libxul.so`) ← `0x3ae1854` ← `Task LazyPurge` ← `0x3ae046c` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|   +250.0% |     +5 | <0.1% → 0.1% |     2 → 7 | `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                         |
|       new |     +4 | 0.0% → <0.1% |     0 → 4 | `(generated code)` ← `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                         |
|    +11.1% |     +3 |         0.2% |   27 → 30 | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                              |
|   +300.0% |     +3 |        <0.1% |     1 → 4 | `(generated code)` ← `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103087`) ← `$c` (2:102050) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                      |
|       new |     +3 | 0.0% → <0.1% |     0 → 3 | `0x9d208` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x7df30` (`file:///opt/firefox/firefox-bin`) ← `0x7d2f0` ← `0x3b3a8e8` (`file:///opt/firefox/libxul.so`) ← `0x3b3a124` ← `0x3b3bb04` ← `(generated code)` ← `JSON.stringify` ← `prettyObject` (`chrome://remote/content/shared/Format.sys.mjs:81:24`) ← `pretty` (42:18) ← `pprint` (41:23) ← `0x35af834` (`file:///opt/firefox/libxul.so`) ← `0x35a2b9c` ← `assert.object` (`chrome://remote/content/shared/webdriver/Assert.sys.mjs:447:26`) ← `Command` (`chrome://remote/content/marionette/message.sys.mjs:135:14`) ← `fromPacket` (187:20) ← `fromPacket` (49:20) ← `onPacket` (`chrome://remote/content/marionette/server.sys.mjs:243:11`) ← `_onJSONObjectReady/<` (`chrome://remote/content/marionette/transport.sys.mjs:489:38`) ← `js::RunScript` ← `0x38ca974` (`file:///opt/firefox/libxul.so`) ← `0x38c9460` ← `XPCWrappedJS method call` ← `0x5996df8` (`file:///opt/firefox/libxul.so`) ← `0x53fd768` ← `0x5984f1c` ← `0x3ae1854` ← `Task _onJSONObjectReady/<[transport.sys.mjs]:JS` ← `0x3ae046c` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|       new |     +3 | 0.0% → <0.1% |     0 → 3 | `0xe7c24` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x10a574` (`file:///opt/firefox/firefox-bin`) ← `0x40688c0` (`file:///opt/firefox/libxul.so`) ← `0x3f8db80` ← `0x3f8da50` ← `0x3f8bea0` ← `0x3f8de34` ← `js::GCRuntime::markUntilBudgetExhausted` ← `0x3f90224` (`file:///opt/firefox/libxul.so`) ← `Major GC` ← `0x47b775c` (`file:///opt/firefox/libxul.so`) ← `0x48d679c` ← `0x48d646c` ← `nsJSContext::GarbageCollectNow INTER_SLICE_GC` ← `0x48d62bc` (`file:///opt/firefox/libxul.so`) ← `Incremental GC` ← `0x48d58b8` (`file:///opt/firefox/libxul.so`) ← `0x3ae33f0` ← `0x3ae32c0` ← `0x3ae1854` ← `Task CCGCScheduler::EnsureGCRunner` ← `0x3ae06c0` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|       new |     +3 | 0.0% → <0.1% |     0 → 3 | `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x10a574` (`file:///opt/firefox/firefox-bin`) ← `0x40688c0` (`file:///opt/firefox/libxul.so`) ← `0x3f8db80` ← `0x3f8da50` ← `0x3f8bea0` ← `0x3f8de48` ← `js::GCRuntime::sweepPhase` ← `0x3f8e158` (`file:///opt/firefox/libxul.so`) ← `js::GCRuntime::sweepPhase` ← `0x3f90350` (`file:///opt/firefox/libxul.so`) ← `Major GC` ← `0x47b775c` (`file:///opt/firefox/libxul.so`) ← `0x48d679c` ← `0x48d646c` ← `nsJSContext::GarbageCollectNow INTER_SLICE_GC` ← `0x48d62bc` (`file:///opt/firefox/libxul.so`) ← `Incremental GC` ← `0x48d58b8` (`file:///opt/firefox/libxul.so`) ← `0x3ae33f0` ← `0x3ae32c0` ← `0x3ae1854` ← `Task CCGCScheduler::EnsureGCRunner` ← `0x3ae06c0` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|       new |     +3 | 0.0% → <0.1% |     0 → 3 | `g` (`./node_modules/d3/dist/d3.min.js:2:231215`) ← `Fc.visit` (2:105681) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                             |
|       new |     +3 | 0.0% → <0.1% |     0 → 3 | `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`) ← `point` (2:131542) ← `Bf` (2:112700) ← `Yf` (2:112811) ← `MultiPolygon` (2:112532) ← `Uf` (2:111929) ← `Lf` (2:112904) ← `a` (2:244493) ← `hn/<` (2:18176) ← `each` (2:25558) ← `attr` (2:25709) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                               |
|       new |     +3 | 0.0% → <0.1% |     0 → 3 | `0x3739aa0` (`file:///opt/firefox/libxul.so`) ← `0x36c72ac` ← `0x36c192c` ← `0x36c0bc0` ← `(generated code)` ← `Document.createElementNS` ← `Ot/<` (`./node_modules/d3/dist/d3.min.js:2:16259`) ← `js::RunScript` ← `append/<` (`./node_modules/d3/dist/d3.min.js:2:26793`) ← `select` (2:22328) ← `append` (2:26726) ← `globalThis.buildAndRetainDom/<` (`./workload.mjs:185:13`) ← `join` (`./node_modules/d3/dist/d3.min.js:2:24162`) ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                      |
|       new |     +3 | 0.0% → <0.1% |     0 → 3 | `0x9e654` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3a0b6fc` (`file:///opt/firefox/libxul.so`) ← `0x3a0a2fc` ← `0x3a096dc` ← `0x3f8f6c4` ← `0x4ef68e4` ← `0x3f87d40` ← `0x39bffa0` ← `0x361ff18` ← `0x3718c54` ← `(generated code)` ← `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`) |
|   +100.0% |     +2 |        <0.1% |     2 → 4 | `0x9d208` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x440304c` (`file:///opt/firefox/libxul.so`) ← `0x4402c48` ← `0x4402c84` ← `0x440124c` ← `0x4400178` ← `0x41d6b58` ← `0x41d6da8` ← `0x52564bc` ← `0x400f2ec` ← `0x4b52dbc` ← `0x5984f1c` ← `0x3ae1854` ← `Task nsThreadSyncDispatch` ← `0x3ae046c` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|   +200.0% |     +2 |        <0.1% |     1 → 3 | `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x10a744` (`file:///opt/firefox/firefox-bin`) ← `0x3f8b8bc` (`file:///opt/firefox/libxul.so`) ← `0x3f8befc` ← `0x3f8de34` ← `js::GCRuntime::markUntilBudgetExhausted` ← `0x3f90224` (`file:///opt/firefox/libxul.so`) ← `Major GC` ← `0x47b775c` (`file:///opt/firefox/libxul.so`) ← `0x48d679c` ← `0x48d646c` ← `nsJSContext::GarbageCollectNow INTER_SLICE_GC` ← `0x48d62bc` (`file:///opt/firefox/libxul.so`) ← `Incremental GC` ← `0x48d58b8` (`file:///opt/firefox/libxul.so`) ← `0x3ae33f0` ← `0x3ae32c0` ← `0x3ae1854` ← `Task CCGCScheduler::EnsureGCRunner` ← `0x3ae06c0` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|   +200.0% |     +2 |        <0.1% |     1 → 3 | `h` (`./node_modules/d3/dist/d3.min.js:2:233933`) ← `Fc.visit` (2:105681) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                             |
|    +66.7% |     +2 |        <0.1% |     3 → 5 | `p` (`./node_modules/d3/dist/d3.min.js:2:77576`) ← `forEach` (`self-hosted:107:22`) ← `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                 |
|       new |     +2 | 0.0% → <0.1% |     0 → 2 | `0x35d82ac` (`file:///opt/firefox/libxul.so`) ← `0x35d8454` ← `0x35d9544` ← `0x3de9738` ← `CC (Free Snow White)` ← `0x3de9374` (`file:///opt/firefox/libxul.so`) ← `AsyncFreeSnowWhite::Run` ← `Incremental CC` ← `0x3b9e080` (`file:///opt/firefox/libxul.so`) ← `0x5984f1c` ← `0x3ae1854` ← `Task IdleRunnableWrapper for AsyncFreeSnowWhite` ← `0x3ae06c0` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

#### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

|  Change |  Delta |             % |        Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------: | -----: | ------------: | -------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -35.8% | -4,242 | 72.1% → 62.3% | 11,846 → 7,604 | `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3689b10` (`file:///opt/firefox/libxul.so`) ← `PollWrapper` ← `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`) ← `0x57004` ← `0x368479c` (`file:///opt/firefox/libxul.so`) ← `0x3687120` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |   -705 |   4.3% → 0.0% |        705 → 0 | `0x56b2750` (`file:///opt/firefox/libxul.so`) ← `0x3685c14` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |   -639 |   3.9% → 0.0% |        639 → 0 | `0x9e6d0` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x4a60994` (`file:///opt/firefox/libxul.so`) ← `0x3ae1854` ← `Task LazyPurge` ← `0x3ae046c` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -21.4% |   -399 | 11.4% → 12.0% |  1,868 → 1,469 | `0xe1c40` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3689b10` (`file:///opt/firefox/libxul.so`) ← `PollWrapper` ← `0x56ed0` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`) ← `0x57004` ← `0x368479c` (`file:///opt/firefox/libxul.so`) ← `0x3687120` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |   -184 |   1.1% → 0.0% |        184 → 0 | `0xe7f4c` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x9fb2c` (`file:///opt/firefox/firefox-bin`) ← `0x9f570` ← `0x4a60774` (`file:///opt/firefox/libxul.so`) ← `0x3ae1854` ← `Task LazyPurge` ← `0x3ae046c` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed |    -28 |   0.2% → 0.0% |         28 → 0 | `0x3a7f4` (`file:///opt/firefox/libmozsandbox.so`) ← `0x800` (`linux-vdso.so.1`) ← `PollWrapper` ← `XRE_InitChildProcess`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| removed |    -17 |   0.1% → 0.0% |         17 → 0 | `0xe7e4c` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3aea178` (`file:///opt/firefox/libxul.so`) ← `0x39fbce0` ← `0x4a08d24` ← `0x382bee0` ← `0x382a994` ← `(generated code)` ← `pretty` (`chrome://remote/content/shared/Format.sys.mjs:42:18`) ← `js::RunScript` ← `pprint` (`chrome://remote/content/shared/Format.sys.mjs:41:23`) ← `js::RunScript` ← `assert.integer` (`chrome://remote/content/shared/webdriver/Assert.sys.mjs:347:27`) ← `js::RunScript` ← `Message` (`chrome://remote/content/marionette/message.sys.mjs:19:14`) ← `0x35af834` (`file:///opt/firefox/libxul.so`) ← `0x35a2b9c` ← `Command` (`chrome://remote/content/marionette/message.sys.mjs:135:14`) ← `fromPacket` (187:20) ← `fromPacket` (49:20) ← `onPacket` (`chrome://remote/content/marionette/server.sys.mjs:243:11`) ← `_onJSONObjectReady/<` (`chrome://remote/content/marionette/transport.sys.mjs:489:38`) ← `js::RunScript` ← `0x38ca974` (`file:///opt/firefox/libxul.so`) ← `0x38c9460` ← `XPCWrappedJS method call` ← `0x5996df8` (`file:///opt/firefox/libxul.so`) ← `0x53fd768` ← `0x5984f1c` ← `0x3ae1854` ← `Task _onJSONObjectReady/<[transport.sys.mjs]:JS` ← `0x3ae046c` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -26.8% |    -15 |          0.3% |        56 → 41 | `h` (`./node_modules/d3/dist/d3.min.js:2:233933`) ← `Fc.visit` (2:105681) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)          |
|  -32.5% |    -13 |          0.2% |        40 → 27 | `g` (`./node_modules/d3/dist/d3.min.js:2:231215`) ← `Fc.visit` (2:105681) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)          |
|  -15.7% |     -8 |   0.3% → 0.4% |        51 → 43 | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                           |
|  -66.7% |     -8 |  0.1% → <0.1% |         12 → 4 | `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`) ← `p` (2:1697) ← `d/<` (2:1144) ← `h` (2:223199) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                              |
|  -58.3% |     -7 |  0.1% → <0.1% |         12 → 5 | `(generated code)` ← `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)      |
| removed |     -6 |  <0.1% → 0.0% |          6 → 0 | `0x389fcb4` (`file:///opt/firefox/libxul.so`) ← `0x3f49580` ← `(generated code)` ← `Element.setAttribute` ← `sn/<` (`./node_modules/d3/dist/d3.min.js:2:18042`) ← `each` (2:25558) ← `attr` (2:25709) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                            |
| removed |     -6 |  <0.1% → 0.0% |          6 → 0 | `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x10a744` (`file:///opt/firefox/firefox-bin`) ← `0x3f8b8bc` (`file:///opt/firefox/libxul.so`) ← `0x3f8a1c4` ← `0x40692dc` ← `0x4067c10` ← `0x3f8e1d8` ← `js::GCRuntime::sweepPhase` ← `0x3f90350` (`file:///opt/firefox/libxul.so`) ← `Major GC` ← `0x47b775c` (`file:///opt/firefox/libxul.so`) ← `0x48d679c` ← `0x48d646c` ← `nsJSContext::GarbageCollectNow INTER_SLICE_GC` ← `0x48d62bc` (`file:///opt/firefox/libxul.so`) ← `Incremental GC` ← `0x48d58b8` (`file:///opt/firefox/libxul.so`) ← `0x3ae33f0` ← `0x3ae32c0` ← `0x3ae1854` ← `Task CCGCScheduler::EnsureGCRunner` ← `0x3ae06c0` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |     -5 |  <0.1% → 0.0% |          5 → 0 | `0x3327258` (`file:///opt/firefox/libxul.so`) ← `0x3326610` ← `0x4068780` ← `0x3f8db80` ← `0x3f8da50` ← `0x3f8bea0` ← `0x3f8de34` ← `js::GCRuntime::markUntilBudgetExhausted` ← `0x3f90224` (`file:///opt/firefox/libxul.so`) ← `Major GC` ← `0x47b775c` (`file:///opt/firefox/libxul.so`) ← `0x48d679c` ← `0x48d646c` ← `nsJSContext::GarbageCollectNow INTER_SLICE_GC` ← `0x48d62bc` (`file:///opt/firefox/libxul.so`) ← `Incremental GC` ← `0x48d58b8` (`file:///opt/firefox/libxul.so`) ← `0x3ae33f0` ← `0x3ae32c0` ← `0x3ae1854` ← `Task CCGCScheduler::EnsureGCRunner` ← `0x3ae06c0` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  -50.0% |     -5 |  0.1% → <0.1% |         10 → 5 | `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`) |
|  -62.5% |     -5 |         <0.1% |          8 → 3 | `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`) ← `g` (2:1758) ← `d/<` (2:1144) ← `h` (2:223199) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `0x35a9f6c` (`file:///opt/firefox/libxul.so`) ← `0x410d548` ← `(anonymous)` (`./ line 4 > injectedScript`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x410e0d0` ← `0x440a180` ← `JSExecutionContext` ← `EvaluateScript` ← `0x3b987e4` (`file:///opt/firefox/libxul.so`) ← `0x36bccbc` ← `0x3574d04` ← `0x35766c4` ← `0x3f30040` ← `Element.append` ← `0x3f49580` (`file:///opt/firefox/libxul.so`) ← `0x35a35d0` ← `0x3bb2b58` ← `0x3baf7a4` ← `0x35b3308` ← `0x359a690` ← `0x35af690` ← `0x35a2b9c` ← `(anonymous)` (`./:1:10`) ← `js::RunScript` ← `0x359f9bc` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x410d548` ← `(anonymous)` (`./`) ← `js::RunScript` ← `0x410e398` (`file:///opt/firefox/libxul.so`) ← `0x3d57c58` ← `0x4a04b28` ← `XPConnect sandbox evaluation` ← `0x4a0481c` (`file:///opt/firefox/libxul.so`) ← `0x38cfc50` ← `0x38d01e8` ← `nsIXPCComponents_Utils.evalInSandbox` ← `0x38cf820` (`file:///opt/firefox/libxul.so`) ← `0x359acb0` ← `0x35af690` ← `0x35a2b9c` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `0x3b7c620` (`file:///opt/firefox/libxul.so`) ← `0x3b7dd44` ← `0x42b0c9c` ← `0x35af648` ← `0x35a2b9c` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `0x35a0cfc` (`file:///opt/firefox/libxul.so`) ← `0x39e4fec` ← `0x39e4770` ← `JSActor receive message` ← `0x3fe566c` (`file:///opt/firefox/libxul.so`) ← `JSActor message handler` ← `0x78f8de4` (`file:///opt/firefox/libxul.so`) ← `PWindowGlobal::Msg_RawMessage` ← `0x49156c0` (`file:///opt/firefox/libxul.so`) ← `0x4551000` ← `0x5984f1c` ← `0x3ae1854` ← `Task PWindowGlobal::Msg_RawMessage` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                              |
| removed |     -5 |  <0.1% → 0.0% |          5 → 0 | `0xe7c24` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x10a744` (`file:///opt/firefox/firefox-bin`) ← `0x3f8b8bc` (`file:///opt/firefox/libxul.so`) ← `0x3f8c9f8` ← `0x40692dc` ← `0x4067c10` ← `0x3f8e1d8` ← `js::GCRuntime::sweepPhase` ← `0x3f90350` (`file:///opt/firefox/libxul.so`) ← `Major GC` ← `0x47b775c` (`file:///opt/firefox/libxul.so`) ← `0x48d679c` ← `0x48d646c` ← `nsJSContext::GarbageCollectNow INTER_SLICE_GC` ← `0x48d62bc` (`file:///opt/firefox/libxul.so`) ← `Incremental GC` ← `0x48d58b8` (`file:///opt/firefox/libxul.so`) ← `0x3ae33f0` ← `0x3ae32c0` ← `0x3ae1854` ← `Task CCGCScheduler::EnsureGCRunner` ← `0x3ae06c0` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |     -4 |  <0.1% → 0.0% |          4 → 0 | `0x406819c` (`file:///opt/firefox/libxul.so`) ← `0x40692dc` ← `0x4069038` ← `0x40692dc` ← `0x4067c10` ← `0x3f8e1d8` ← `js::GCRuntime::sweepPhase` ← `0x3f90350` (`file:///opt/firefox/libxul.so`) ← `Major GC` ← `0x47b775c` (`file:///opt/firefox/libxul.so`) ← `0x48d679c` ← `0x48d646c` ← `nsJSContext::GarbageCollectNow INTER_SLICE_GC` ← `0x48d62bc` (`file:///opt/firefox/libxul.so`) ← `Incremental GC` ← `0x48d58b8` (`file:///opt/firefox/libxul.so`) ← `0x3ae33f0` ← `0x3ae32c0` ← `0x3ae1854` ← `Task CCGCScheduler::EnsureGCRunner` ← `0x3ae06c0` (`file:///opt/firefox/libxul.so`) ← `0x368623c` ← `0x36856a8` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4e126d8` ← `0x51fb6c4` ← `0x4deb944` ← `XREMain::XRE_main` ← `0x51f92cc` (`file:///opt/firefox/libxul.so`) ← `0xb36a0` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |     -4 |  <0.1% → 0.0% |          4 → 0 | `0xe7c28` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x3dc18` (`file:///opt/firefox/firefox-bin`) ← `0x5621e68` (`file:///opt/firefox/libxul.so`) ← `0x5799b60` ← `0x57993ec` ← `AddMarkerToBuffer` ← `0x5798f94` (`file:///opt/firefox/libxul.so`) ← `profiler_add_marker` ← `0x3683194` (`file:///opt/firefox/libxul.so`) ← `0x3aec378` ← `0x3ae9290` ← `0x50a4558` ← `0x869d9b4` ← `0x869ed78` ← `0x48afb30` ← `0x48afc0c` ← `0x803c00c` ← `0x5984f1c` ← `0x3ae1854` ← `Task TriggerPollJSSamplingOnMainThread` ← `0x3adfe30` (`file:///opt/firefox/libxul.so`) ← `0x3adfdc4` ← `0x368623c` ← `0x368574c` ← `0x48b1654` ← `0x48ad430` ← `0x48ad2bc` ← `0x4479404` ← `0x48b1654` ← `0x4ca27c4` ← `XRE_InitChildProcess` ← `0xb356c` (`file:///opt/firefox/firefox-bin`) ← `0x27744` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0xbe998` (`file:///opt/firefox/firefox-bin`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
