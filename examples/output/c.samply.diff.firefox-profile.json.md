# CPU and sampling profile diff

Spent 2.23s → 1.82s (-412.75ms, -18.5%) and collected 2,203 → 1,816 samples (-387 samples, -17.6%) in a 2.24s → 1.82s recording (1.00 cores busy on average).

| Category | Change |     Delta |              % |          Time |       Samples |
| -------- | -----: | --------: | -------------: | ------------: | ------------: |
| Ours     | -18.5% | -412.74ms | 100.0% → 99.9% | 2.23s → 1.82s | 2,199 → 1,812 |
| Native   |  -0.5% |   -5.00µs |   <0.1% → 0.1% |         1.0ms |             4 |

Paths starting with `./` or `../` are relative to `/src/zstd/programs/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 2.23s → 1.82s (100.0% → 99.9%) 0x81a4f at /usr/lib/aarch64-linux-gnu/libc.so.6
    ├── 2.23s → 0ms (100.0% → 0.0%) 0x9cef at ./zstd
    │   ├── … 1.88s → 0ms (84.1% → 0.0%) 0x1108f at ./zstd
    │   │   ├── 1.53s → 0ms (68.7% → 0.0%) 0x59273
    │   │   │   ├── 321.6ms → 0ms (14.4% → 0.0%, self 17.7% → 0.0% globally) 0x5f800
    │   │   │   ├── 296.9ms → 0ms (13.3% → 0.0%, self 16.4% → 0.0% globally) 0x5fab8
    │   │   │   ├── 293.1ms → 0ms (13.1% → 0.0%, self 16.4% → 0.0% globally) 0x5f848
    │   │   │   ├── 210.0ms → 0ms (9.4% → 0.0%, self 11.4% → 0.0% globally) 0x5fadc
    │   │   │   ├── 96.3ms → 0ms (4.3% → 0.0%, self 4.9% → 0.0% globally) 0x5f838
    │   │   │   ├── 63.6ms → 0ms (2.8% → 0.0%, self 3.5% → 0.0% globally) 0x5fb10
    │   │   │   ├── 44.6ms → 0ms (2.0% → 0.0%) 0x5f7e0
    │   │   │   ├── 42.3ms → 0ms (1.9% → 0.0%) 0x5f86c
    │   │   │   └── 164.9ms → 0ms (7.4% → 0.0%) 44 more callees, led by (0.6% → 0.0%) 0x5f92c
    │   │   ├── 41.9ms → 0ms (1.9% → 0.0%) 0x59640
    │   │   ├── 33.0ms → 0ms (1.5% → 0.0%) 0x594d8
    │   │   ├── 27.0ms → 0ms (1.2% → 0.0%) 0x596dc
    │   │   ├── 25.4ms → 0ms (1.1% → 0.0%) 0x5960c
    │   │   └── 216.3ms → 0ms (9.7% → 0.0%) 57 more callees, led by (0.9% → 0.0%) 0x609bf
    │   └── … 344.7ms → 0ms (15.4% → 0.0%) 0x1108f at ./zstd
    │       └── 344.7ms → 0ms (15.4% → 0.0%) 25 more callees, led by (13.4% → 0.0%) 0x59273
    └── 0ms → 1.82s (0.0% → 99.9%) 0x9f1f at ./zstd
        ├── 0ms → 1.52s (0.0% → 83.5%) 0x62a5f
        │   ├── 0ms → 1.51s (0.0% → 82.7%) 0x1671f
        │   │   └── 0ms → 1.51s (0.0% → 82.7%) 0x1162f
        │   │       ├── 0ms → 1.19s (0.0% → 65.3%) 0x5a3f3
        │   │       │   ├── 0ms → 242.8ms (0.0% → 13.3%, self 0.0% → 17.4% globally) 0x60980
        │   │       │   ├── 0ms → 241.9ms (0.0% → 13.3%, self 0.0% → 16.0% globally) 0x609c8
        │   │       │   ├── 0ms → 239.9ms (0.0% → 13.2%, self 0.0% → 16.7% globally) 0x60c38
        │   │       │   ├── 0ms → 180.2ms (0.0% → 9.9%, self 0.0% → 11.9% globally) 0x60c5c
        │   │       │   ├── 0ms → 63.9ms (0.0% → 3.5%) 0x609b8
        │   │       │   ├── 0ms → 51.0ms (0.0% → 2.8%) 0x60c90
        │   │       │   ├── 0ms → 29.9ms (0.0% → 1.6%) 0x609ec
        │   │       │   └── 0ms → 139.6ms (0.0% → 7.7%) 41 more callees, led by (0.0% → 1.1%) 0x60a08
        │   │       ├── 0ms → 31.0ms (0.0% → 1.7%) 0x5a65c
        │   │       ├── 0ms → 30.9ms (0.0% → 1.7%) 0x5a85c
        │   │       ├── 0ms → 26.0ms (0.0% → 1.4%) 0x5a7c0
        │   │       └── 0ms → 228.2ms (0.0% → 12.5%) 56 more callees, led by (0.0% → 1.1%) 0x5a78c
        │   └── 0ms → 8.0ms (0.0% → 0.4%) 0x168b7
        └── … 0ms → 295.9ms (0.0% → 16.3%) 0x1162f at ./zstd
            └── 0ms → 295.9ms (0.0% → 16.3%) 19 more callees, led by (0.0% → 14.1%) 0x5a3f3
```

## CPU

### Hottest functions

#### Self time

##### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

###### Ours

| Change |     Delta |            % |          Time | Function  | Location |
| -----: | --------: | -----------: | ------------: | --------- | -------- |
|    new | +315.79ms | 0.0% → 17.4% | 0ms → 315.8ms | `0x60980` | `./zstd` |
|    new | +303.81ms | 0.0% → 16.7% | 0ms → 303.8ms | `0x60c38` | `./zstd` |
|    new | +291.88ms | 0.0% → 16.0% | 0ms → 291.9ms | `0x609c8` | `./zstd` |
|    new | +216.25ms | 0.0% → 11.9% | 0ms → 216.2ms | `0x60c5c` | `./zstd` |
|    new |  +71.88ms |  0.0% → 3.9% |  0ms → 71.9ms | `0x609b8` | `./zstd` |
|    new |  +59.03ms |  0.0% → 3.2% |  0ms → 59.0ms | `0x60c90` | `./zstd` |
|    new |  +37.94ms |  0.0% → 2.1% |  0ms → 37.9ms | `0x5a85c` | `./zstd` |
|    new |  +33.98ms |  0.0% → 1.9% |  0ms → 34.0ms | `0x5a65c` | `./zstd` |
|    new |  +31.97ms |  0.0% → 1.8% |  0ms → 32.0ms | `0x5a7c0` | `./zstd` |
|    new |  +31.92ms |  0.0% → 1.8% |  0ms → 31.9ms | `0x609ec` | `./zstd` |
|    new |  +26.97ms |  0.0% → 1.5% |  0ms → 27.0ms | `0x60a08` | `./zstd` |
|    new |  +23.99ms |  0.0% → 1.3% |  0ms → 24.0ms | `0x5a78c` | `./zstd` |
|    new |  +22.10ms |  0.0% → 1.2% |  0ms → 22.1ms | `0x5a7a8` | `./zstd` |
|    new |  +21.60ms |  0.0% → 1.2% |  0ms → 21.6ms | `0x60960` | `./zstd` |
|    new |  +19.98ms |  0.0% → 1.1% |  0ms → 20.0ms | `0x5a838` | `./zstd` |
|    new |  +13.99ms |  0.0% → 0.8% |  0ms → 14.0ms | `0x60978` | `./zstd` |
|    new |  +11.97ms |  0.0% → 0.7% |  0ms → 12.0ms | `0x5a6d8` | `./zstd` |
|    new |   +9.00ms |  0.0% → 0.5% |   0ms → 9.0ms | `0x60acc` | `./zstd` |
|    new |   +8.99ms |  0.0% → 0.5% |   0ms → 9.0ms | `0x58908` | `./zstd` |
|    new |   +8.00ms |  0.0% → 0.4% |   0ms → 8.0ms | `0x60c88` | `./zstd` |

##### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

###### Ours

|  Change |     Delta |            % |          Time | Function  | Location |
| ------: | --------: | -----------: | ------------: | --------- | -------- |
| removed | -395.55ms | 17.7% → 0.0% | 395.6ms → 0ms | `0x5f800` | `./zstd` |
| removed | -367.04ms | 16.4% → 0.0% | 367.0ms → 0ms | `0x5f848` | `./zstd` |
| removed | -365.82ms | 16.4% → 0.0% | 365.8ms → 0ms | `0x5fab8` | `./zstd` |
| removed | -254.41ms | 11.4% → 0.0% | 254.4ms → 0ms | `0x5fadc` | `./zstd` |
| removed | -110.33ms |  4.9% → 0.0% | 110.3ms → 0ms | `0x5f838` | `./zstd` |
| removed |  -77.36ms |  3.5% → 0.0% |  77.4ms → 0ms | `0x5fb10` | `./zstd` |
| removed |  -47.64ms |  2.1% → 0.0% |  47.6ms → 0ms | `0x5f7e0` | `./zstd` |
| removed |  -46.30ms |  2.1% → 0.0% |  46.3ms → 0ms | `0x5f86c` | `./zstd` |
| removed |  -43.94ms |  2.0% → 0.0% |  43.9ms → 0ms | `0x59640` | `./zstd` |
| removed |  -34.96ms |  1.6% → 0.0% |  35.0ms → 0ms | `0x594d8` | `./zstd` |
| removed |  -31.98ms |  1.4% → 0.0% |  32.0ms → 0ms | `0x596dc` | `./zstd` |
| removed |  -28.80ms |  1.3% → 0.0% |  28.8ms → 0ms | `0x5960c` | `./zstd` |
| removed |  -18.97ms |  0.8% → 0.0% |  19.0ms → 0ms | `0x596b8` | `./zstd` |
| removed |  -15.13ms |  0.7% → 0.0% |  15.1ms → 0ms | `0x5fac4` | `./zstd` |
| removed |  -13.56ms |  0.6% → 0.0% |  13.6ms → 0ms | `0x5f92c` | `./zstd` |
| removed |  -13.44ms |  0.6% → 0.0% |  13.4ms → 0ms | `0x59628` | `./zstd` |
| removed |  -11.99ms |  0.5% → 0.0% |  12.0ms → 0ms | `0x5f820` | `./zstd` |
| removed |  -11.36ms |  0.5% → 0.0% |  11.4ms → 0ms | `0x5f7ac` | `./zstd` |
| removed |  -11.14ms |  0.5% → 0.0% |  11.1ms → 0ms | `0x5961c` | `./zstd` |
| removed |  -10.98ms |  0.5% → 0.0% |  11.0ms → 0ms | `0x5f94c` | `./zstd` |

##### Callers

Callers with the largest change in contribution to each function's self time. Inlining can make caller attribution imprecise.

###### `0x60980` (`./zstd`)

| Change |     Delta |             % |          Time | Caller    | Location |
| -----: | --------: | ------------: | ------------: | --------- | -------- |
|    new | +315.79ms | 0.0% → 100.0% | 0ms → 315.8ms | `0x5a3f3` | `./zstd` |

###### `0x60c38` (`./zstd`)

| Change |     Delta |             % |          Time | Caller    | Location |
| -----: | --------: | ------------: | ------------: | --------- | -------- |
|    new | +303.81ms | 0.0% → 100.0% | 0ms → 303.8ms | `0x5a3f3` | `./zstd` |

###### `0x609c8` (`./zstd`)

| Change |     Delta |            % |          Time | Caller    | Location |
| -----: | --------: | -----------: | ------------: | --------- | -------- |
|    new | +290.88ms | 0.0% → 99.7% | 0ms → 290.9ms | `0x5a3f3` | `./zstd` |
|    new |   +1.00ms |  0.0% → 0.3% |   0ms → 1.0ms | `0x59de7` | `./zstd` |

###### `0x60c5c` (`./zstd`)

| Change |     Delta |             % |          Time | Caller    | Location |
| -----: | --------: | ------------: | ------------: | --------- | -------- |
|    new | +216.25ms | 0.0% → 100.0% | 0ms → 216.2ms | `0x5a3f3` | `./zstd` |

###### `0x609b8` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +71.88ms | 0.0% → 100.0% | 0ms → 71.9ms | `0x5a3f3` | `./zstd` |

###### `0x60c90` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +59.03ms | 0.0% → 100.0% | 0ms → 59.0ms | `0x5a3f3` | `./zstd` |

###### `0x5a85c` (`./zstd`)

| Change |    Delta |            % |         Time | Caller    | Location |
| -----: | -------: | -----------: | -----------: | --------- | -------- |
|    new | +36.94ms | 0.0% → 97.4% | 0ms → 36.9ms | `0x1162f` | `./zstd` |
|    new |  +1.00ms |  0.0% → 2.6% |  0ms → 1.0ms | `0x61b3f` | `./zstd` |

###### `0x5a65c` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +33.98ms | 0.0% → 100.0% | 0ms → 34.0ms | `0x1162f` | `./zstd` |

###### `0x5a7c0` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +31.97ms | 0.0% → 100.0% | 0ms → 32.0ms | `0x1162f` | `./zstd` |

###### `0x609ec` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +31.92ms | 0.0% → 100.0% | 0ms → 31.9ms | `0x5a3f3` | `./zstd` |

###### `0x60a08` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +26.97ms | 0.0% → 100.0% | 0ms → 27.0ms | `0x5a3f3` | `./zstd` |

###### `0x5a78c` (`./zstd`)

| Change |    Delta |            % |         Time | Caller    | Location |
| -----: | -------: | -----------: | -----------: | --------- | -------- |
|    new | +22.99ms | 0.0% → 95.8% | 0ms → 23.0ms | `0x1162f` | `./zstd` |
|    new |  +1.00ms |  0.0% → 4.2% |  0ms → 1.0ms | `0x61b3f` | `./zstd` |

###### `0x5a7a8` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +22.10ms | 0.0% → 100.0% | 0ms → 22.1ms | `0x1162f` | `./zstd` |

###### `0x60960` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +21.60ms | 0.0% → 100.0% | 0ms → 21.6ms | `0x5a3f3` | `./zstd` |

###### `0x5a838` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +19.98ms | 0.0% → 100.0% | 0ms → 20.0ms | `0x1162f` | `./zstd` |

###### `0x60978` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +13.99ms | 0.0% → 100.0% | 0ms → 14.0ms | `0x5a3f3` | `./zstd` |

###### `0x5a6d8` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +11.97ms | 0.0% → 100.0% | 0ms → 12.0ms | `0x1162f` | `./zstd` |

###### `0x60acc` (`./zstd`)

| Change |   Delta |             % |        Time | Caller    | Location |
| -----: | ------: | ------------: | ----------: | --------- | -------- |
|    new | +9.00ms | 0.0% → 100.0% | 0ms → 9.0ms | `0x5a3f3` | `./zstd` |

###### `0x58908` (`./zstd`)

| Change |   Delta |            % |        Time | Caller    | Location |
| -----: | ------: | -----------: | ----------: | --------- | -------- |
|    new | +4.00ms | 0.0% → 44.4% | 0ms → 4.0ms | `0x5a30f` | `./zstd` |
|    new | +3.00ms | 0.0% → 33.3% | 0ms → 3.0ms | `0x5a3c7` | `./zstd` |
|    new | +1.00ms | 0.0% → 11.1% | 0ms → 1.0ms | `0x5a4f7` | `./zstd` |
|    new | +1.00ms | 0.0% → 11.1% | 0ms → 1.0ms | `0x5a32b` | `./zstd` |

###### `0x60c88` (`./zstd`)

| Change |   Delta |             % |        Time | Caller    | Location |
| -----: | ------: | ------------: | ----------: | --------- | -------- |
|    new | +8.00ms | 0.0% → 100.0% | 0ms → 8.0ms | `0x5a3f3` | `./zstd` |

###### `0x5f800` (`./zstd`)

|  Change |     Delta |             % |          Time | Caller    | Location |
| ------: | --------: | ------------: | ------------: | --------- | -------- |
| removed | -395.55ms | 100.0% → 0.0% | 395.6ms → 0ms | `0x59273` | `./zstd` |

###### `0x5f848` (`./zstd`)

|  Change |     Delta |             % |          Time | Caller    | Location |
| ------: | --------: | ------------: | ------------: | --------- | -------- |
| removed | -367.04ms | 100.0% → 0.0% | 367.0ms → 0ms | `0x59273` | `./zstd` |

###### `0x5fab8` (`./zstd`)

|  Change |     Delta |             % |          Time | Caller    | Location |
| ------: | --------: | ------------: | ------------: | --------- | -------- |
| removed | -365.82ms | 100.0% → 0.0% | 365.8ms → 0ms | `0x59273` | `./zstd` |

###### `0x5fadc` (`./zstd`)

|  Change |     Delta |             % |          Time | Caller    | Location |
| ------: | --------: | ------------: | ------------: | --------- | -------- |
| removed | -254.41ms | 100.0% → 0.0% | 254.4ms → 0ms | `0x59273` | `./zstd` |

###### `0x5f838` (`./zstd`)

|  Change |     Delta |             % |          Time | Caller    | Location |
| ------: | --------: | ------------: | ------------: | --------- | -------- |
| removed | -110.33ms | 100.0% → 0.0% | 110.3ms → 0ms | `0x59273` | `./zstd` |

###### `0x5fb10` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -77.36ms | 100.0% → 0.0% | 77.4ms → 0ms | `0x59273` | `./zstd` |

###### `0x5f7e0` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -47.64ms | 100.0% → 0.0% | 47.6ms → 0ms | `0x59273` | `./zstd` |

###### `0x5f86c` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -46.30ms | 100.0% → 0.0% | 46.3ms → 0ms | `0x59273` | `./zstd` |

###### `0x59640` (`./zstd`)

|  Change |    Delta |            % |         Time | Caller    | Location |
| ------: | -------: | -----------: | -----------: | --------- | -------- |
| removed | -42.94ms | 97.7% → 0.0% | 42.9ms → 0ms | `0x1108f` | `./zstd` |
| removed |  -1.00ms |  2.3% → 0.0% |  1.0ms → 0ms | `0x609bf` | `./zstd` |

###### `0x594d8` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -34.96ms | 100.0% → 0.0% | 35.0ms → 0ms | `0x1108f` | `./zstd` |

###### `0x596dc` (`./zstd`)

|  Change |    Delta |            % |         Time | Caller    | Location |
| ------: | -------: | -----------: | -----------: | --------- | -------- |
| removed | -30.98ms | 96.9% → 0.0% | 31.0ms → 0ms | `0x1108f` | `./zstd` |
| removed |  -1.00ms |  3.1% → 0.0% |  1.0ms → 0ms | `0x609bf` | `./zstd` |

###### `0x5960c` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -28.80ms | 100.0% → 0.0% | 28.8ms → 0ms | `0x1108f` | `./zstd` |

###### `0x596b8` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -18.97ms | 100.0% → 0.0% | 19.0ms → 0ms | `0x1108f` | `./zstd` |

###### `0x5fac4` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -15.13ms | 100.0% → 0.0% | 15.1ms → 0ms | `0x59273` | `./zstd` |

###### `0x5f92c` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -13.56ms | 100.0% → 0.0% | 13.6ms → 0ms | `0x59273` | `./zstd` |

###### `0x59628` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -13.44ms | 100.0% → 0.0% | 13.4ms → 0ms | `0x1108f` | `./zstd` |

###### `0x5f820` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -11.99ms | 100.0% → 0.0% | 12.0ms → 0ms | `0x59273` | `./zstd` |

###### `0x5f7ac` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -11.36ms | 100.0% → 0.0% | 11.4ms → 0ms | `0x59273` | `./zstd` |

###### `0x5961c` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -11.14ms | 100.0% → 0.0% | 11.1ms → 0ms | `0x1108f` | `./zstd` |

###### `0x5f94c` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -10.98ms | 100.0% → 0.0% | 11.0ms → 0ms | `0x59273` | `./zstd` |

#### Total time

##### Regressions

Functions with the largest increase in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

###### Ours

| Change |     Delta |            % |          Time | Function  | Location |
| -----: | --------: | -----------: | ------------: | --------- | -------- |
|    new |   +1.819s | 0.0% → 99.9% |   0ms → 1.82s | `0x9f1f`  | `./zstd` |
|    new |   +1.801s | 0.0% → 99.0% |   0ms → 1.80s | `0x1162f` | `./zstd` |
|    new |   +1.801s | 0.0% → 99.0% |   0ms → 1.80s | `0x1671f` | `./zstd` |
|    new |   +1.519s | 0.0% → 83.5% |   0ms → 1.52s | `0x62a5f` | `./zstd` |
|    new |   +1.454s | 0.0% → 79.9% |   0ms → 1.45s | `0x5a3f3` | `./zstd` |
|    new | +315.79ms | 0.0% → 17.4% | 0ms → 315.8ms | `0x60980` | `./zstd` |
|    new | +303.81ms | 0.0% → 16.7% | 0ms → 303.8ms | `0x60c38` | `./zstd` |
|    new | +299.86ms | 0.0% → 16.5% | 0ms → 299.9ms | `0x17e37` | `./zstd` |
|    new | +299.86ms | 0.0% → 16.5% | 0ms → 299.9ms | `0x62d33` | `./zstd` |
|    new | +291.88ms | 0.0% → 16.0% | 0ms → 291.9ms | `0x609c8` | `./zstd` |
|    new | +216.25ms | 0.0% → 11.9% | 0ms → 216.2ms | `0x60c5c` | `./zstd` |
|    new |  +71.88ms |  0.0% → 3.9% |  0ms → 71.9ms | `0x609b8` | `./zstd` |
|    new |  +59.03ms |  0.0% → 3.2% |  0ms → 59.0ms | `0x60c90` | `./zstd` |
|    new |  +37.94ms |  0.0% → 2.1% |  0ms → 37.9ms | `0x5a85c` | `./zstd` |
|    new |  +33.98ms |  0.0% → 1.9% |  0ms → 34.0ms | `0x5a65c` | `./zstd` |
|    new |  +31.97ms |  0.0% → 1.8% |  0ms → 32.0ms | `0x5a7c0` | `./zstd` |
|    new |  +31.92ms |  0.0% → 1.8% |  0ms → 31.9ms | `0x609ec` | `./zstd` |
|    new |  +26.97ms |  0.0% → 1.5% |  0ms → 27.0ms | `0x60a08` | `./zstd` |
|    new |  +23.99ms |  0.0% → 1.3% |  0ms → 24.0ms | `0x5a78c` | `./zstd` |
|    new |  +22.10ms |  0.0% → 1.2% |  0ms → 22.1ms | `0x5a7a8` | `./zstd` |

##### Improvements

Functions with the largest decrease in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |              % |          Time | Function  | Location                               |
| ------: | --------: | -------------: | ------------: | --------- | -------------------------------------- |
| removed |   -2.232s |  100.0% → 0.0% |   2.23s → 0ms | `0x9cef`  | `./zstd`                               |
| removed |   -2.222s |   99.5% → 0.0% |   2.22s → 0ms | `0x1108f` | `./zstd`                               |
| removed |   -2.222s |   99.5% → 0.0% |   2.22s → 0ms | `0x1601f` | `./zstd`                               |
| removed |   -1.885s |   84.4% → 0.0% |   1.89s → 0ms | `0x61403` | `./zstd`                               |
| removed |   -1.845s |   82.6% → 0.0% |   1.85s → 0ms | `0x59273` | `./zstd`                               |
|  -18.5% | -412.74ms | 100.0% → 99.9% | 2.23s → 1.82s | `0x81a4f` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| removed | -395.55ms |   17.7% → 0.0% | 395.6ms → 0ms | `0x5f800` | `./zstd`                               |
| removed | -367.04ms |   16.4% → 0.0% | 367.0ms → 0ms | `0x5f848` | `./zstd`                               |
| removed | -365.82ms |   16.4% → 0.0% | 365.8ms → 0ms | `0x5fab8` | `./zstd`                               |
| removed | -345.84ms |   15.5% → 0.0% | 345.8ms → 0ms | `0x17767` | `./zstd`                               |
| removed | -345.84ms |   15.5% → 0.0% | 345.8ms → 0ms | `0x616b7` | `./zstd`                               |
| removed | -254.41ms |   11.4% → 0.0% | 254.4ms → 0ms | `0x5fadc` | `./zstd`                               |
| removed | -110.33ms |    4.9% → 0.0% | 110.3ms → 0ms | `0x5f838` | `./zstd`                               |
| removed |  -77.36ms |    3.5% → 0.0% |  77.4ms → 0ms | `0x5fb10` | `./zstd`                               |
| removed |  -47.64ms |    2.1% → 0.0% |  47.6ms → 0ms | `0x5f7e0` | `./zstd`                               |
| removed |  -46.30ms |    2.1% → 0.0% |  46.3ms → 0ms | `0x5f86c` | `./zstd`                               |
| removed |  -43.94ms |    2.0% → 0.0% |  43.9ms → 0ms | `0x59640` | `./zstd`                               |
| removed |  -34.96ms |    1.6% → 0.0% |  35.0ms → 0ms | `0x594d8` | `./zstd`                               |
| removed |  -31.98ms |    1.4% → 0.0% |  32.0ms → 0ms | `0x596dc` | `./zstd`                               |
| removed |  -28.80ms |    1.3% → 0.0% |  28.8ms → 0ms | `0x5960c` | `./zstd`                               |

###### Ours

|  Change |     Delta |             % |          Time | Function  | Location |
| ------: | --------: | ------------: | ------------: | --------- | -------- |
| removed |   -2.232s | 100.0% → 0.0% |   2.23s → 0ms | `0x9cef`  | `./zstd` |
| removed |   -2.222s |  99.5% → 0.0% |   2.22s → 0ms | `0x1108f` | `./zstd` |
| removed |   -2.222s |  99.5% → 0.0% |   2.22s → 0ms | `0x1601f` | `./zstd` |
| removed |   -1.885s |  84.4% → 0.0% |   1.89s → 0ms | `0x61403` | `./zstd` |
| removed |   -1.845s |  82.6% → 0.0% |   1.85s → 0ms | `0x59273` | `./zstd` |
| removed | -395.55ms |  17.7% → 0.0% | 395.6ms → 0ms | `0x5f800` | `./zstd` |
| removed | -367.04ms |  16.4% → 0.0% | 367.0ms → 0ms | `0x5f848` | `./zstd` |
| removed | -365.82ms |  16.4% → 0.0% | 365.8ms → 0ms | `0x5fab8` | `./zstd` |
| removed | -345.84ms |  15.5% → 0.0% | 345.8ms → 0ms | `0x17767` | `./zstd` |
| removed | -345.84ms |  15.5% → 0.0% | 345.8ms → 0ms | `0x616b7` | `./zstd` |
| removed | -254.41ms |  11.4% → 0.0% | 254.4ms → 0ms | `0x5fadc` | `./zstd` |
| removed | -110.33ms |   4.9% → 0.0% | 110.3ms → 0ms | `0x5f838` | `./zstd` |
| removed |  -77.36ms |   3.5% → 0.0% |  77.4ms → 0ms | `0x5fb10` | `./zstd` |
| removed |  -47.64ms |   2.1% → 0.0% |  47.6ms → 0ms | `0x5f7e0` | `./zstd` |
| removed |  -46.30ms |   2.1% → 0.0% |  46.3ms → 0ms | `0x5f86c` | `./zstd` |
| removed |  -43.94ms |   2.0% → 0.0% |  43.9ms → 0ms | `0x59640` | `./zstd` |
| removed |  -34.96ms |   1.6% → 0.0% |  35.0ms → 0ms | `0x594d8` | `./zstd` |
| removed |  -31.98ms |   1.4% → 0.0% |  32.0ms → 0ms | `0x596dc` | `./zstd` |
| removed |  -28.80ms |   1.3% → 0.0% |  28.8ms → 0ms | `0x5960c` | `./zstd` |
| removed |  -19.99ms |   0.9% → 0.0% |  20.0ms → 0ms | `0x609bf` | `./zstd` |

##### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x9f1f` (`./zstd`)

| Change |   Delta |             % |        Time | Caller    | Location                               |
| -----: | ------: | ------------: | ----------: | --------- | -------------------------------------- |
|    new | +1.819s | 0.0% → 100.0% | 0ms → 1.82s | `0x81a4f` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `0x1162f` (`./zstd`)

| Change |   Delta |             % |        Time | Caller    | Location |
| -----: | ------: | ------------: | ----------: | --------- | -------- |
|    new | +1.801s | 0.0% → 100.0% | 0ms → 1.80s | `0x1671f` | `./zstd` |

###### `0x1671f` (`./zstd`)

| Change |     Delta |            % |          Time | Caller    | Location |
| -----: | --------: | -----------: | ------------: | --------- | -------- |
|    new |   +1.505s | 0.0% → 83.6% |   0ms → 1.51s | `0x62a5f` | `./zstd` |
|    new | +295.86ms | 0.0% → 16.4% | 0ms → 295.9ms | `0x17e37` | `./zstd` |

###### `0x62a5f` (`./zstd`)

| Change |   Delta |             % |        Time | Caller   | Location |
| -----: | ------: | ------------: | ----------: | -------- | -------- |
|    new | +1.519s | 0.0% → 100.0% | 0ms → 1.52s | `0x9f1f` | `./zstd` |

###### `0x5a3f3` (`./zstd`)

| Change |   Delta |            % |        Time | Caller    | Location |
| -----: | ------: | -----------: | ----------: | --------- | -------- |
|    new | +1.445s | 0.0% → 99.4% | 0ms → 1.45s | `0x1162f` | `./zstd` |
|    new | +8.99ms |  0.0% → 0.6% | 0ms → 9.0ms | `0x61b3f` | `./zstd` |

###### `0x60980` (`./zstd`)

| Change |     Delta |             % |          Time | Caller    | Location |
| -----: | --------: | ------------: | ------------: | --------- | -------- |
|    new | +315.79ms | 0.0% → 100.0% | 0ms → 315.8ms | `0x5a3f3` | `./zstd` |

###### `0x60c38` (`./zstd`)

| Change |     Delta |             % |          Time | Caller    | Location |
| -----: | --------: | ------------: | ------------: | --------- | -------- |
|    new | +303.81ms | 0.0% → 100.0% | 0ms → 303.8ms | `0x5a3f3` | `./zstd` |

###### `0x17e37` (`./zstd`)

| Change |     Delta |             % |          Time | Caller    | Location |
| -----: | --------: | ------------: | ------------: | --------- | -------- |
|    new | +299.86ms | 0.0% → 100.0% | 0ms → 299.9ms | `0x62d33` | `./zstd` |

###### `0x62d33` (`./zstd`)

| Change |     Delta |             % |          Time | Caller   | Location |
| -----: | --------: | ------------: | ------------: | -------- | -------- |
|    new | +299.86ms | 0.0% → 100.0% | 0ms → 299.9ms | `0x9f1f` | `./zstd` |

###### `0x609c8` (`./zstd`)

| Change |     Delta |            % |          Time | Caller    | Location |
| -----: | --------: | -----------: | ------------: | --------- | -------- |
|    new | +290.88ms | 0.0% → 99.7% | 0ms → 290.9ms | `0x5a3f3` | `./zstd` |
|    new |   +1.00ms |  0.0% → 0.3% |   0ms → 1.0ms | `0x59de7` | `./zstd` |

###### `0x60c5c` (`./zstd`)

| Change |     Delta |             % |          Time | Caller    | Location |
| -----: | --------: | ------------: | ------------: | --------- | -------- |
|    new | +216.25ms | 0.0% → 100.0% | 0ms → 216.2ms | `0x5a3f3` | `./zstd` |

###### `0x609b8` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +71.88ms | 0.0% → 100.0% | 0ms → 71.9ms | `0x5a3f3` | `./zstd` |

###### `0x60c90` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +59.03ms | 0.0% → 100.0% | 0ms → 59.0ms | `0x5a3f3` | `./zstd` |

###### `0x5a85c` (`./zstd`)

| Change |    Delta |            % |         Time | Caller    | Location |
| -----: | -------: | -----------: | -----------: | --------- | -------- |
|    new | +36.94ms | 0.0% → 97.4% | 0ms → 36.9ms | `0x1162f` | `./zstd` |
|    new |  +1.00ms |  0.0% → 2.6% |  0ms → 1.0ms | `0x61b3f` | `./zstd` |

###### `0x5a65c` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +33.98ms | 0.0% → 100.0% | 0ms → 34.0ms | `0x1162f` | `./zstd` |

###### `0x5a7c0` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +31.97ms | 0.0% → 100.0% | 0ms → 32.0ms | `0x1162f` | `./zstd` |

###### `0x609ec` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +31.92ms | 0.0% → 100.0% | 0ms → 31.9ms | `0x5a3f3` | `./zstd` |

###### `0x60a08` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +26.97ms | 0.0% → 100.0% | 0ms → 27.0ms | `0x5a3f3` | `./zstd` |

###### `0x5a78c` (`./zstd`)

| Change |    Delta |            % |         Time | Caller    | Location |
| -----: | -------: | -----------: | -----------: | --------- | -------- |
|    new | +22.99ms | 0.0% → 95.8% | 0ms → 23.0ms | `0x1162f` | `./zstd` |
|    new |  +1.00ms |  0.0% → 4.2% |  0ms → 1.0ms | `0x61b3f` | `./zstd` |

###### `0x5a7a8` (`./zstd`)

| Change |    Delta |             % |         Time | Caller    | Location |
| -----: | -------: | ------------: | -----------: | --------- | -------- |
|    new | +22.10ms | 0.0% → 100.0% | 0ms → 22.1ms | `0x1162f` | `./zstd` |

###### `0x9cef` (`./zstd`)

|  Change |   Delta |             % |        Time | Caller    | Location                               |
| ------: | ------: | ------------: | ----------: | --------- | -------------------------------------- |
| removed | -2.232s | 100.0% → 0.0% | 2.23s → 0ms | `0x81a4f` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `0x1108f` (`./zstd`)

|  Change |   Delta |             % |        Time | Caller    | Location |
| ------: | ------: | ------------: | ----------: | --------- | -------- |
| removed | -2.222s | 100.0% → 0.0% | 2.22s → 0ms | `0x1601f` | `./zstd` |

###### `0x1601f` (`./zstd`)

|  Change |     Delta |            % |          Time | Caller    | Location |
| ------: | --------: | -----------: | ------------: | --------- | -------- |
| removed |   -1.877s | 84.5% → 0.0% |   1.88s → 0ms | `0x61403` | `./zstd` |
| removed | -344.70ms | 15.5% → 0.0% | 344.7ms → 0ms | `0x17767` | `./zstd` |

###### `0x61403` (`./zstd`)

|  Change |   Delta |             % |        Time | Caller   | Location |
| ------: | ------: | ------------: | ----------: | -------- | -------- |
| removed | -1.885s | 100.0% → 0.0% | 1.89s → 0ms | `0x9cef` | `./zstd` |

###### `0x59273` (`./zstd`)

|  Change |    Delta |            % |         Time | Caller    | Location |
| ------: | -------: | -----------: | -----------: | --------- | -------- |
| removed |  -1.833s | 99.4% → 0.0% |  1.83s → 0ms | `0x1108f` | `./zstd` |
| removed | -11.99ms |  0.6% → 0.0% | 12.0ms → 0ms | `0x609bf` | `./zstd` |

###### `0x5f800` (`./zstd`)

|  Change |     Delta |             % |          Time | Caller    | Location |
| ------: | --------: | ------------: | ------------: | --------- | -------- |
| removed | -395.55ms | 100.0% → 0.0% | 395.6ms → 0ms | `0x59273` | `./zstd` |

###### `0x5f848` (`./zstd`)

|  Change |     Delta |             % |          Time | Caller    | Location |
| ------: | --------: | ------------: | ------------: | --------- | -------- |
| removed | -367.04ms | 100.0% → 0.0% | 367.0ms → 0ms | `0x59273` | `./zstd` |

###### `0x5fab8` (`./zstd`)

|  Change |     Delta |             % |          Time | Caller    | Location |
| ------: | --------: | ------------: | ------------: | --------- | -------- |
| removed | -365.82ms | 100.0% → 0.0% | 365.8ms → 0ms | `0x59273` | `./zstd` |

###### `0x17767` (`./zstd`)

|  Change |     Delta |             % |          Time | Caller    | Location |
| ------: | --------: | ------------: | ------------: | --------- | -------- |
| removed | -345.84ms | 100.0% → 0.0% | 345.8ms → 0ms | `0x616b7` | `./zstd` |

###### `0x616b7` (`./zstd`)

|  Change |     Delta |             % |          Time | Caller   | Location |
| ------: | --------: | ------------: | ------------: | -------- | -------- |
| removed | -345.84ms | 100.0% → 0.0% | 345.8ms → 0ms | `0x9cef` | `./zstd` |

###### `0x5fadc` (`./zstd`)

|  Change |     Delta |             % |          Time | Caller    | Location |
| ------: | --------: | ------------: | ------------: | --------- | -------- |
| removed | -254.41ms | 100.0% → 0.0% | 254.4ms → 0ms | `0x59273` | `./zstd` |

###### `0x5f838` (`./zstd`)

|  Change |     Delta |             % |          Time | Caller    | Location |
| ------: | --------: | ------------: | ------------: | --------- | -------- |
| removed | -110.33ms | 100.0% → 0.0% | 110.3ms → 0ms | `0x59273` | `./zstd` |

###### `0x5fb10` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -77.36ms | 100.0% → 0.0% | 77.4ms → 0ms | `0x59273` | `./zstd` |

###### `0x5f7e0` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -47.64ms | 100.0% → 0.0% | 47.6ms → 0ms | `0x59273` | `./zstd` |

###### `0x5f86c` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -46.30ms | 100.0% → 0.0% | 46.3ms → 0ms | `0x59273` | `./zstd` |

###### `0x59640` (`./zstd`)

|  Change |    Delta |            % |         Time | Caller    | Location |
| ------: | -------: | -----------: | -----------: | --------- | -------- |
| removed | -42.94ms | 97.7% → 0.0% | 42.9ms → 0ms | `0x1108f` | `./zstd` |
| removed |  -1.00ms |  2.3% → 0.0% |  1.0ms → 0ms | `0x609bf` | `./zstd` |

###### `0x594d8` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -34.96ms | 100.0% → 0.0% | 35.0ms → 0ms | `0x1108f` | `./zstd` |

###### `0x596dc` (`./zstd`)

|  Change |    Delta |            % |         Time | Caller    | Location |
| ------: | -------: | -----------: | -----------: | --------- | -------- |
| removed | -30.98ms | 96.9% → 0.0% | 31.0ms → 0ms | `0x1108f` | `./zstd` |
| removed |  -1.00ms |  3.1% → 0.0% |  1.0ms → 0ms | `0x609bf` | `./zstd` |

###### `0x5960c` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -28.80ms | 100.0% → 0.0% | 28.8ms → 0ms | `0x1108f` | `./zstd` |

###### `0x609bf` (`./zstd`)

|  Change |    Delta |             % |         Time | Caller    | Location |
| ------: | -------: | ------------: | -----------: | --------- | -------- |
| removed | -19.99ms | 100.0% → 0.0% | 20.0ms → 0ms | `0x1108f` | `./zstd` |

##### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x9f1f` (`./zstd`)

| Change |     Delta |            % |          Time | Callee    | Location |
| -----: | --------: | -----------: | ------------: | --------- | -------- |
|    new |   +1.519s | 0.0% → 83.5% |   0ms → 1.52s | `0x62a5f` | `./zstd` |
|    new | +299.86ms | 0.0% → 16.5% | 0ms → 299.9ms | `0x62d33` | `./zstd` |

###### `0x1162f` (`./zstd`)

| Change |    Delta |            % |         Time | Callee    | Location |
| -----: | -------: | -----------: | -----------: | --------- | -------- |
|    new |  +1.445s | 0.0% → 80.2% |  0ms → 1.45s | `0x5a3f3` | `./zstd` |
|    new | +36.94ms |  0.0% → 2.1% | 0ms → 36.9ms | `0x5a85c` | `./zstd` |
|    new | +33.98ms |  0.0% → 1.9% | 0ms → 34.0ms | `0x5a65c` | `./zstd` |
|    new | +31.97ms |  0.0% → 1.8% | 0ms → 32.0ms | `0x5a7c0` | `./zstd` |
|    new | +22.99ms |  0.0% → 1.3% | 0ms → 23.0ms | `0x5a78c` | `./zstd` |

###### `0x1671f` (`./zstd`)

| Change |   Delta |             % |        Time | Callee    | Location |
| -----: | ------: | ------------: | ----------: | --------- | -------- |
|    new | +1.801s | 0.0% → 100.0% | 0ms → 1.80s | `0x1162f` | `./zstd` |

###### `0x62a5f` (`./zstd`)

| Change |   Delta |            % |        Time | Callee    | Location |
| -----: | ------: | -----------: | ----------: | --------- | -------- |
|    new | +1.505s | 0.0% → 99.1% | 0ms → 1.51s | `0x1671f` | `./zstd` |
|    new | +7.99ms |  0.0% → 0.5% | 0ms → 8.0ms | `0x168b7` | `./zstd` |
|    new | +2.00ms |  0.0% → 0.1% | 0ms → 2.0ms | `0x16a73` | `./zstd` |
|    new | +1.99ms |  0.0% → 0.1% | 0ms → 2.0ms | `0x16897` | `./zstd` |
|    new | +1.00ms |  0.0% → 0.1% | 0ms → 1.0ms | `0x16307` | `./zstd` |

###### `0x5a3f3` (`./zstd`)

| Change |     Delta |            % |          Time | Callee    | Location |
| -----: | --------: | -----------: | ------------: | --------- | -------- |
|    new | +315.79ms | 0.0% → 21.7% | 0ms → 315.8ms | `0x60980` | `./zstd` |
|    new | +303.81ms | 0.0% → 20.9% | 0ms → 303.8ms | `0x60c38` | `./zstd` |
|    new | +290.88ms | 0.0% → 20.0% | 0ms → 290.9ms | `0x609c8` | `./zstd` |
|    new | +216.25ms | 0.0% → 14.9% | 0ms → 216.2ms | `0x60c5c` | `./zstd` |
|    new |  +71.88ms |  0.0% → 4.9% |  0ms → 71.9ms | `0x609b8` | `./zstd` |

###### `0x17e37` (`./zstd`)

| Change |     Delta |            % |          Time | Callee    | Location |
| -----: | --------: | -----------: | ------------: | --------- | -------- |
|    new | +295.86ms | 0.0% → 98.7% | 0ms → 295.9ms | `0x1671f` | `./zstd` |
|    new |   +2.00ms |  0.0% → 0.7% |   0ms → 2.0ms | `0x163af` | `./zstd` |
|    new |   +1.00ms |  0.0% → 0.3% |   0ms → 1.0ms | `0x16897` | `./zstd` |
|    new |   +1.00ms |  0.0% → 0.3% |   0ms → 1.0ms | `0x168b7` | `./zstd` |

###### `0x62d33` (`./zstd`)

| Change |     Delta |             % |          Time | Callee    | Location |
| -----: | --------: | ------------: | ------------: | --------- | -------- |
|    new | +299.86ms | 0.0% → 100.0% | 0ms → 299.9ms | `0x17e37` | `./zstd` |

###### `0x9cef` (`./zstd`)

|  Change |     Delta |            % |          Time | Callee    | Location |
| ------: | --------: | -----------: | ------------: | --------- | -------- |
| removed |   -1.885s | 84.5% → 0.0% |   1.89s → 0ms | `0x61403` | `./zstd` |
| removed | -345.84ms | 15.5% → 0.0% | 345.8ms → 0ms | `0x616b7` | `./zstd` |
| removed |   -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms | `0x6185f` | `./zstd` |

###### `0x1108f` (`./zstd`)

|  Change |    Delta |            % |         Time | Callee    | Location |
| ------: | -------: | -----------: | -----------: | --------- | -------- |
| removed |  -1.833s | 82.5% → 0.0% |  1.83s → 0ms | `0x59273` | `./zstd` |
| removed | -42.94ms |  1.9% → 0.0% | 42.9ms → 0ms | `0x59640` | `./zstd` |
| removed | -34.96ms |  1.6% → 0.0% | 35.0ms → 0ms | `0x594d8` | `./zstd` |
| removed | -30.98ms |  1.4% → 0.0% | 31.0ms → 0ms | `0x596dc` | `./zstd` |
| removed | -28.80ms |  1.3% → 0.0% | 28.8ms → 0ms | `0x5960c` | `./zstd` |

###### `0x1601f` (`./zstd`)

|  Change |   Delta |             % |        Time | Callee    | Location |
| ------: | ------: | ------------: | ----------: | --------- | -------- |
| removed | -2.222s | 100.0% → 0.0% | 2.22s → 0ms | `0x1108f` | `./zstd` |

###### `0x61403` (`./zstd`)

|  Change |   Delta |            % |        Time | Callee    | Location |
| ------: | ------: | -----------: | ----------: | --------- | -------- |
| removed | -1.877s | 99.6% → 0.0% | 1.88s → 0ms | `0x1601f` | `./zstd` |
| removed | -4.99ms |  0.3% → 0.0% | 5.0ms → 0ms | `0x161a3` | `./zstd` |
| removed | -2.00ms |  0.1% → 0.0% | 2.0ms → 0ms | `0x1617f` | `./zstd` |
| removed | -1.00ms |  0.1% → 0.0% | 1.0ms → 0ms | `0x16363` | `./zstd` |

###### `0x59273` (`./zstd`)

|  Change |     Delta |            % |          Time | Callee    | Location |
| ------: | --------: | -----------: | ------------: | --------- | -------- |
| removed | -395.55ms | 21.4% → 0.0% | 395.6ms → 0ms | `0x5f800` | `./zstd` |
| removed | -367.04ms | 19.9% → 0.0% | 367.0ms → 0ms | `0x5f848` | `./zstd` |
| removed | -365.82ms | 19.8% → 0.0% | 365.8ms → 0ms | `0x5fab8` | `./zstd` |
| removed | -254.41ms | 13.8% → 0.0% | 254.4ms → 0ms | `0x5fadc` | `./zstd` |
| removed | -110.33ms |  6.0% → 0.0% | 110.3ms → 0ms | `0x5f838` | `./zstd` |

###### `0x81a4f` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Callee   | Location |
| ------: | ------: | ------------: | ----------: | -------- | -------- |
| removed | -2.232s | 100.0% → 0.0% | 2.23s → 0ms | `0x9cef` | `./zstd` |
|     new | +1.819s | 0.0% → 100.0% | 0ms → 1.82s | `0x9f1f` | `./zstd` |

###### `0x17767` (`./zstd`)

|  Change |     Delta |            % |          Time | Callee    | Location |
| ------: | --------: | -----------: | ------------: | --------- | -------- |
| removed | -344.70ms | 99.7% → 0.0% | 344.7ms → 0ms | `0x1601f` | `./zstd` |
| removed |   -1.13ms |  0.3% → 0.0% |   1.1ms → 0ms | `0x161a3` | `./zstd` |

###### `0x616b7` (`./zstd`)

|  Change |     Delta |             % |          Time | Callee    | Location |
| ------: | --------: | ------------: | ------------: | --------- | -------- |
| removed | -345.84ms | 100.0% → 0.0% | 345.8ms → 0ms | `0x17767` | `./zstd` |

###### `0x609bf` (`./zstd`)

|  Change |    Delta |            % |         Time | Callee    | Location |
| ------: | -------: | -----------: | -----------: | --------- | -------- |
| removed | -11.99ms | 60.0% → 0.0% | 12.0ms → 0ms | `0x59273` | `./zstd` |
| removed |  -1.00ms |  5.0% → 0.0% |  1.0ms → 0ms | `0x59640` | `./zstd` |
| removed |  -1.00ms |  5.0% → 0.0% |  1.0ms → 0ms | `0x59228` | `./zstd` |
| removed |  -1.00ms |  5.0% → 0.0% |  1.0ms → 0ms | `0x58ed3` | `./zstd` |
| removed |  -1.00ms |  5.0% → 0.0% |  1.0ms → 0ms | `0x591d0` | `./zstd` |

### Hottest call stacks

#### Regressions

Call stacks with the largest increase in time spent in their leaf frame.

Common call stack: `0x9f1f` (`./zstd`) ← `0x81a4f` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change |     Delta |            % |          Time | Call stack                                                                       |
| -----: | --------: | -----------: | ------------: | -------------------------------------------------------------------------------- |
|    new | +242.82ms | 0.0% → 13.3% | 0ms → 242.8ms | `0x60980` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new | +241.88ms | 0.0% → 13.3% | 0ms → 241.9ms | `0x609c8` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new | +239.85ms | 0.0% → 13.2% | 0ms → 239.9ms | `0x60c38` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new | +180.24ms |  0.0% → 9.9% | 0ms → 180.2ms | `0x60c5c` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new |  +72.97ms |  0.0% → 4.0% |  0ms → 73.0ms | `0x60980` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|    new |  +63.88ms |  0.0% → 3.5% |  0ms → 63.9ms | `0x609b8` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new |  +62.96ms |  0.0% → 3.5% |  0ms → 63.0ms | `0x60c38` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|    new |  +51.04ms |  0.0% → 2.8% |  0ms → 51.0ms | `0x60c90` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new |  +47.99ms |  0.0% → 2.6% |  0ms → 48.0ms | `0x609c8` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|    new |  +36.00ms |  0.0% → 2.0% |  0ms → 36.0ms | `0x60c5c` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|    new |  +30.98ms |  0.0% → 1.7% |  0ms → 31.0ms | `0x5a65c` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|    new |  +30.94ms |  0.0% → 1.7% |  0ms → 30.9ms | `0x5a85c` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|    new |  +29.92ms |  0.0% → 1.6% |  0ms → 29.9ms | `0x609ec` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new |  +25.98ms |  0.0% → 1.4% |  0ms → 26.0ms | `0x5a7c0` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|    new |  +19.99ms |  0.0% → 1.1% |  0ms → 20.0ms | `0x5a78c` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|    new |  +19.98ms |  0.0% → 1.1% |  0ms → 20.0ms | `0x5a838` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|    new |  +19.97ms |  0.0% → 1.1% |  0ms → 20.0ms | `0x60a08` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new |  +19.60ms |  0.0% → 1.1% |  0ms → 19.6ms | `0x60960` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new |  +17.10ms |  0.0% → 0.9% |  0ms → 17.1ms | `0x5a7a8` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|    new |  +11.00ms |  0.0% → 0.6% |  0ms → 11.0ms | `0x60978` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |

#### Improvements

Call stacks with the largest decrease in time spent in their leaf frame.

Common call stack: `0x9cef` (`./zstd`) ← `0x81a4f` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |     Delta |            % |          Time | Call stack                                                                       |
| ------: | --------: | -----------: | ------------: | -------------------------------------------------------------------------------- |
| removed | -321.65ms | 14.4% → 0.0% | 321.6ms → 0ms | `0x5f800` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed | -296.93ms | 13.3% → 0.0% | 296.9ms → 0ms | `0x5fab8` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed | -293.08ms | 13.1% → 0.0% | 293.1ms → 0ms | `0x5f848` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed | -210.03ms |  9.4% → 0.0% | 210.0ms → 0ms | `0x5fadc` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed |  -96.33ms |  4.3% → 0.0% |  96.3ms → 0ms | `0x5f838` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed |  -72.96ms |  3.3% → 0.0% |  73.0ms → 0ms | `0x5f848` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
| removed |  -71.91ms |  3.2% → 0.0% |  71.9ms → 0ms | `0x5f800` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
| removed |  -66.90ms |  3.0% → 0.0% |  66.9ms → 0ms | `0x5fab8` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
| removed |  -63.59ms |  2.8% → 0.0% |  63.6ms → 0ms | `0x5fb10` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed |  -44.65ms |  2.0% → 0.0% |  44.6ms → 0ms | `0x5f7e0` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed |  -43.38ms |  1.9% → 0.0% |  43.4ms → 0ms | `0x5fadc` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
| removed |  -42.30ms |  1.9% → 0.0% |  42.3ms → 0ms | `0x5f86c` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed |  -41.94ms |  1.9% → 0.0% |  41.9ms → 0ms | `0x59640` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
| removed |  -32.96ms |  1.5% → 0.0% |  33.0ms → 0ms | `0x594d8` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
| removed |  -26.99ms |  1.2% → 0.0% |  27.0ms → 0ms | `0x596dc` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
| removed |  -25.41ms |  1.1% → 0.0% |  25.4ms → 0ms | `0x5960c` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
| removed |  -15.97ms |  0.7% → 0.0% |  16.0ms → 0ms | `0x596b8` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
| removed |  -14.00ms |  0.6% → 0.0% |  14.0ms → 0ms | `0x5f838` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
| removed |  -13.56ms |  0.6% → 0.0% |  13.6ms → 0ms | `0x5f92c` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed |  -13.13ms |  0.6% → 0.0% |  13.1ms → 0ms | `0x5fac4` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |

## Sampling

### Hottest functions

#### Self samples

##### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

###### Ours

| Change | Delta |            % | Samples | Function  | Location |
| -----: | ----: | -----------: | ------: | --------- | -------- |
|    new |  +316 | 0.0% → 17.4% | 0 → 316 | `0x60980` | `./zstd` |
|    new |  +304 | 0.0% → 16.7% | 0 → 304 | `0x60c38` | `./zstd` |
|    new |  +292 | 0.0% → 16.1% | 0 → 292 | `0x609c8` | `./zstd` |
|    new |  +216 | 0.0% → 11.9% | 0 → 216 | `0x60c5c` | `./zstd` |
|    new |   +73 |  0.0% → 4.0% |  0 → 73 | `0x609b8` | `./zstd` |
|    new |   +59 |  0.0% → 3.2% |  0 → 59 | `0x60c90` | `./zstd` |
|    new |   +38 |  0.0% → 2.1% |  0 → 38 | `0x5a85c` | `./zstd` |
|    new |   +34 |  0.0% → 1.9% |  0 → 34 | `0x5a65c` | `./zstd` |
|    new |   +32 |  0.0% → 1.8% |  0 → 32 | `0x5a7c0` | `./zstd` |
|    new |   +27 |  0.0% → 1.5% |  0 → 27 | `0x60a08` | `./zstd` |
|    new |   +26 |  0.0% → 1.4% |  0 → 26 | `0x609ec` | `./zstd` |
|    new |   +24 |  0.0% → 1.3% |  0 → 24 | `0x5a78c` | `./zstd` |
|    new |   +22 |  0.0% → 1.2% |  0 → 22 | `0x5a7a8` | `./zstd` |
|    new |   +20 |  0.0% → 1.1% |  0 → 20 | `0x5a838` | `./zstd` |
|    new |   +19 |  0.0% → 1.0% |  0 → 19 | `0x60960` | `./zstd` |
|    new |   +14 |  0.0% → 0.8% |  0 → 14 | `0x60978` | `./zstd` |
|    new |   +12 |  0.0% → 0.7% |  0 → 12 | `0x5a6d8` | `./zstd` |
|    new |    +9 |  0.0% → 0.5% |   0 → 9 | `0x58908` | `./zstd` |
|    new |    +9 |  0.0% → 0.5% |   0 → 9 | `0x60acc` | `./zstd` |
|    new |    +8 |  0.0% → 0.4% |   0 → 8 | `0x60c88` | `./zstd` |

##### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

###### Ours

|  Change | Delta |            % | Samples | Function  | Location |
| ------: | ----: | -----------: | ------: | --------- | -------- |
| removed |  -393 | 17.8% → 0.0% | 393 → 0 | `0x5f800` | `./zstd` |
| removed |  -364 | 16.5% → 0.0% | 364 → 0 | `0x5fab8` | `./zstd` |
| removed |  -363 | 16.5% → 0.0% | 363 → 0 | `0x5f848` | `./zstd` |
| removed |  -253 | 11.5% → 0.0% | 253 → 0 | `0x5fadc` | `./zstd` |
| removed |  -106 |  4.8% → 0.0% | 106 → 0 | `0x5f838` | `./zstd` |
| removed |   -78 |  3.5% → 0.0% |  78 → 0 | `0x5fb10` | `./zstd` |
| removed |   -48 |  2.2% → 0.0% |  48 → 0 | `0x5f86c` | `./zstd` |
| removed |   -47 |  2.1% → 0.0% |  47 → 0 | `0x5f7e0` | `./zstd` |
| removed |   -44 |  2.0% → 0.0% |  44 → 0 | `0x59640` | `./zstd` |
| removed |   -35 |  1.6% → 0.0% |  35 → 0 | `0x594d8` | `./zstd` |
| removed |   -32 |  1.5% → 0.0% |  32 → 0 | `0x596dc` | `./zstd` |
| removed |   -28 |  1.3% → 0.0% |  28 → 0 | `0x5960c` | `./zstd` |
| removed |   -19 |  0.9% → 0.0% |  19 → 0 | `0x596b8` | `./zstd` |
| removed |   -13 |  0.6% → 0.0% |  13 → 0 | `0x5fac4` | `./zstd` |
| removed |   -13 |  0.6% → 0.0% |  13 → 0 | `0x59628` | `./zstd` |
| removed |   -12 |  0.5% → 0.0% |  12 → 0 | `0x5f820` | `./zstd` |
| removed |   -11 |  0.5% → 0.0% |  11 → 0 | `0x5f94c` | `./zstd` |
| removed |   -10 |  0.5% → 0.0% |  10 → 0 | `0x5961c` | `./zstd` |
| removed |   -10 |  0.5% → 0.0% |  10 → 0 | `0x5f888` | `./zstd` |
| removed |   -10 |  0.5% → 0.0% |  10 → 0 | `0x5f92c` | `./zstd` |

##### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

###### `0x60980` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |  +316 | 0.0% → 100.0% | 0 → 316 | `0x5a3f3` | `./zstd` |

###### `0x60c38` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |  +304 | 0.0% → 100.0% | 0 → 304 | `0x5a3f3` | `./zstd` |

###### `0x609c8` (`./zstd`)

| Change | Delta |            % | Samples | Caller    | Location |
| -----: | ----: | -----------: | ------: | --------- | -------- |
|    new |  +291 | 0.0% → 99.7% | 0 → 291 | `0x5a3f3` | `./zstd` |
|    new |    +1 |  0.0% → 0.3% |   0 → 1 | `0x59de7` | `./zstd` |

###### `0x60c5c` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |  +216 | 0.0% → 100.0% | 0 → 216 | `0x5a3f3` | `./zstd` |

###### `0x609b8` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +73 | 0.0% → 100.0% |  0 → 73 | `0x5a3f3` | `./zstd` |

###### `0x60c90` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +59 | 0.0% → 100.0% |  0 → 59 | `0x5a3f3` | `./zstd` |

###### `0x5a85c` (`./zstd`)

| Change | Delta |            % | Samples | Caller    | Location |
| -----: | ----: | -----------: | ------: | --------- | -------- |
|    new |   +37 | 0.0% → 97.4% |  0 → 37 | `0x1162f` | `./zstd` |
|    new |    +1 |  0.0% → 2.6% |   0 → 1 | `0x61b3f` | `./zstd` |

###### `0x5a65c` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +34 | 0.0% → 100.0% |  0 → 34 | `0x1162f` | `./zstd` |

###### `0x5a7c0` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +32 | 0.0% → 100.0% |  0 → 32 | `0x1162f` | `./zstd` |

###### `0x60a08` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +27 | 0.0% → 100.0% |  0 → 27 | `0x5a3f3` | `./zstd` |

###### `0x609ec` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +26 | 0.0% → 100.0% |  0 → 26 | `0x5a3f3` | `./zstd` |

###### `0x5a78c` (`./zstd`)

| Change | Delta |            % | Samples | Caller    | Location |
| -----: | ----: | -----------: | ------: | --------- | -------- |
|    new |   +23 | 0.0% → 95.8% |  0 → 23 | `0x1162f` | `./zstd` |
|    new |    +1 |  0.0% → 4.2% |   0 → 1 | `0x61b3f` | `./zstd` |

###### `0x5a7a8` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +22 | 0.0% → 100.0% |  0 → 22 | `0x1162f` | `./zstd` |

###### `0x5a838` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +20 | 0.0% → 100.0% |  0 → 20 | `0x1162f` | `./zstd` |

###### `0x60960` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +19 | 0.0% → 100.0% |  0 → 19 | `0x5a3f3` | `./zstd` |

###### `0x60978` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +14 | 0.0% → 100.0% |  0 → 14 | `0x5a3f3` | `./zstd` |

###### `0x5a6d8` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +12 | 0.0% → 100.0% |  0 → 12 | `0x1162f` | `./zstd` |

###### `0x58908` (`./zstd`)

| Change | Delta |            % | Samples | Caller    | Location |
| -----: | ----: | -----------: | ------: | --------- | -------- |
|    new |    +4 | 0.0% → 44.4% |   0 → 4 | `0x5a30f` | `./zstd` |
|    new |    +3 | 0.0% → 33.3% |   0 → 3 | `0x5a3c7` | `./zstd` |
|    new |    +1 | 0.0% → 11.1% |   0 → 1 | `0x5a4f7` | `./zstd` |
|    new |    +1 | 0.0% → 11.1% |   0 → 1 | `0x5a32b` | `./zstd` |

###### `0x60acc` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |    +9 | 0.0% → 100.0% |   0 → 9 | `0x5a3f3` | `./zstd` |

###### `0x60c88` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |    +8 | 0.0% → 100.0% |   0 → 8 | `0x5a3f3` | `./zstd` |

###### `0x5f800` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |  -393 | 100.0% → 0.0% | 393 → 0 | `0x59273` | `./zstd` |

###### `0x5fab8` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |  -364 | 100.0% → 0.0% | 364 → 0 | `0x59273` | `./zstd` |

###### `0x5f848` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |  -363 | 100.0% → 0.0% | 363 → 0 | `0x59273` | `./zstd` |

###### `0x5fadc` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |  -253 | 100.0% → 0.0% | 253 → 0 | `0x59273` | `./zstd` |

###### `0x5f838` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |  -106 | 100.0% → 0.0% | 106 → 0 | `0x59273` | `./zstd` |

###### `0x5fb10` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -78 | 100.0% → 0.0% |  78 → 0 | `0x59273` | `./zstd` |

###### `0x5f86c` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -48 | 100.0% → 0.0% |  48 → 0 | `0x59273` | `./zstd` |

###### `0x5f7e0` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -47 | 100.0% → 0.0% |  47 → 0 | `0x59273` | `./zstd` |

###### `0x59640` (`./zstd`)

|  Change | Delta |            % | Samples | Caller    | Location |
| ------: | ----: | -----------: | ------: | --------- | -------- |
| removed |   -43 | 97.7% → 0.0% |  43 → 0 | `0x1108f` | `./zstd` |
| removed |    -1 |  2.3% → 0.0% |   1 → 0 | `0x609bf` | `./zstd` |

###### `0x594d8` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -35 | 100.0% → 0.0% |  35 → 0 | `0x1108f` | `./zstd` |

###### `0x596dc` (`./zstd`)

|  Change | Delta |            % | Samples | Caller    | Location |
| ------: | ----: | -----------: | ------: | --------- | -------- |
| removed |   -31 | 96.9% → 0.0% |  31 → 0 | `0x1108f` | `./zstd` |
| removed |    -1 |  3.1% → 0.0% |   1 → 0 | `0x609bf` | `./zstd` |

###### `0x5960c` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -28 | 100.0% → 0.0% |  28 → 0 | `0x1108f` | `./zstd` |

###### `0x596b8` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -19 | 100.0% → 0.0% |  19 → 0 | `0x1108f` | `./zstd` |

###### `0x5fac4` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -13 | 100.0% → 0.0% |  13 → 0 | `0x59273` | `./zstd` |

###### `0x59628` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -13 | 100.0% → 0.0% |  13 → 0 | `0x1108f` | `./zstd` |

###### `0x5f820` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -12 | 100.0% → 0.0% |  12 → 0 | `0x59273` | `./zstd` |

###### `0x5f94c` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -11 | 100.0% → 0.0% |  11 → 0 | `0x59273` | `./zstd` |

###### `0x5961c` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -10 | 100.0% → 0.0% |  10 → 0 | `0x1108f` | `./zstd` |

###### `0x5f888` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -10 | 100.0% → 0.0% |  10 → 0 | `0x59273` | `./zstd` |

###### `0x5f92c` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -10 | 100.0% → 0.0% |  10 → 0 | `0x59273` | `./zstd` |

#### Total samples

##### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

###### Ours

| Change |  Delta |            % |   Samples | Function  | Location |
| -----: | -----: | -----------: | --------: | --------- | -------- |
|    new | +1,814 | 0.0% → 99.9% | 0 → 1,814 | `0x9f1f`  | `./zstd` |
|    new | +1,794 | 0.0% → 98.8% | 0 → 1,794 | `0x1162f` | `./zstd` |
|    new | +1,794 | 0.0% → 98.8% | 0 → 1,794 | `0x1671f` | `./zstd` |
|    new | +1,512 | 0.0% → 83.3% | 0 → 1,512 | `0x62a5f` | `./zstd` |
|    new | +1,447 | 0.0% → 79.7% | 0 → 1,447 | `0x5a3f3` | `./zstd` |
|    new |   +316 | 0.0% → 17.4% |   0 → 316 | `0x60980` | `./zstd` |
|    new |   +304 | 0.0% → 16.7% |   0 → 304 | `0x60c38` | `./zstd` |
|    new |   +300 | 0.0% → 16.5% |   0 → 300 | `0x17e37` | `./zstd` |
|    new |   +300 | 0.0% → 16.5% |   0 → 300 | `0x62d33` | `./zstd` |
|    new |   +292 | 0.0% → 16.1% |   0 → 292 | `0x609c8` | `./zstd` |
|    new |   +216 | 0.0% → 11.9% |   0 → 216 | `0x60c5c` | `./zstd` |
|    new |    +73 |  0.0% → 4.0% |    0 → 73 | `0x609b8` | `./zstd` |
|    new |    +59 |  0.0% → 3.2% |    0 → 59 | `0x60c90` | `./zstd` |
|    new |    +38 |  0.0% → 2.1% |    0 → 38 | `0x5a85c` | `./zstd` |
|    new |    +34 |  0.0% → 1.9% |    0 → 34 | `0x5a65c` | `./zstd` |
|    new |    +32 |  0.0% → 1.8% |    0 → 32 | `0x5a7c0` | `./zstd` |
|    new |    +27 |  0.0% → 1.5% |    0 → 27 | `0x60a08` | `./zstd` |
|    new |    +26 |  0.0% → 1.4% |    0 → 26 | `0x609ec` | `./zstd` |
|    new |    +24 |  0.0% → 1.3% |    0 → 24 | `0x5a78c` | `./zstd` |
|    new |    +22 |  0.0% → 1.2% |    0 → 22 | `0x5a7a8` | `./zstd` |

##### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change |  Delta |            % |       Samples | Function  | Location                               |
| ------: | -----: | -----------: | ------------: | --------- | -------------------------------------- |
| removed | -2,201 | 99.9% → 0.0% |     2,201 → 0 | `0x9cef`  | `./zstd`                               |
| removed | -2,189 | 99.4% → 0.0% |     2,189 → 0 | `0x1108f` | `./zstd`                               |
| removed | -2,189 | 99.4% → 0.0% |     2,189 → 0 | `0x1601f` | `./zstd`                               |
| removed | -1,852 | 84.1% → 0.0% |     1,852 → 0 | `0x61403` | `./zstd`                               |
| removed | -1,817 | 82.5% → 0.0% |     1,817 → 0 | `0x59273` | `./zstd`                               |
| removed |   -393 | 17.8% → 0.0% |       393 → 0 | `0x5f800` | `./zstd`                               |
|  -17.6% |   -387 |        99.9% | 2,201 → 1,814 | `0x81a4f` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| removed |   -364 | 16.5% → 0.0% |       364 → 0 | `0x5fab8` | `./zstd`                               |
| removed |   -363 | 16.5% → 0.0% |       363 → 0 | `0x5f848` | `./zstd`                               |
| removed |   -346 | 15.7% → 0.0% |       346 → 0 | `0x17767` | `./zstd`                               |
| removed |   -346 | 15.7% → 0.0% |       346 → 0 | `0x616b7` | `./zstd`                               |
| removed |   -253 | 11.5% → 0.0% |       253 → 0 | `0x5fadc` | `./zstd`                               |
| removed |   -106 |  4.8% → 0.0% |       106 → 0 | `0x5f838` | `./zstd`                               |
| removed |    -78 |  3.5% → 0.0% |        78 → 0 | `0x5fb10` | `./zstd`                               |
| removed |    -48 |  2.2% → 0.0% |        48 → 0 | `0x5f86c` | `./zstd`                               |
| removed |    -47 |  2.1% → 0.0% |        47 → 0 | `0x5f7e0` | `./zstd`                               |
| removed |    -44 |  2.0% → 0.0% |        44 → 0 | `0x59640` | `./zstd`                               |
| removed |    -35 |  1.6% → 0.0% |        35 → 0 | `0x594d8` | `./zstd`                               |
| removed |    -32 |  1.5% → 0.0% |        32 → 0 | `0x596dc` | `./zstd`                               |
| removed |    -28 |  1.3% → 0.0% |        28 → 0 | `0x5960c` | `./zstd`                               |

###### Ours

|  Change |  Delta |            % |   Samples | Function  | Location |
| ------: | -----: | -----------: | --------: | --------- | -------- |
| removed | -2,201 | 99.9% → 0.0% | 2,201 → 0 | `0x9cef`  | `./zstd` |
| removed | -2,189 | 99.4% → 0.0% | 2,189 → 0 | `0x1108f` | `./zstd` |
| removed | -2,189 | 99.4% → 0.0% | 2,189 → 0 | `0x1601f` | `./zstd` |
| removed | -1,852 | 84.1% → 0.0% | 1,852 → 0 | `0x61403` | `./zstd` |
| removed | -1,817 | 82.5% → 0.0% | 1,817 → 0 | `0x59273` | `./zstd` |
| removed |   -393 | 17.8% → 0.0% |   393 → 0 | `0x5f800` | `./zstd` |
| removed |   -364 | 16.5% → 0.0% |   364 → 0 | `0x5fab8` | `./zstd` |
| removed |   -363 | 16.5% → 0.0% |   363 → 0 | `0x5f848` | `./zstd` |
| removed |   -346 | 15.7% → 0.0% |   346 → 0 | `0x17767` | `./zstd` |
| removed |   -346 | 15.7% → 0.0% |   346 → 0 | `0x616b7` | `./zstd` |
| removed |   -253 | 11.5% → 0.0% |   253 → 0 | `0x5fadc` | `./zstd` |
| removed |   -106 |  4.8% → 0.0% |   106 → 0 | `0x5f838` | `./zstd` |
| removed |    -78 |  3.5% → 0.0% |    78 → 0 | `0x5fb10` | `./zstd` |
| removed |    -48 |  2.2% → 0.0% |    48 → 0 | `0x5f86c` | `./zstd` |
| removed |    -47 |  2.1% → 0.0% |    47 → 0 | `0x5f7e0` | `./zstd` |
| removed |    -44 |  2.0% → 0.0% |    44 → 0 | `0x59640` | `./zstd` |
| removed |    -35 |  1.6% → 0.0% |    35 → 0 | `0x594d8` | `./zstd` |
| removed |    -32 |  1.5% → 0.0% |    32 → 0 | `0x596dc` | `./zstd` |
| removed |    -28 |  1.3% → 0.0% |    28 → 0 | `0x5960c` | `./zstd` |
| removed |    -20 |  0.9% → 0.0% |    20 → 0 | `0x609bf` | `./zstd` |

##### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x9f1f` (`./zstd`)

| Change |  Delta |             % |   Samples | Caller    | Location                               |
| -----: | -----: | ------------: | --------: | --------- | -------------------------------------- |
|    new | +1,814 | 0.0% → 100.0% | 0 → 1,814 | `0x81a4f` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `0x1162f` (`./zstd`)

| Change |  Delta |             % |   Samples | Caller    | Location |
| -----: | -----: | ------------: | --------: | --------- | -------- |
|    new | +1,794 | 0.0% → 100.0% | 0 → 1,794 | `0x1671f` | `./zstd` |

###### `0x1671f` (`./zstd`)

| Change |  Delta |            % |   Samples | Caller    | Location |
| -----: | -----: | -----------: | --------: | --------- | -------- |
|    new | +1,498 | 0.0% → 83.5% | 0 → 1,498 | `0x62a5f` | `./zstd` |
|    new |   +296 | 0.0% → 16.5% |   0 → 296 | `0x17e37` | `./zstd` |

###### `0x62a5f` (`./zstd`)

| Change |  Delta |             % |   Samples | Caller   | Location |
| -----: | -----: | ------------: | --------: | -------- | -------- |
|    new | +1,512 | 0.0% → 100.0% | 0 → 1,512 | `0x9f1f` | `./zstd` |

###### `0x5a3f3` (`./zstd`)

| Change |  Delta |            % |   Samples | Caller    | Location |
| -----: | -----: | -----------: | --------: | --------- | -------- |
|    new | +1,438 | 0.0% → 99.4% | 0 → 1,438 | `0x1162f` | `./zstd` |
|    new |     +9 |  0.0% → 0.6% |     0 → 9 | `0x61b3f` | `./zstd` |

###### `0x60980` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |  +316 | 0.0% → 100.0% | 0 → 316 | `0x5a3f3` | `./zstd` |

###### `0x60c38` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |  +304 | 0.0% → 100.0% | 0 → 304 | `0x5a3f3` | `./zstd` |

###### `0x17e37` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |  +300 | 0.0% → 100.0% | 0 → 300 | `0x62d33` | `./zstd` |

###### `0x62d33` (`./zstd`)

| Change | Delta |             % | Samples | Caller   | Location |
| -----: | ----: | ------------: | ------: | -------- | -------- |
|    new |  +300 | 0.0% → 100.0% | 0 → 300 | `0x9f1f` | `./zstd` |

###### `0x609c8` (`./zstd`)

| Change | Delta |            % | Samples | Caller    | Location |
| -----: | ----: | -----------: | ------: | --------- | -------- |
|    new |  +291 | 0.0% → 99.7% | 0 → 291 | `0x5a3f3` | `./zstd` |
|    new |    +1 |  0.0% → 0.3% |   0 → 1 | `0x59de7` | `./zstd` |

###### `0x60c5c` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |  +216 | 0.0% → 100.0% | 0 → 216 | `0x5a3f3` | `./zstd` |

###### `0x609b8` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +73 | 0.0% → 100.0% |  0 → 73 | `0x5a3f3` | `./zstd` |

###### `0x60c90` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +59 | 0.0% → 100.0% |  0 → 59 | `0x5a3f3` | `./zstd` |

###### `0x5a85c` (`./zstd`)

| Change | Delta |            % | Samples | Caller    | Location |
| -----: | ----: | -----------: | ------: | --------- | -------- |
|    new |   +37 | 0.0% → 97.4% |  0 → 37 | `0x1162f` | `./zstd` |
|    new |    +1 |  0.0% → 2.6% |   0 → 1 | `0x61b3f` | `./zstd` |

###### `0x5a65c` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +34 | 0.0% → 100.0% |  0 → 34 | `0x1162f` | `./zstd` |

###### `0x5a7c0` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +32 | 0.0% → 100.0% |  0 → 32 | `0x1162f` | `./zstd` |

###### `0x60a08` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +27 | 0.0% → 100.0% |  0 → 27 | `0x5a3f3` | `./zstd` |

###### `0x609ec` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +26 | 0.0% → 100.0% |  0 → 26 | `0x5a3f3` | `./zstd` |

###### `0x5a78c` (`./zstd`)

| Change | Delta |            % | Samples | Caller    | Location |
| -----: | ----: | -----------: | ------: | --------- | -------- |
|    new |   +23 | 0.0% → 95.8% |  0 → 23 | `0x1162f` | `./zstd` |
|    new |    +1 |  0.0% → 4.2% |   0 → 1 | `0x61b3f` | `./zstd` |

###### `0x5a7a8` (`./zstd`)

| Change | Delta |             % | Samples | Caller    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |   +22 | 0.0% → 100.0% |  0 → 22 | `0x1162f` | `./zstd` |

###### `0x9cef` (`./zstd`)

|  Change |  Delta |             % |   Samples | Caller    | Location                               |
| ------: | -----: | ------------: | --------: | --------- | -------------------------------------- |
| removed | -2,201 | 100.0% → 0.0% | 2,201 → 0 | `0x81a4f` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `0x1108f` (`./zstd`)

|  Change |  Delta |             % |   Samples | Caller    | Location |
| ------: | -----: | ------------: | --------: | --------- | -------- |
| removed | -2,189 | 100.0% → 0.0% | 2,189 → 0 | `0x1601f` | `./zstd` |

###### `0x1601f` (`./zstd`)

|  Change |  Delta |            % |   Samples | Caller    | Location |
| ------: | -----: | -----------: | --------: | --------- | -------- |
| removed | -1,844 | 84.2% → 0.0% | 1,844 → 0 | `0x61403` | `./zstd` |
| removed |   -345 | 15.8% → 0.0% |   345 → 0 | `0x17767` | `./zstd` |

###### `0x61403` (`./zstd`)

|  Change |  Delta |             % |   Samples | Caller   | Location |
| ------: | -----: | ------------: | --------: | -------- | -------- |
| removed | -1,852 | 100.0% → 0.0% | 1,852 → 0 | `0x9cef` | `./zstd` |

###### `0x59273` (`./zstd`)

|  Change |  Delta |            % |   Samples | Caller    | Location |
| ------: | -----: | -----------: | --------: | --------- | -------- |
| removed | -1,805 | 99.3% → 0.0% | 1,805 → 0 | `0x1108f` | `./zstd` |
| removed |    -12 |  0.7% → 0.0% |    12 → 0 | `0x609bf` | `./zstd` |

###### `0x5f800` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |  -393 | 100.0% → 0.0% | 393 → 0 | `0x59273` | `./zstd` |

###### `0x5fab8` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |  -364 | 100.0% → 0.0% | 364 → 0 | `0x59273` | `./zstd` |

###### `0x5f848` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |  -363 | 100.0% → 0.0% | 363 → 0 | `0x59273` | `./zstd` |

###### `0x17767` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |  -346 | 100.0% → 0.0% | 346 → 0 | `0x616b7` | `./zstd` |

###### `0x616b7` (`./zstd`)

|  Change | Delta |             % | Samples | Caller   | Location |
| ------: | ----: | ------------: | ------: | -------- | -------- |
| removed |  -346 | 100.0% → 0.0% | 346 → 0 | `0x9cef` | `./zstd` |

###### `0x5fadc` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |  -253 | 100.0% → 0.0% | 253 → 0 | `0x59273` | `./zstd` |

###### `0x5f838` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |  -106 | 100.0% → 0.0% | 106 → 0 | `0x59273` | `./zstd` |

###### `0x5fb10` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -78 | 100.0% → 0.0% |  78 → 0 | `0x59273` | `./zstd` |

###### `0x5f86c` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -48 | 100.0% → 0.0% |  48 → 0 | `0x59273` | `./zstd` |

###### `0x5f7e0` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -47 | 100.0% → 0.0% |  47 → 0 | `0x59273` | `./zstd` |

###### `0x59640` (`./zstd`)

|  Change | Delta |            % | Samples | Caller    | Location |
| ------: | ----: | -----------: | ------: | --------- | -------- |
| removed |   -43 | 97.7% → 0.0% |  43 → 0 | `0x1108f` | `./zstd` |
| removed |    -1 |  2.3% → 0.0% |   1 → 0 | `0x609bf` | `./zstd` |

###### `0x594d8` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -35 | 100.0% → 0.0% |  35 → 0 | `0x1108f` | `./zstd` |

###### `0x596dc` (`./zstd`)

|  Change | Delta |            % | Samples | Caller    | Location |
| ------: | ----: | -----------: | ------: | --------- | -------- |
| removed |   -31 | 96.9% → 0.0% |  31 → 0 | `0x1108f` | `./zstd` |
| removed |    -1 |  3.1% → 0.0% |   1 → 0 | `0x609bf` | `./zstd` |

###### `0x5960c` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -28 | 100.0% → 0.0% |  28 → 0 | `0x1108f` | `./zstd` |

###### `0x609bf` (`./zstd`)

|  Change | Delta |             % | Samples | Caller    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |   -20 | 100.0% → 0.0% |  20 → 0 | `0x1108f` | `./zstd` |

##### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x9f1f` (`./zstd`)

| Change |  Delta |            % |   Samples | Callee    | Location |
| -----: | -----: | -----------: | --------: | --------- | -------- |
|    new | +1,512 | 0.0% → 83.4% | 0 → 1,512 | `0x62a5f` | `./zstd` |
|    new |   +300 | 0.0% → 16.5% |   0 → 300 | `0x62d33` | `./zstd` |
|    new |     +1 |  0.0% → 0.1% |     0 → 1 | `0xa2e5f` | `./zstd` |
|    new |     +1 |  0.0% → 0.1% |     0 → 1 | `0x62afb` | `./zstd` |

###### `0x1162f` (`./zstd`)

| Change |  Delta |            % |   Samples | Callee    | Location |
| -----: | -----: | -----------: | --------: | --------- | -------- |
|    new | +1,438 | 0.0% → 80.2% | 0 → 1,438 | `0x5a3f3` | `./zstd` |
|    new |    +37 |  0.0% → 2.1% |    0 → 37 | `0x5a85c` | `./zstd` |
|    new |    +34 |  0.0% → 1.9% |    0 → 34 | `0x5a65c` | `./zstd` |
|    new |    +32 |  0.0% → 1.8% |    0 → 32 | `0x5a7c0` | `./zstd` |
|    new |    +23 |  0.0% → 1.3% |    0 → 23 | `0x5a78c` | `./zstd` |

###### `0x1671f` (`./zstd`)

| Change |  Delta |             % |   Samples | Callee    | Location |
| -----: | -----: | ------------: | --------: | --------- | -------- |
|    new | +1,794 | 0.0% → 100.0% | 0 → 1,794 | `0x1162f` | `./zstd` |

###### `0x62a5f` (`./zstd`)

| Change |  Delta |            % |   Samples | Callee    | Location |
| -----: | -----: | -----------: | --------: | --------- | -------- |
|    new | +1,498 | 0.0% → 99.1% | 0 → 1,498 | `0x1671f` | `./zstd` |
|    new |     +8 |  0.0% → 0.5% |     0 → 8 | `0x168b7` | `./zstd` |
|    new |     +2 |  0.0% → 0.1% |     0 → 2 | `0x16a73` | `./zstd` |
|    new |     +2 |  0.0% → 0.1% |     0 → 2 | `0x16897` | `./zstd` |
|    new |     +1 |  0.0% → 0.1% |     0 → 1 | `0x16307` | `./zstd` |

###### `0x5a3f3` (`./zstd`)

| Change | Delta |            % | Samples | Callee    | Location |
| -----: | ----: | -----------: | ------: | --------- | -------- |
|    new |  +316 | 0.0% → 21.8% | 0 → 316 | `0x60980` | `./zstd` |
|    new |  +304 | 0.0% → 21.0% | 0 → 304 | `0x60c38` | `./zstd` |
|    new |  +291 | 0.0% → 20.1% | 0 → 291 | `0x609c8` | `./zstd` |
|    new |  +216 | 0.0% → 14.9% | 0 → 216 | `0x60c5c` | `./zstd` |
|    new |   +73 |  0.0% → 5.0% |  0 → 73 | `0x609b8` | `./zstd` |

###### `0x17e37` (`./zstd`)

| Change | Delta |            % | Samples | Callee    | Location |
| -----: | ----: | -----------: | ------: | --------- | -------- |
|    new |  +296 | 0.0% → 98.7% | 0 → 296 | `0x1671f` | `./zstd` |
|    new |    +2 |  0.0% → 0.7% |   0 → 2 | `0x163af` | `./zstd` |
|    new |    +1 |  0.0% → 0.3% |   0 → 1 | `0x16897` | `./zstd` |
|    new |    +1 |  0.0% → 0.3% |   0 → 1 | `0x168b7` | `./zstd` |

###### `0x62d33` (`./zstd`)

| Change | Delta |             % | Samples | Callee    | Location |
| -----: | ----: | ------------: | ------: | --------- | -------- |
|    new |  +300 | 0.0% → 100.0% | 0 → 300 | `0x17e37` | `./zstd` |

###### `0x9cef` (`./zstd`)

|  Change |  Delta |            % |   Samples | Callee    | Location |
| ------: | -----: | -----------: | --------: | --------- | -------- |
| removed | -1,852 | 84.1% → 0.0% | 1,852 → 0 | `0x61403` | `./zstd` |
| removed |   -346 | 15.7% → 0.0% |   346 → 0 | `0x616b7` | `./zstd` |
| removed |     -1 | <0.1% → 0.0% |     1 → 0 | `0xa17af` | `./zstd` |
| removed |     -1 | <0.1% → 0.0% |     1 → 0 | `0x6149f` | `./zstd` |
| removed |     -1 | <0.1% → 0.0% |     1 → 0 | `0x6185f` | `./zstd` |

###### `0x1108f` (`./zstd`)

|  Change |  Delta |            % |   Samples | Callee    | Location |
| ------: | -----: | -----------: | --------: | --------- | -------- |
| removed | -1,805 | 82.5% → 0.0% | 1,805 → 0 | `0x59273` | `./zstd` |
| removed |    -43 |  2.0% → 0.0% |    43 → 0 | `0x59640` | `./zstd` |
| removed |    -35 |  1.6% → 0.0% |    35 → 0 | `0x594d8` | `./zstd` |
| removed |    -31 |  1.4% → 0.0% |    31 → 0 | `0x596dc` | `./zstd` |
| removed |    -28 |  1.3% → 0.0% |    28 → 0 | `0x5960c` | `./zstd` |

###### `0x1601f` (`./zstd`)

|  Change |  Delta |             % |   Samples | Callee    | Location |
| ------: | -----: | ------------: | --------: | --------- | -------- |
| removed | -2,189 | 100.0% → 0.0% | 2,189 → 0 | `0x1108f` | `./zstd` |

###### `0x61403` (`./zstd`)

|  Change |  Delta |            % |   Samples | Callee    | Location |
| ------: | -----: | -----------: | --------: | --------- | -------- |
| removed | -1,844 | 99.6% → 0.0% | 1,844 → 0 | `0x1601f` | `./zstd` |
| removed |     -5 |  0.3% → 0.0% |     5 → 0 | `0x161a3` | `./zstd` |
| removed |     -2 |  0.1% → 0.0% |     2 → 0 | `0x1617f` | `./zstd` |
| removed |     -1 |  0.1% → 0.0% |     1 → 0 | `0x16363` | `./zstd` |

###### `0x59273` (`./zstd`)

|  Change | Delta |            % | Samples | Callee    | Location |
| ------: | ----: | -----------: | ------: | --------- | -------- |
| removed |  -393 | 21.6% → 0.0% | 393 → 0 | `0x5f800` | `./zstd` |
| removed |  -364 | 20.0% → 0.0% | 364 → 0 | `0x5fab8` | `./zstd` |
| removed |  -363 | 20.0% → 0.0% | 363 → 0 | `0x5f848` | `./zstd` |
| removed |  -253 | 13.9% → 0.0% | 253 → 0 | `0x5fadc` | `./zstd` |
| removed |  -106 |  5.8% → 0.0% | 106 → 0 | `0x5f838` | `./zstd` |

###### `0x81a4f` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |  Delta |             % |   Samples | Callee   | Location |
| ------: | -----: | ------------: | --------: | -------- | -------- |
| removed | -2,201 | 100.0% → 0.0% | 2,201 → 0 | `0x9cef` | `./zstd` |
|     new | +1,814 | 0.0% → 100.0% | 0 → 1,814 | `0x9f1f` | `./zstd` |

###### `0x17767` (`./zstd`)

|  Change | Delta |            % | Samples | Callee    | Location |
| ------: | ----: | -----------: | ------: | --------- | -------- |
| removed |  -345 | 99.7% → 0.0% | 345 → 0 | `0x1601f` | `./zstd` |
| removed |    -1 |  0.3% → 0.0% |   1 → 0 | `0x161a3` | `./zstd` |

###### `0x616b7` (`./zstd`)

|  Change | Delta |             % | Samples | Callee    | Location |
| ------: | ----: | ------------: | ------: | --------- | -------- |
| removed |  -346 | 100.0% → 0.0% | 346 → 0 | `0x17767` | `./zstd` |

###### `0x609bf` (`./zstd`)

|  Change | Delta |            % | Samples | Callee    | Location |
| ------: | ----: | -----------: | ------: | --------- | -------- |
| removed |   -12 | 60.0% → 0.0% |  12 → 0 | `0x59273` | `./zstd` |
| removed |    -1 |  5.0% → 0.0% |   1 → 0 | `0x59228` | `./zstd` |
| removed |    -1 |  5.0% → 0.0% |   1 → 0 | `0x58ed3` | `./zstd` |
| removed |    -1 |  5.0% → 0.0% |   1 → 0 | `0x596dc` | `./zstd` |
| removed |    -1 |  5.0% → 0.0% |   1 → 0 | `0x591d0` | `./zstd` |

### Hottest call stacks

#### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `0x9f1f` (`./zstd`) ← `0x81a4f` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |            % | Samples | Call stack                                                                       |
| -----: | ----: | -----------: | ------: | -------------------------------------------------------------------------------- |
|    new |  +243 | 0.0% → 13.4% | 0 → 243 | `0x60980` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new |  +242 | 0.0% → 13.3% | 0 → 242 | `0x609c8` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new |  +240 | 0.0% → 13.2% | 0 → 240 | `0x60c38` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new |  +180 |  0.0% → 9.9% | 0 → 180 | `0x60c5c` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new |   +73 |  0.0% → 4.0% |  0 → 73 | `0x60980` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|    new |   +65 |  0.0% → 3.6% |  0 → 65 | `0x609b8` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new |   +63 |  0.0% → 3.5% |  0 → 63 | `0x60c38` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|    new |   +51 |  0.0% → 2.8% |  0 → 51 | `0x60c90` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new |   +48 |  0.0% → 2.6% |  0 → 48 | `0x609c8` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|    new |   +36 |  0.0% → 2.0% |  0 → 36 | `0x60c5c` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|    new |   +31 |  0.0% → 1.7% |  0 → 31 | `0x5a85c` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|    new |   +31 |  0.0% → 1.7% |  0 → 31 | `0x5a65c` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|    new |   +26 |  0.0% → 1.4% |  0 → 26 | `0x5a7c0` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|    new |   +24 |  0.0% → 1.3% |  0 → 24 | `0x609ec` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new |   +20 |  0.0% → 1.1% |  0 → 20 | `0x5a838` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|    new |   +20 |  0.0% → 1.1% |  0 → 20 | `0x60a08` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new |   +20 |  0.0% → 1.1% |  0 → 20 | `0x5a78c` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|    new |   +17 |  0.0% → 0.9% |  0 → 17 | `0x5a7a8` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|    new |   +17 |  0.0% → 0.9% |  0 → 17 | `0x60960` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|    new |   +11 |  0.0% → 0.6% |  0 → 11 | `0x60978` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |

#### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `0x9cef` (`./zstd`) ← `0x81a4f` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change | Delta |            % | Samples | Call stack                                                                       |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------------------- |
| removed |  -319 | 14.5% → 0.0% | 319 → 0 | `0x5f800` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed |  -295 | 13.4% → 0.0% | 295 → 0 | `0x5fab8` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed |  -289 | 13.1% → 0.0% | 289 → 0 | `0x5f848` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed |  -208 |  9.4% → 0.0% | 208 → 0 | `0x5fadc` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed |   -92 |  4.2% → 0.0% |  92 → 0 | `0x5f838` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed |   -73 |  3.3% → 0.0% |  73 → 0 | `0x5f848` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
| removed |   -72 |  3.3% → 0.0% |  72 → 0 | `0x5f800` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
| removed |   -67 |  3.0% → 0.0% |  67 → 0 | `0x5fab8` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
| removed |   -64 |  2.9% → 0.0% |  64 → 0 | `0x5fb10` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed |   -44 |  2.0% → 0.0% |  44 → 0 | `0x5f86c` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed |   -44 |  2.0% → 0.0% |  44 → 0 | `0x5f7e0` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| removed |   -44 |  2.0% → 0.0% |  44 → 0 | `0x5fadc` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
| removed |   -42 |  1.9% → 0.0% |  42 → 0 | `0x59640` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
| removed |   -33 |  1.5% → 0.0% |  33 → 0 | `0x594d8` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
| removed |   -27 |  1.2% → 0.0% |  27 → 0 | `0x596dc` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
| removed |   -25 |  1.1% → 0.0% |  25 → 0 | `0x5960c` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
| removed |   -16 |  0.7% → 0.0% |  16 → 0 | `0x596b8` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
| removed |   -14 |  0.6% → 0.0% |  14 → 0 | `0x5f838` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
| removed |   -12 |  0.5% → 0.0% |  12 → 0 | `0x59628` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
| removed |   -12 |  0.5% → 0.0% |  12 → 0 | `0x5fb10` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
