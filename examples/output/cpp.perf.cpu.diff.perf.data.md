# CPU profile diff

Spent 501.5ms → 539.5ms (+38.04ms, +7.6%) over 501 → 539 samples (1.0ms per sample) in a 500.5ms → 538.6ms recording (1.00 cores busy on average).

| Category |  Change |    Delta |             % |              Time |   Samples |
| -------- | ------: | -------: | ------------: | ----------------: | --------: |
| Ours     |  +10.4% | +42.04ms | 80.8% → 82.9% | 405.4ms → 447.4ms | 405 → 447 |
| Native   |   -3.2% |  -3.00ms | 19.0% → 17.1% |   95.1ms → 92.1ms |   95 → 92 |
| Kernel   | removed |  -1.00ms |   0.2% → 0.0% |       1.0ms → 0ms |     1 → 0 |

Paths starting with `./` or `../` are relative to `/tmp/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── … 501.5ms → 539.5ms (100.0%) 0x27744 at /usr/lib/aarch64-linux-gnu/libc.so.6
    ├── 407.4ms → 446.4ms (81.2% → 82.7%) 0x1ab4 at ./binary
    │   ├── 0ms → 367.4ms (0.0% → 68.1%) 0x13b80
    │   │   ├── 0ms → 238.2ms (0.0% → 44.2%) 0x1364c
    │   │   │   └── 0ms → 236.2ms (0.0% → 43.8%) 70 more callees, led by (0.0% → 8.7%) 0x115dc
    │   │   ├── 0ms → 65.1ms (0.0% → 12.1%) 0x13620
    │   │   │   ├── 0ms → 14.0ms (0.0% → 2.6%) 0x46f0
    │   │   │   └── 0ms → 51.1ms (0.0% → 9.5%) 13 more callees, led by (0.0% → 2.4%) 0x487c
    │   │   ├── 0ms → 18.0ms (0.0% → 3.3%) 0x1388c
    │   │   │   ├── 0ms → 7.0ms (0.0% → 1.3%, self 0.0% → 2.4% globally) 0x4ee4
    │   │   │   └── 0ms → 11.0ms (0.0% → 2.0%) 8 more callees, led by (0.0% → 0.7%) 0x4f24
    │   │   └── 0ms → 46.0ms (0.0% → 8.5%) 18 more callees, led by (0.0% → 1.3%) 0x13644
    │   ├── 340.3ms → 0ms (67.9% → 0.0%) 0x12150
    │   │   ├── 318.3ms → 0ms (63.5% → 0.0%) 0x11cd0
    │   │   │   ├── 225.2ms → 0ms (44.9% → 0.0%) 0x11b44
    │   │   │   │   ├── 86.1ms → 0ms (17.2% → 0.0%) 0x112e0
    │   │   │   │   │   └── 86.1ms → 0ms (17.2% → 0.0%) 11 more callees, led by (9.4% → 0.0%) 0x10f78
    │   │   │   │   ├── 9.0ms → 0ms (1.8% → 0.0%) 0xc86c
    │   │   │   │   │   ├── 4.0ms → 0ms (0.8% → 0.0%, self 1.6% → 0.0% globally) 0x75f4
    │   │   │   │   │   └── 3.0ms → 0ms (0.6% → 0.0%) 0x7624
    │   │   │   │   └── 130.1ms → 0ms (25.9% → 0.0%) 62 more callees, led by (2.0% → 0.0%) 0xc9c4
    │   │   │   ├── 66.1ms → 0ms (13.2% → 0.0%) 0x11b08
    │   │   │   │   ├── 12.0ms → 0ms (2.4% → 0.0%) 0x4c30
    │   │   │   │   └── 53.1ms → 0ms (10.6% → 0.0%) 16 more callees, led by (1.6% → 0.0%) 0x4dbc
    │   │   │   └── 27.0ms → 0ms (5.4% → 0.0%) 11 more callees, led by (1.0% → 0.0%) 0x11a44
    │   │   ├── 8.0ms → 0ms (1.6% → 0.0%) 0x11ec0
    │   │   │   ├── 5.0ms → 0ms (1.0% → 0.0%, self 1.6% → 0.0% globally) 0x5424
    │   │   │   └── 1.0ms → 0ms (0.2% → 0.0%) 0x10260
    │   │   └── 14.0ms → 0ms (2.8% → 0.0%) 7 more callees, led by (0.8% → 0.0%) 0x11eb8
    │   ├── 0ms → 28.0ms (0.0% → 5.2%) 0x13b70
    │   │   ├── 0ms → 14.0ms (0.0% → 2.6%, self 0.0% → 4.6% globally) 0x4f24
    │   │   └── 0ms → 14.0ms (0.0% → 2.6%) 7 more callees, led by (0.0% → 0.7%) 0x4e78
    │   ├── 17.0ms → 0ms (3.4% → 0.0%) 0x12140
    │   │   ├── 4.0ms → 0ms (0.8% → 0.0%, self 2.0% → 0.0% globally) 0x5464
    │   │   └── 12.0ms → 0ms (2.4% → 0.0%) 6 more callees, led by (0.8% → 0.0%) 0x53e4
    │   ├── 7.0ms → 0ms (1.4% → 0.0%) 0x120b0
    │   └── 43.0ms → 51.1ms (8.6% → 9.5%) 15 more callees, led by (5.8% → 0.0%) 0x12108
    ├── 57.1ms → 70.1ms (11.4% → 13.0%) 0x1a6c at ./binary
    │   └── 57.1ms → 70.1ms (11.4% → 13.0%) 14 more callees, led by (0.0% → 6.7%) 0x13b80
    └── 37.0ms → 23.0ms (7.4% → 4.3%) 11 more callees, led by (2.8% → 1.1%) 0x1b18 at ./binary
```

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |    Delta |           % |            Time | Samples | Function  | Location                               |
| -----: | -------: | ----------: | --------------: | ------: | --------- | -------------------------------------- |
|    new | +25.03ms | 0.0% → 4.6% |    0ms → 25.0ms |  0 → 25 | `0x4f24`  | `./binary`                             |
|    new | +14.01ms | 0.0% → 2.6% |    0ms → 14.0ms |  0 → 14 | `0x46f0`  | `./binary`                             |
|    new | +13.01ms | 0.0% → 2.4% |    0ms → 13.0ms |  0 → 13 | `0x4ee4`  | `./binary`                             |
|    new |  +8.01ms | 0.0% → 1.5% |     0ms → 8.0ms |   0 → 8 | `0x4e78`  | `./binary`                             |
|    new |  +7.01ms | 0.0% → 1.3% |     0ms → 7.0ms |   0 → 7 | `0x12954` | `./binary`                             |
|    new |  +7.01ms | 0.0% → 1.3% |     0ms → 7.0ms |   0 → 7 | `0x12bbc` | `./binary`                             |
|    new |  +7.01ms | 0.0% → 1.3% |     0ms → 7.0ms |   0 → 7 | `0x13644` | `./binary`                             |
|    new |  +7.01ms | 0.0% → 1.3% |     0ms → 7.0ms |   0 → 7 | `0x4750`  | `./binary`                             |
|    new |  +7.01ms | 0.0% → 1.3% |     0ms → 7.0ms |   0 → 7 | `0x4cf0`  | `./binary`                             |
|    new |  +7.01ms | 0.0% → 1.3% |     0ms → 7.0ms |   0 → 7 | `0x4300`  | `./binary`                             |
|    new |  +6.01ms | 0.0% → 1.1% |     0ms → 6.0ms |   0 → 6 | `0x12b30` | `./binary`                             |
| +45.5% |  +5.01ms | 2.2% → 3.0% | 11.0ms → 16.0ms | 11 → 16 | `0x9d100` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|    new |  +5.01ms | 0.0% → 0.9% |     0ms → 5.0ms |   0 → 5 | `0x134a8` | `./binary`                             |
|    new |  +5.01ms | 0.0% → 0.9% |     0ms → 5.0ms |   0 → 5 | `0x13490` | `./binary`                             |
|    new |  +5.01ms | 0.0% → 0.9% |     0ms → 5.0ms |   0 → 5 | `0xb50c`  | `./binary`                             |
|    new |  +5.01ms | 0.0% → 0.9% |     0ms → 5.0ms |   0 → 5 | `0x13a8c` | `./binary`                             |
|    new |  +5.01ms | 0.0% → 0.9% |     0ms → 5.0ms |   0 → 5 | `0x4cf8`  | `./binary`                             |
|    new |  +5.01ms | 0.0% → 0.9% |     0ms → 5.0ms |   0 → 5 | `0x12990` | `./binary`                             |
|    new |  +5.01ms | 0.0% → 0.9% |     0ms → 5.0ms |   0 → 5 | `0x13734` | `./binary`                             |
|    new |  +5.01ms | 0.0% → 0.9% |     0ms → 5.0ms |   0 → 5 | `0x4f00`  | `./binary`                             |

##### Ours

| Change |    Delta |           % |         Time | Samples | Function  | Location   |
| -----: | -------: | ----------: | -----------: | ------: | --------- | ---------- |
|    new | +25.03ms | 0.0% → 4.6% | 0ms → 25.0ms |  0 → 25 | `0x4f24`  | `./binary` |
|    new | +14.01ms | 0.0% → 2.6% | 0ms → 14.0ms |  0 → 14 | `0x46f0`  | `./binary` |
|    new | +13.01ms | 0.0% → 2.4% | 0ms → 13.0ms |  0 → 13 | `0x4ee4`  | `./binary` |
|    new |  +8.01ms | 0.0% → 1.5% |  0ms → 8.0ms |   0 → 8 | `0x4e78`  | `./binary` |
|    new |  +7.01ms | 0.0% → 1.3% |  0ms → 7.0ms |   0 → 7 | `0x12954` | `./binary` |
|    new |  +7.01ms | 0.0% → 1.3% |  0ms → 7.0ms |   0 → 7 | `0x12bbc` | `./binary` |
|    new |  +7.01ms | 0.0% → 1.3% |  0ms → 7.0ms |   0 → 7 | `0x13644` | `./binary` |
|    new |  +7.01ms | 0.0% → 1.3% |  0ms → 7.0ms |   0 → 7 | `0x4750`  | `./binary` |
|    new |  +7.01ms | 0.0% → 1.3% |  0ms → 7.0ms |   0 → 7 | `0x4cf0`  | `./binary` |
|    new |  +7.01ms | 0.0% → 1.3% |  0ms → 7.0ms |   0 → 7 | `0x4300`  | `./binary` |
|    new |  +6.01ms | 0.0% → 1.1% |  0ms → 6.0ms |   0 → 6 | `0x12b30` | `./binary` |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0x134a8` | `./binary` |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0x13490` | `./binary` |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0xb50c`  | `./binary` |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0x13a8c` | `./binary` |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0x4cf8`  | `./binary` |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0x12990` | `./binary` |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0x13734` | `./binary` |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0x4f00`  | `./binary` |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0x7904`  | `./binary` |

##### Native

|  Change |   Delta |           % |            Time | Samples | Function   | Location                                         |
| ------: | ------: | ----------: | --------------: | ------: | ---------- | ------------------------------------------------ |
|  +45.5% | +5.01ms | 2.2% → 3.0% | 11.0ms → 16.0ms | 11 → 16 | `0x9d100`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|     new | +4.00ms | 0.0% → 0.7% |     0ms → 4.0ms |   0 → 4 | `0x137f3c` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
|     new | +3.00ms | 0.0% → 0.6% |     0ms → 3.0ms |   0 → 3 | `0x137f94` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
|  +22.2% | +2.00ms | 1.8% → 2.0% |  9.0ms → 11.0ms |  9 → 11 | `0x137f80` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
|     new | +2.00ms | 0.0% → 0.4% |     0ms → 2.0ms |   0 → 2 | `0x92a58`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|     new | +2.00ms | 0.0% → 0.4% |     0ms → 2.0ms |   0 → 2 | `0x9d11c`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|     new | +2.00ms | 0.0% → 0.4% |     0ms → 2.0ms |   0 → 2 | `0x9d1b0`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|  +16.7% | +1.00ms | 1.2% → 1.3% |   6.0ms → 7.0ms |   6 → 7 | `0xa0cb0`  | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| +100.0% | +1.00ms | 0.2% → 0.4% |   1.0ms → 2.0ms |   1 → 2 | `0xa2c9c`  | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
|     new | +1.00ms | 0.0% → 0.2% |     0ms → 1.0ms |   0 → 1 | `0x9d114`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|     new | +1.00ms | 0.0% → 0.2% |     0ms → 1.0ms |   0 → 1 | `0x9e6f8`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|     new | +1.00ms | 0.0% → 0.2% |     0ms → 1.0ms |   0 → 1 | `0x92aa4`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |

#### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |           % |          Time | Samples | Function  | Location                               |
| ------: | -------: | ----------: | ------------: | ------: | --------- | -------------------------------------- |
| removed | -12.01ms | 2.4% → 0.0% |  12.0ms → 0ms |  12 → 0 | `0x4c30`  | `./binary`                             |
| removed | -10.01ms | 2.0% → 0.0% |  10.0ms → 0ms |  10 → 0 | `0x5464`  | `./binary`                             |
| removed |  -8.01ms | 1.6% → 0.0% |   8.0ms → 0ms |   8 → 0 | `0x120b0` | `./binary`                             |
| removed |  -8.01ms | 1.6% → 0.0% |   8.0ms → 0ms |   8 → 0 | `0x5424`  | `./binary`                             |
| removed |  -8.01ms | 1.6% → 0.0% |   8.0ms → 0ms |   8 → 0 | `0x75f4`  | `./binary`                             |
| removed |  -7.01ms | 1.4% → 0.0% |   7.0ms → 0ms |   7 → 0 | `0xe5a4`  | `./binary`                             |
| removed |  -6.01ms | 1.2% → 0.0% |   6.0ms → 0ms |   6 → 0 | `0x4c20`  | `./binary`                             |
| removed |  -6.01ms | 1.2% → 0.0% |   6.0ms → 0ms |   6 → 0 | `0x12128` | `./binary`                             |
| removed |  -6.01ms | 1.2% → 0.0% |   6.0ms → 0ms |   6 → 0 | `0x11268` | `./binary`                             |
| removed |  -6.01ms | 1.2% → 0.0% |   6.0ms → 0ms |   6 → 0 | `0xe134`  | `./binary`                             |
| removed |  -6.01ms | 1.2% → 0.0% |   6.0ms → 0ms |   6 → 0 | `0x5230`  | `./binary`                             |
| removed |  -5.01ms | 1.0% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x11a44` | `./binary`                             |
| removed |  -5.01ms | 1.0% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x4840`  | `./binary`                             |
| removed |  -5.01ms | 1.0% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x11eb8` | `./binary`                             |
| removed |  -5.01ms | 1.0% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x112a0` | `./binary`                             |
| removed |  -5.01ms | 1.0% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x4c90`  | `./binary`                             |
|  -62.5% |  -5.01ms | 1.6% → 0.6% | 8.0ms → 3.0ms |   8 → 3 | `0x8faf4` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| removed |  -4.00ms | 0.8% → 0.0% |   4.0ms → 0ms |   4 → 0 | `0xe5d0`  | `./binary`                             |
| removed |  -4.00ms | 0.8% → 0.0% |   4.0ms → 0ms |   4 → 0 | `0x4b78`  | `./binary`                             |
| removed |  -4.00ms | 0.8% → 0.0% |   4.0ms → 0ms |   4 → 0 | `0x11b00` | `./binary`                             |

##### Ours

|  Change |    Delta |           % |         Time | Samples | Function  | Location   |
| ------: | -------: | ----------: | -----------: | ------: | --------- | ---------- |
| removed | -12.01ms | 2.4% → 0.0% | 12.0ms → 0ms |  12 → 0 | `0x4c30`  | `./binary` |
| removed | -10.01ms | 2.0% → 0.0% | 10.0ms → 0ms |  10 → 0 | `0x5464`  | `./binary` |
| removed |  -8.01ms | 1.6% → 0.0% |  8.0ms → 0ms |   8 → 0 | `0x120b0` | `./binary` |
| removed |  -8.01ms | 1.6% → 0.0% |  8.0ms → 0ms |   8 → 0 | `0x5424`  | `./binary` |
| removed |  -8.01ms | 1.6% → 0.0% |  8.0ms → 0ms |   8 → 0 | `0x75f4`  | `./binary` |
| removed |  -7.01ms | 1.4% → 0.0% |  7.0ms → 0ms |   7 → 0 | `0xe5a4`  | `./binary` |
| removed |  -6.01ms | 1.2% → 0.0% |  6.0ms → 0ms |   6 → 0 | `0x4c20`  | `./binary` |
| removed |  -6.01ms | 1.2% → 0.0% |  6.0ms → 0ms |   6 → 0 | `0x12128` | `./binary` |
| removed |  -6.01ms | 1.2% → 0.0% |  6.0ms → 0ms |   6 → 0 | `0x11268` | `./binary` |
| removed |  -6.01ms | 1.2% → 0.0% |  6.0ms → 0ms |   6 → 0 | `0xe134`  | `./binary` |
| removed |  -6.01ms | 1.2% → 0.0% |  6.0ms → 0ms |   6 → 0 | `0x5230`  | `./binary` |
| removed |  -5.01ms | 1.0% → 0.0% |  5.0ms → 0ms |   5 → 0 | `0x11a44` | `./binary` |
| removed |  -5.01ms | 1.0% → 0.0% |  5.0ms → 0ms |   5 → 0 | `0x4840`  | `./binary` |
| removed |  -5.01ms | 1.0% → 0.0% |  5.0ms → 0ms |   5 → 0 | `0x11eb8` | `./binary` |
| removed |  -5.01ms | 1.0% → 0.0% |  5.0ms → 0ms |   5 → 0 | `0x112a0` | `./binary` |
| removed |  -5.01ms | 1.0% → 0.0% |  5.0ms → 0ms |   5 → 0 | `0x4c90`  | `./binary` |
| removed |  -4.00ms | 0.8% → 0.0% |  4.0ms → 0ms |   4 → 0 | `0xe5d0`  | `./binary` |
| removed |  -4.00ms | 0.8% → 0.0% |  4.0ms → 0ms |   4 → 0 | `0x4b78`  | `./binary` |
| removed |  -4.00ms | 0.8% → 0.0% |  4.0ms → 0ms |   4 → 0 | `0x11b00` | `./binary` |
| removed |  -4.00ms | 0.8% → 0.0% |  4.0ms → 0ms |   4 → 0 | `0x4da0`  | `./binary` |

##### Native

|  Change |   Delta |           % |            Time | Samples | Function   | Location                                         |
| ------: | ------: | ----------: | --------------: | ------: | ---------- | ------------------------------------------------ |
|  -62.5% | -5.01ms | 1.6% → 0.6% |   8.0ms → 3.0ms |   8 → 3 | `0x8faf4`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|  -21.4% | -3.00ms | 2.8% → 2.0% | 14.0ms → 11.0ms | 14 → 11 | `0x9e6c0`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
| removed | -3.00ms | 0.6% → 0.0% |     3.0ms → 0ms |   3 → 0 | `0x92274`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
| removed | -2.00ms | 0.4% → 0.0% |     2.0ms → 0ms |   2 → 0 | `0x923f0`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|  -66.7% | -2.00ms | 0.6% → 0.2% |   3.0ms → 1.0ms |   3 → 1 | `0x137f84` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| removed | -2.00ms | 0.4% → 0.0% |     2.0ms → 0ms |   2 → 0 | `0x9d234`  | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| removed | -2.00ms | 0.4% → 0.0% |     2.0ms → 0ms |   2 → 0 | `0x92aa0`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|  -11.1% | -1.00ms | 1.8% → 1.5% |   9.0ms → 8.0ms |   9 → 8 | `0x137f20` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
|  -25.0% | -1.00ms | 0.8% → 0.6% |   4.0ms → 3.0ms |   4 → 3 | `0x929e0`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
| removed | -1.00ms | 0.2% → 0.0% |     1.0ms → 0ms |   1 → 0 | `0xa2cac`  | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| removed | -1.00ms | 0.2% → 0.0% |     1.0ms → 0ms |   1 → 0 | `0x9d190`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
| removed | -1.00ms | 0.2% → 0.0% |     1.0ms → 0ms |   1 → 0 | `0x9d138`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|  -50.0% | -1.00ms | 0.4% → 0.2% |   2.0ms → 1.0ms |   2 → 1 | `0x929c4`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
| removed | -1.00ms | 0.2% → 0.0% |     1.0ms → 0ms |   1 → 0 | `0x9d150`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|  -50.0% | -1.00ms | 0.4% → 0.2% |   2.0ms → 1.0ms |   2 → 1 | `0x9e6e8`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
| removed | -1.00ms | 0.2% → 0.0% |     1.0ms → 0ms |   1 → 0 | `0x8fb44`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |

#### Callers

Callers with the largest change in contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `0x4f24` (`./binary`)

| Change |    Delta |            % |         Time | Samples | Caller    | Location   |
| -----: | -------: | -----------: | -----------: | ------: | --------- | ---------- |
|    new | +18.02ms | 0.0% → 72.0% | 0ms → 18.0ms |  0 → 18 | `0x13b70` | `./binary` |
|    new |  +5.01ms | 0.0% → 20.0% |  0ms → 5.0ms |   0 → 5 | `0x1388c` | `./binary` |
|    new |  +2.00ms |  0.0% → 8.0% |  0ms → 2.0ms |   0 → 2 | `0x13b2c` | `./binary` |

##### `0x46f0` (`./binary`)

| Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| -----: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
|    new | +14.01ms | 0.0% → 100.0% | 0ms → 14.0ms |  0 → 14 | `0x13620` | `./binary` |

##### `0x4ee4` (`./binary`)

| Change |    Delta |            % |         Time | Samples | Caller    | Location   |
| -----: | -------: | -----------: | -----------: | ------: | --------- | ---------- |
|    new | +11.01ms | 0.0% → 84.6% | 0ms → 11.0ms |  0 → 11 | `0x1388c` | `./binary` |
|    new |  +2.00ms | 0.0% → 15.4% |  0ms → 2.0ms |   0 → 2 | `0x13b70` | `./binary` |

##### `0x4e78` (`./binary`)

| Change |   Delta |            % |        Time | Samples | Caller    | Location   |
| -----: | ------: | -----------: | ----------: | ------: | --------- | ---------- |
|    new | +5.01ms | 0.0% → 62.5% | 0ms → 5.0ms |   0 → 5 | `0x13b70` | `./binary` |
|    new | +2.00ms | 0.0% → 25.0% | 0ms → 2.0ms |   0 → 2 | `0xe2d4`  | `./binary` |
|    new | +1.00ms | 0.0% → 12.5% | 0ms → 1.0ms |   0 → 1 | `0x13b2c` | `./binary` |

##### `0x12954` (`./binary`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +7.01ms | 0.0% → 100.0% | 0ms → 7.0ms |   0 → 7 | `0x1364c` | `./binary` |

##### `0x12bbc` (`./binary`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +7.01ms | 0.0% → 100.0% | 0ms → 7.0ms |   0 → 7 | `0x1364c` | `./binary` |

##### `0x13644` (`./binary`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +7.01ms | 0.0% → 100.0% | 0ms → 7.0ms |   0 → 7 | `0x13b80` | `./binary` |

##### `0x4750` (`./binary`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +7.01ms | 0.0% → 100.0% | 0ms → 7.0ms |   0 → 7 | `0x13620` | `./binary` |

##### `0x4cf0` (`./binary`)

| Change |   Delta |             % |        Time | Samples | Caller   | Location   |
| -----: | ------: | ------------: | ----------: | ------: | -------- | ---------- |
|    new | +7.01ms | 0.0% → 100.0% | 0ms → 7.0ms |   0 → 7 | `0xa9a8` | `./binary` |

##### `0x4300` (`./binary`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +7.01ms | 0.0% → 100.0% | 0ms → 7.0ms |   0 → 7 | `0x13620` | `./binary` |

##### `0x12b30` (`./binary`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +6.01ms | 0.0% → 100.0% | 0ms → 6.0ms |   0 → 6 | `0x1364c` | `./binary` |

##### `0x9d100` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| ------: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
|     new | +16.02ms | 0.0% → 100.0% | 0ms → 16.0ms |  0 → 16 | `0x13b38` | `./binary` |
| removed | -11.01ms | 100.0% → 0.0% | 11.0ms → 0ms |  11 → 0 | `0x12108` | `./binary` |

##### `0x134a8` (`./binary`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +5.01ms | 0.0% → 100.0% | 0ms → 5.0ms |   0 → 5 | `0x13b80` | `./binary` |

##### `0x13490` (`./binary`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +5.01ms | 0.0% → 100.0% | 0ms → 5.0ms |   0 → 5 | `0x13b80` | `./binary` |

##### `0xb50c` (`./binary`)

| Change |   Delta |            % |        Time | Samples | Caller    | Location   |
| -----: | ------: | -----------: | ----------: | ------: | --------- | ---------- |
|    new | +3.00ms | 0.0% → 60.0% | 0ms → 3.0ms |   0 → 3 | `0x12c30` | `./binary` |
|    new | +2.00ms | 0.0% → 40.0% | 0ms → 2.0ms |   0 → 2 | `0x129c4` | `./binary` |

##### `0x13a8c` (`./binary`)

| Change |   Delta |            % |        Time | Samples | Caller   | Location   |
| -----: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
|    new | +3.00ms | 0.0% → 60.0% | 0ms → 3.0ms |   0 → 3 | `0x1ab4` | `./binary` |
|    new | +2.00ms | 0.0% → 40.0% | 0ms → 2.0ms |   0 → 2 | `0x1a6c` | `./binary` |

##### `0x4cf8` (`./binary`)

| Change |   Delta |             % |        Time | Samples | Caller   | Location   |
| -----: | ------: | ------------: | ----------: | ------: | -------- | ---------- |
|    new | +5.01ms | 0.0% → 100.0% | 0ms → 5.0ms |   0 → 5 | `0xa9a8` | `./binary` |

##### `0x12990` (`./binary`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +5.01ms | 0.0% → 100.0% | 0ms → 5.0ms |   0 → 5 | `0x1364c` | `./binary` |

##### `0x13734` (`./binary`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +5.01ms | 0.0% → 100.0% | 0ms → 5.0ms |   0 → 5 | `0x13b80` | `./binary` |

##### `0x4f00` (`./binary`)

| Change |   Delta |            % |        Time | Samples | Caller    | Location   |
| -----: | ------: | -----------: | ----------: | ------: | --------- | ---------- |
|    new | +2.00ms | 0.0% → 40.0% | 0ms → 2.0ms |   0 → 2 | `0x13b70` | `./binary` |
|    new | +1.00ms | 0.0% → 20.0% | 0ms → 1.0ms |   0 → 1 | `0xe0b0`  | `./binary` |
|    new | +1.00ms | 0.0% → 20.0% | 0ms → 1.0ms |   0 → 1 | `0x1388c` | `./binary` |
|    new | +1.00ms | 0.0% → 20.0% | 0ms → 1.0ms |   0 → 1 | `0xe2d4`  | `./binary` |

##### `0x7904` (`./binary`)

| Change |   Delta |            % |        Time | Samples | Caller    | Location   |
| -----: | ------: | -----------: | ----------: | ------: | --------- | ---------- |
|    new | +4.00ms | 0.0% → 80.0% | 0ms → 4.0ms |   0 → 4 | `0x12c64` | `./binary` |
|    new | +1.00ms | 0.0% → 20.0% | 0ms → 1.0ms |   0 → 1 | `0xdc58`  | `./binary` |

##### `0x137f3c` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +4.00ms | 0.0% → 100.0% | 0ms → 4.0ms |   0 → 4 | `0x13b38` | `./binary` |

##### `0x137f94` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +3.00ms | 0.0% → 100.0% | 0ms → 3.0ms |   0 → 3 | `0x115dc` | `./binary` |

##### `0x137f80` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| ------: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
|     new | +11.01ms | 0.0% → 100.0% | 0ms → 11.0ms |  0 → 11 | `0x115dc` | `./binary` |
| removed |  -9.01ms | 100.0% → 0.0% |  9.0ms → 0ms |   9 → 0 | `0x10f78` | `./binary` |

##### `0x92a58` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |            % |        Time | Samples | Caller   | Location   |
| -----: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `0x1b18` | `./binary` |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `0x1ad0` | `./binary` |

##### `0x9d11c` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |            % |        Time | Samples | Caller    | Location   |
| -----: | ------: | -----------: | ----------: | ------: | --------- | ---------- |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `0x1364c` | `./binary` |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `0x13b38` | `./binary` |

##### `0x9d1b0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +2.00ms | 0.0% → 100.0% | 0ms → 2.0ms |   0 → 2 | `0x13b38` | `./binary` |

##### `0xa0cb0` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

| Change |   Delta |      % |          Time | Samples | Caller    | Location                               |
| -----: | ------: | -----: | ------------: | ------: | --------- | -------------------------------------- |
| +16.7% | +1.00ms | 100.0% | 6.0ms → 7.0ms |   6 → 7 | `0x27744` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0xa2c9c` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location   |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ---------- |
|     new | +2.00ms | 0.0% → 100.0% | 0ms → 2.0ms |   0 → 2 | `0x4b98` | `./binary` |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x50d8` | `./binary` |

##### `0x9d114` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x1364c` | `./binary` |

##### `0x9e6f8` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x1388c` | `./binary` |

##### `0x92aa4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller   | Location   |
| -----: | ------: | ------------: | ----------: | ------: | -------- | ---------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x1b18` | `./binary` |

##### `0x4c30` (`./binary`)

|  Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| ------: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
| removed | -12.01ms | 100.0% → 0.0% | 12.0ms → 0ms |  12 → 0 | `0x11b08` | `./binary` |

##### `0x5464` (`./binary`)

|  Change |   Delta |            % |        Time | Samples | Caller    | Location   |
| ------: | ------: | -----------: | ----------: | ------: | --------- | ---------- |
| removed | -5.01ms | 50.0% → 0.0% | 5.0ms → 0ms |   5 → 0 | `0x12140` | `./binary` |
| removed | -2.00ms | 20.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x120fc` | `./binary` |
| removed | -1.00ms | 10.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x11ec0` | `./binary` |
| removed | -1.00ms | 10.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0xf4f0`  | `./binary` |
| removed | -1.00ms | 10.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0xf708`  | `./binary` |

##### `0x120b0` (`./binary`)

|  Change |   Delta |            % |        Time | Samples | Caller   | Location   |
| ------: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
| removed | -7.01ms | 87.5% → 0.0% | 7.0ms → 0ms |   7 → 0 | `0x1ab4` | `./binary` |
| removed | -1.00ms | 12.5% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x1a6c` | `./binary` |

##### `0x5424` (`./binary`)

|  Change |   Delta |            % |        Time | Samples | Caller    | Location   |
| ------: | ------: | -----------: | ----------: | ------: | --------- | ---------- |
| removed | -6.01ms | 75.0% → 0.0% | 6.0ms → 0ms |   6 → 0 | `0x11ec0` | `./binary` |
| removed | -2.00ms | 25.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x12140` | `./binary` |

##### `0x75f4` (`./binary`)

|  Change |   Delta |            % |        Time | Samples | Caller   | Location   |
| ------: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
| removed | -4.00ms | 50.0% → 0.0% | 4.0ms → 0ms |   4 → 0 | `0xc86c` | `./binary` |
| removed | -4.00ms | 50.0% → 0.0% | 4.0ms → 0ms |   4 → 0 | `0xe2e0` | `./binary` |

##### `0xe5a4` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -7.01ms | 100.0% → 0.0% | 7.0ms → 0ms |   7 → 0 | `0x11b44` | `./binary` |

##### `0x4c20` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -6.01ms | 100.0% → 0.0% | 6.0ms → 0ms |   6 → 0 | `0x11b08` | `./binary` |

##### `0x12128` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                               |
| ------: | ------: | ------------: | ----------: | ------: | --------- | -------------------------------------- |
| removed | -6.01ms | 100.0% → 0.0% | 6.0ms → 0ms |   6 → 0 | `0x27744` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x11268` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -6.01ms | 100.0% → 0.0% | 6.0ms → 0ms |   6 → 0 | `0x11b44` | `./binary` |

##### `0xe134` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -6.01ms | 100.0% → 0.0% | 6.0ms → 0ms |   6 → 0 | `0x11b44` | `./binary` |

##### `0x5230` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location   |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ---------- |
| removed | -6.01ms | 100.0% → 0.0% | 6.0ms → 0ms |   6 → 0 | `0xc9c4` | `./binary` |

##### `0x11a44` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -5.01ms | 100.0% → 0.0% | 5.0ms → 0ms |   5 → 0 | `0x11cd0` | `./binary` |

##### `0x4840` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -5.01ms | 100.0% → 0.0% | 5.0ms → 0ms |   5 → 0 | `0x11b08` | `./binary` |

##### `0x11eb8` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -5.01ms | 100.0% → 0.0% | 5.0ms → 0ms |   5 → 0 | `0x12150` | `./binary` |

##### `0x112a0` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -5.01ms | 100.0% → 0.0% | 5.0ms → 0ms |   5 → 0 | `0x11b44` | `./binary` |

##### `0x4c90` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -5.01ms | 100.0% → 0.0% | 5.0ms → 0ms |   5 → 0 | `0x11b08` | `./binary` |

##### `0x8faf4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |      % |          Time | Samples | Caller    | Location                               |
| -----: | ------: | -----: | ------------: | ------: | --------- | -------------------------------------- |
| -62.5% | -5.01ms | 100.0% | 8.0ms → 3.0ms |   8 → 3 | `0x92a9c` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0xe5d0` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -4.00ms | 100.0% → 0.0% | 4.0ms → 0ms |   4 → 0 | `0x11b44` | `./binary` |

##### `0x4b78` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -4.00ms | 100.0% → 0.0% | 4.0ms → 0ms |   4 → 0 | `0x11b08` | `./binary` |

##### `0x11b00` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -4.00ms | 100.0% → 0.0% | 4.0ms → 0ms |   4 → 0 | `0x11cd0` | `./binary` |

##### `0x4da0` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -4.00ms | 100.0% → 0.0% | 4.0ms → 0ms |   4 → 0 | `0x11b08` | `./binary` |

##### `0x9e6c0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |    Delta |            % |         Time | Samples | Caller    | Location   |
| ------: | -------: | -----------: | -----------: | ------: | --------- | ---------- |
| removed | -11.01ms | 78.6% → 0.0% | 11.0ms → 0ms |  11 → 0 | `0x11ec0` | `./binary` |
|     new | +10.01ms | 0.0% → 90.9% | 0ms → 10.0ms |  0 → 10 | `0x1388c` | `./binary` |
| removed |  -3.00ms | 21.4% → 0.0% |  3.0ms → 0ms |   3 → 0 | `0x11b44` | `./binary` |
|     new |  +1.00ms |  0.0% → 9.1% |  0ms → 1.0ms |   0 → 1 | `0x1364c` | `./binary` |

##### `0x92274` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                                         |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ------------------------------------------------ |
| removed | -3.00ms | 100.0% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0xa2cac` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |

##### `0x923f0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                                         |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ------------------------------------------------ |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0xa2cac` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |

##### `0x137f84` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -3.00ms | 100.0% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0x10f78` | `./binary` |
|     new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x115dc` | `./binary` |

##### `0x9d234` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                               |
| ------: | ------: | ------------: | ----------: | ------: | --------- | -------------------------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x27744` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x92aa0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location   |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ---------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x1b18` | `./binary` |

##### `0x137f20` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -9.01ms | 100.0% → 0.0% | 9.0ms → 0ms |   9 → 0 | `0x12108` | `./binary` |
|     new | +8.01ms | 0.0% → 100.0% | 0ms → 8.0ms |   0 → 8 | `0x13b38` | `./binary` |

##### `0x929e0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |          Time | Samples | Caller   | Location   |
| -----: | ------: | ------------: | ------------: | ------: | -------- | ---------- |
| -33.3% | -1.00ms | 75.0% → 66.7% | 3.0ms → 2.0ms |   3 → 2 | `0x1b18` | `./binary` |

##### `0xa2cac` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location   |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ---------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x50d8` | `./binary` |

##### `0x9d190` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x12108` | `./binary` |

##### `0x9d138` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x11b44` | `./binary` |

##### `0x929c4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |      % |          Time | Samples | Caller    | Location                               |
| -----: | ------: | -----: | ------------: | ------: | --------- | -------------------------------------- |
| -50.0% | -1.00ms | 100.0% | 2.0ms → 1.0ms |   2 → 1 | `0x27744` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9d150` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x11b44` | `./binary` |

##### `0x9e6e8` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x11b44` | `./binary` |
|     new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x1388c` | `./binary` |

##### `0x8fb44` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                               |
| ------: | ------: | ------------: | ----------: | ------: | --------- | -------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x92a9c` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

### Total time

Every value includes callees.

#### Regressions

Functions with the largest increase in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time |   Samples | Function  | Location                               |
| -----: | --------: | ------------: | ----------------: | --------: | --------- | -------------------------------------- |
|    new | +403.40ms |  0.0% → 74.8% |     0ms → 403.4ms |   0 → 403 | `0x13b80` | `./binary`                             |
|    new | +238.24ms |  0.0% → 44.2% |     0ms → 238.2ms |   0 → 238 | `0x1364c` | `./binary`                             |
|    new |  +65.07ms |  0.0% → 12.1% |      0ms → 65.1ms |    0 → 65 | `0x13620` | `./binary`                             |
|    new |  +54.05ms |  0.0% → 10.0% |      0ms → 54.1ms |    0 → 54 | `0x13b38` | `./binary`                             |
|    new |  +49.05ms |   0.0% → 9.1% |      0ms → 49.0ms |    0 → 49 | `0x1388c` | `./binary`                             |
|    new |  +47.05ms |   0.0% → 8.7% |      0ms → 47.0ms |    0 → 47 | `0x115dc` | `./binary`                             |
|  +9.6% |  +39.04ms | 81.2% → 82.7% | 407.4ms → 446.4ms | 407 → 446 | `0x1ab4`  | `./binary`                             |
|  +7.6% |  +38.04ms |        100.0% | 501.5ms → 539.5ms | 501 → 539 | `0x27744` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  +7.6% |  +38.04ms |        100.0% | 501.5ms → 539.5ms | 501 → 539 | `0x27818` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  +7.6% |  +38.04ms |        100.0% | 501.5ms → 539.5ms | 501 → 539 | `0x1c30`  | `./binary`                             |
|    new |  +34.03ms |   0.0% → 6.3% |      0ms → 34.0ms |    0 → 34 | `0x13b70` | `./binary`                             |
|    new |  +28.03ms |   0.0% → 5.2% |      0ms → 28.0ms |    0 → 28 | `0x115ac` | `./binary`                             |
|    new |  +25.03ms |   0.0% → 4.6% |      0ms → 25.0ms |    0 → 25 | `0x4f24`  | `./binary`                             |
|    new |  +15.02ms |   0.0% → 2.8% |      0ms → 15.0ms |    0 → 15 | `0xa9a8`  | `./binary`                             |
|    new |  +14.01ms |   0.0% → 2.6% |      0ms → 14.0ms |    0 → 14 | `0x46f0`  | `./binary`                             |
| +22.8% |  +13.01ms | 11.4% → 13.0% |   57.1ms → 70.1ms |   57 → 70 | `0x1a6c`  | `./binary`                             |
|    new |  +13.01ms |   0.0% → 2.4% |      0ms → 13.0ms |    0 → 13 | `0x4ee4`  | `./binary`                             |
|    new |  +13.01ms |   0.0% → 2.4% |      0ms → 13.0ms |    0 → 13 | `0x487c`  | `./binary`                             |
|    new |  +10.01ms |   0.0% → 1.9% |      0ms → 10.0ms |    0 → 10 | `0xa97c`  | `./binary`                             |
|    new |   +8.01ms |   0.0% → 1.5% |       0ms → 8.0ms |     0 → 8 | `0x4e78`  | `./binary`                             |

##### Ours

| Change |     Delta |             % |              Time |   Samples | Function  | Location   |
| -----: | --------: | ------------: | ----------------: | --------: | --------- | ---------- |
|    new | +403.40ms |  0.0% → 74.8% |     0ms → 403.4ms |   0 → 403 | `0x13b80` | `./binary` |
|    new | +238.24ms |  0.0% → 44.2% |     0ms → 238.2ms |   0 → 238 | `0x1364c` | `./binary` |
|    new |  +65.07ms |  0.0% → 12.1% |      0ms → 65.1ms |    0 → 65 | `0x13620` | `./binary` |
|    new |  +54.05ms |  0.0% → 10.0% |      0ms → 54.1ms |    0 → 54 | `0x13b38` | `./binary` |
|    new |  +49.05ms |   0.0% → 9.1% |      0ms → 49.0ms |    0 → 49 | `0x1388c` | `./binary` |
|    new |  +47.05ms |   0.0% → 8.7% |      0ms → 47.0ms |    0 → 47 | `0x115dc` | `./binary` |
|  +9.6% |  +39.04ms | 81.2% → 82.7% | 407.4ms → 446.4ms | 407 → 446 | `0x1ab4`  | `./binary` |
|  +7.6% |  +38.04ms |        100.0% | 501.5ms → 539.5ms | 501 → 539 | `0x1c30`  | `./binary` |
|    new |  +34.03ms |   0.0% → 6.3% |      0ms → 34.0ms |    0 → 34 | `0x13b70` | `./binary` |
|    new |  +28.03ms |   0.0% → 5.2% |      0ms → 28.0ms |    0 → 28 | `0x115ac` | `./binary` |
|    new |  +25.03ms |   0.0% → 4.6% |      0ms → 25.0ms |    0 → 25 | `0x4f24`  | `./binary` |
|    new |  +15.02ms |   0.0% → 2.8% |      0ms → 15.0ms |    0 → 15 | `0xa9a8`  | `./binary` |
|    new |  +14.01ms |   0.0% → 2.6% |      0ms → 14.0ms |    0 → 14 | `0x46f0`  | `./binary` |
| +22.8% |  +13.01ms | 11.4% → 13.0% |   57.1ms → 70.1ms |   57 → 70 | `0x1a6c`  | `./binary` |
|    new |  +13.01ms |   0.0% → 2.4% |      0ms → 13.0ms |    0 → 13 | `0x4ee4`  | `./binary` |
|    new |  +13.01ms |   0.0% → 2.4% |      0ms → 13.0ms |    0 → 13 | `0x487c`  | `./binary` |
|    new |  +10.01ms |   0.0% → 1.9% |      0ms → 10.0ms |    0 → 10 | `0xa97c`  | `./binary` |
|    new |   +8.01ms |   0.0% → 1.5% |       0ms → 8.0ms |     0 → 8 | `0x4e78`  | `./binary` |
|    new |   +8.01ms |   0.0% → 1.5% |       0ms → 8.0ms |     0 → 8 | `0x4b98`  | `./binary` |
|    new |   +7.01ms |   0.0% → 1.3% |       0ms → 7.0ms |     0 → 7 | `0x12954` | `./binary` |

##### Native

|  Change |    Delta |           % |              Time |   Samples | Function   | Location                                         |
| ------: | -------: | ----------: | ----------------: | --------: | ---------- | ------------------------------------------------ |
|   +7.6% | +38.04ms |      100.0% | 501.5ms → 539.5ms | 501 → 539 | `0x27744`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|   +7.6% | +38.04ms |      100.0% | 501.5ms → 539.5ms | 501 → 539 | `0x27818`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|  +45.5% |  +5.01ms | 2.2% → 3.0% |   11.0ms → 16.0ms |   11 → 16 | `0x9d100`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|     new |  +4.00ms | 0.0% → 0.7% |       0ms → 4.0ms |     0 → 4 | `0x137f3c` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
|     new |  +3.00ms | 0.0% → 0.6% |       0ms → 3.0ms |     0 → 3 | `0x137f94` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
|  +22.2% |  +2.00ms | 1.8% → 2.0% |    9.0ms → 11.0ms |    9 → 11 | `0x137f80` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
|     new |  +2.00ms | 0.0% → 0.4% |       0ms → 2.0ms |     0 → 2 | `0x92a58`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|     new |  +2.00ms | 0.0% → 0.4% |       0ms → 2.0ms |     0 → 2 | `0x9d11c`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|     new |  +2.00ms | 0.0% → 0.4% |       0ms → 2.0ms |     0 → 2 | `0x9d1b0`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|  +16.7% |  +1.00ms | 1.2% → 1.3% |     6.0ms → 7.0ms |     6 → 7 | `0xa0cb0`  | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| +100.0% |  +1.00ms | 0.2% → 0.4% |     1.0ms → 2.0ms |     1 → 2 | `0xa2c9c`  | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
|     new |  +1.00ms | 0.0% → 0.2% |       0ms → 1.0ms |     0 → 1 | `0x9d114`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|     new |  +1.00ms | 0.0% → 0.2% |       0ms → 1.0ms |     0 → 1 | `0x9e6f8`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|     new |  +1.00ms | 0.0% → 0.2% |       0ms → 1.0ms |     0 → 1 | `0x92aa4`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |

#### Improvements

Functions with the largest decrease in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

##### Ours

|  Change |     Delta |            % |           Time | Samples | Function  | Location   |
| ------: | --------: | -----------: | -------------: | ------: | --------- | ---------- |
| removed | -373.37ms | 74.5% → 0.0% |  373.4ms → 0ms | 373 → 0 | `0x12150` | `./binary` |
| removed | -318.32ms | 63.5% → 0.0% |  318.3ms → 0ms | 318 → 0 | `0x11cd0` | `./binary` |
| removed | -225.23ms | 44.9% → 0.0% |  225.2ms → 0ms | 225 → 0 | `0x11b44` | `./binary` |
| removed |  -86.09ms | 17.2% → 0.0% |   86.1ms → 0ms |  86 → 0 | `0x112e0` | `./binary` |
| removed |  -66.07ms | 13.2% → 0.0% |   66.1ms → 0ms |  66 → 0 | `0x11b08` | `./binary` |
| removed |  -47.05ms |  9.4% → 0.0% |   47.0ms → 0ms |  47 → 0 | `0x10f78` | `./binary` |
| removed |  -44.04ms |  8.8% → 0.0% |   44.0ms → 0ms |  44 → 0 | `0x12108` | `./binary` |
| removed |  -38.04ms |  7.6% → 0.0% |   38.0ms → 0ms |  38 → 0 | `0x11ec0` | `./binary` |
| removed |  -26.03ms |  5.2% → 0.0% |   26.0ms → 0ms |  26 → 0 | `0x10f48` | `./binary` |
| removed |  -20.02ms |  4.0% → 0.0% |   20.0ms → 0ms |  20 → 0 | `0x12140` | `./binary` |
| removed |  -13.01ms |  2.6% → 0.0% |   13.0ms → 0ms |  13 → 0 | `0x50d8`  | `./binary` |
| removed |  -12.01ms |  2.4% → 0.0% |   12.0ms → 0ms |  12 → 0 | `0x4c30`  | `./binary` |
| removed |  -10.01ms |  2.0% → 0.0% |   10.0ms → 0ms |  10 → 0 | `0xc9c4`  | `./binary` |
| removed |  -10.01ms |  2.0% → 0.0% |   10.0ms → 0ms |  10 → 0 | `0x5464`  | `./binary` |
| removed |   -9.01ms |  1.8% → 0.0% |    9.0ms → 0ms |   9 → 0 | `0xc86c`  | `./binary` |
| removed |   -8.01ms |  1.6% → 0.0% |    8.0ms → 0ms |   8 → 0 | `0x4dbc`  | `./binary` |
|  -57.1% |   -8.01ms |  2.8% → 1.1% | 14.0ms → 6.0ms |  14 → 6 | `0x1b18`  | `./binary` |
| removed |   -8.01ms |  1.6% → 0.0% |    8.0ms → 0ms |   8 → 0 | `0x120b0` | `./binary` |
| removed |   -8.01ms |  1.6% → 0.0% |    8.0ms → 0ms |   8 → 0 | `0x5424`  | `./binary` |
| removed |   -8.01ms |  1.6% → 0.0% |    8.0ms → 0ms |   8 → 0 | `0x75f4`  | `./binary` |

##### Native

|  Change |   Delta |           % |            Time | Samples | Function   | Location                                         |
| ------: | ------: | ----------: | --------------: | ------: | ---------- | ------------------------------------------------ |
|  -50.0% | -6.01ms | 2.4% → 1.1% |  12.0ms → 6.0ms |  12 → 6 | `0xa2cac`  | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
|  -60.0% | -6.01ms | 2.0% → 0.7% |  10.0ms → 4.0ms |  10 → 4 | `0x92a9c`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|  -62.5% | -5.01ms | 1.6% → 0.6% |   8.0ms → 3.0ms |   8 → 3 | `0x8faf4`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|  -21.4% | -3.00ms | 2.8% → 2.0% | 14.0ms → 11.0ms | 14 → 11 | `0x9e6c0`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
| removed | -3.00ms | 0.6% → 0.0% |     3.0ms → 0ms |   3 → 0 | `0x92274`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
| removed | -2.00ms | 0.4% → 0.0% |     2.0ms → 0ms |   2 → 0 | `0x923f0`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|  -66.7% | -2.00ms | 0.6% → 0.2% |   3.0ms → 1.0ms |   3 → 1 | `0x137f84` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| removed | -2.00ms | 0.4% → 0.0% |     2.0ms → 0ms |   2 → 0 | `0x9d234`  | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| removed | -2.00ms | 0.4% → 0.0% |     2.0ms → 0ms |   2 → 0 | `0x92aa0`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|  -11.1% | -1.00ms | 1.8% → 1.5% |   9.0ms → 8.0ms |   9 → 8 | `0x137f20` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
|  -25.0% | -1.00ms | 0.8% → 0.6% |   4.0ms → 3.0ms |   4 → 3 | `0x929e0`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
| removed | -1.00ms | 0.2% → 0.0% |     1.0ms → 0ms |   1 → 0 | `0x9d190`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
| removed | -1.00ms | 0.2% → 0.0% |     1.0ms → 0ms |   1 → 0 | `0x9d138`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|  -50.0% | -1.00ms | 0.4% → 0.2% |   2.0ms → 1.0ms |   2 → 1 | `0x929c4`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
| removed | -1.00ms | 0.2% → 0.0% |     1.0ms → 0ms |   1 → 0 | `0x9d150`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|  -50.0% | -1.00ms | 0.4% → 0.2% |   2.0ms → 1.0ms |   2 → 1 | `0x9e6e8`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
| removed | -1.00ms | 0.2% → 0.0% |     1.0ms → 0ms |   1 → 0 | `0x8fb44`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |

#### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `0x13b80` (`./binary`)

| Change |     Delta |            % |          Time | Samples | Caller   | Location   |
| -----: | --------: | -----------: | ------------: | ------: | -------- | ---------- |
|    new | +367.37ms | 0.0% → 91.1% | 0ms → 367.4ms | 0 → 367 | `0x1ab4` | `./binary` |
|    new |  +36.04ms |  0.0% → 8.9% |  0ms → 36.0ms |  0 → 36 | `0x1a6c` | `./binary` |

##### `0x1364c` (`./binary`)

| Change |     Delta |             % |          Time | Samples | Caller    | Location   |
| -----: | --------: | ------------: | ------------: | ------: | --------- | ---------- |
|    new | +238.24ms | 0.0% → 100.0% | 0ms → 238.2ms | 0 → 238 | `0x13b80` | `./binary` |

##### `0x13620` (`./binary`)

| Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| -----: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
|    new | +65.07ms | 0.0% → 100.0% | 0ms → 65.1ms |  0 → 65 | `0x13b80` | `./binary` |

##### `0x13b38` (`./binary`)

| Change |    Delta |            % |         Time | Samples | Caller   | Location   |
| -----: | -------: | -----------: | -----------: | ------: | -------- | ---------- |
|    new | +30.03ms | 0.0% → 55.6% | 0ms → 30.0ms |  0 → 30 | `0x1ab4` | `./binary` |
|    new | +24.02ms | 0.0% → 44.4% | 0ms → 24.0ms |  0 → 24 | `0x1a6c` | `./binary` |

##### `0x1388c` (`./binary`)

| Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| -----: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
|    new | +49.05ms | 0.0% → 100.0% | 0ms → 49.0ms |  0 → 49 | `0x13b80` | `./binary` |

##### `0x115dc` (`./binary`)

| Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| -----: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
|    new | +47.05ms | 0.0% → 100.0% | 0ms → 47.0ms |  0 → 47 | `0x1364c` | `./binary` |

##### `0x1ab4` (`./binary`)

| Change |    Delta |      % |              Time |   Samples | Caller    | Location                               |
| -----: | -------: | -----: | ----------------: | --------: | --------- | -------------------------------------- |
|  +9.6% | +39.04ms | 100.0% | 407.4ms → 446.4ms | 407 → 446 | `0x27744` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x27744` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |    Delta |      % |              Time |   Samples | Caller    | Location                               |
| -----: | -------: | -----: | ----------------: | --------: | --------- | -------------------------------------- |
|  +7.6% | +38.04ms | 100.0% | 501.5ms → 539.5ms | 501 → 539 | `0x27818` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x27818` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |    Delta |      % |              Time |   Samples | Caller   | Location   |
| -----: | -------: | -----: | ----------------: | --------: | -------- | ---------- |
|  +7.6% | +38.04ms | 100.0% | 501.5ms → 539.5ms | 501 → 539 | `0x1c30` | `./binary` |

##### `0x13b70` (`./binary`)

| Change |    Delta |            % |         Time | Samples | Caller   | Location   |
| -----: | -------: | -----------: | -----------: | ------: | -------- | ---------- |
|    new | +28.03ms | 0.0% → 82.4% | 0ms → 28.0ms |  0 → 28 | `0x1ab4` | `./binary` |
|    new |  +6.01ms | 0.0% → 17.6% |  0ms → 6.0ms |   0 → 6 | `0x1a6c` | `./binary` |

##### `0x115ac` (`./binary`)

| Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| -----: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
|    new | +28.03ms | 0.0% → 100.0% | 0ms → 28.0ms |  0 → 28 | `0x1364c` | `./binary` |

##### `0x4f24` (`./binary`)

| Change |    Delta |            % |         Time | Samples | Caller    | Location   |
| -----: | -------: | -----------: | -----------: | ------: | --------- | ---------- |
|    new | +18.02ms | 0.0% → 72.0% | 0ms → 18.0ms |  0 → 18 | `0x13b70` | `./binary` |
|    new |  +5.01ms | 0.0% → 20.0% |  0ms → 5.0ms |   0 → 5 | `0x1388c` | `./binary` |
|    new |  +2.00ms |  0.0% → 8.0% |  0ms → 2.0ms |   0 → 2 | `0x13b2c` | `./binary` |

##### `0xa9a8` (`./binary`)

| Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| -----: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
|    new | +15.02ms | 0.0% → 100.0% | 0ms → 15.0ms |  0 → 15 | `0x1364c` | `./binary` |

##### `0x46f0` (`./binary`)

| Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| -----: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
|    new | +14.01ms | 0.0% → 100.0% | 0ms → 14.0ms |  0 → 14 | `0x13620` | `./binary` |

##### `0x1a6c` (`./binary`)

| Change |    Delta |      % |            Time | Samples | Caller    | Location                               |
| -----: | -------: | -----: | --------------: | ------: | --------- | -------------------------------------- |
| +22.8% | +13.01ms | 100.0% | 57.1ms → 70.1ms | 57 → 70 | `0x27744` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x4ee4` (`./binary`)

| Change |    Delta |            % |         Time | Samples | Caller    | Location   |
| -----: | -------: | -----------: | -----------: | ------: | --------- | ---------- |
|    new | +11.01ms | 0.0% → 84.6% | 0ms → 11.0ms |  0 → 11 | `0x1388c` | `./binary` |
|    new |  +2.00ms | 0.0% → 15.4% |  0ms → 2.0ms |   0 → 2 | `0x13b70` | `./binary` |

##### `0x487c` (`./binary`)

| Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| -----: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
|    new | +13.01ms | 0.0% → 100.0% | 0ms → 13.0ms |  0 → 13 | `0x13620` | `./binary` |

##### `0xa97c` (`./binary`)

| Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| -----: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
|    new | +10.01ms | 0.0% → 100.0% | 0ms → 10.0ms |  0 → 10 | `0x1364c` | `./binary` |

##### `0x4e78` (`./binary`)

| Change |   Delta |            % |        Time | Samples | Caller    | Location   |
| -----: | ------: | -----------: | ----------: | ------: | --------- | ---------- |
|    new | +5.01ms | 0.0% → 62.5% | 0ms → 5.0ms |   0 → 5 | `0x13b70` | `./binary` |
|    new | +2.00ms | 0.0% → 25.0% | 0ms → 2.0ms |   0 → 2 | `0xe2d4`  | `./binary` |
|    new | +1.00ms | 0.0% → 12.5% | 0ms → 1.0ms |   0 → 1 | `0x13b2c` | `./binary` |

##### `0x4b98` (`./binary`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +8.01ms | 0.0% → 100.0% | 0ms → 8.0ms |   0 → 8 | `0x13b38` | `./binary` |

##### `0x12954` (`./binary`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +7.01ms | 0.0% → 100.0% | 0ms → 7.0ms |   0 → 7 | `0x1364c` | `./binary` |

##### `0x9d100` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| ------: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
|     new | +16.02ms | 0.0% → 100.0% | 0ms → 16.0ms |  0 → 16 | `0x13b38` | `./binary` |
| removed | -11.01ms | 100.0% → 0.0% | 11.0ms → 0ms |  11 → 0 | `0x12108` | `./binary` |

##### `0x137f3c` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +4.00ms | 0.0% → 100.0% | 0ms → 4.0ms |   0 → 4 | `0x13b38` | `./binary` |

##### `0x137f94` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +3.00ms | 0.0% → 100.0% | 0ms → 3.0ms |   0 → 3 | `0x115dc` | `./binary` |

##### `0x137f80` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| ------: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
|     new | +11.01ms | 0.0% → 100.0% | 0ms → 11.0ms |  0 → 11 | `0x115dc` | `./binary` |
| removed |  -9.01ms | 100.0% → 0.0% |  9.0ms → 0ms |   9 → 0 | `0x10f78` | `./binary` |

##### `0x92a58` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |            % |        Time | Samples | Caller   | Location   |
| -----: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `0x1b18` | `./binary` |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `0x1ad0` | `./binary` |

##### `0x9d11c` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |            % |        Time | Samples | Caller    | Location   |
| -----: | ------: | -----------: | ----------: | ------: | --------- | ---------- |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `0x1364c` | `./binary` |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `0x13b38` | `./binary` |

##### `0x9d1b0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +2.00ms | 0.0% → 100.0% | 0ms → 2.0ms |   0 → 2 | `0x13b38` | `./binary` |

##### `0xa0cb0` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

| Change |   Delta |      % |          Time | Samples | Caller    | Location                               |
| -----: | ------: | -----: | ------------: | ------: | --------- | -------------------------------------- |
| +16.7% | +1.00ms | 100.0% | 6.0ms → 7.0ms |   6 → 7 | `0x27744` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0xa2c9c` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location   |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ---------- |
|     new | +2.00ms | 0.0% → 100.0% | 0ms → 2.0ms |   0 → 2 | `0x4b98` | `./binary` |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x50d8` | `./binary` |

##### `0x9d114` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x1364c` | `./binary` |

##### `0x9e6f8` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x1388c` | `./binary` |

##### `0x92aa4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller   | Location   |
| -----: | ------: | ------------: | ----------: | ------: | -------- | ---------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x1b18` | `./binary` |

##### `0x12150` (`./binary`)

|  Change |     Delta |            % |          Time | Samples | Caller   | Location   |
| ------: | --------: | -----------: | ------------: | ------: | -------- | ---------- |
| removed | -340.34ms | 91.2% → 0.0% | 340.3ms → 0ms | 340 → 0 | `0x1ab4` | `./binary` |
| removed |  -33.03ms |  8.8% → 0.0% |  33.0ms → 0ms |  33 → 0 | `0x1a6c` | `./binary` |

##### `0x11cd0` (`./binary`)

|  Change |     Delta |             % |          Time | Samples | Caller    | Location   |
| ------: | --------: | ------------: | ------------: | ------: | --------- | ---------- |
| removed | -318.32ms | 100.0% → 0.0% | 318.3ms → 0ms | 318 → 0 | `0x12150` | `./binary` |

##### `0x11b44` (`./binary`)

|  Change |     Delta |             % |          Time | Samples | Caller    | Location   |
| ------: | --------: | ------------: | ------------: | ------: | --------- | ---------- |
| removed | -225.23ms | 100.0% → 0.0% | 225.2ms → 0ms | 225 → 0 | `0x11cd0` | `./binary` |

##### `0x112e0` (`./binary`)

|  Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| ------: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
| removed | -86.09ms | 100.0% → 0.0% | 86.1ms → 0ms |  86 → 0 | `0x11b44` | `./binary` |

##### `0x11b08` (`./binary`)

|  Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| ------: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
| removed | -66.07ms | 100.0% → 0.0% | 66.1ms → 0ms |  66 → 0 | `0x11cd0` | `./binary` |

##### `0x10f78` (`./binary`)

|  Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| ------: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
| removed | -47.05ms | 100.0% → 0.0% | 47.0ms → 0ms |  47 → 0 | `0x112e0` | `./binary` |

##### `0x12108` (`./binary`)

|  Change |    Delta |            % |         Time | Samples | Caller   | Location   |
| ------: | -------: | -----------: | -----------: | ------: | -------- | ---------- |
| removed | -29.03ms | 65.9% → 0.0% | 29.0ms → 0ms |  29 → 0 | `0x1ab4` | `./binary` |
| removed | -15.02ms | 34.1% → 0.0% | 15.0ms → 0ms |  15 → 0 | `0x1a6c` | `./binary` |

##### `0x11ec0` (`./binary`)

|  Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| ------: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
| removed | -38.04ms | 100.0% → 0.0% | 38.0ms → 0ms |  38 → 0 | `0x12150` | `./binary` |

##### `0x10f48` (`./binary`)

|  Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| ------: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
| removed | -26.03ms | 100.0% → 0.0% | 26.0ms → 0ms |  26 → 0 | `0x112e0` | `./binary` |

##### `0x12140` (`./binary`)

|  Change |    Delta |            % |         Time | Samples | Caller   | Location   |
| ------: | -------: | -----------: | -----------: | ------: | -------- | ---------- |
| removed | -17.02ms | 85.0% → 0.0% | 17.0ms → 0ms |  17 → 0 | `0x1ab4` | `./binary` |
| removed |  -3.00ms | 15.0% → 0.0% |  3.0ms → 0ms |   3 → 0 | `0x1a6c` | `./binary` |

##### `0x50d8` (`./binary`)

|  Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| ------: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
| removed | -13.01ms | 100.0% → 0.0% | 13.0ms → 0ms |  13 → 0 | `0x12108` | `./binary` |

##### `0x4c30` (`./binary`)

|  Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| ------: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
| removed | -12.01ms | 100.0% → 0.0% | 12.0ms → 0ms |  12 → 0 | `0x11b08` | `./binary` |

##### `0xc9c4` (`./binary`)

|  Change |    Delta |             % |         Time | Samples | Caller    | Location   |
| ------: | -------: | ------------: | -----------: | ------: | --------- | ---------- |
| removed | -10.01ms | 100.0% → 0.0% | 10.0ms → 0ms |  10 → 0 | `0x11b44` | `./binary` |

##### `0x5464` (`./binary`)

|  Change |   Delta |            % |        Time | Samples | Caller    | Location   |
| ------: | ------: | -----------: | ----------: | ------: | --------- | ---------- |
| removed | -5.01ms | 50.0% → 0.0% | 5.0ms → 0ms |   5 → 0 | `0x12140` | `./binary` |
| removed | -2.00ms | 20.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x120fc` | `./binary` |
| removed | -1.00ms | 10.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x11ec0` | `./binary` |
| removed | -1.00ms | 10.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0xf4f0`  | `./binary` |
| removed | -1.00ms | 10.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0xf708`  | `./binary` |

##### `0xc86c` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -9.01ms | 100.0% → 0.0% | 9.0ms → 0ms |   9 → 0 | `0x11b44` | `./binary` |

##### `0x4dbc` (`./binary`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -8.01ms | 100.0% → 0.0% | 8.0ms → 0ms |   8 → 0 | `0x11b08` | `./binary` |

##### `0x1b18` (`./binary`)

| Change |   Delta |      % |           Time | Samples | Caller    | Location                               |
| -----: | ------: | -----: | -------------: | ------: | --------- | -------------------------------------- |
| -57.1% | -8.01ms | 100.0% | 14.0ms → 6.0ms |  14 → 6 | `0x27744` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x120b0` (`./binary`)

|  Change |   Delta |            % |        Time | Samples | Caller   | Location   |
| ------: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
| removed | -7.01ms | 87.5% → 0.0% | 7.0ms → 0ms |   7 → 0 | `0x1ab4` | `./binary` |
| removed | -1.00ms | 12.5% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x1a6c` | `./binary` |

##### `0x5424` (`./binary`)

|  Change |   Delta |            % |        Time | Samples | Caller    | Location   |
| ------: | ------: | -----------: | ----------: | ------: | --------- | ---------- |
| removed | -6.01ms | 75.0% → 0.0% | 6.0ms → 0ms |   6 → 0 | `0x11ec0` | `./binary` |
| removed | -2.00ms | 25.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x12140` | `./binary` |

##### `0x75f4` (`./binary`)

|  Change |   Delta |            % |        Time | Samples | Caller   | Location   |
| ------: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
| removed | -4.00ms | 50.0% → 0.0% | 4.0ms → 0ms |   4 → 0 | `0xc86c` | `./binary` |
| removed | -4.00ms | 50.0% → 0.0% | 4.0ms → 0ms |   4 → 0 | `0xe2e0` | `./binary` |

##### `0xa2cac` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |    Delta |             % |         Time | Samples | Caller   | Location   |
| ------: | -------: | ------------: | -----------: | ------: | -------- | ---------- |
| removed | -12.01ms | 100.0% → 0.0% | 12.0ms → 0ms |  12 → 0 | `0x50d8` | `./binary` |
|     new |  +6.01ms | 0.0% → 100.0% |  0ms → 6.0ms |   0 → 6 | `0x4b98` | `./binary` |

##### `0x92a9c` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |          Time | Samples | Caller   | Location   |
| ------: | ------: | ------------: | ------------: | ------: | -------- | ---------- |
|  -77.8% | -7.01ms | 90.0% → 50.0% | 9.0ms → 2.0ms |   9 → 2 | `0x1b18` | `./binary` |
| +100.0% | +1.00ms | 10.0% → 50.0% | 1.0ms → 2.0ms |   1 → 2 | `0x1ad0` | `./binary` |

##### `0x8faf4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |      % |          Time | Samples | Caller    | Location                               |
| -----: | ------: | -----: | ------------: | ------: | --------- | -------------------------------------- |
| -62.5% | -5.01ms | 100.0% | 8.0ms → 3.0ms |   8 → 3 | `0x92a9c` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9e6c0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |    Delta |            % |         Time | Samples | Caller    | Location   |
| ------: | -------: | -----------: | -----------: | ------: | --------- | ---------- |
| removed | -11.01ms | 78.6% → 0.0% | 11.0ms → 0ms |  11 → 0 | `0x11ec0` | `./binary` |
|     new | +10.01ms | 0.0% → 90.9% | 0ms → 10.0ms |  0 → 10 | `0x1388c` | `./binary` |
| removed |  -3.00ms | 21.4% → 0.0% |  3.0ms → 0ms |   3 → 0 | `0x11b44` | `./binary` |
|     new |  +1.00ms |  0.0% → 9.1% |  0ms → 1.0ms |   0 → 1 | `0x1364c` | `./binary` |

##### `0x92274` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                                         |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ------------------------------------------------ |
| removed | -3.00ms | 100.0% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0xa2cac` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |

##### `0x923f0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                                         |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ------------------------------------------------ |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0xa2cac` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |

##### `0x137f84` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -3.00ms | 100.0% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0x10f78` | `./binary` |
|     new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x115dc` | `./binary` |

##### `0x9d234` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                               |
| ------: | ------: | ------------: | ----------: | ------: | --------- | -------------------------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x27744` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x92aa0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location   |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ---------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x1b18` | `./binary` |

##### `0x137f20` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -9.01ms | 100.0% → 0.0% | 9.0ms → 0ms |   9 → 0 | `0x12108` | `./binary` |
|     new | +8.01ms | 0.0% → 100.0% | 0ms → 8.0ms |   0 → 8 | `0x13b38` | `./binary` |

##### `0x929e0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |          Time | Samples | Caller   | Location   |
| -----: | ------: | ------------: | ------------: | ------: | -------- | ---------- |
| -33.3% | -1.00ms | 75.0% → 66.7% | 3.0ms → 2.0ms |   3 → 2 | `0x1b18` | `./binary` |

##### `0x9d190` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x12108` | `./binary` |

##### `0x9d138` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x11b44` | `./binary` |

##### `0x929c4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |      % |          Time | Samples | Caller    | Location                               |
| -----: | ------: | -----: | ------------: | ------: | --------- | -------------------------------------- |
| -50.0% | -1.00ms | 100.0% | 2.0ms → 1.0ms |   2 → 1 | `0x27744` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9d150` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x11b44` | `./binary` |

##### `0x9e6e8` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location   |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ---------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x11b44` | `./binary` |
|     new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x1388c` | `./binary` |

##### `0x8fb44` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                               |
| ------: | ------: | ------------: | ----------: | ------: | --------- | -------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x92a9c` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

#### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `0x13b80` (`./binary`)

| Change |     Delta |            % |          Time | Samples | Callee    | Location   |
| -----: | --------: | -----------: | ------------: | ------: | --------- | ---------- |
|    new | +238.24ms | 0.0% → 59.1% | 0ms → 238.2ms | 0 → 238 | `0x1364c` | `./binary` |
|    new |  +65.07ms | 0.0% → 16.1% |  0ms → 65.1ms |  0 → 65 | `0x13620` | `./binary` |
|    new |  +49.05ms | 0.0% → 12.2% |  0ms → 49.0ms |  0 → 49 | `0x1388c` | `./binary` |
|    new |   +7.01ms |  0.0% → 1.7% |   0ms → 7.0ms |   0 → 7 | `0x13644` | `./binary` |
|    new |   +5.01ms |  0.0% → 1.2% |   0ms → 5.0ms |   0 → 5 | `0x134a8` | `./binary` |

##### `0x1364c` (`./binary`)

| Change |    Delta |            % |         Time | Samples | Callee    | Location   |
| -----: | -------: | -----------: | -----------: | ------: | --------- | ---------- |
|    new | +47.05ms | 0.0% → 19.7% | 0ms → 47.0ms |  0 → 47 | `0x115dc` | `./binary` |
|    new | +28.03ms | 0.0% → 11.8% | 0ms → 28.0ms |  0 → 28 | `0x115ac` | `./binary` |
|    new | +15.02ms |  0.0% → 6.3% | 0ms → 15.0ms |  0 → 15 | `0xa9a8`  | `./binary` |
|    new | +10.01ms |  0.0% → 4.2% | 0ms → 10.0ms |  0 → 10 | `0xa97c`  | `./binary` |
|    new |  +7.01ms |  0.0% → 2.9% |  0ms → 7.0ms |   0 → 7 | `0x12954` | `./binary` |

##### `0x13620` (`./binary`)

| Change |    Delta |            % |         Time | Samples | Callee   | Location   |
| -----: | -------: | -----------: | -----------: | ------: | -------- | ---------- |
|    new | +14.01ms | 0.0% → 21.5% | 0ms → 14.0ms |  0 → 14 | `0x46f0` | `./binary` |
|    new | +13.01ms | 0.0% → 20.0% | 0ms → 13.0ms |  0 → 13 | `0x487c` | `./binary` |
|    new |  +7.01ms | 0.0% → 10.8% |  0ms → 7.0ms |   0 → 7 | `0x4750` | `./binary` |
|    new |  +7.01ms | 0.0% → 10.8% |  0ms → 7.0ms |   0 → 7 | `0x4300` | `./binary` |
|    new |  +4.00ms |  0.0% → 6.2% |  0ms → 4.0ms |   0 → 4 | `0x48d8` | `./binary` |

##### `0x13b38` (`./binary`)

| Change |    Delta |            % |         Time | Samples | Callee     | Location                                         |
| -----: | -------: | -----------: | -----------: | ------: | ---------- | ------------------------------------------------ |
|    new | +16.02ms | 0.0% → 29.6% | 0ms → 16.0ms |  0 → 16 | `0x9d100`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
|    new |  +8.01ms | 0.0% → 14.8% |  0ms → 8.0ms |   0 → 8 | `0x137f20` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
|    new |  +8.01ms | 0.0% → 14.8% |  0ms → 8.0ms |   0 → 8 | `0x4b98`   | `./binary`                                       |
|    new |  +4.00ms |  0.0% → 7.4% |  0ms → 4.0ms |   0 → 4 | `0x4b2c`   | `./binary`                                       |
|    new |  +4.00ms |  0.0% → 7.4% |  0ms → 4.0ms |   0 → 4 | `0x137f3c` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |

##### `0x1388c` (`./binary`)

| Change |    Delta |            % |         Time | Samples | Callee    | Location                               |
| -----: | -------: | -----------: | -----------: | ------: | --------- | -------------------------------------- |
|    new | +11.01ms | 0.0% → 22.4% | 0ms → 11.0ms |  0 → 11 | `0x4ee4`  | `./binary`                             |
|    new | +10.01ms | 0.0% → 20.4% | 0ms → 10.0ms |  0 → 10 | `0x9e6c0` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|    new |  +5.01ms | 0.0% → 10.2% |  0ms → 5.0ms |   0 → 5 | `0x4f24`  | `./binary`                             |
|    new |  +4.00ms |  0.0% → 8.2% |  0ms → 4.0ms |   0 → 4 | `0x4ee0`  | `./binary`                             |
|    new |  +3.00ms |  0.0% → 6.1% |  0ms → 3.0ms |   0 → 3 | `0xf268`  | `./binary`                             |

##### `0x115dc` (`./binary`)

| Change |    Delta |            % |         Time | Samples | Callee     | Location                                         |
| -----: | -------: | -----------: | -----------: | ------: | ---------- | ------------------------------------------------ |
|    new | +11.01ms | 0.0% → 23.4% | 0ms → 11.0ms |  0 → 11 | `0x137f80` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
|    new |  +5.01ms | 0.0% → 10.6% |  0ms → 5.0ms |   0 → 5 | `0xe1bc`   | `./binary`                                       |
|    new |  +4.00ms |  0.0% → 8.5% |  0ms → 4.0ms |   0 → 4 | `0xe0b0`   | `./binary`                                       |
|    new |  +4.00ms |  0.0% → 8.5% |  0ms → 4.0ms |   0 → 4 | `0xe2d4`   | `./binary`                                       |
|    new |  +3.00ms |  0.0% → 6.4% |  0ms → 3.0ms |   0 → 3 | `0xde6c`   | `./binary`                                       |

##### `0x1ab4` (`./binary`)

|  Change |     Delta |            % |          Time | Samples | Callee    | Location   |
| ------: | --------: | -----------: | ------------: | ------: | --------- | ---------- |
|     new | +367.37ms | 0.0% → 82.3% | 0ms → 367.4ms | 0 → 367 | `0x13b80` | `./binary` |
| removed | -340.34ms | 83.5% → 0.0% | 340.3ms → 0ms | 340 → 0 | `0x12150` | `./binary` |
|     new |  +30.03ms |  0.0% → 6.7% |  0ms → 30.0ms |  0 → 30 | `0x13b38` | `./binary` |
| removed |  -29.03ms |  7.1% → 0.0% |  29.0ms → 0ms |  29 → 0 | `0x12108` | `./binary` |
|     new |  +28.03ms |  0.0% → 6.3% |  0ms → 28.0ms |  0 → 28 | `0x13b70` | `./binary` |

##### `0x27744` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |    Delta |             % |              Time |   Samples | Callee    | Location   |
| ------: | -------: | ------------: | ----------------: | --------: | --------- | ---------- |
|   +9.6% | +39.04ms | 81.2% → 82.7% | 407.4ms → 446.4ms | 407 → 446 | `0x1ab4`  | `./binary` |
|  +22.8% | +13.01ms | 11.4% → 13.0% |   57.1ms → 70.1ms |   57 → 70 | `0x1a6c`  | `./binary` |
|  -57.1% |  -8.01ms |   2.8% → 1.1% |    14.0ms → 6.0ms |    14 → 6 | `0x1b18`  | `./binary` |
| removed |  -6.01ms |   1.2% → 0.0% |       6.0ms → 0ms |     6 → 0 | `0x12128` | `./binary` |
| +100.0% |  +2.00ms |   0.4% → 0.7% |     2.0ms → 4.0ms |     2 → 4 | `0x1ad0`  | `./binary` |

##### `0x27818` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |    Delta |      % |              Time |   Samples | Callee    | Location                               |
| -----: | -------: | -----: | ----------------: | --------: | --------- | -------------------------------------- |
|  +7.6% | +38.04ms | 100.0% | 501.5ms → 539.5ms | 501 → 539 | `0x27744` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x1c30` (`./binary`)

| Change |    Delta |      % |              Time |   Samples | Callee    | Location                               |
| -----: | -------: | -----: | ----------------: | --------: | --------- | -------------------------------------- |
|  +7.6% | +38.04ms | 100.0% | 501.5ms → 539.5ms | 501 → 539 | `0x27818` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x13b70` (`./binary`)

| Change |    Delta |            % |         Time | Samples | Callee   | Location   |
| -----: | -------: | -----------: | -----------: | ------: | -------- | ---------- |
|    new | +18.02ms | 0.0% → 52.9% | 0ms → 18.0ms |  0 → 18 | `0x4f24` | `./binary` |
|    new |  +5.01ms | 0.0% → 14.7% |  0ms → 5.0ms |   0 → 5 | `0x4e78` | `./binary` |
|    new |  +2.00ms |  0.0% → 5.9% |  0ms → 2.0ms |   0 → 2 | `0x4ee4` | `./binary` |
|    new |  +2.00ms |  0.0% → 5.9% |  0ms → 2.0ms |   0 → 2 | `0x4f00` | `./binary` |
|    new |  +2.00ms |  0.0% → 5.9% |  0ms → 2.0ms |   0 → 2 | `0x4ec8` | `./binary` |

##### `0x115ac` (`./binary`)

| Change |   Delta |            % |        Time | Samples | Callee   | Location   |
| -----: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
|    new | +3.00ms | 0.0% → 10.7% | 0ms → 3.0ms |   0 → 3 | `0x6594` | `./binary` |
|    new | +3.00ms | 0.0% → 10.7% | 0ms → 3.0ms |   0 → 3 | `0x6344` | `./binary` |
|    new | +2.00ms |  0.0% → 7.1% | 0ms → 2.0ms |   0 → 2 | `0x6588` | `./binary` |
|    new | +2.00ms |  0.0% → 7.1% | 0ms → 2.0ms |   0 → 2 | `0x6330` | `./binary` |
|    new | +2.00ms |  0.0% → 7.1% | 0ms → 2.0ms |   0 → 2 | `0x65a8` | `./binary` |

##### `0xa9a8` (`./binary`)

| Change |   Delta |            % |        Time | Samples | Callee   | Location   |
| -----: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
|    new | +7.01ms | 0.0% → 46.7% | 0ms → 7.0ms |   0 → 7 | `0x4cf0` | `./binary` |
|    new | +5.01ms | 0.0% → 33.3% | 0ms → 5.0ms |   0 → 5 | `0x4cf8` | `./binary` |
|    new | +2.00ms | 0.0% → 13.3% | 0ms → 2.0ms |   0 → 2 | `0x4d14` | `./binary` |
|    new | +1.00ms |  0.0% → 6.7% | 0ms → 1.0ms |   0 → 1 | `0x4d0c` | `./binary` |

##### `0x1a6c` (`./binary`)

|  Change |    Delta |            % |         Time | Samples | Callee    | Location   |
| ------: | -------: | -----------: | -----------: | ------: | --------- | ---------- |
|     new | +36.04ms | 0.0% → 51.4% | 0ms → 36.0ms |  0 → 36 | `0x13b80` | `./binary` |
| removed | -33.03ms | 57.9% → 0.0% | 33.0ms → 0ms |  33 → 0 | `0x12150` | `./binary` |
|     new | +24.02ms | 0.0% → 34.3% | 0ms → 24.0ms |  0 → 24 | `0x13b38` | `./binary` |
| removed | -15.02ms | 26.3% → 0.0% | 15.0ms → 0ms |  15 → 0 | `0x12108` | `./binary` |
|     new |  +6.01ms |  0.0% → 8.6% |  0ms → 6.0ms |   0 → 6 | `0x13b70` | `./binary` |

##### `0x487c` (`./binary`)

| Change |   Delta |            % |        Time | Samples | Callee   | Location   |
| -----: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
|    new | +3.00ms | 0.0% → 23.1% | 0ms → 3.0ms |   0 → 3 | `0x43f4` | `./binary` |
|    new | +3.00ms | 0.0% → 23.1% | 0ms → 3.0ms |   0 → 3 | `0x43a4` | `./binary` |
|    new | +3.00ms | 0.0% → 23.1% | 0ms → 3.0ms |   0 → 3 | `0x43ac` | `./binary` |
|    new | +3.00ms | 0.0% → 23.1% | 0ms → 3.0ms |   0 → 3 | `0x4310` | `./binary` |
|    new | +1.00ms |  0.0% → 7.7% | 0ms → 1.0ms |   0 → 1 | `0x431c` | `./binary` |

##### `0xa97c` (`./binary`)

| Change |   Delta |            % |        Time | Samples | Callee   | Location   |
| -----: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
|    new | +4.00ms | 0.0% → 40.0% | 0ms → 4.0ms |   0 → 4 | `0x5950` | `./binary` |
|    new | +2.00ms | 0.0% → 20.0% | 0ms → 2.0ms |   0 → 2 | `0x5914` | `./binary` |
|    new | +2.00ms | 0.0% → 20.0% | 0ms → 2.0ms |   0 → 2 | `0x58d0` | `./binary` |
|    new | +1.00ms | 0.0% → 10.0% | 0ms → 1.0ms |   0 → 1 | `0x5930` | `./binary` |
|    new | +1.00ms | 0.0% → 10.0% | 0ms → 1.0ms |   0 → 1 | `0x58f8` | `./binary` |

##### `0x4b98` (`./binary`)

| Change |   Delta |            % |        Time | Samples | Callee    | Location                                         |
| -----: | ------: | -----------: | ----------: | ------: | --------- | ------------------------------------------------ |
|    new | +6.01ms | 0.0% → 75.0% | 0ms → 6.0ms |   0 → 6 | `0xa2cac` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
|    new | +2.00ms | 0.0% → 25.0% | 0ms → 2.0ms |   0 → 2 | `0xa2c9c` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |

##### `0x12150` (`./binary`)

|  Change |     Delta |            % |          Time | Samples | Callee    | Location   |
| ------: | --------: | -----------: | ------------: | ------: | --------- | ---------- |
| removed | -318.32ms | 85.3% → 0.0% | 318.3ms → 0ms | 318 → 0 | `0x11cd0` | `./binary` |
| removed |  -38.04ms | 10.2% → 0.0% |  38.0ms → 0ms |  38 → 0 | `0x11ec0` | `./binary` |
| removed |   -5.01ms |  1.3% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x11eb8` | `./binary` |
| removed |   -4.00ms |  1.1% → 0.0% |   4.0ms → 0ms |   4 → 0 | `0x11cf8` | `./binary` |
| removed |   -2.00ms |  0.5% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0x11bb4` | `./binary` |

##### `0x11cd0` (`./binary`)

|  Change |     Delta |            % |          Time | Samples | Callee    | Location   |
| ------: | --------: | -----------: | ------------: | ------: | --------- | ---------- |
| removed | -225.23ms | 70.8% → 0.0% | 225.2ms → 0ms | 225 → 0 | `0x11b44` | `./binary` |
| removed |  -66.07ms | 20.8% → 0.0% |  66.1ms → 0ms |  66 → 0 | `0x11b08` | `./binary` |
| removed |   -5.01ms |  1.6% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x11a44` | `./binary` |
| removed |   -4.00ms |  1.3% → 0.0% |   4.0ms → 0ms |   4 → 0 | `0x11b00` | `./binary` |
| removed |   -4.00ms |  1.3% → 0.0% |   4.0ms → 0ms |   4 → 0 | `0x11a14` | `./binary` |

##### `0x11b44` (`./binary`)

|  Change |    Delta |            % |         Time | Samples | Callee    | Location   |
| ------: | -------: | -----------: | -----------: | ------: | --------- | ---------- |
| removed | -86.09ms | 38.2% → 0.0% | 86.1ms → 0ms |  86 → 0 | `0x112e0` | `./binary` |
| removed | -10.01ms |  4.4% → 0.0% | 10.0ms → 0ms |  10 → 0 | `0xc9c4`  | `./binary` |
| removed |  -9.01ms |  4.0% → 0.0% |  9.0ms → 0ms |   9 → 0 | `0xc86c`  | `./binary` |
| removed |  -7.01ms |  3.1% → 0.0% |  7.0ms → 0ms |   7 → 0 | `0xe5a4`  | `./binary` |
| removed |  -6.01ms |  2.7% → 0.0% |  6.0ms → 0ms |   6 → 0 | `0x11268` | `./binary` |

##### `0x112e0` (`./binary`)

|  Change |    Delta |            % |         Time | Samples | Callee    | Location   |
| ------: | -------: | -----------: | -----------: | ------: | --------- | ---------- |
| removed | -47.05ms | 54.7% → 0.0% | 47.0ms → 0ms |  47 → 0 | `0x10f78` | `./binary` |
| removed | -26.03ms | 30.2% → 0.0% | 26.0ms → 0ms |  26 → 0 | `0x10f48` | `./binary` |
| removed |  -3.00ms |  3.5% → 0.0% |  3.0ms → 0ms |   3 → 0 | `0x10f7c` | `./binary` |
| removed |  -2.00ms |  2.3% → 0.0% |  2.0ms → 0ms |   2 → 0 | `0x10f30` | `./binary` |
| removed |  -2.00ms |  2.3% → 0.0% |  2.0ms → 0ms |   2 → 0 | `0x10e68` | `./binary` |

##### `0x11b08` (`./binary`)

|  Change |    Delta |            % |         Time | Samples | Callee   | Location   |
| ------: | -------: | -----------: | -----------: | ------: | -------- | ---------- |
| removed | -12.01ms | 18.2% → 0.0% | 12.0ms → 0ms |  12 → 0 | `0x4c30` | `./binary` |
| removed |  -8.01ms | 12.1% → 0.0% |  8.0ms → 0ms |   8 → 0 | `0x4dbc` | `./binary` |
| removed |  -6.01ms |  9.1% → 0.0% |  6.0ms → 0ms |   6 → 0 | `0x4e50` | `./binary` |
| removed |  -6.01ms |  9.1% → 0.0% |  6.0ms → 0ms |   6 → 0 | `0x4c20` | `./binary` |
| removed |  -5.01ms |  7.6% → 0.0% |  5.0ms → 0ms |   5 → 0 | `0x4840` | `./binary` |

##### `0x10f78` (`./binary`)

|  Change |   Delta |            % |        Time | Samples | Callee     | Location                                         |
| ------: | ------: | -----------: | ----------: | ------: | ---------- | ------------------------------------------------ |
| removed | -9.01ms | 19.1% → 0.0% | 9.0ms → 0ms |   9 → 0 | `0x137f80` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| removed | -8.01ms | 17.0% → 0.0% | 8.0ms → 0ms |   8 → 0 | `0xf6bc`   | `./binary`                                       |
| removed | -4.00ms |  8.5% → 0.0% | 4.0ms → 0ms |   4 → 0 | `0xf4a0`   | `./binary`                                       |
| removed | -3.00ms |  6.4% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0xf708`   | `./binary`                                       |
| removed | -3.00ms |  6.4% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0xf6f4`   | `./binary`                                       |

##### `0x12108` (`./binary`)

|  Change |    Delta |            % |         Time | Samples | Callee     | Location                                         |
| ------: | -------: | -----------: | -----------: | ------: | ---------- | ------------------------------------------------ |
| removed | -13.01ms | 29.5% → 0.0% | 13.0ms → 0ms |  13 → 0 | `0x50d8`   | `./binary`                                       |
| removed | -11.01ms | 25.0% → 0.0% | 11.0ms → 0ms |  11 → 0 | `0x9d100`  | `/usr/lib/aarch64-linux-gnu/libc.so.6`           |
| removed |  -9.01ms | 20.5% → 0.0% |  9.0ms → 0ms |   9 → 0 | `0x137f20` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| removed |  -3.00ms |  6.8% → 0.0% |  3.0ms → 0ms |   3 → 0 | `0x9a104`  | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| removed |  -2.00ms |  4.5% → 0.0% |  2.0ms → 0ms |   2 → 0 | `0x505c`   | `./binary`                                       |

##### `0x11ec0` (`./binary`)

|  Change |    Delta |            % |         Time | Samples | Callee    | Location                               |
| ------: | -------: | -----------: | -----------: | ------: | --------- | -------------------------------------- |
| removed | -11.01ms | 28.9% → 0.0% | 11.0ms → 0ms |  11 → 0 | `0x9e6c0` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| removed |  -6.01ms | 15.8% → 0.0% |  6.0ms → 0ms |   6 → 0 | `0x5424`  | `./binary`                             |
| removed |  -3.00ms |  7.9% → 0.0% |  3.0ms → 0ms |   3 → 0 | `0x10260` | `./binary`                             |
| removed |  -2.00ms |  5.3% → 0.0% |  2.0ms → 0ms |   2 → 0 | `0x51e8`  | `./binary`                             |
| removed |  -2.00ms |  5.3% → 0.0% |  2.0ms → 0ms |   2 → 0 | `0x5420`  | `./binary`                             |

##### `0x10f48` (`./binary`)

|  Change |   Delta |            % |        Time | Samples | Callee   | Location   |
| ------: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
| removed | -3.00ms | 11.5% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0x80c8` | `./binary` |
| removed | -3.00ms | 11.5% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0x7f54` | `./binary` |
| removed | -3.00ms | 11.5% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0x7d48` | `./binary` |
| removed | -3.00ms | 11.5% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0x7d6c` | `./binary` |
| removed | -1.00ms |  3.8% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x7c8c` | `./binary` |

##### `0x12140` (`./binary`)

|  Change |   Delta |            % |        Time | Samples | Callee   | Location   |
| ------: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
| removed | -5.01ms | 25.0% → 0.0% | 5.0ms → 0ms |   5 → 0 | `0x5464` | `./binary` |
| removed | -4.00ms | 20.0% → 0.0% | 4.0ms → 0ms |   4 → 0 | `0x53e4` | `./binary` |
| removed | -3.00ms | 15.0% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0x5440` | `./binary` |
| removed | -2.00ms | 10.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x5424` | `./binary` |
| removed | -2.00ms | 10.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x53c8` | `./binary` |

##### `0x50d8` (`./binary`)

|  Change |    Delta |            % |         Time | Samples | Callee    | Location                                         |
| ------: | -------: | -----------: | -----------: | ------: | --------- | ------------------------------------------------ |
| removed | -12.01ms | 92.3% → 0.0% | 12.0ms → 0ms |  12 → 0 | `0xa2cac` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| removed |  -1.00ms |  7.7% → 0.0% |  1.0ms → 0ms |   1 → 0 | `0xa2c9c` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |

##### `0xc9c4` (`./binary`)

|  Change |   Delta |            % |        Time | Samples | Callee   | Location   |
| ------: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
| removed | -6.01ms | 60.0% → 0.0% | 6.0ms → 0ms |   6 → 0 | `0x5230` | `./binary` |
| removed | -2.00ms | 20.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x5254` | `./binary` |
| removed | -1.00ms | 10.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x5270` | `./binary` |
| removed | -1.00ms | 10.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x51e8` | `./binary` |

##### `0xc86c` (`./binary`)

|  Change |   Delta |            % |        Time | Samples | Callee   | Location   |
| ------: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
| removed | -4.00ms | 44.4% → 0.0% | 4.0ms → 0ms |   4 → 0 | `0x75f4` | `./binary` |
| removed | -3.00ms | 33.3% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0x7624` | `./binary` |
| removed | -2.00ms | 22.2% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x74dc` | `./binary` |

##### `0x4dbc` (`./binary`)

|  Change |   Delta |            % |        Time | Samples | Callee   | Location   |
| ------: | ------: | -----------: | ----------: | ------: | -------- | ---------- |
| removed | -3.00ms | 37.5% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0x4850` | `./binary` |
| removed | -2.00ms | 25.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x4934` | `./binary` |
| removed | -1.00ms | 12.5% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x48ec` | `./binary` |
| removed | -1.00ms | 12.5% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x48e4` | `./binary` |
| removed | -1.00ms | 12.5% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x485c` | `./binary` |

##### `0x1b18` (`./binary`)

|  Change |   Delta |             % |          Time | Samples | Callee    | Location                               |
| ------: | ------: | ------------: | ------------: | ------: | --------- | -------------------------------------- |
|  -77.8% | -7.01ms | 64.3% → 33.3% | 9.0ms → 2.0ms |   9 → 2 | `0x92a9c` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| removed | -2.00ms |  14.3% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0x92aa0` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  -33.3% | -1.00ms | 21.4% → 33.3% | 3.0ms → 2.0ms |   3 → 2 | `0x929e0` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|     new | +1.00ms |  0.0% → 16.7% |   0ms → 1.0ms |   0 → 1 | `0x92a58` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|     new | +1.00ms |  0.0% → 16.7% |   0ms → 1.0ms |   0 → 1 | `0x92aa4` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0xa2cac` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |            % |        Time | Samples | Callee    | Location                               |
| ------: | ------: | -----------: | ----------: | ------: | --------- | -------------------------------------- |
| removed | -3.00ms | 25.0% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0x92274` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| removed | -2.00ms | 16.7% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x923f0` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `0x92a9c` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |          Time | Samples | Callee    | Location                               |
| ------: | ------: | ------------: | ------------: | ------: | --------- | -------------------------------------- |
|  -62.5% | -5.01ms | 80.0% → 75.0% | 8.0ms → 3.0ms |   8 → 3 | `0x8faf4` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| removed | -1.00ms |  10.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x8fb44` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in time spent in their leaf frame.

Common call stack: `0x27744` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0x1c30` (`./binary`)

| Change |    Delta |           % |         Time | Samples | Call stack                                                                                                                |
| -----: | -------: | ----------: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------------- |
|    new | +14.01ms | 0.0% → 2.6% | 0ms → 14.0ms |  0 → 14 | `0x46f0` (`./binary`) ← `0x13620` ← `0x13b80` ← `0x1ab4`                                                                  |
|    new | +14.01ms | 0.0% → 2.6% | 0ms → 14.0ms |  0 → 14 | `0x4f24` (`./binary`) ← `0x13b70` ← `0x1ab4`                                                                              |
|    new | +11.01ms | 0.0% → 2.0% | 0ms → 11.0ms |  0 → 11 | `0x9d100` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `0x13b38` (`./binary`) ← `0x1ab4`                                    |
|    new | +11.01ms | 0.0% → 2.0% | 0ms → 11.0ms |  0 → 11 | `0x137f80` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`) ← `0x115dc` (`./binary`) ← `0x1364c` ← `0x13b80` ← `0x1ab4` |
|    new | +10.01ms | 0.0% → 1.9% | 0ms → 10.0ms |  0 → 10 | `0x9e6c0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `0x1388c` (`./binary`) ← `0x13b80` ← `0x1a6c`                        |
|    new |  +7.01ms | 0.0% → 1.3% |  0ms → 7.0ms |   0 → 7 | `0x12954` (`./binary`) ← `0x1364c` ← `0x13b80` ← `0x1ab4`                                                                 |
|    new |  +7.01ms | 0.0% → 1.3% |  0ms → 7.0ms |   0 → 7 | `0x12bbc` (`./binary`) ← `0x1364c` ← `0x13b80` ← `0x1ab4`                                                                 |
|    new |  +7.01ms | 0.0% → 1.3% |  0ms → 7.0ms |   0 → 7 | `0x4ee4` (`./binary`) ← `0x1388c` ← `0x13b80` ← `0x1ab4`                                                                  |
|    new |  +7.01ms | 0.0% → 1.3% |  0ms → 7.0ms |   0 → 7 | `0x13644` (`./binary`) ← `0x13b80` ← `0x1ab4`                                                                             |
|    new |  +7.01ms | 0.0% → 1.3% |  0ms → 7.0ms |   0 → 7 | `0x4750` (`./binary`) ← `0x13620` ← `0x13b80` ← `0x1ab4`                                                                  |
|    new |  +7.01ms | 0.0% → 1.3% |  0ms → 7.0ms |   0 → 7 | `0x4cf0` (`./binary`) ← `0xa9a8` ← `0x1364c` ← `0x13b80` ← `0x1ab4`                                                       |
|    new |  +7.01ms | 0.0% → 1.3% |  0ms → 7.0ms |   0 → 7 | `0x4300` (`./binary`) ← `0x13620` ← `0x13b80` ← `0x1ab4`                                                                  |
|    new |  +6.01ms | 0.0% → 1.1% |  0ms → 6.0ms |   0 → 6 | `0x12b30` (`./binary`) ← `0x1364c` ← `0x13b80` ← `0x1ab4`                                                                 |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0x134a8` (`./binary`) ← `0x13b80` ← `0x1ab4`                                                                             |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0x4cf8` (`./binary`) ← `0xa9a8` ← `0x1364c` ← `0x13b80` ← `0x1ab4`                                                       |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0x9d100` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `0x13b38` (`./binary`) ← `0x1a6c`                                    |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0x12990` (`./binary`) ← `0x1364c` ← `0x13b80` ← `0x1ab4`                                                                 |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0x13734` (`./binary`) ← `0x13b80` ← `0x1ab4`                                                                             |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0x13ad0` (`./binary`) ← `0x1ab4`                                                                                         |
|    new |  +5.01ms | 0.0% → 0.9% |  0ms → 5.0ms |   0 → 5 | `0x137f20` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`) ← `0x13b38` (`./binary`) ← `0x1a6c`                         |

### Improvements

Call stacks with the largest decrease in time spent in their leaf frame.

Common call stack: `0x27744` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `0x27818` ← `0x1c30` (`./binary`)

|  Change |    Delta |           % |          Time | Samples | Call stack                                                                                                                                                       |
| ------: | -------: | ----------: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -12.01ms | 2.4% → 0.0% |  12.0ms → 0ms |  12 → 0 | `0x4c30` (`./binary`) ← `0x11b08` ← `0x11cd0` ← `0x12150` ← `0x1ab4`                                                                                             |
| removed | -11.01ms | 2.2% → 0.0% |  11.0ms → 0ms |  11 → 0 | `0x9e6c0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `0x11ec0` (`./binary`) ← `0x12150` ← `0x1a6c`                                                               |
| removed |  -9.01ms | 1.8% → 0.0% |   9.0ms → 0ms |   9 → 0 | `0x137f80` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`) ← `0x10f78` (`./binary`) ← `0x112e0` ← `0x11b44` ← `0x11cd0` ← `0x12150` ← `0x1ab4`                |
| removed |  -7.01ms | 1.4% → 0.0% |   7.0ms → 0ms |   7 → 0 | `0xe5a4` (`./binary`) ← `0x11b44` ← `0x11cd0` ← `0x12150` ← `0x1ab4`                                                                                             |
| removed |  -7.01ms | 1.4% → 0.0% |   7.0ms → 0ms |   7 → 0 | `0x137f20` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`) ← `0x12108` (`./binary`) ← `0x1ab4`                                                                |
| removed |  -7.01ms | 1.4% → 0.0% |   7.0ms → 0ms |   7 → 0 | `0x120b0` (`./binary`) ← `0x1ab4`                                                                                                                                |
| removed |  -6.01ms | 1.2% → 0.0% |   6.0ms → 0ms |   6 → 0 | `0x4c20` (`./binary`) ← `0x11b08` ← `0x11cd0` ← `0x12150` ← `0x1ab4`                                                                                             |
| removed |  -6.01ms | 1.2% → 0.0% |   6.0ms → 0ms |   6 → 0 | `0x9d100` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `0x12108` (`./binary`) ← `0x1ab4`                                                                           |
| removed |  -6.01ms | 1.2% → 0.0% |   6.0ms → 0ms |   6 → 0 | `0x12128` (`./binary`)                                                                                                                                           |
| removed |  -6.01ms | 1.2% → 0.0% |   6.0ms → 0ms |   6 → 0 | `0x11268` (`./binary`) ← `0x11b44` ← `0x11cd0` ← `0x12150` ← `0x1ab4`                                                                                            |
| removed |  -6.01ms | 1.2% → 0.0% |   6.0ms → 0ms |   6 → 0 | `0xe134` (`./binary`) ← `0x11b44` ← `0x11cd0` ← `0x12150` ← `0x1ab4`                                                                                             |
| removed |  -6.01ms | 1.2% → 0.0% |   6.0ms → 0ms |   6 → 0 | `0x5230` (`./binary`) ← `0xc9c4` ← `0x11b44` ← `0x11cd0` ← `0x12150` ← `0x1ab4`                                                                                  |
| removed |  -5.01ms | 1.0% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x11a44` (`./binary`) ← `0x11cd0` ← `0x12150` ← `0x1ab4`                                                                                                        |
| removed |  -5.01ms | 1.0% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x4840` (`./binary`) ← `0x11b08` ← `0x11cd0` ← `0x12150` ← `0x1ab4`                                                                                             |
| removed |  -5.01ms | 1.0% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x92284` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `0xa2cac` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`) ← `0x50d8` (`./binary`) ← `0x12108` ← `0x1ab4` |
| removed |  -5.01ms | 1.0% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x5424` (`./binary`) ← `0x11ec0` ← `0x12150` ← `0x1ab4`                                                                                                         |
| removed |  -5.01ms | 1.0% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x112a0` (`./binary`) ← `0x11b44` ← `0x11cd0` ← `0x12150` ← `0x1ab4`                                                                                            |
| removed |  -5.01ms | 1.0% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x4c90` (`./binary`) ← `0x11b08` ← `0x11cd0` ← `0x12150` ← `0x1ab4`                                                                                             |
| removed |  -5.01ms | 1.0% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x9d100` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `0x12108` (`./binary`) ← `0x1a6c`                                                                           |
|  -71.4% |  -5.01ms | 1.4% → 0.4% | 7.0ms → 2.0ms |   7 → 2 | `0x8faf4` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `0x92a9c` ← `0x1b18` (`./binary`)                                                                           |
