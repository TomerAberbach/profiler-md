# CPU and sampling profile

Spent 1.82s and collected 1,816 samples in a 1.82s recording (1.00 cores busy on average).

| Category |     % |  Time | Samples |
| -------- | ----: | ----: | ------: |
| Ours     | 99.9% | 1.82s |   1,812 |
| Native   |  0.1% | 1.0ms |       4 |

Paths starting with `./` or `../` are relative to `/src/zstd/programs/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 1.82s (99.9%) 0x81a4f at /usr/lib/aarch64-linux-gnu/libc.so.6
    └── 1.82s (99.9%) 0x9f1f at ./zstd
        ├── 1.52s (83.5%) 0x62a5f
        │   ├── 1.51s (82.7%) 0x1671f
        │   │   └── 1.51s (82.7%) 0x1162f
        │   │       ├── 1.19s (65.3%) 0x5a3f3
        │   │       │   ├── 242.8ms (13.3%, self 17.4% globally) 0x60980
        │   │       │   ├── 241.9ms (13.3%, self 16.0% globally) 0x609c8
        │   │       │   ├── 239.9ms (13.2%, self 16.7% globally) 0x60c38
        │   │       │   ├── 180.2ms (9.9%, self 11.9% globally) 0x60c5c
        │   │       │   ├── 63.9ms (3.5%) 0x609b8
        │   │       │   ├── 51.0ms (2.8%) 0x60c90
        │   │       │   ├── 29.9ms (1.6%) 0x609ec
        │   │       │   ├── 20.0ms (1.1%) 0x60a08
        │   │       │   ├── 19.6ms (1.1%) 0x60960
        │   │       │   ├── 11.0ms (0.6%) 0x60978
        │   │       │   ├── 9.0ms (0.5%) 0x60acc
        │   │       │   ├── 7.0ms (0.4%) 0x60c88
        │   │       │   └── 73.0ms (4.0%) 36 more callees, led by (0.3%) 0x608a4
        │   │       ├── 31.0ms (1.7%) 0x5a65c
        │   │       ├── 30.9ms (1.7%) 0x5a85c
        │   │       ├── 26.0ms (1.4%) 0x5a7c0
        │   │       ├── 20.0ms (1.1%) 0x5a78c
        │   │       ├── 20.0ms (1.1%) 0x5a838
        │   │       ├── 17.1ms (0.9%) 0x5a7a8
        │   │       ├── 9.0ms (0.5%) 0x5a6d8
        │   │       ├── 6.0ms (0.3%) 0x5a7ec
        │   │       ├── 6.0ms (0.3%) 0x5a30f
        │   │       │   └── 4.0ms (0.2%) 0x58908
        │   │       ├── 6.0ms (0.3%) 0x5a874
        │   │       ├── 6.0ms (0.3%) 0x5a6dc
        │   │       ├── 6.0ms (0.3%) 0x5a860
        │   │       └── 132.1ms (7.3%) 47 more callees, led by (0.9%) 0x61b3f
        │   └── 8.0ms (0.4%) 0x168b7
        └── … 295.9ms (16.3%) 0x1162f at ./zstd
            ├── 255.9ms (14.1%) 0x5a3f3
            │   ├── 73.0ms (4.0%) 0x60980
            │   ├── 63.0ms (3.5%) 0x60c38
            │   └── 119.9ms (6.6%) 15 more callees, led by (2.6%) 0x609c8
            └── 40.0ms (2.2%) 18 more callees, led by (0.3%) 0x5a85c
```

## CPU

### Hottest functions

#### Self time

Functions with the most time spent within the function body, excluding callees.

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|     % |    Time | Function  | Location |
| ----: | ------: | --------- | -------- |
| 17.4% | 315.8ms | `0x60980` | `./zstd` |
| 16.7% | 303.8ms | `0x60c38` | `./zstd` |
| 16.0% | 291.9ms | `0x609c8` | `./zstd` |
| 11.9% | 216.2ms | `0x60c5c` | `./zstd` |
|  3.9% |  71.9ms | `0x609b8` | `./zstd` |
|  3.2% |  59.0ms | `0x60c90` | `./zstd` |
|  2.1% |  37.9ms | `0x5a85c` | `./zstd` |
|  1.9% |  34.0ms | `0x5a65c` | `./zstd` |
|  1.8% |  32.0ms | `0x5a7c0` | `./zstd` |
|  1.8% |  31.9ms | `0x609ec` | `./zstd` |
|  1.5% |  27.0ms | `0x60a08` | `./zstd` |
|  1.3% |  24.0ms | `0x5a78c` | `./zstd` |
|  1.2% |  22.1ms | `0x5a7a8` | `./zstd` |
|  1.2% |  21.6ms | `0x60960` | `./zstd` |
|  1.1% |  20.0ms | `0x5a838` | `./zstd` |
|  0.8% |  14.0ms | `0x60978` | `./zstd` |
|  0.7% |  12.0ms | `0x5a6d8` | `./zstd` |
|  0.5% |   9.0ms | `0x60acc` | `./zstd` |
|  0.5% |   9.0ms | `0x58908` | `./zstd` |
|  0.4% |   8.0ms | `0x60c88` | `./zstd` |

##### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

###### `0x60980` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 315.8ms | `0x5a3f3` | `./zstd` |

###### `0x60c38` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 303.8ms | `0x5a3f3` | `./zstd` |

###### `0x609c8` (`./zstd`)

|     % |    Time | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 99.7% | 290.9ms | `0x5a3f3` | `./zstd` |
|  0.3% |   1.0ms | `0x59de7` | `./zstd` |

###### `0x60c5c` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 216.2ms | `0x5a3f3` | `./zstd` |

###### `0x609b8` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 71.9ms | `0x5a3f3` | `./zstd` |

###### `0x60c90` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 59.0ms | `0x5a3f3` | `./zstd` |

###### `0x5a85c` (`./zstd`)

|     % |   Time | Caller    | Location |
| ----: | -----: | --------- | -------- |
| 97.4% | 36.9ms | `0x1162f` | `./zstd` |
|  2.6% |  1.0ms | `0x61b3f` | `./zstd` |

###### `0x5a65c` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 34.0ms | `0x1162f` | `./zstd` |

###### `0x5a7c0` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 32.0ms | `0x1162f` | `./zstd` |

###### `0x609ec` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 31.9ms | `0x5a3f3` | `./zstd` |

###### `0x60a08` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 27.0ms | `0x5a3f3` | `./zstd` |

###### `0x5a78c` (`./zstd`)

|     % |   Time | Caller    | Location |
| ----: | -----: | --------- | -------- |
| 95.8% | 23.0ms | `0x1162f` | `./zstd` |
|  4.2% |  1.0ms | `0x61b3f` | `./zstd` |

###### `0x5a7a8` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 22.1ms | `0x1162f` | `./zstd` |

###### `0x60960` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 21.6ms | `0x5a3f3` | `./zstd` |

###### `0x5a838` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 20.0ms | `0x1162f` | `./zstd` |

###### `0x60978` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 14.0ms | `0x5a3f3` | `./zstd` |

###### `0x5a6d8` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 12.0ms | `0x1162f` | `./zstd` |

###### `0x60acc` (`./zstd`)

|      % |  Time | Caller    | Location |
| -----: | ----: | --------- | -------- |
| 100.0% | 9.0ms | `0x5a3f3` | `./zstd` |

###### `0x58908` (`./zstd`)

|     % |  Time | Caller    | Location |
| ----: | ----: | --------- | -------- |
| 44.4% | 4.0ms | `0x5a30f` | `./zstd` |
| 33.3% | 3.0ms | `0x5a3c7` | `./zstd` |
| 11.1% | 1.0ms | `0x5a32b` | `./zstd` |
| 11.1% | 1.0ms | `0x5a4f7` | `./zstd` |

###### `0x60c88` (`./zstd`)

|      % |  Time | Caller    | Location |
| -----: | ----: | --------- | -------- |
| 100.0% | 8.0ms | `0x5a3f3` | `./zstd` |

#### Total time

Functions with the most time spent within the function and its callees.

|     % |    Time | Function  | Location                               |
| ----: | ------: | --------- | -------------------------------------- |
| 99.9% |   1.82s | `0x81a4f` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 99.9% |   1.82s | `0x9f1f`  | `./zstd`                               |
| 99.0% |   1.80s | `0x1162f` | `./zstd`                               |
| 99.0% |   1.80s | `0x1671f` | `./zstd`                               |
| 83.5% |   1.52s | `0x62a5f` | `./zstd`                               |
| 79.9% |   1.45s | `0x5a3f3` | `./zstd`                               |
| 17.4% | 315.8ms | `0x60980` | `./zstd`                               |
| 16.7% | 303.8ms | `0x60c38` | `./zstd`                               |
| 16.5% | 299.9ms | `0x17e37` | `./zstd`                               |
| 16.5% | 299.9ms | `0x62d33` | `./zstd`                               |
| 16.0% | 291.9ms | `0x609c8` | `./zstd`                               |
| 11.9% | 216.2ms | `0x60c5c` | `./zstd`                               |
|  3.9% |  71.9ms | `0x609b8` | `./zstd`                               |
|  3.2% |  59.0ms | `0x60c90` | `./zstd`                               |
|  2.1% |  37.9ms | `0x5a85c` | `./zstd`                               |
|  1.9% |  34.0ms | `0x5a65c` | `./zstd`                               |
|  1.8% |  32.0ms | `0x5a7c0` | `./zstd`                               |
|  1.8% |  31.9ms | `0x609ec` | `./zstd`                               |
|  1.5% |  27.0ms | `0x60a08` | `./zstd`                               |
|  1.3% |  24.0ms | `0x5a78c` | `./zstd`                               |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|     % |    Time | Function  | Location |
| ----: | ------: | --------- | -------- |
| 99.9% |   1.82s | `0x9f1f`  | `./zstd` |
| 99.0% |   1.80s | `0x1162f` | `./zstd` |
| 99.0% |   1.80s | `0x1671f` | `./zstd` |
| 83.5% |   1.52s | `0x62a5f` | `./zstd` |
| 79.9% |   1.45s | `0x5a3f3` | `./zstd` |
| 17.4% | 315.8ms | `0x60980` | `./zstd` |
| 16.7% | 303.8ms | `0x60c38` | `./zstd` |
| 16.5% | 299.9ms | `0x17e37` | `./zstd` |
| 16.5% | 299.9ms | `0x62d33` | `./zstd` |
| 16.0% | 291.9ms | `0x609c8` | `./zstd` |
| 11.9% | 216.2ms | `0x60c5c` | `./zstd` |
|  3.9% |  71.9ms | `0x609b8` | `./zstd` |
|  3.2% |  59.0ms | `0x60c90` | `./zstd` |
|  2.1% |  37.9ms | `0x5a85c` | `./zstd` |
|  1.9% |  34.0ms | `0x5a65c` | `./zstd` |
|  1.8% |  32.0ms | `0x5a7c0` | `./zstd` |
|  1.8% |  31.9ms | `0x609ec` | `./zstd` |
|  1.5% |  27.0ms | `0x60a08` | `./zstd` |
|  1.3% |  24.0ms | `0x5a78c` | `./zstd` |
|  1.2% |  22.1ms | `0x5a7a8` | `./zstd` |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x9f1f` (`./zstd`)

|      % |  Time | Caller    | Location                               |
| -----: | ----: | --------- | -------------------------------------- |
| 100.0% | 1.82s | `0x81a4f` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `0x1162f` (`./zstd`)

|      % |  Time | Caller    | Location |
| -----: | ----: | --------- | -------- |
| 100.0% | 1.80s | `0x1671f` | `./zstd` |

###### `0x1671f` (`./zstd`)

|     % |    Time | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 83.6% |   1.51s | `0x62a5f` | `./zstd` |
| 16.4% | 295.9ms | `0x17e37` | `./zstd` |

###### `0x62a5f` (`./zstd`)

|      % |  Time | Caller   | Location |
| -----: | ----: | -------- | -------- |
| 100.0% | 1.52s | `0x9f1f` | `./zstd` |

###### `0x5a3f3` (`./zstd`)

|     % |  Time | Caller    | Location |
| ----: | ----: | --------- | -------- |
| 99.4% | 1.45s | `0x1162f` | `./zstd` |
|  0.6% | 9.0ms | `0x61b3f` | `./zstd` |

###### `0x60980` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 315.8ms | `0x5a3f3` | `./zstd` |

###### `0x60c38` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 303.8ms | `0x5a3f3` | `./zstd` |

###### `0x17e37` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 299.9ms | `0x62d33` | `./zstd` |

###### `0x62d33` (`./zstd`)

|      % |    Time | Caller   | Location |
| -----: | ------: | -------- | -------- |
| 100.0% | 299.9ms | `0x9f1f` | `./zstd` |

###### `0x609c8` (`./zstd`)

|     % |    Time | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 99.7% | 290.9ms | `0x5a3f3` | `./zstd` |
|  0.3% |   1.0ms | `0x59de7` | `./zstd` |

###### `0x60c5c` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 216.2ms | `0x5a3f3` | `./zstd` |

###### `0x609b8` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 71.9ms | `0x5a3f3` | `./zstd` |

###### `0x60c90` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 59.0ms | `0x5a3f3` | `./zstd` |

###### `0x5a85c` (`./zstd`)

|     % |   Time | Caller    | Location |
| ----: | -----: | --------- | -------- |
| 97.4% | 36.9ms | `0x1162f` | `./zstd` |
|  2.6% |  1.0ms | `0x61b3f` | `./zstd` |

###### `0x5a65c` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 34.0ms | `0x1162f` | `./zstd` |

###### `0x5a7c0` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 32.0ms | `0x1162f` | `./zstd` |

###### `0x609ec` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 31.9ms | `0x5a3f3` | `./zstd` |

###### `0x60a08` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 27.0ms | `0x5a3f3` | `./zstd` |

###### `0x5a78c` (`./zstd`)

|     % |   Time | Caller    | Location |
| ----: | -----: | --------- | -------- |
| 95.8% | 23.0ms | `0x1162f` | `./zstd` |
|  4.2% |  1.0ms | `0x61b3f` | `./zstd` |

###### `0x5a7a8` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 22.1ms | `0x1162f` | `./zstd` |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x81a4f` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee   | Location |
| -----: | ----: | -------- | -------- |
| 100.0% | 1.82s | `0x9f1f` | `./zstd` |

###### `0x9f1f` (`./zstd`)

|     % |    Time | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 83.5% |   1.52s | `0x62a5f` | `./zstd` |
| 16.5% | 299.9ms | `0x62d33` | `./zstd` |

###### `0x1162f` (`./zstd`)

|     % |   Time | Callee    | Location |
| ----: | -----: | --------- | -------- |
| 80.2% |  1.45s | `0x5a3f3` | `./zstd` |
|  2.1% | 36.9ms | `0x5a85c` | `./zstd` |
|  1.9% | 34.0ms | `0x5a65c` | `./zstd` |
|  1.8% | 32.0ms | `0x5a7c0` | `./zstd` |
|  1.3% | 23.0ms | `0x5a78c` | `./zstd` |

###### `0x1671f` (`./zstd`)

|      % |  Time | Callee    | Location |
| -----: | ----: | --------- | -------- |
| 100.0% | 1.80s | `0x1162f` | `./zstd` |

###### `0x62a5f` (`./zstd`)

|     % |  Time | Callee    | Location |
| ----: | ----: | --------- | -------- |
| 99.1% | 1.51s | `0x1671f` | `./zstd` |
|  0.5% | 8.0ms | `0x168b7` | `./zstd` |
|  0.1% | 2.0ms | `0x16a73` | `./zstd` |
|  0.1% | 2.0ms | `0x16897` | `./zstd` |
|  0.1% | 1.0ms | `0x16307` | `./zstd` |

###### `0x5a3f3` (`./zstd`)

|     % |    Time | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 21.7% | 315.8ms | `0x60980` | `./zstd` |
| 20.9% | 303.8ms | `0x60c38` | `./zstd` |
| 20.0% | 290.9ms | `0x609c8` | `./zstd` |
| 14.9% | 216.2ms | `0x60c5c` | `./zstd` |
|  4.9% |  71.9ms | `0x609b8` | `./zstd` |

###### `0x17e37` (`./zstd`)

|     % |    Time | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 98.7% | 295.9ms | `0x1671f` | `./zstd` |
|  0.7% |   2.0ms | `0x163af` | `./zstd` |
|  0.3% |   1.0ms | `0x16897` | `./zstd` |
|  0.3% |   1.0ms | `0x168b7` | `./zstd` |

###### `0x62d33` (`./zstd`)

|      % |    Time | Callee    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 299.9ms | `0x17e37` | `./zstd` |

### Hottest call stacks

Call stacks with the most time spent in their leaf frame.

Common call stack: `0x9f1f` (`./zstd`) ← `0x81a4f` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % |    Time | Call stack                                                                       |
| ----: | ------: | -------------------------------------------------------------------------------- |
| 13.3% | 242.8ms | `0x60980` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
| 13.3% | 241.9ms | `0x609c8` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
| 13.2% | 239.9ms | `0x60c38` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|  9.9% | 180.2ms | `0x60c5c` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|  4.0% |  73.0ms | `0x60980` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|  3.5% |  63.9ms | `0x609b8` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|  3.5% |  63.0ms | `0x60c38` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|  2.8% |  51.0ms | `0x60c90` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|  2.6% |  48.0ms | `0x609c8` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|  2.0% |  36.0ms | `0x60c5c` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|  1.7% |  31.0ms | `0x5a65c` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|  1.7% |  30.9ms | `0x5a85c` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|  1.6% |  29.9ms | `0x609ec` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|  1.4% |  26.0ms | `0x5a7c0` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|  1.1% |  20.0ms | `0x5a78c` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|  1.1% |  20.0ms | `0x5a838` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|  1.1% |  20.0ms | `0x60a08` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|  1.1% |  19.6ms | `0x60960` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|  0.9% |  17.1ms | `0x5a7a8` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|  0.6% |  11.0ms | `0x60978` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |

## Sampling

### Hottest functions

#### Self samples

Functions with the most samples collected within the function body, excluding callees.

##### Categories

Categories accounting for at least 1.0% of self samples.

###### Ours

|     % | Samples | Function  | Location |
| ----: | ------: | --------- | -------- |
| 17.4% |     316 | `0x60980` | `./zstd` |
| 16.7% |     304 | `0x60c38` | `./zstd` |
| 16.1% |     292 | `0x609c8` | `./zstd` |
| 11.9% |     216 | `0x60c5c` | `./zstd` |
|  4.0% |      73 | `0x609b8` | `./zstd` |
|  3.2% |      59 | `0x60c90` | `./zstd` |
|  2.1% |      38 | `0x5a85c` | `./zstd` |
|  1.9% |      34 | `0x5a65c` | `./zstd` |
|  1.8% |      32 | `0x5a7c0` | `./zstd` |
|  1.5% |      27 | `0x60a08` | `./zstd` |
|  1.4% |      26 | `0x609ec` | `./zstd` |
|  1.3% |      24 | `0x5a78c` | `./zstd` |
|  1.2% |      22 | `0x5a7a8` | `./zstd` |
|  1.1% |      20 | `0x5a838` | `./zstd` |
|  1.0% |      19 | `0x60960` | `./zstd` |
|  0.8% |      14 | `0x60978` | `./zstd` |
|  0.7% |      12 | `0x5a6d8` | `./zstd` |
|  0.5% |       9 | `0x58908` | `./zstd` |
|  0.5% |       9 | `0x60acc` | `./zstd` |
|  0.4% |       8 | `0x5a860` | `./zstd` |

##### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

###### `0x60980` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     316 | `0x5a3f3` | `./zstd` |

###### `0x60c38` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     304 | `0x5a3f3` | `./zstd` |

###### `0x609c8` (`./zstd`)

|     % | Samples | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 99.7% |     291 | `0x5a3f3` | `./zstd` |
|  0.3% |       1 | `0x59de7` | `./zstd` |

###### `0x60c5c` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     216 | `0x5a3f3` | `./zstd` |

###### `0x609b8` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      73 | `0x5a3f3` | `./zstd` |

###### `0x60c90` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      59 | `0x5a3f3` | `./zstd` |

###### `0x5a85c` (`./zstd`)

|     % | Samples | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 97.4% |      37 | `0x1162f` | `./zstd` |
|  2.6% |       1 | `0x61b3f` | `./zstd` |

###### `0x5a65c` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      34 | `0x1162f` | `./zstd` |

###### `0x5a7c0` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      32 | `0x1162f` | `./zstd` |

###### `0x60a08` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      27 | `0x5a3f3` | `./zstd` |

###### `0x609ec` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      26 | `0x5a3f3` | `./zstd` |

###### `0x5a78c` (`./zstd`)

|     % | Samples | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 95.8% |      23 | `0x1162f` | `./zstd` |
|  4.2% |       1 | `0x61b3f` | `./zstd` |

###### `0x5a7a8` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      22 | `0x1162f` | `./zstd` |

###### `0x5a838` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      20 | `0x1162f` | `./zstd` |

###### `0x60960` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      19 | `0x5a3f3` | `./zstd` |

###### `0x60978` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      14 | `0x5a3f3` | `./zstd` |

###### `0x5a6d8` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      12 | `0x1162f` | `./zstd` |

###### `0x58908` (`./zstd`)

|     % | Samples | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 44.4% |       4 | `0x5a30f` | `./zstd` |
| 33.3% |       3 | `0x5a3c7` | `./zstd` |
| 11.1% |       1 | `0x5a32b` | `./zstd` |
| 11.1% |       1 | `0x5a4f7` | `./zstd` |

###### `0x60acc` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |       9 | `0x5a3f3` | `./zstd` |

###### `0x5a860` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |       8 | `0x1162f` | `./zstd` |

#### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function  | Location                               |
| ----: | ------: | --------- | -------------------------------------- |
| 99.9% |   1,814 | `0x81a4f` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 99.9% |   1,814 | `0x9f1f`  | `./zstd`                               |
| 98.8% |   1,794 | `0x1162f` | `./zstd`                               |
| 98.8% |   1,794 | `0x1671f` | `./zstd`                               |
| 83.3% |   1,512 | `0x62a5f` | `./zstd`                               |
| 79.7% |   1,447 | `0x5a3f3` | `./zstd`                               |
| 17.4% |     316 | `0x60980` | `./zstd`                               |
| 16.7% |     304 | `0x60c38` | `./zstd`                               |
| 16.5% |     300 | `0x17e37` | `./zstd`                               |
| 16.5% |     300 | `0x62d33` | `./zstd`                               |
| 16.1% |     292 | `0x609c8` | `./zstd`                               |
| 11.9% |     216 | `0x60c5c` | `./zstd`                               |
|  4.0% |      73 | `0x609b8` | `./zstd`                               |
|  3.2% |      59 | `0x60c90` | `./zstd`                               |
|  2.1% |      38 | `0x5a85c` | `./zstd`                               |
|  1.9% |      34 | `0x5a65c` | `./zstd`                               |
|  1.8% |      32 | `0x5a7c0` | `./zstd`                               |
|  1.5% |      27 | `0x60a08` | `./zstd`                               |
|  1.4% |      26 | `0x609ec` | `./zstd`                               |
|  1.3% |      24 | `0x5a78c` | `./zstd`                               |

##### Categories

Categories accounting for at least 1.0% of self samples.

###### Ours

|     % | Samples | Function  | Location |
| ----: | ------: | --------- | -------- |
| 99.9% |   1,814 | `0x9f1f`  | `./zstd` |
| 98.8% |   1,794 | `0x1162f` | `./zstd` |
| 98.8% |   1,794 | `0x1671f` | `./zstd` |
| 83.3% |   1,512 | `0x62a5f` | `./zstd` |
| 79.7% |   1,447 | `0x5a3f3` | `./zstd` |
| 17.4% |     316 | `0x60980` | `./zstd` |
| 16.7% |     304 | `0x60c38` | `./zstd` |
| 16.5% |     300 | `0x17e37` | `./zstd` |
| 16.5% |     300 | `0x62d33` | `./zstd` |
| 16.1% |     292 | `0x609c8` | `./zstd` |
| 11.9% |     216 | `0x60c5c` | `./zstd` |
|  4.0% |      73 | `0x609b8` | `./zstd` |
|  3.2% |      59 | `0x60c90` | `./zstd` |
|  2.1% |      38 | `0x5a85c` | `./zstd` |
|  1.9% |      34 | `0x5a65c` | `./zstd` |
|  1.8% |      32 | `0x5a7c0` | `./zstd` |
|  1.5% |      27 | `0x60a08` | `./zstd` |
|  1.4% |      26 | `0x609ec` | `./zstd` |
|  1.3% |      24 | `0x5a78c` | `./zstd` |
|  1.2% |      22 | `0x5a7a8` | `./zstd` |

##### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x9f1f` (`./zstd`)

|      % | Samples | Caller    | Location                               |
| -----: | ------: | --------- | -------------------------------------- |
| 100.0% |   1,814 | `0x81a4f` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `0x1162f` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |   1,794 | `0x1671f` | `./zstd` |

###### `0x1671f` (`./zstd`)

|     % | Samples | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 83.5% |   1,498 | `0x62a5f` | `./zstd` |
| 16.5% |     296 | `0x17e37` | `./zstd` |

###### `0x62a5f` (`./zstd`)

|      % | Samples | Caller   | Location |
| -----: | ------: | -------- | -------- |
| 100.0% |   1,512 | `0x9f1f` | `./zstd` |

###### `0x5a3f3` (`./zstd`)

|     % | Samples | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 99.4% |   1,438 | `0x1162f` | `./zstd` |
|  0.6% |       9 | `0x61b3f` | `./zstd` |

###### `0x60980` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     316 | `0x5a3f3` | `./zstd` |

###### `0x60c38` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     304 | `0x5a3f3` | `./zstd` |

###### `0x17e37` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     300 | `0x62d33` | `./zstd` |

###### `0x62d33` (`./zstd`)

|      % | Samples | Caller   | Location |
| -----: | ------: | -------- | -------- |
| 100.0% |     300 | `0x9f1f` | `./zstd` |

###### `0x609c8` (`./zstd`)

|     % | Samples | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 99.7% |     291 | `0x5a3f3` | `./zstd` |
|  0.3% |       1 | `0x59de7` | `./zstd` |

###### `0x60c5c` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     216 | `0x5a3f3` | `./zstd` |

###### `0x609b8` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      73 | `0x5a3f3` | `./zstd` |

###### `0x60c90` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      59 | `0x5a3f3` | `./zstd` |

###### `0x5a85c` (`./zstd`)

|     % | Samples | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 97.4% |      37 | `0x1162f` | `./zstd` |
|  2.6% |       1 | `0x61b3f` | `./zstd` |

###### `0x5a65c` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      34 | `0x1162f` | `./zstd` |

###### `0x5a7c0` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      32 | `0x1162f` | `./zstd` |

###### `0x60a08` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      27 | `0x5a3f3` | `./zstd` |

###### `0x609ec` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      26 | `0x5a3f3` | `./zstd` |

###### `0x5a78c` (`./zstd`)

|     % | Samples | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 95.8% |      23 | `0x1162f` | `./zstd` |
|  4.2% |       1 | `0x61b3f` | `./zstd` |

###### `0x5a7a8` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      22 | `0x1162f` | `./zstd` |

##### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x81a4f` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee   | Location |
| -----: | ------: | -------- | -------- |
| 100.0% |   1,814 | `0x9f1f` | `./zstd` |

###### `0x9f1f` (`./zstd`)

|     % | Samples | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 83.4% |   1,512 | `0x62a5f` | `./zstd` |
| 16.5% |     300 | `0x62d33` | `./zstd` |
|  0.1% |       1 | `0x62afb` | `./zstd` |
|  0.1% |       1 | `0xa2e5f` | `./zstd` |

###### `0x1162f` (`./zstd`)

|     % | Samples | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 80.2% |   1,438 | `0x5a3f3` | `./zstd` |
|  2.1% |      37 | `0x5a85c` | `./zstd` |
|  1.9% |      34 | `0x5a65c` | `./zstd` |
|  1.8% |      32 | `0x5a7c0` | `./zstd` |
|  1.3% |      23 | `0x5a78c` | `./zstd` |

###### `0x1671f` (`./zstd`)

|      % | Samples | Callee    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |   1,794 | `0x1162f` | `./zstd` |

###### `0x62a5f` (`./zstd`)

|     % | Samples | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 99.1% |   1,498 | `0x1671f` | `./zstd` |
|  0.5% |       8 | `0x168b7` | `./zstd` |
|  0.1% |       2 | `0x16897` | `./zstd` |
|  0.1% |       2 | `0x16a73` | `./zstd` |
|  0.1% |       1 | `0x16307` | `./zstd` |

###### `0x5a3f3` (`./zstd`)

|     % | Samples | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 21.8% |     316 | `0x60980` | `./zstd` |
| 21.0% |     304 | `0x60c38` | `./zstd` |
| 20.1% |     291 | `0x609c8` | `./zstd` |
| 14.9% |     216 | `0x60c5c` | `./zstd` |
|  5.0% |      73 | `0x609b8` | `./zstd` |

###### `0x17e37` (`./zstd`)

|     % | Samples | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 98.7% |     296 | `0x1671f` | `./zstd` |
|  0.7% |       2 | `0x163af` | `./zstd` |
|  0.3% |       1 | `0x16897` | `./zstd` |
|  0.3% |       1 | `0x168b7` | `./zstd` |

###### `0x62d33` (`./zstd`)

|      % | Samples | Callee    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     300 | `0x17e37` | `./zstd` |

### Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `0x9f1f` (`./zstd`) ← `0x81a4f` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Call stack                                                                       |
| ----: | ------: | -------------------------------------------------------------------------------- |
| 13.4% |     243 | `0x60980` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
| 13.3% |     242 | `0x609c8` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
| 13.2% |     240 | `0x60c38` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|  9.9% |     180 | `0x60c5c` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|  4.0% |      73 | `0x60980` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|  3.6% |      65 | `0x609b8` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|  3.5% |      63 | `0x60c38` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|  2.8% |      51 | `0x60c90` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|  2.6% |      48 | `0x609c8` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|  2.0% |      36 | `0x60c5c` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x17e37` ← `0x62d33` |
|  1.7% |      31 | `0x5a65c` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|  1.7% |      31 | `0x5a85c` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|  1.4% |      26 | `0x5a7c0` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|  1.3% |      24 | `0x609ec` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|  1.1% |      20 | `0x5a78c` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|  1.1% |      20 | `0x5a838` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|  1.1% |      20 | `0x60a08` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|  0.9% |      17 | `0x5a7a8` (`./zstd`) ← `0x1162f` ← `0x1671f` ← `0x62a5f`                         |
|  0.9% |      17 | `0x60960` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
|  0.6% |      11 | `0x60978` (`./zstd`) ← `0x5a3f3` ← `0x1162f` ← `0x1671f` ← `0x62a5f`             |
