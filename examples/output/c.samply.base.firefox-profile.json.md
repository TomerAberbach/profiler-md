# CPU and sampling profile

Spent 2.23s and collected 2,203 samples in a 2.24s recording (1.00 cores busy on average).

| Category |      % |  Time | Samples |
| -------- | -----: | ----: | ------: |
| Ours     | 100.0% | 2.23s |   2,199 |
| Native   |  <0.1% | 1.0ms |       4 |

Paths starting with `./` or `../` are relative to `/src/zstd/programs/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 2.23s (100.0%) 0x81a4f at /usr/lib/aarch64-linux-gnu/libc.so.6
    └── 2.23s (100.0%) 0x9cef at ./zstd
        ├── … 1.88s (84.1%) 0x1108f at ./zstd
        │   ├── 1.53s (68.7%) 0x59273
        │   │   ├── 321.6ms (14.4%, self 17.7% globally) 0x5f800
        │   │   ├── 296.9ms (13.3%, self 16.4% globally) 0x5fab8
        │   │   ├── 293.1ms (13.1%, self 16.4% globally) 0x5f848
        │   │   ├── 210.0ms (9.4%, self 11.4% globally) 0x5fadc
        │   │   ├── 96.3ms (4.3%, self 4.9% globally) 0x5f838
        │   │   ├── 63.6ms (2.8%, self 3.5% globally) 0x5fb10
        │   │   ├── 44.6ms (2.0%) 0x5f7e0
        │   │   ├── 42.3ms (1.9%) 0x5f86c
        │   │   ├── 13.6ms (0.6%) 0x5f92c
        │   │   ├── 13.1ms (0.6%) 0x5fac4
        │   │   ├── 11.4ms (0.5%) 0x5f7ac
        │   │   ├── 11.0ms (0.5%) 0x5f820
        │   │   ├── 11.0ms (0.5%) 0x5f94c
        │   │   ├── 10.1ms (0.5%) 0x5f83c
        │   │   ├── 8.0ms (0.4%) 0x5f888
        │   │   ├── 5.5ms (0.2%) 0x5f854
        │   │   └── 81.2ms (3.6%) 36 more callees, led by (0.3%) 0x5f913
        │   ├── 41.9ms (1.9%) 0x59640
        │   ├── 33.0ms (1.5%) 0x594d8
        │   ├── 27.0ms (1.2%) 0x596dc
        │   ├── 25.4ms (1.1%) 0x5960c
        │   ├── 16.0ms (0.7%) 0x596b8
        │   ├── 12.4ms (0.6%) 0x59628
        │   ├── 11.1ms (0.5%) 0x5961c
        │   ├── 9.0ms (0.4%) 0x596f4
        │   ├── 7.0ms (0.3%) 0x5966c
        │   ├── 6.6ms (0.3%) 0x5955c
        │   ├── 6.0ms (0.3%) 0x591d0
        │   └── 148.2ms (6.6%) 50 more callees, led by (0.9%) 0x609bf
        └── … 344.7ms (15.4%) 0x1108f at ./zstd
            ├── 299.9ms (13.4%) 0x59273
            │   ├── 73.0ms (3.3%) 0x5f848
            │   ├── 71.9ms (3.2%) 0x5f800
            │   ├── 66.9ms (3.0%) 0x5fab8
            │   └── 88.1ms (3.9%) 15 more callees, led by (1.9%) 0x5fadc
            └── 44.8ms (2.0%) 24 more callees, led by (0.3%) 0x58c77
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
| 17.7% | 395.6ms | `0x5f800` | `./zstd` |
| 16.4% | 367.0ms | `0x5f848` | `./zstd` |
| 16.4% | 365.8ms | `0x5fab8` | `./zstd` |
| 11.4% | 254.4ms | `0x5fadc` | `./zstd` |
|  4.9% | 110.3ms | `0x5f838` | `./zstd` |
|  3.5% |  77.4ms | `0x5fb10` | `./zstd` |
|  2.1% |  47.6ms | `0x5f7e0` | `./zstd` |
|  2.1% |  46.3ms | `0x5f86c` | `./zstd` |
|  2.0% |  43.9ms | `0x59640` | `./zstd` |
|  1.6% |  35.0ms | `0x594d8` | `./zstd` |
|  1.4% |  32.0ms | `0x596dc` | `./zstd` |
|  1.3% |  28.8ms | `0x5960c` | `./zstd` |
|  0.8% |  19.0ms | `0x596b8` | `./zstd` |
|  0.7% |  15.1ms | `0x5fac4` | `./zstd` |
|  0.6% |  13.6ms | `0x5f92c` | `./zstd` |
|  0.6% |  13.4ms | `0x59628` | `./zstd` |
|  0.5% |  12.0ms | `0x5f820` | `./zstd` |
|  0.5% |  11.4ms | `0x5f7ac` | `./zstd` |
|  0.5% |  11.1ms | `0x5961c` | `./zstd` |
|  0.5% |  11.0ms | `0x5f94c` | `./zstd` |

##### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

###### `0x5f800` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 395.6ms | `0x59273` | `./zstd` |

###### `0x5f848` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 367.0ms | `0x59273` | `./zstd` |

###### `0x5fab8` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 365.8ms | `0x59273` | `./zstd` |

###### `0x5fadc` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 254.4ms | `0x59273` | `./zstd` |

###### `0x5f838` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 110.3ms | `0x59273` | `./zstd` |

###### `0x5fb10` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 77.4ms | `0x59273` | `./zstd` |

###### `0x5f7e0` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 47.6ms | `0x59273` | `./zstd` |

###### `0x5f86c` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 46.3ms | `0x59273` | `./zstd` |

###### `0x59640` (`./zstd`)

|     % |   Time | Caller    | Location |
| ----: | -----: | --------- | -------- |
| 97.7% | 42.9ms | `0x1108f` | `./zstd` |
|  2.3% |  1.0ms | `0x609bf` | `./zstd` |

###### `0x594d8` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 35.0ms | `0x1108f` | `./zstd` |

###### `0x596dc` (`./zstd`)

|     % |   Time | Caller    | Location |
| ----: | -----: | --------- | -------- |
| 96.9% | 31.0ms | `0x1108f` | `./zstd` |
|  3.1% |  1.0ms | `0x609bf` | `./zstd` |

###### `0x5960c` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 28.8ms | `0x1108f` | `./zstd` |

###### `0x596b8` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 19.0ms | `0x1108f` | `./zstd` |

###### `0x5fac4` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 15.1ms | `0x59273` | `./zstd` |

###### `0x5f92c` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 13.6ms | `0x59273` | `./zstd` |

###### `0x59628` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 13.4ms | `0x1108f` | `./zstd` |

###### `0x5f820` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 12.0ms | `0x59273` | `./zstd` |

###### `0x5f7ac` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 11.4ms | `0x59273` | `./zstd` |

###### `0x5961c` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 11.1ms | `0x1108f` | `./zstd` |

###### `0x5f94c` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 11.0ms | `0x59273` | `./zstd` |

#### Total time

Functions with the most time spent within the function and its callees.

|      % |    Time | Function  | Location                               |
| -----: | ------: | --------- | -------------------------------------- |
| 100.0% |   2.23s | `0x9cef`  | `./zstd`                               |
| 100.0% |   2.23s | `0x81a4f` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  99.5% |   2.22s | `0x1108f` | `./zstd`                               |
|  99.5% |   2.22s | `0x1601f` | `./zstd`                               |
|  84.4% |   1.89s | `0x61403` | `./zstd`                               |
|  82.6% |   1.85s | `0x59273` | `./zstd`                               |
|  17.7% | 395.6ms | `0x5f800` | `./zstd`                               |
|  16.4% | 367.0ms | `0x5f848` | `./zstd`                               |
|  16.4% | 365.8ms | `0x5fab8` | `./zstd`                               |
|  15.5% | 345.8ms | `0x17767` | `./zstd`                               |
|  15.5% | 345.8ms | `0x616b7` | `./zstd`                               |
|  11.4% | 254.4ms | `0x5fadc` | `./zstd`                               |
|   4.9% | 110.3ms | `0x5f838` | `./zstd`                               |
|   3.5% |  77.4ms | `0x5fb10` | `./zstd`                               |
|   2.1% |  47.6ms | `0x5f7e0` | `./zstd`                               |
|   2.1% |  46.3ms | `0x5f86c` | `./zstd`                               |
|   2.0% |  43.9ms | `0x59640` | `./zstd`                               |
|   1.6% |  35.0ms | `0x594d8` | `./zstd`                               |
|   1.4% |  32.0ms | `0x596dc` | `./zstd`                               |
|   1.3% |  28.8ms | `0x5960c` | `./zstd`                               |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|      % |    Time | Function  | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |   2.23s | `0x9cef`  | `./zstd` |
|  99.5% |   2.22s | `0x1108f` | `./zstd` |
|  99.5% |   2.22s | `0x1601f` | `./zstd` |
|  84.4% |   1.89s | `0x61403` | `./zstd` |
|  82.6% |   1.85s | `0x59273` | `./zstd` |
|  17.7% | 395.6ms | `0x5f800` | `./zstd` |
|  16.4% | 367.0ms | `0x5f848` | `./zstd` |
|  16.4% | 365.8ms | `0x5fab8` | `./zstd` |
|  15.5% | 345.8ms | `0x17767` | `./zstd` |
|  15.5% | 345.8ms | `0x616b7` | `./zstd` |
|  11.4% | 254.4ms | `0x5fadc` | `./zstd` |
|   4.9% | 110.3ms | `0x5f838` | `./zstd` |
|   3.5% |  77.4ms | `0x5fb10` | `./zstd` |
|   2.1% |  47.6ms | `0x5f7e0` | `./zstd` |
|   2.1% |  46.3ms | `0x5f86c` | `./zstd` |
|   2.0% |  43.9ms | `0x59640` | `./zstd` |
|   1.6% |  35.0ms | `0x594d8` | `./zstd` |
|   1.4% |  32.0ms | `0x596dc` | `./zstd` |
|   1.3% |  28.8ms | `0x5960c` | `./zstd` |
|   0.9% |  20.0ms | `0x609bf` | `./zstd` |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x9cef` (`./zstd`)

|      % |  Time | Caller    | Location                               |
| -----: | ----: | --------- | -------------------------------------- |
| 100.0% | 2.23s | `0x81a4f` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `0x1108f` (`./zstd`)

|      % |  Time | Caller    | Location |
| -----: | ----: | --------- | -------- |
| 100.0% | 2.22s | `0x1601f` | `./zstd` |

###### `0x1601f` (`./zstd`)

|     % |    Time | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 84.5% |   1.88s | `0x61403` | `./zstd` |
| 15.5% | 344.7ms | `0x17767` | `./zstd` |

###### `0x61403` (`./zstd`)

|      % |  Time | Caller   | Location |
| -----: | ----: | -------- | -------- |
| 100.0% | 1.89s | `0x9cef` | `./zstd` |

###### `0x59273` (`./zstd`)

|     % |   Time | Caller    | Location |
| ----: | -----: | --------- | -------- |
| 99.4% |  1.83s | `0x1108f` | `./zstd` |
|  0.6% | 12.0ms | `0x609bf` | `./zstd` |

###### `0x5f800` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 395.6ms | `0x59273` | `./zstd` |

###### `0x5f848` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 367.0ms | `0x59273` | `./zstd` |

###### `0x5fab8` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 365.8ms | `0x59273` | `./zstd` |

###### `0x17767` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 345.8ms | `0x616b7` | `./zstd` |

###### `0x616b7` (`./zstd`)

|      % |    Time | Caller   | Location |
| -----: | ------: | -------- | -------- |
| 100.0% | 345.8ms | `0x9cef` | `./zstd` |

###### `0x5fadc` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 254.4ms | `0x59273` | `./zstd` |

###### `0x5f838` (`./zstd`)

|      % |    Time | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 110.3ms | `0x59273` | `./zstd` |

###### `0x5fb10` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 77.4ms | `0x59273` | `./zstd` |

###### `0x5f7e0` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 47.6ms | `0x59273` | `./zstd` |

###### `0x5f86c` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 46.3ms | `0x59273` | `./zstd` |

###### `0x59640` (`./zstd`)

|     % |   Time | Caller    | Location |
| ----: | -----: | --------- | -------- |
| 97.7% | 42.9ms | `0x1108f` | `./zstd` |
|  2.3% |  1.0ms | `0x609bf` | `./zstd` |

###### `0x594d8` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 35.0ms | `0x1108f` | `./zstd` |

###### `0x596dc` (`./zstd`)

|     % |   Time | Caller    | Location |
| ----: | -----: | --------- | -------- |
| 96.9% | 31.0ms | `0x1108f` | `./zstd` |
|  3.1% |  1.0ms | `0x609bf` | `./zstd` |

###### `0x5960c` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 28.8ms | `0x1108f` | `./zstd` |

###### `0x609bf` (`./zstd`)

|      % |   Time | Caller    | Location |
| -----: | -----: | --------- | -------- |
| 100.0% | 20.0ms | `0x1108f` | `./zstd` |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x9cef` (`./zstd`)

|     % |    Time | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 84.5% |   1.89s | `0x61403` | `./zstd` |
| 15.5% | 345.8ms | `0x616b7` | `./zstd` |
| <0.1% |   1.0ms | `0x6185f` | `./zstd` |

###### `0x81a4f` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee   | Location |
| -----: | ----: | -------- | -------- |
| 100.0% | 2.23s | `0x9cef` | `./zstd` |

###### `0x1108f` (`./zstd`)

|     % |   Time | Callee    | Location |
| ----: | -----: | --------- | -------- |
| 82.5% |  1.83s | `0x59273` | `./zstd` |
|  1.9% | 42.9ms | `0x59640` | `./zstd` |
|  1.6% | 35.0ms | `0x594d8` | `./zstd` |
|  1.4% | 31.0ms | `0x596dc` | `./zstd` |
|  1.3% | 28.8ms | `0x5960c` | `./zstd` |

###### `0x1601f` (`./zstd`)

|      % |  Time | Callee    | Location |
| -----: | ----: | --------- | -------- |
| 100.0% | 2.22s | `0x1108f` | `./zstd` |

###### `0x61403` (`./zstd`)

|     % |  Time | Callee    | Location |
| ----: | ----: | --------- | -------- |
| 99.6% | 1.88s | `0x1601f` | `./zstd` |
|  0.3% | 5.0ms | `0x161a3` | `./zstd` |
|  0.1% | 2.0ms | `0x1617f` | `./zstd` |
|  0.1% | 1.0ms | `0x16363` | `./zstd` |

###### `0x59273` (`./zstd`)

|     % |    Time | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 21.4% | 395.6ms | `0x5f800` | `./zstd` |
| 19.9% | 367.0ms | `0x5f848` | `./zstd` |
| 19.8% | 365.8ms | `0x5fab8` | `./zstd` |
| 13.8% | 254.4ms | `0x5fadc` | `./zstd` |
|  6.0% | 110.3ms | `0x5f838` | `./zstd` |

###### `0x17767` (`./zstd`)

|     % |    Time | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 99.7% | 344.7ms | `0x1601f` | `./zstd` |
|  0.3% |   1.1ms | `0x161a3` | `./zstd` |

###### `0x616b7` (`./zstd`)

|      % |    Time | Callee    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% | 345.8ms | `0x17767` | `./zstd` |

###### `0x609bf` (`./zstd`)

|     % |   Time | Callee    | Location |
| ----: | -----: | --------- | -------- |
| 60.0% | 12.0ms | `0x59273` | `./zstd` |
|  5.0% |  1.0ms | `0x59640` | `./zstd` |
|  5.0% |  1.0ms | `0x59228` | `./zstd` |
|  5.0% |  1.0ms | `0x58ed3` | `./zstd` |
|  5.0% |  1.0ms | `0x591d0` | `./zstd` |

### Hottest call stacks

Call stacks with the most time spent in their leaf frame.

Common call stack: `0x9cef` (`./zstd`) ← `0x81a4f` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % |    Time | Call stack                                                                       |
| ----: | ------: | -------------------------------------------------------------------------------- |
| 14.4% | 321.6ms | `0x5f800` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| 13.3% | 296.9ms | `0x5fab8` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| 13.1% | 293.1ms | `0x5f848` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
|  9.4% | 210.0ms | `0x5fadc` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
|  4.3% |  96.3ms | `0x5f838` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
|  3.3% |  73.0ms | `0x5f848` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
|  3.2% |  71.9ms | `0x5f800` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
|  3.0% |  66.9ms | `0x5fab8` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
|  2.8% |  63.6ms | `0x5fb10` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
|  2.0% |  44.6ms | `0x5f7e0` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
|  1.9% |  43.4ms | `0x5fadc` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
|  1.9% |  42.3ms | `0x5f86c` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
|  1.9% |  41.9ms | `0x59640` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
|  1.5% |  33.0ms | `0x594d8` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
|  1.2% |  27.0ms | `0x596dc` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
|  1.1% |  25.4ms | `0x5960c` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
|  0.7% |  16.0ms | `0x596b8` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
|  0.6% |  14.0ms | `0x5f838` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
|  0.6% |  13.6ms | `0x5f92c` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
|  0.6% |  13.1ms | `0x5fac4` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |

## Sampling

### Hottest functions

#### Self samples

Functions with the most samples collected within the function body, excluding callees.

##### Categories

Categories accounting for at least 1.0% of self samples.

###### Ours

|     % | Samples | Function  | Location |
| ----: | ------: | --------- | -------- |
| 17.8% |     393 | `0x5f800` | `./zstd` |
| 16.5% |     364 | `0x5fab8` | `./zstd` |
| 16.5% |     363 | `0x5f848` | `./zstd` |
| 11.5% |     253 | `0x5fadc` | `./zstd` |
|  4.8% |     106 | `0x5f838` | `./zstd` |
|  3.5% |      78 | `0x5fb10` | `./zstd` |
|  2.2% |      48 | `0x5f86c` | `./zstd` |
|  2.1% |      47 | `0x5f7e0` | `./zstd` |
|  2.0% |      44 | `0x59640` | `./zstd` |
|  1.6% |      35 | `0x594d8` | `./zstd` |
|  1.5% |      32 | `0x596dc` | `./zstd` |
|  1.3% |      28 | `0x5960c` | `./zstd` |
|  0.9% |      19 | `0x596b8` | `./zstd` |
|  0.6% |      13 | `0x5fac4` | `./zstd` |
|  0.6% |      13 | `0x59628` | `./zstd` |
|  0.5% |      12 | `0x5f820` | `./zstd` |
|  0.5% |      11 | `0x5f94c` | `./zstd` |
|  0.5% |      10 | `0x5961c` | `./zstd` |
|  0.5% |      10 | `0x5f888` | `./zstd` |
|  0.5% |      10 | `0x5f92c` | `./zstd` |

##### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

###### `0x5f800` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     393 | `0x59273` | `./zstd` |

###### `0x5fab8` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     364 | `0x59273` | `./zstd` |

###### `0x5f848` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     363 | `0x59273` | `./zstd` |

###### `0x5fadc` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     253 | `0x59273` | `./zstd` |

###### `0x5f838` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     106 | `0x59273` | `./zstd` |

###### `0x5fb10` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      78 | `0x59273` | `./zstd` |

###### `0x5f86c` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      48 | `0x59273` | `./zstd` |

###### `0x5f7e0` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      47 | `0x59273` | `./zstd` |

###### `0x59640` (`./zstd`)

|     % | Samples | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 97.7% |      43 | `0x1108f` | `./zstd` |
|  2.3% |       1 | `0x609bf` | `./zstd` |

###### `0x594d8` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      35 | `0x1108f` | `./zstd` |

###### `0x596dc` (`./zstd`)

|     % | Samples | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 96.9% |      31 | `0x1108f` | `./zstd` |
|  3.1% |       1 | `0x609bf` | `./zstd` |

###### `0x5960c` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      28 | `0x1108f` | `./zstd` |

###### `0x596b8` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      19 | `0x1108f` | `./zstd` |

###### `0x5fac4` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      13 | `0x59273` | `./zstd` |

###### `0x59628` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      13 | `0x1108f` | `./zstd` |

###### `0x5f820` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      12 | `0x59273` | `./zstd` |

###### `0x5f94c` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      11 | `0x59273` | `./zstd` |

###### `0x5961c` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      10 | `0x1108f` | `./zstd` |

###### `0x5f888` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      10 | `0x59273` | `./zstd` |

###### `0x5f92c` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      10 | `0x59273` | `./zstd` |

#### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function  | Location                               |
| ----: | ------: | --------- | -------------------------------------- |
| 99.9% |   2,201 | `0x9cef`  | `./zstd`                               |
| 99.9% |   2,201 | `0x81a4f` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 99.4% |   2,189 | `0x1108f` | `./zstd`                               |
| 99.4% |   2,189 | `0x1601f` | `./zstd`                               |
| 84.1% |   1,852 | `0x61403` | `./zstd`                               |
| 82.5% |   1,817 | `0x59273` | `./zstd`                               |
| 17.8% |     393 | `0x5f800` | `./zstd`                               |
| 16.5% |     364 | `0x5fab8` | `./zstd`                               |
| 16.5% |     363 | `0x5f848` | `./zstd`                               |
| 15.7% |     346 | `0x17767` | `./zstd`                               |
| 15.7% |     346 | `0x616b7` | `./zstd`                               |
| 11.5% |     253 | `0x5fadc` | `./zstd`                               |
|  4.8% |     106 | `0x5f838` | `./zstd`                               |
|  3.5% |      78 | `0x5fb10` | `./zstd`                               |
|  2.2% |      48 | `0x5f86c` | `./zstd`                               |
|  2.1% |      47 | `0x5f7e0` | `./zstd`                               |
|  2.0% |      44 | `0x59640` | `./zstd`                               |
|  1.6% |      35 | `0x594d8` | `./zstd`                               |
|  1.5% |      32 | `0x596dc` | `./zstd`                               |
|  1.3% |      28 | `0x5960c` | `./zstd`                               |

##### Categories

Categories accounting for at least 1.0% of self samples.

###### Ours

|     % | Samples | Function  | Location |
| ----: | ------: | --------- | -------- |
| 99.9% |   2,201 | `0x9cef`  | `./zstd` |
| 99.4% |   2,189 | `0x1108f` | `./zstd` |
| 99.4% |   2,189 | `0x1601f` | `./zstd` |
| 84.1% |   1,852 | `0x61403` | `./zstd` |
| 82.5% |   1,817 | `0x59273` | `./zstd` |
| 17.8% |     393 | `0x5f800` | `./zstd` |
| 16.5% |     364 | `0x5fab8` | `./zstd` |
| 16.5% |     363 | `0x5f848` | `./zstd` |
| 15.7% |     346 | `0x17767` | `./zstd` |
| 15.7% |     346 | `0x616b7` | `./zstd` |
| 11.5% |     253 | `0x5fadc` | `./zstd` |
|  4.8% |     106 | `0x5f838` | `./zstd` |
|  3.5% |      78 | `0x5fb10` | `./zstd` |
|  2.2% |      48 | `0x5f86c` | `./zstd` |
|  2.1% |      47 | `0x5f7e0` | `./zstd` |
|  2.0% |      44 | `0x59640` | `./zstd` |
|  1.6% |      35 | `0x594d8` | `./zstd` |
|  1.5% |      32 | `0x596dc` | `./zstd` |
|  1.3% |      28 | `0x5960c` | `./zstd` |
|  0.9% |      20 | `0x609bf` | `./zstd` |

##### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x9cef` (`./zstd`)

|      % | Samples | Caller    | Location                               |
| -----: | ------: | --------- | -------------------------------------- |
| 100.0% |   2,201 | `0x81a4f` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `0x1108f` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |   2,189 | `0x1601f` | `./zstd` |

###### `0x1601f` (`./zstd`)

|     % | Samples | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 84.2% |   1,844 | `0x61403` | `./zstd` |
| 15.8% |     345 | `0x17767` | `./zstd` |

###### `0x61403` (`./zstd`)

|      % | Samples | Caller   | Location |
| -----: | ------: | -------- | -------- |
| 100.0% |   1,852 | `0x9cef` | `./zstd` |

###### `0x59273` (`./zstd`)

|     % | Samples | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 99.3% |   1,805 | `0x1108f` | `./zstd` |
|  0.7% |      12 | `0x609bf` | `./zstd` |

###### `0x5f800` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     393 | `0x59273` | `./zstd` |

###### `0x5fab8` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     364 | `0x59273` | `./zstd` |

###### `0x5f848` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     363 | `0x59273` | `./zstd` |

###### `0x17767` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     346 | `0x616b7` | `./zstd` |

###### `0x616b7` (`./zstd`)

|      % | Samples | Caller   | Location |
| -----: | ------: | -------- | -------- |
| 100.0% |     346 | `0x9cef` | `./zstd` |

###### `0x5fadc` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     253 | `0x59273` | `./zstd` |

###### `0x5f838` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     106 | `0x59273` | `./zstd` |

###### `0x5fb10` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      78 | `0x59273` | `./zstd` |

###### `0x5f86c` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      48 | `0x59273` | `./zstd` |

###### `0x5f7e0` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      47 | `0x59273` | `./zstd` |

###### `0x59640` (`./zstd`)

|     % | Samples | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 97.7% |      43 | `0x1108f` | `./zstd` |
|  2.3% |       1 | `0x609bf` | `./zstd` |

###### `0x594d8` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      35 | `0x1108f` | `./zstd` |

###### `0x596dc` (`./zstd`)

|     % | Samples | Caller    | Location |
| ----: | ------: | --------- | -------- |
| 96.9% |      31 | `0x1108f` | `./zstd` |
|  3.1% |       1 | `0x609bf` | `./zstd` |

###### `0x5960c` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      28 | `0x1108f` | `./zstd` |

###### `0x609bf` (`./zstd`)

|      % | Samples | Caller    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |      20 | `0x1108f` | `./zstd` |

##### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `0x9cef` (`./zstd`)

|     % | Samples | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 84.1% |   1,852 | `0x61403` | `./zstd` |
| 15.7% |     346 | `0x616b7` | `./zstd` |
| <0.1% |       1 | `0xa17af` | `./zstd` |
| <0.1% |       1 | `0x6149f` | `./zstd` |
| <0.1% |       1 | `0x6185f` | `./zstd` |

###### `0x81a4f` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee   | Location |
| -----: | ------: | -------- | -------- |
| 100.0% |   2,201 | `0x9cef` | `./zstd` |

###### `0x1108f` (`./zstd`)

|     % | Samples | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 82.5% |   1,805 | `0x59273` | `./zstd` |
|  2.0% |      43 | `0x59640` | `./zstd` |
|  1.6% |      35 | `0x594d8` | `./zstd` |
|  1.4% |      31 | `0x596dc` | `./zstd` |
|  1.3% |      28 | `0x5960c` | `./zstd` |

###### `0x1601f` (`./zstd`)

|      % | Samples | Callee    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |   2,189 | `0x1108f` | `./zstd` |

###### `0x61403` (`./zstd`)

|     % | Samples | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 99.6% |   1,844 | `0x1601f` | `./zstd` |
|  0.3% |       5 | `0x161a3` | `./zstd` |
|  0.1% |       2 | `0x1617f` | `./zstd` |
|  0.1% |       1 | `0x16363` | `./zstd` |

###### `0x59273` (`./zstd`)

|     % | Samples | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 21.6% |     393 | `0x5f800` | `./zstd` |
| 20.0% |     364 | `0x5fab8` | `./zstd` |
| 20.0% |     363 | `0x5f848` | `./zstd` |
| 13.9% |     253 | `0x5fadc` | `./zstd` |
|  5.8% |     106 | `0x5f838` | `./zstd` |

###### `0x17767` (`./zstd`)

|     % | Samples | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 99.7% |     345 | `0x1601f` | `./zstd` |
|  0.3% |       1 | `0x161a3` | `./zstd` |

###### `0x616b7` (`./zstd`)

|      % | Samples | Callee    | Location |
| -----: | ------: | --------- | -------- |
| 100.0% |     346 | `0x17767` | `./zstd` |

###### `0x609bf` (`./zstd`)

|     % | Samples | Callee    | Location |
| ----: | ------: | --------- | -------- |
| 60.0% |      12 | `0x59273` | `./zstd` |
|  5.0% |       1 | `0x59228` | `./zstd` |
|  5.0% |       1 | `0x58ed3` | `./zstd` |
|  5.0% |       1 | `0x596dc` | `./zstd` |
|  5.0% |       1 | `0x591d0` | `./zstd` |

### Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `0x9cef` (`./zstd`) ← `0x81a4f` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Call stack                                                                       |
| ----: | ------: | -------------------------------------------------------------------------------- |
| 14.5% |     319 | `0x5f800` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| 13.4% |     295 | `0x5fab8` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
| 13.1% |     289 | `0x5f848` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
|  9.4% |     208 | `0x5fadc` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
|  4.2% |      92 | `0x5f838` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
|  3.3% |      73 | `0x5f848` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
|  3.3% |      72 | `0x5f800` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
|  3.0% |      67 | `0x5fab8` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
|  2.9% |      64 | `0x5fb10` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
|  2.0% |      44 | `0x5f86c` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
|  2.0% |      44 | `0x5f7e0` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x61403`             |
|  2.0% |      44 | `0x5fadc` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
|  1.9% |      42 | `0x59640` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
|  1.5% |      33 | `0x594d8` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
|  1.2% |      27 | `0x596dc` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
|  1.1% |      25 | `0x5960c` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
|  0.7% |      16 | `0x596b8` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
|  0.6% |      14 | `0x5f838` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
|  0.5% |      12 | `0x59628` (`./zstd`) ← `0x1108f` ← `0x1601f` ← `0x61403`                         |
|  0.5% |      12 | `0x5fb10` (`./zstd`) ← `0x59273` ← `0x1108f` ← `0x1601f` ← `0x17767` ← `0x616b7` |
