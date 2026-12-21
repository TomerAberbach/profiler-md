# CPU profile

Spent 5.18s over 5,179 samples (1.0ms per sample) in a 4.70s recording (1.10 cores busy on average).

| Category    |     % |    Time | Samples |
| ----------- | ----: | ------: | ------: |
| Third-party | 92.6% |   4.80s |   4,797 |
| Kernel      |  3.6% | 184.2ms |     184 |
| Native      |  2.0% | 106.1ms |     106 |
| Ours        |  1.6% |  85.1ms |      85 |
| JIT         |  0.1% |   7.0ms |       7 |

Paths starting with `./` or `../` are relative to `/usr/local/bin/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 5.10s (98.4%) 0xebf5c at ../../lib/aarch64-linux-gnu/libc.so.6
│   └── 5.10s (98.4%) 0x82030
│       ├── … 4.94s (95.3%) 0x2ea4fc at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7
│       │   ├── … 4.47s (86.2%) 0x1c8208 at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7
│       │   │   ├── … 4.44s (85.7%) 0x1bf59c at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7
│       │   │   │   ├── … 3.20s (61.7%) 0x1be170 at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7
│       │   │   │   │   ├── 971.0ms (18.7%) 0x1cb098
│       │   │   │   │   ├── 613.6ms (11.8%) 0x1cb07c
│       │   │   │   │   ├── 260.3ms (5.0%) 0x20412c
│       │   │   │   │   ├── 243.2ms (4.7%) 0x204128
│       │   │   │   │   ├── 216.2ms (4.2%) 0x1cb03c
│       │   │   │   │   ├── 175.2ms (3.4%) 0x19f2a0
│       │   │   │   │   │   ├── 98.1ms (1.9%) 0x19e124
│       │   │   │   │   │   └── 53.1ms (1.0%) 0x19dfec
│       │   │   │   │   ├── 146.1ms (2.8%) 0x1cb084
│       │   │   │   │   ├── 143.1ms (2.8%) 0x1cb094
│       │   │   │   │   ├── 114.1ms (2.2%) 0x1cb060
│       │   │   │   │   ├── 72.1ms (1.4%) 0x1cb09c
│       │   │   │   │   └── 243.2ms (4.7%) 39 more callees, led by (0.8%) 0x204118
│       │   │   │   ├── … 1.16s (22.5%) 0x46bf68 at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7
│       │   │   │   │   ├── 975.0ms (18.8%) 0x470288
│       │   │   │   │   │   ├── 173.2ms (3.3%) 0x486360
│       │   │   │   │   │   ├── 162.2ms (3.1%) 0x486298
│       │   │   │   │   │   ├── 112.1ms (2.2%) 0x486268
│       │   │   │   │   │   ├── 101.1ms (2.0%) 0x4861c8
│       │   │   │   │   │   ├── 95.1ms (1.8%) 0x4866e8
│       │   │   │   │   │   └── 330.3ms (6.4%) 57 more callees, led by (1.0%) 0x4861c0
│       │   │   │   │   ├── 65.1ms (1.3%) 0x48c148
│       │   │   │   │   └── 124.1ms (2.4%) 47 more callees, led by (0.6%) 0x48c1e0
│       │   │   │   └── 61.1ms (1.2%) 6 more callees, led by (0.6%) 0x28f5f0
│       │   │   └── 22.0ms (0.4%, self 1.1% globally) 0x9d200 at ../../lib/aarch64-linux-gnu/libc.so.6
│       │   └── … 450.5ms (8.7%) 0x43fbc0 at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7
│       │       ├── 397.4ms (7.7%) 0x468648
│       │       │   ├── 235.2ms (4.5%) 0x46d1f0
│       │       │   │   ├── … 68.1ms (1.3%, self 2.3% globally) 0x148ca88 at [kernel.kallsyms]
│       │       │   │   └── 157.2ms (3.0%) 29 more callees, led by (1.5%) 0x46dc48
│       │       │   └── 162.2ms (3.1%) 3 more callees, led by (3.1%) 0x46cc7c
│       │       └── 53.1ms (1.0%) 0x468628 …
│       └── 161.2ms (3.1%) 2 more callees, led by (2.4%) 0x182e5fc at ./node
└── 81.1ms (1.6%) 2 more root frames, led by (1.5%) 0xa5d1f0 at ./node
```

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Samples | Function    | Location                                                                            |
| ----: | ------: | ------: | ----------- | ----------------------------------------------------------------------------------- |
| 18.7% | 971.0ms |     970 | `0x1cb098`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 11.8% | 613.6ms |     613 | `0x1cb07c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  5.0% | 260.3ms |     260 | `0x20412c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  4.7% | 243.2ms |     243 | `0x204128`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  4.2% | 216.2ms |     216 | `0x1cb03c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  3.3% | 173.2ms |     173 | `0x486360`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  3.1% | 162.2ms |     162 | `0x486298`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  2.8% | 146.1ms |     146 | `0x1cb084`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  2.8% | 143.1ms |     143 | `0x1cb094`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  2.3% | 117.1ms |     117 | `0x148ca88` | `[kernel.kallsyms]`                                                                 |
|  2.2% | 114.1ms |     114 | `0x1cb060`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  2.2% | 112.1ms |     112 | `0x486268`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  2.0% | 101.1ms |     101 | `0x4861c8`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  1.9% |  98.1ms |      98 | `0x19e124`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  1.8% |  95.1ms |      95 | `0x4866e8`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  1.4% |  72.1ms |      72 | `0x1cb09c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  1.3% |  65.1ms |      65 | `0x48c148`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  1.1% |  55.1ms |      55 | `0x9d200`   | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
|  1.0% |  53.1ms |      53 | `0x19dfec`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  1.0% |  52.1ms |      52 | `0x4861c0`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Samples | Function   | Location                                                                            |
| ----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 18.7% | 971.0ms |     970 | `0x1cb098` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 11.8% | 613.6ms |     613 | `0x1cb07c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  5.0% | 260.3ms |     260 | `0x20412c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  4.7% | 243.2ms |     243 | `0x204128` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  4.2% | 216.2ms |     216 | `0x1cb03c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  3.3% | 173.2ms |     173 | `0x486360` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  3.1% | 162.2ms |     162 | `0x486298` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  2.8% | 146.1ms |     146 | `0x1cb084` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  2.8% | 143.1ms |     143 | `0x1cb094` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  2.2% | 114.1ms |     114 | `0x1cb060` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  2.2% | 112.1ms |     112 | `0x486268` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  2.0% | 101.1ms |     101 | `0x4861c8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  1.9% |  98.1ms |      98 | `0x19e124` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  1.8% |  95.1ms |      95 | `0x4866e8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  1.4% |  72.1ms |      72 | `0x1cb09c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  1.3% |  65.1ms |      65 | `0x48c148` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  1.0% |  53.1ms |      53 | `0x19dfec` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  1.0% |  52.1ms |      52 | `0x4861c0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  0.8% |  42.0ms |      42 | `0x48627c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  0.8% |  39.0ms |      39 | `0x204118` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### Kernel

|     % |    Time | Samples | Function    | Location            |
| ----: | ------: | ------: | ----------- | ------------------- |
|  2.3% | 117.1ms |     117 | `0x148ca88` | `[kernel.kallsyms]` |
|  0.2% |   9.0ms |       9 | `0xa5640`   | `[kernel.kallsyms]` |
|  0.1% |   7.0ms |       7 | `0x3434a4`  | `[kernel.kallsyms]` |
|  0.1% |   5.0ms |       5 | `0x14bc52c` | `[kernel.kallsyms]` |
|  0.1% |   3.0ms |       3 | `0x344514`  | `[kernel.kallsyms]` |
|  0.1% |   3.0ms |       3 | `0xa563c`   | `[kernel.kallsyms]` |
| <0.1% |   2.0ms |       2 | `0x148ca8c` | `[kernel.kallsyms]` |
| <0.1% |   2.0ms |       2 | `0x3a022c`  | `[kernel.kallsyms]` |
| <0.1% |   2.0ms |       2 | `0x2c06f8`  | `[kernel.kallsyms]` |
| <0.1% |   2.0ms |       2 | `0x2e6e9c`  | `[kernel.kallsyms]` |
| <0.1% |   2.0ms |       2 | `0x3a02c4`  | `[kernel.kallsyms]` |
| <0.1% |   2.0ms |       2 | `0x99d00`   | `[kernel.kallsyms]` |
| <0.1% |   2.0ms |       2 | `0x14bbd98` | `[kernel.kallsyms]` |
| <0.1% |   2.0ms |       2 | `0x3a7640`  | `[kernel.kallsyms]` |
| <0.1% |   1.0ms |       1 | `0x3a5c98`  | `[kernel.kallsyms]` |
| <0.1% |   1.0ms |       1 | `0x11cca0`  | `[kernel.kallsyms]` |
| <0.1% |   1.0ms |       1 | `0x2e6e0c`  | `[kernel.kallsyms]` |
| <0.1% |   1.0ms |       1 | `0x3facf8`  | `[kernel.kallsyms]` |
| <0.1% |   1.0ms |       1 | `0x317fe8`  | `[kernel.kallsyms]` |
| <0.1% |   1.0ms |       1 | `0x3a0280`  | `[kernel.kallsyms]` |

##### Native

|     % |   Time | Samples | Function   | Location                                            |
| ----: | -----: | ------: | ---------- | --------------------------------------------------- |
|  1.1% | 55.1ms |      55 | `0x9d200`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.2% | 10.0ms |      10 | `0x9d210`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  7.0ms |       7 | `0x9e654`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  4.0ms |       4 | `0x9e658`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0x9e580`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  2.0ms |       2 | `0xe7c00`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  2.0ms |       2 | `0xe7c28`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x8520`   | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
| <0.1% |  1.0ms |       1 | `0xa2c90`  | `../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`   |
| <0.1% |  1.0ms |       1 | `0x8eb18`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0xd278`   | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
| <0.1% |  1.0ms |       1 | `0x8d10`   | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
| <0.1% |  1.0ms |       1 | `0x90ba0`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x900b4`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x90b50`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x27be0`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x9e590`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x137460` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x94004`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x90e4c`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |

##### Ours

|     % |  Time | Samples | Function    | Location |
| ----: | ----: | ------: | ----------- | -------- |
| <0.1% | 2.0ms |       2 | `0x11446a8` | `./node` |
| <0.1% | 2.0ms |       2 | `0x18c7540` | `./node` |
| <0.1% | 2.0ms |       2 | `0x18c36e0` | `./node` |
| <0.1% | 1.0ms |       1 | `0x2353380` | `./node` |
| <0.1% | 1.0ms |       1 | `0x2657930` | `./node` |
| <0.1% | 1.0ms |       1 | `0x26d84a4` | `./node` |
| <0.1% | 1.0ms |       1 | `0x23f401c` | `./node` |
| <0.1% | 1.0ms |       1 | `0x24a1644` | `./node` |
| <0.1% | 1.0ms |       1 | `0x247badc` | `./node` |
| <0.1% | 1.0ms |       1 | `0x28dd24c` | `./node` |
| <0.1% | 1.0ms |       1 | `0x292f57c` | `./node` |
| <0.1% | 1.0ms |       1 | `0x294f6ac` | `./node` |
| <0.1% | 1.0ms |       1 | `0x25bad14` | `./node` |
| <0.1% | 1.0ms |       1 | `0x25f0d88` | `./node` |
| <0.1% | 1.0ms |       1 | `0x25fbed4` | `./node` |
| <0.1% | 1.0ms |       1 | `0x25e9ec0` | `./node` |
| <0.1% | 1.0ms |       1 | `0x25eab84` | `./node` |
| <0.1% | 1.0ms |       1 | `0x25fea0c` | `./node` |
| <0.1% | 1.0ms |       1 | `0x17919f8` | `./node` |
| <0.1% | 1.0ms |       1 | `0x24762c4` | `./node` |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `0x1cb098` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 971.0ms |     970 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1cb07c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 613.6ms |     613 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x20412c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 260.3ms |     260 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x204128` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 243.2ms |     243 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1cb03c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 216.2ms |     216 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x486360` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 173.2ms |     173 | `0x470288` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x486298` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 162.2ms |     162 | `0x470288` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1cb084` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 146.1ms |     146 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1cb094` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 143.1ms |     143 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x148ca88` (`[kernel.kallsyms]`)

|     % |    Time | Samples | Caller     | Location            |
| ----: | ------: | ------: | ---------- | ------------------- |
| 94.9% | 111.1ms |     111 | `0x38a930` | `[kernel.kallsyms]` |
|  5.1% |   6.0ms |       6 | `0x348110` | `[kernel.kallsyms]` |

##### `0x1cb060` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 114.1ms |     114 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x486268` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 112.1ms |     112 | `0x470288` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x4861c8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 101.1ms |     101 | `0x470288` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x19e124` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 98.1ms |      98 | `0x19f2a0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x4866e8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 95.1ms |      95 | `0x470288` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1cb09c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 72.1ms |      72 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x48c148` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 65.1ms |      65 | `0x46bf68` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x9d200` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Samples | Caller     | Location                                                                            |
| ----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 40.0% | 22.0ms |      22 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 32.7% | 18.0ms |      18 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 10.9% |  6.0ms |       6 | `0x4695dc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  9.1% |  5.0ms |       5 | `0x15cbec` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  3.6% |  2.0ms |       2 | `0x1bf5d8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x19dfec` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 53.1ms |      53 | `0x19f2a0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x4861c0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 52.1ms |      52 | `0x470288` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x48627c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 42.0ms |      42 | `0x470288` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x204118` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 39.0ms |      39 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x9d210` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Caller     | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 60.0% | 6.0ms |       6 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 40.0% | 4.0ms |       4 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0xa5640` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller    | Location            |
| -----: | ----: | ------: | --------- | ------------------- |
| 100.0% | 9.0ms |       9 | `0xa5e7c` | `[kernel.kallsyms]` |

##### `0x3434a4` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 7.0ms |       7 | `0x348110` | `[kernel.kallsyms]` |

##### `0x9e654` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 7.0ms |       7 | `0x1ce8dc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x14bc52c` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller      | Location            |
| -----: | ----: | ------: | ----------- | ------------------- |
| 100.0% | 5.0ms |       5 | `0x14bceb0` | `[kernel.kallsyms]` |

##### `0x9e658` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.0ms |       4 | `0x46bf68` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x344514` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 3.0ms |       3 | `0x3465d4` | `[kernel.kallsyms]` |

##### `0xa563c` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller    | Location            |
| -----: | ----: | ------: | --------- | ------------------- |
| 100.0% | 3.0ms |       3 | `0xa5e7c` | `[kernel.kallsyms]` |

##### `0x9e580` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Caller     | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 66.7% | 2.0ms |       2 | `0x46bf68` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 33.3% | 1.0ms |       1 | `0xe72ef0` | `./node`                                                                            |

##### `0x148ca8c` (`[kernel.kallsyms]`)

|     % |  Time | Samples | Caller     | Location            |
| ----: | ----: | ------: | ---------- | ------------------- |
| 50.0% | 1.0ms |       1 | `0x348110` | `[kernel.kallsyms]` |
| 50.0% | 1.0ms |       1 | `0x38a930` | `[kernel.kallsyms]` |

##### `0x3a022c` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 2.0ms |       2 | `0x3a7250` | `[kernel.kallsyms]` |

##### `0x2c06f8` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 2.0ms |       2 | `0x2c10e4` | `[kernel.kallsyms]` |

##### `0x2e6e9c` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 2.0ms |       2 | `0x3a152c` | `[kernel.kallsyms]` |

##### `0x3a02c4` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 2.0ms |       2 | `0x3a7250` | `[kernel.kallsyms]` |

##### `0x99d00` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller      | Location            |
| -----: | ----: | ------: | ----------- | ------------------- |
| 100.0% | 2.0ms |       2 | `0x14c11cc` | `[kernel.kallsyms]` |

##### `0x14bbd98` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller      | Location            |
| -----: | ----: | ------: | ----------- | ------------------- |
| 100.0% | 2.0ms |       2 | `0x14bce80` | `[kernel.kallsyms]` |

##### `0x3a7640` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 2.0ms |       2 | `0x364388` | `[kernel.kallsyms]` |

##### `0xe7c00` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Caller     | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 50.0% | 1.0ms |       1 | `0x1c8b0c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 50.0% | 1.0ms |       1 | `0x1c89bc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0xe7c28` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 2.0ms |       2 | `0x1c8b0c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x11446a8` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 2.0ms |       2 | `0x1420b64` | `./node` |

##### `0x18c7540` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 2.0ms |       2 | `0x1857ef0` | `./node` |

##### `0x18c36e0` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 2.0ms |       2 | `0x1857ef0` | `./node` |

##### `0x3a5c98` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x3a7264` | `[kernel.kallsyms]` |

##### `0x11cca0` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x11d228` | `[kernel.kallsyms]` |

##### `0x2e6e0c` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x2e6f8c` | `[kernel.kallsyms]` |

##### `0x3facf8` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x432f70` | `[kernel.kallsyms]` |

##### `0x317fe8` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x318498` | `[kernel.kallsyms]` |

##### `0x3a0280` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x3a7250` | `[kernel.kallsyms]` |

##### `0x8520` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|      % |  Time | Samples | Caller   | Location                                            |
| -----: | ----: | ------: | -------- | --------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x8d94` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0xa2c90` (`../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|      % |  Time | Samples | Caller     | Location |
| -----: | ----: | ------: | ---------- | -------- |
| 100.0% | 1.0ms |       1 | `0xe72ef0` | `./node` |

##### `0x8eb18` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x9102c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0xd278` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|      % |  Time | Samples | Caller   | Location                                            |
| -----: | ----: | ------: | -------- | --------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0xadb0` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x8d10` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|      % |  Time | Samples | Caller   | Location                                            |
| -----: | ----: | ------: | -------- | --------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0xe5e0` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x90ba0` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x93454` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x900b4` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x92a9c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x90b50` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x31ac88` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x27be0` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x1c89bc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x9e590` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x46bf68` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x137460` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x31ace4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x94004` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x1ce8dc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x90e4c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x93454` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x2353380` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x23c9a8c` | `./node` |

##### `0x2657930` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x245961c` | `./node` |

##### `0x26d84a4` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x26d97bc` | `./node` |

##### `0x23f401c` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x23f4c64` | `./node` |

##### `0x24a1644` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x24ab0bc` | `./node` |

##### `0x247badc` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x247cb58` | `./node` |

##### `0x28dd24c` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x28dda78` | `./node` |

##### `0x292f57c` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x292f69c` | `./node` |

##### `0x294f6ac` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x29514b4` | `./node` |

##### `0x25bad14` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x25cd84c` | `./node` |

##### `0x25f0d88` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x25f6c60` | `./node` |

##### `0x25fbed4` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x24582a4` | `./node` |

##### `0x25e9ec0` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x25fbca0` | `./node` |

##### `0x25eab84` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x25fb950` | `./node` |

##### `0x25fea0c` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x245ea40` | `./node` |

##### `0x17919f8` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x25b6694` | `./node` |

##### `0x24762c4` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x247cb48` | `./node` |

### Total time

Functions with the most time spent within the function and its callees. Every value includes callees.

|     % |  Time | Samples | Function   | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 98.4% | 5.10s |   5,098 | `0x82030`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
| 98.4% | 5.10s |   5,098 | `0xebf5c`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
| 95.3% | 4.94s |   4,937 | `0x19ff88` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 95.3% | 4.94s |   4,937 | `0x32d298` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 95.3% | 4.94s |   4,936 | `0x2ea4fc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 86.3% | 4.47s |   4,469 | `0x1a0988` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 86.2% | 4.47s |   4,464 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 86.2% | 4.47s |   4,464 | `0x1b7d4c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 85.7% | 4.44s |   4,438 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 85.7% | 4.44s |   4,438 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 85.7% | 4.44s |   4,438 | `0x1bee40` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 85.7% | 4.44s |   4,438 | `0x1af968` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 85.7% | 4.44s |   4,438 | `0x1bf59c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 85.7% | 4.44s |   4,436 | `0x18dac8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 60.0% | 3.11s |   3,107 | `0x18fc9c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 56.6% | 2.93s |   2,930 | `0x19f1b4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 56.6% | 2.93s |   2,929 | `0x1a55ac` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 24.0% | 1.24s |   1,241 | `0x28b49c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 23.9% | 1.24s |   1,239 | `0x29d9f4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 23.8% | 1.24s |   1,235 | `0x188358` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |  Time | Samples | Function   | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 95.3% | 4.94s |   4,937 | `0x19ff88` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 95.3% | 4.94s |   4,937 | `0x32d298` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 95.3% | 4.94s |   4,936 | `0x2ea4fc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 86.3% | 4.47s |   4,469 | `0x1a0988` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 86.2% | 4.47s |   4,464 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 86.2% | 4.47s |   4,464 | `0x1b7d4c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 85.7% | 4.44s |   4,438 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 85.7% | 4.44s |   4,438 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 85.7% | 4.44s |   4,438 | `0x1bee40` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 85.7% | 4.44s |   4,438 | `0x1af968` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 85.7% | 4.44s |   4,438 | `0x1bf59c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 85.7% | 4.44s |   4,436 | `0x18dac8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 60.0% | 3.11s |   3,107 | `0x18fc9c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 56.6% | 2.93s |   2,930 | `0x19f1b4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 56.6% | 2.93s |   2,929 | `0x1a55ac` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 24.0% | 1.24s |   1,241 | `0x28b49c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 23.9% | 1.24s |   1,239 | `0x29d9f4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 23.8% | 1.24s |   1,235 | `0x188358` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 23.6% | 1.22s |   1,221 | `0x1879a0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 23.4% | 1.22s |   1,214 | `0x28f5f0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### Kernel

|    % |    Time | Samples | Function    | Location            |
| ---: | ------: | ------: | ----------- | ------------------- |
| 3.5% | 183.2ms |     183 | `0x15a0`    | `[kernel.kallsyms]` |
| 2.9% | 151.2ms |     151 | `0x14bceb0` | `[kernel.kallsyms]` |
| 2.9% | 148.1ms |     148 | `0x318498`  | `[kernel.kallsyms]` |
| 2.9% | 148.1ms |     148 | `0x14cfba8` | `[kernel.kallsyms]` |
| 2.9% | 148.1ms |     148 | `0x14d01d8` | `[kernel.kallsyms]` |
| 2.9% | 148.1ms |     148 | `0x368f0`   | `[kernel.kallsyms]` |
| 2.8% | 146.1ms |     146 | `0x14bc534` | `[kernel.kallsyms]` |
| 2.4% | 123.1ms |     123 | `0x38fdbc`  | `[kernel.kallsyms]` |
| 2.4% | 123.1ms |     123 | `0x3176cc`  | `[kernel.kallsyms]` |
| 2.3% | 117.1ms |     117 | `0x148ca88` | `[kernel.kallsyms]` |
| 2.2% | 113.1ms |     113 | `0x38a930`  | `[kernel.kallsyms]` |
| 0.6% |  30.0ms |      30 | `0x14bce80` | `[kernel.kallsyms]` |
| 0.5% |  28.0ms |      28 | `0x2edd4`   | `[kernel.kallsyms]` |
| 0.5% |  28.0ms |      28 | `0x14bbda0` | `[kernel.kallsyms]` |
| 0.5% |  27.0ms |      27 | `0x2ed18`   | `[kernel.kallsyms]` |
| 0.4% |  19.0ms |      19 | `0x13e3dc`  | `[kernel.kallsyms]` |
| 0.3% |  18.0ms |      18 | `0x348110`  | `[kernel.kallsyms]` |
| 0.3% |  18.0ms |      18 | `0x349964`  | `[kernel.kallsyms]` |
| 0.3% |  14.0ms |      14 | `0xa5e7c`   | `[kernel.kallsyms]` |
| 0.3% |  14.0ms |      14 | `0x141554`  | `[kernel.kallsyms]` |

##### Native

|     % |   Time | Samples | Function   | Location                                            |
| ----: | -----: | ------: | ---------- | --------------------------------------------------- |
| 98.4% |  5.10s |   5,098 | `0x82030`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| 98.4% |  5.10s |   5,098 | `0xebf5c`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  1.5% | 80.1ms |      80 | `0x27818`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  1.5% | 79.1ms |      79 | `0x27744`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  1.1% | 57.1ms |      57 | `0x9d200`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.5% | 26.0ms |      26 | `0xe7c28`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.3% | 16.0ms |      16 | `0x9e654`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.2% | 10.0ms |      10 | `0x9d210`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  4.0ms |       4 | `0xe7e0c`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  4.0ms |       4 | `0x9e658`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0x9e580`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0x93454`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0x91e6c`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0x926a0`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0x9405c`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  2.0ms |       2 | `0xe7c00`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  2.0ms |       2 | `0x133a60` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  2.0ms |       2 | `0xa7ec`   | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
| <0.1% |  2.0ms |       2 | `0x7df64`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  2.0ms |       2 | `0x133b34` | `../../lib/aarch64-linux-gnu/libc.so.6`             |

##### Ours

|    % |    Time | Samples | Function    | Location |
| ---: | ------: | ------: | ----------- | -------- |
| 2.4% | 126.1ms |     126 | `0xb22fa0`  | `./node` |
| 2.4% | 126.1ms |     126 | `0x182e5fc` | `./node` |
| 1.5% |  80.1ms |      80 | `0xa5d1f0`  | `./node` |
| 1.3% |  68.1ms |      68 | `0xb19834`  | `./node` |
| 1.1% |  59.1ms |      59 | `0x1884b34` | `./node` |
| 1.1% |  59.1ms |      59 | `0x1855af4` | `./node` |
| 1.1% |  59.1ms |      59 | `0xf32424`  | `./node` |
| 1.1% |  59.1ms |      59 | `0xf33460`  | `./node` |
| 1.1% |  59.1ms |      59 | `0xf63504`  | `./node` |
| 1.1% |  59.1ms |      59 | `0xf638d0`  | `./node` |
| 1.1% |  59.1ms |      59 | `0xa6a6d8`  | `./node` |
| 1.1% |  58.1ms |      58 | `0x1857ef0` | `./node` |
| 1.1% |  58.1ms |      58 | `0xa722a8`  | `./node` |
| 1.1% |  58.1ms |      58 | `0xbb7dac`  | `./node` |
| 1.1% |  58.1ms |      58 | `0x19611b8` | `./node` |
| 1.1% |  57.1ms |      57 | `0x1894850` | `./node` |
| 1.1% |  55.1ms |      55 | `0xa6a8e8`  | `./node` |
| 1.1% |  55.1ms |      55 | `0xb19a1c`  | `./node` |
| 0.7% |  36.0ms |      36 | `0x1855c0c` | `./node` |
| 0.7% |  36.0ms |      36 | `0x18558f4` | `./node` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `0x82030` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 5.10s |   5,098 | `0xebf5c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x19ff88` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.94s |   4,937 | `0x32d298` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x32d298` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 4.94s |   4,937 | `0x82030` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x2ea4fc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.94s |   4,936 | `0x19ff88` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1a0988` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.47s |   4,469 | `0x2ea4fc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1c8208` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.47s |   4,464 | `0x1b7d4c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  27.8% | 1.24s |   1,239 | `0x29d9f4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  27.3% | 1.22s |   1,220 | `0x1879a0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1b7d4c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.47s |   4,464 | `0x1a0988` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1c803c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.44s |   4,438 | `0x1af968` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 100.0% | 4.44s |   4,436 | `0x18dac8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  70.0% | 3.11s |   3,107 | `0x18fc9c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  66.0% | 2.93s |   2,928 | `0x1a55ac` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  28.0% | 1.24s |   1,241 | `0x28b49c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1be170` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.44s |   4,438 | `0x1bee40` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1bee40` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.44s |   4,438 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1af968` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.44s |   4,438 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 100.0% | 4.44s |   4,438 | `0x1bf59c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1bf59c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.44s |   4,438 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x18dac8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.44s |   4,436 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  27.9% | 1.24s |   1,237 | `0x1bf59c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x18fc9c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 3.11s |   3,107 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x19f1b4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 2.93s |   2,930 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1a55ac` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 2.93s |   2,929 | `0x19f1b4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x28b49c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.24s |   1,241 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x29d9f4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.24s |   1,239 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x188358` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.24s |   1,235 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1879a0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.22s |   1,221 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x28f5f0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.22s |   1,214 | `0x1bf59c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x15a0` (`[kernel.kallsyms]`)

|     % |   Time | Samples | Caller     | Location                                                                            |
| ----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 39.9% | 73.1ms |      73 | `0x48c40c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 32.8% | 60.1ms |      60 | `0x46dc48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 13.1% | 24.0ms |      24 | `0xe7c28`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
|  4.9% |  9.0ms |       9 | `0x9e654`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
|  2.2% |  4.0ms |       4 | `0xe7e0c`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |

##### `0x14bceb0` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Caller   | Location            |
| -----: | ------: | ------: | -------- | ------------------- |
| 100.0% | 151.2ms |     151 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x318498` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Caller      | Location            |
| -----: | ------: | ------: | ----------- | ------------------- |
| 100.0% | 148.1ms |     148 | `0x14cfba8` | `[kernel.kallsyms]` |

##### `0x14cfba8` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Caller      | Location            |
| -----: | ------: | ------: | ----------- | ------------------- |
| 100.0% | 148.1ms |     148 | `0x14d01d8` | `[kernel.kallsyms]` |

##### `0x14d01d8` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Caller    | Location            |
| -----: | ------: | ------: | --------- | ------------------- |
| 100.0% | 148.1ms |     148 | `0x368f0` | `[kernel.kallsyms]` |

##### `0x368f0` (`[kernel.kallsyms]`)

|     % |    Time | Samples | Caller      | Location            |
| ----: | ------: | ------: | ----------- | ------------------- |
| 98.6% | 146.1ms |     146 | `0x14bc534` | `[kernel.kallsyms]` |
|  1.4% |   2.0ms |       2 | `0x14bc804` | `[kernel.kallsyms]` |

##### `0x14bc534` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Caller      | Location            |
| -----: | ------: | ------: | ----------- | ------------------- |
| 100.0% | 146.1ms |     146 | `0x14bceb0` | `[kernel.kallsyms]` |

##### `0xb22fa0` (`./node`)

|      % |    Time | Samples | Caller      | Location |
| -----: | ------: | ------: | ----------- | -------- |
| 100.0% | 126.1ms |     126 | `0x182e5fc` | `./node` |

##### `0x182e5fc` (`./node`)

|      % |    Time | Samples | Caller    | Location                                |
| -----: | ------: | ------: | --------- | --------------------------------------- |
| 100.0% | 126.1ms |     126 | `0x82030` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x38fdbc` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Caller     | Location            |
| -----: | ------: | ------: | ---------- | ------------------- |
| 100.0% | 123.1ms |     123 | `0x3176cc` | `[kernel.kallsyms]` |

##### `0x3176cc` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Caller     | Location            |
| -----: | ------: | ------: | ---------- | ------------------- |
| 100.0% | 123.1ms |     123 | `0x318498` | `[kernel.kallsyms]` |

##### `0x148ca88` (`[kernel.kallsyms]`)

|     % |    Time | Samples | Caller     | Location            |
| ----: | ------: | ------: | ---------- | ------------------- |
| 94.9% | 111.1ms |     111 | `0x38a930` | `[kernel.kallsyms]` |
|  5.1% |   6.0ms |       6 | `0x348110` | `[kernel.kallsyms]` |

##### `0x38a930` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Caller     | Location            |
| -----: | ------: | ------: | ---------- | ------------------- |
| 100.0% | 113.1ms |     113 | `0x38fdbc` | `[kernel.kallsyms]` |

##### `0x27818` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 80.1ms |      80 | `0xa5d1f0` | `./node` |

##### `0x27744` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |   Time | Samples | Caller    | Location                                |
| -----: | -----: | ------: | --------- | --------------------------------------- |
| 100.0% | 79.1ms |      79 | `0x27818` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0xb19834` (`./node`)

|      % |   Time | Samples | Caller    | Location                                |
| -----: | -----: | ------: | --------- | --------------------------------------- |
| 100.0% | 68.1ms |      68 | `0x27744` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x1884b34` (`./node`)

|      % |   Time | Samples | Caller      | Location |
| -----: | -----: | ------: | ----------- | -------- |
| 100.0% | 59.1ms |      59 | `0x1855af4` | `./node` |

##### `0x1855af4` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 59.1ms |      59 | `0xf32424` | `./node` |

##### `0xf32424` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 59.1ms |      59 | `0xf33460` | `./node` |

##### `0xf33460` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 59.1ms |      59 | `0xf63504` | `./node` |

##### `0xf63504` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 59.1ms |      59 | `0xf638d0` | `./node` |

##### `0xf638d0` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 59.1ms |      59 | `0xa6a6d8` | `./node` |

##### `0xa6a6d8` (`./node`)

|     % |   Time | Samples | Caller     | Location |
| ----: | -----: | ------: | ---------- | -------- |
| 93.2% | 55.1ms |      55 | `0xa6a8e8` | `./node` |
|  6.8% |  4.0ms |       4 | `0xa6a964` | `./node` |

##### `0x1857ef0` (`./node`)

|     % |   Time | Samples | Caller           | Location |
| ----: | -----: | ------: | ---------------- | -------- |
| 79.3% | 46.0ms |      46 | `0x1857ef0`      | `./node` |
| 58.6% | 34.0ms |      34 | `0x1894850`      | `./node` |
| 41.4% | 24.0ms |      24 | `0x1855c0c`      | `./node` |
| 31.0% | 18.0ms |      18 | `0xffff7afd93ec` | `//anon` |
| 15.5% |  9.0ms |       9 | `0xffff7b01cfec` | `//anon` |

##### `0xa722a8` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 58.1ms |      58 | `0xbb7dac` | `./node` |

##### `0xbb7dac` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 58.1ms |      58 | `0xb19834` | `./node` |

##### `0x19611b8` (`./node`)

|      % |   Time | Samples | Caller      | Location |
| -----: | -----: | ------: | ----------- | -------- |
| 100.0% | 58.1ms |      58 | `0x1884b34` | `./node` |

##### `0x9d200` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Samples | Caller     | Location                                                                            |
| ----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 38.6% | 22.0ms |      22 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 31.6% | 18.0ms |      18 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 10.5% |  6.0ms |       6 | `0x4695dc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  8.8% |  5.0ms |       5 | `0x15cbec` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  3.5% |  2.0ms |       2 | `0x1bf5d8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1894850` (`./node`)

|      % |   Time | Samples | Caller      | Location |
| -----: | -----: | ------: | ----------- | -------- |
| 100.0% | 57.1ms |      57 | `0x19611b8` | `./node` |

##### `0xa6a8e8` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 55.1ms |      55 | `0xb19a1c` | `./node` |

##### `0xb19a1c` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 55.1ms |      55 | `0xa722a8` | `./node` |

##### `0x1855c0c` (`./node`)

|      % |   Time | Samples | Caller      | Location |
| -----: | -----: | ------: | ----------- | -------- |
| 100.0% | 36.0ms |      36 | `0x18558f4` | `./node` |

##### `0x18558f4` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 36.0ms |      36 | `0xf32214` | `./node` |

##### `0x14bce80` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Caller   | Location            |
| -----: | -----: | ------: | -------- | ------------------- |
| 100.0% | 30.0ms |      30 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x2edd4` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Caller      | Location            |
| -----: | -----: | ------: | ----------- | ------------------- |
| 100.0% | 28.0ms |      28 | `0x14bbda0` | `[kernel.kallsyms]` |

##### `0x14bbda0` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Caller      | Location            |
| -----: | -----: | ------: | ----------- | ------------------- |
| 100.0% | 28.0ms |      28 | `0x14bce80` | `[kernel.kallsyms]` |

##### `0x2ed18` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Caller    | Location            |
| -----: | -----: | ------: | --------- | ------------------- |
| 100.0% | 27.0ms |      27 | `0x2edd4` | `[kernel.kallsyms]` |

##### `0xe7c28` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Samples | Caller      | Location                                                                            |
| ----: | -----: | ------: | ----------- | ----------------------------------------------------------------------------------- |
| 61.5% | 16.0ms |      16 | `0x1c89bc`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 26.9% |  7.0ms |       7 | `0x1c8b0c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  3.8% |  1.0ms |       1 | `0x183ad04` | `./node`                                                                            |
|  3.8% |  1.0ms |       1 | `0x1836234` | `./node`                                                                            |
|  3.8% |  1.0ms |       1 | `0x2ea6b0`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x13e3dc` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Caller    | Location            |
| -----: | -----: | ------: | --------- | ------------------- |
| 100.0% | 19.0ms |      19 | `0x2ed18` | `[kernel.kallsyms]` |

##### `0x348110` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Caller     | Location            |
| -----: | -----: | ------: | ---------- | ------------------- |
| 100.0% | 18.0ms |      18 | `0x349964` | `[kernel.kallsyms]` |

##### `0x349964` (`[kernel.kallsyms]`)

|     % |   Time | Samples | Caller     | Location            |
| ----: | -----: | ------: | ---------- | ------------------- |
| 55.6% | 10.0ms |      10 | `0x38a8f4` | `[kernel.kallsyms]` |
| 44.4% |  8.0ms |       8 | `0x36dcc`  | `[kernel.kallsyms]` |

##### `0x9e654` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 16.0ms |      16 | `0x1ce8dc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0xa5e7c` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Caller     | Location            |
| -----: | -----: | ------: | ---------- | ------------------- |
| 100.0% | 14.0ms |      14 | `0x141554` | `[kernel.kallsyms]` |

##### `0x141554` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Caller     | Location            |
| -----: | -----: | ------: | ---------- | ------------------- |
| 100.0% | 14.0ms |      14 | `0x13e224` | `[kernel.kallsyms]` |

##### `0x9d210` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Caller     | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 60.0% | 6.0ms |       6 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 40.0% | 4.0ms |       4 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0xe7e0c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Caller      | Location                                                                            |
| ----: | ----: | ------: | ----------- | ----------------------------------------------------------------------------------- |
| 50.0% | 2.0ms |       2 | `0x44b94c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 25.0% | 1.0ms |       1 | `0x1b8828`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 25.0% | 1.0ms |       1 | `0x2321a24` | `./node`                                                                            |

##### `0x9e658` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.0ms |       4 | `0x46bf68` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x9e580` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Caller     | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 66.7% | 2.0ms |       2 | `0x46bf68` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 33.3% | 1.0ms |       1 | `0xe72ef0` | `./node`                                                                            |

##### `0x93454` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x31ace4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x91e6c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x926a0` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x926a0` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x9405c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9405c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x1b89fc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0xe7c00` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Caller     | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 50.0% | 1.0ms |       1 | `0x1c8b0c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 50.0% | 1.0ms |       1 | `0x1c89bc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x133a60` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                            |
| -----: | ----: | ------: | ---------- | --------------------------------------------------- |
| 100.0% | 2.0ms |       2 | `0xa7ec`   | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
| 100.0% | 2.0ms |       2 | `0x133b34` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  50.0% | 1.0ms |       1 | `0xa3e4`   | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0xa7ec` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 2.0ms |       2 | `0x7df64` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x7df64` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                |
| -----: | ----: | ------: | ---------- | --------------------------------------- |
| 100.0% | 2.0ms |       2 | `0x133a60` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x133b34` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 2.0ms |       2 | `0x7d9e4` | `../../lib/aarch64-linux-gnu/libc.so.6` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `0x82030` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |    Time | Samples | Callee      | Location                                                                            |
| ----: | ------: | ------: | ----------- | ----------------------------------------------------------------------------------- |
| 96.8% |   4.94s |   4,937 | `0x32d298`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  2.5% | 126.1ms |     126 | `0x182e5fc` | `./node`                                                                            |
|  0.7% |  35.0ms |      35 | `0xbef63c`  | `./node`                                                                            |

##### `0xebf5c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 5.10s |   5,098 | `0x82030` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x19ff88` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.94s |   4,936 | `0x2ea4fc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  <0.1% | 1.0ms |       1 | `0x2ea500` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x32d298` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.94s |   4,937 | `0x19ff88` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x2ea4fc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|     % |    Time | Samples | Callee     | Location                                                                            |
| ----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 90.5% |   4.47s |   4,469 | `0x1a0988` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  9.1% | 450.5ms |     450 | `0x1b7dbc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  0.2% |  12.0ms |      12 | `0x1a09a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| <0.1% |   2.0ms |       2 | `0x1a0950` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| <0.1% |   1.0ms |       1 | `0x1a09d4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1a0988` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|     % |  Time | Samples | Callee     | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 99.9% | 4.47s |   4,464 | `0x1b7d4c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  0.1% | 5.0ms |       5 | `0x1b7d60` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1c8208` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|     % |   Time | Samples | Callee     | Location                                                                            |
| ----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 99.4% |  4.44s |   4,438 | `0x1bf59c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  0.5% | 22.0ms |      22 | `0x9d200`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
|  0.1% |  4.0ms |       4 | `0x9d210`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
| <0.1% |  2.0ms |       2 | `0x1bf5d8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1b7d4c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.47s |   4,464 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1c803c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.44s |   4,438 | `0x1bee40` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|   0.2% | 9.0ms |       9 | `0x1bee20` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  <0.1% | 1.0ms |       1 | `0x1bee50` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1be170` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.44s |   4,438 | `0x1af968` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| 100.0% | 4.44s |   4,436 | `0x18dac8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  70.0% | 3.11s |   3,107 | `0x18fc9c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  66.0% | 2.93s |   2,930 | `0x19f1b4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  28.0% | 1.24s |   1,241 | `0x28b49c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1bee40` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.44s |   4,438 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  <0.1% | 1.0ms |       1 | `0x1be1dc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1af968` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.44s |   4,438 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1bf59c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.44s |   4,438 | `0x1af968` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  27.9% | 1.24s |   1,237 | `0x18dac8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  27.4% | 1.22s |   1,214 | `0x28f5f0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  26.5% | 1.18s |   1,176 | `0x21c51c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  <0.1% | 2.0ms |       2 | `0x2926a4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x18dac8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.44s |   4,436 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x18fc9c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 3.11s |   3,107 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x19f1b4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 2.93s |   2,929 | `0x1a55ac` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  <0.1% | 1.0ms |       1 | `0x1a556c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1a55ac` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 2.93s |   2,928 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  <0.1% | 1.0ms |       1 | `0x1b0300` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x28b49c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.24s |   1,241 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x29d9f4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.24s |   1,239 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x188358` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.24s |   1,235 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1879a0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|     % |  Time | Samples | Callee     | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 99.9% | 1.22s |   1,220 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  0.1% | 1.0ms |       1 | `0x1c8740` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x28f5f0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

|     % |  Time | Samples | Callee     | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 99.9% | 1.21s |   1,213 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x15a0` (`[kernel.kallsyms]`)

|     % |    Time | Samples | Callee      | Location            |
| ----: | ------: | ------: | ----------- | ------------------- |
| 82.5% | 151.2ms |     151 | `0x14bceb0` | `[kernel.kallsyms]` |
| 16.4% |  30.0ms |      30 | `0x14bce80` | `[kernel.kallsyms]` |
|  1.1% |   2.0ms |       2 | `0x14bcec0` | `[kernel.kallsyms]` |

##### `0x14bceb0` (`[kernel.kallsyms]`)

|     % |    Time | Samples | Callee      | Location            |
| ----: | ------: | ------: | ----------- | ------------------- |
| 96.7% | 146.1ms |     146 | `0x14bc534` | `[kernel.kallsyms]` |
|  3.3% |   5.0ms |       5 | `0x14bc52c` | `[kernel.kallsyms]` |

##### `0x318498` (`[kernel.kallsyms]`)

|     % |    Time | Samples | Callee     | Location            |
| ----: | ------: | ------: | ---------- | ------------------- |
| 83.1% | 123.1ms |     123 | `0x3176cc` | `[kernel.kallsyms]` |
|  6.1% |   9.0ms |       9 | `0x317d04` | `[kernel.kallsyms]` |
|  5.4% |   8.0ms |       8 | `0x317ce8` | `[kernel.kallsyms]` |
|  1.4% |   2.0ms |       2 | `0x317ec0` | `[kernel.kallsyms]` |
|  1.4% |   2.0ms |       2 | `0x317ca0` | `[kernel.kallsyms]` |

##### `0x14cfba8` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Callee     | Location            |
| -----: | ------: | ------: | ---------- | ------------------- |
| 100.0% | 148.1ms |     148 | `0x318498` | `[kernel.kallsyms]` |

##### `0x14d01d8` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Callee      | Location            |
| -----: | ------: | ------: | ----------- | ------------------- |
| 100.0% | 148.1ms |     148 | `0x14cfba8` | `[kernel.kallsyms]` |

##### `0x368f0` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Callee      | Location            |
| -----: | ------: | ------: | ----------- | ------------------- |
| 100.0% | 148.1ms |     148 | `0x14d01d8` | `[kernel.kallsyms]` |

##### `0x14bc534` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Callee    | Location            |
| -----: | ------: | ------: | --------- | ------------------- |
| 100.0% | 146.1ms |     146 | `0x368f0` | `[kernel.kallsyms]` |

##### `0xb22fa0` (`./node`)

|      % |    Time | Samples | Callee    | Location                                                                            |
| -----: | ------: | ------: | --------- | ----------------------------------------------------------------------------------- |
| 100.0% | 126.1ms |     126 | `0x22a4c` | `/src/resize/node_modules/@img/sharp-linux-arm64/lib/sharp-linux-arm64-0.35.5.node` |

##### `0x182e5fc` (`./node`)

|      % |    Time | Samples | Callee     | Location |
| -----: | ------: | ------: | ---------- | -------- |
| 100.0% | 126.1ms |     126 | `0xb22fa0` | `./node` |

##### `0x38fdbc` (`[kernel.kallsyms]`)

|     % |    Time | Samples | Callee     | Location            |
| ----: | ------: | ------: | ---------- | ------------------- |
| 91.9% | 113.1ms |     113 | `0x38a930` | `[kernel.kallsyms]` |
|  8.1% |  10.0ms |      10 | `0x38a8f4` | `[kernel.kallsyms]` |

##### `0x3176cc` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Callee     | Location            |
| -----: | ------: | ------: | ---------- | ------------------- |
| 100.0% | 123.1ms |     123 | `0x38fdbc` | `[kernel.kallsyms]` |

##### `0x38a930` (`[kernel.kallsyms]`)

|     % |    Time | Samples | Callee      | Location            |
| ----: | ------: | ------: | ----------- | ------------------- |
| 98.2% | 111.1ms |     111 | `0x148ca88` | `[kernel.kallsyms]` |
|  0.9% |   1.0ms |       1 | `0x148ca8c` | `[kernel.kallsyms]` |
|  0.9% |   1.0ms |       1 | `0x317078`  | `[kernel.kallsyms]` |

##### `0x27818` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Samples | Callee    | Location                                |
| ----: | -----: | ------: | --------- | --------------------------------------- |
| 98.8% | 79.1ms |      79 | `0x27744` | `../../lib/aarch64-linux-gnu/libc.so.6` |
|  1.3% |  1.0ms |       1 | `0x27748` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0xa5d1f0` (`./node`)

|      % |   Time | Samples | Callee    | Location                                |
| -----: | -----: | ------: | --------- | --------------------------------------- |
| 100.0% | 80.1ms |      80 | `0x27818` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x27744` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Samples | Callee     | Location |
| ----: | -----: | ------: | ---------- | -------- |
| 86.1% | 68.1ms |      68 | `0xb19834` | `./node` |
|  8.9% |  7.0ms |       7 | `0xb1982c` | `./node` |
|  2.5% |  2.0ms |       2 | `0xb195f8` | `./node` |
|  2.5% |  2.0ms |       2 | `0xb19840` | `./node` |

##### `0xb19834` (`./node`)

|     % |   Time | Samples | Callee     | Location |
| ----: | -----: | ------: | ---------- | -------- |
| 85.3% | 58.1ms |      58 | `0xbb7dac` | `./node` |
| 11.8% |  8.0ms |       8 | `0xbb7d80` | `./node` |
|  2.9% |  2.0ms |       2 | `0xbb7d00` | `./node` |

##### `0x1884b34` (`./node`)

|     % |   Time | Samples | Callee      | Location |
| ----: | -----: | ------: | ----------- | -------- |
| 98.3% | 58.1ms |      58 | `0x19611b8` | `./node` |
|  1.7% |  1.0ms |       1 | `0x1894800` | `./node` |

##### `0x1855af4` (`./node`)

|      % |   Time | Samples | Callee      | Location |
| -----: | -----: | ------: | ----------- | -------- |
| 100.0% | 59.1ms |      59 | `0x1884b34` | `./node` |

##### `0xf32424` (`./node`)

|      % |   Time | Samples | Callee      | Location |
| -----: | -----: | ------: | ----------- | -------- |
| 100.0% | 59.1ms |      59 | `0x1855af4` | `./node` |

##### `0xf33460` (`./node`)

|      % |   Time | Samples | Callee     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 59.1ms |      59 | `0xf32424` | `./node` |

##### `0xf63504` (`./node`)

|      % |   Time | Samples | Callee     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 59.1ms |      59 | `0xf33460` | `./node` |

##### `0xf638d0` (`./node`)

|      % |   Time | Samples | Callee     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 59.1ms |      59 | `0xf63504` | `./node` |

##### `0xa6a6d8` (`./node`)

|      % |   Time | Samples | Callee     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 59.1ms |      59 | `0xf638d0` | `./node` |

##### `0x1857ef0` (`./node`)

|     % |   Time | Samples | Callee           | Location |
| ----: | -----: | ------: | ---------------- | -------- |
| 79.3% | 46.0ms |      46 | `0x1857ef0`      | `./node` |
| 53.4% | 31.0ms |      31 | `0x1859f98`      | `./node` |
| 25.9% | 15.0ms |      15 | `0xffff7b01a85c` | `//anon` |
|  8.6% |  5.0ms |       5 | `0x19d83a4`      | `./node` |
|  8.6% |  5.0ms |       5 | `0xffff7afc3dfc` | `//anon` |

##### `0xa722a8` (`./node`)

|     % |   Time | Samples | Callee     | Location |
| ----: | -----: | ------: | ---------- | -------- |
| 94.8% | 55.1ms |      55 | `0xb19a1c` | `./node` |
|  5.2% |  3.0ms |       3 | `0xb19f6c` | `./node` |

##### `0xbb7dac` (`./node`)

|      % |   Time | Samples | Callee     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 58.1ms |      58 | `0xa722a8` | `./node` |

##### `0x19611b8` (`./node`)

|     % |   Time | Samples | Callee           | Location |
| ----: | -----: | ------: | ---------------- | -------- |
| 98.3% | 57.1ms |      57 | `0x1894850`      | `./node` |
|  1.7% |  1.0ms |       1 | `0xffff7afeac68` | `//anon` |

##### `0x9d200` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|    % |  Time | Samples | Callee   | Location            |
| ---: | ----: | ------: | -------- | ------------------- |
| 3.5% | 2.0ms |       2 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x1894850` (`./node`)

|     % |   Time | Samples | Callee           | Location |
| ----: | -----: | ------: | ---------------- | -------- |
| 59.6% | 34.0ms |      34 | `0x1857ef0`      | `./node` |
| 35.1% | 20.0ms |      20 | `0xffff7afdba8c` | `//anon` |
|  5.3% |  3.0ms |       3 | `0xffff7afda8b0` | `//anon` |

##### `0xa6a8e8` (`./node`)

|      % |   Time | Samples | Callee     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 55.1ms |      55 | `0xa6a6d8` | `./node` |

##### `0xb19a1c` (`./node`)

|      % |   Time | Samples | Callee     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 55.1ms |      55 | `0xa6a8e8` | `./node` |

##### `0x1855c0c` (`./node`)

|     % |   Time | Samples | Callee           | Location |
| ----: | -----: | ------: | ---------------- | -------- |
| 66.7% | 24.0ms |      24 | `0x1857ef0`      | `./node` |
| 22.2% |  8.0ms |       8 | `0x1896b64`      | `./node` |
| 11.1% |  4.0ms |       4 | `0xffff7afc3dfc` | `//anon` |
|  5.6% |  2.0ms |       2 | `0x18f9404`      | `./node` |
|  2.8% |  1.0ms |       1 | `0x19be020`      | `./node` |

##### `0x18558f4` (`./node`)

|      % |   Time | Samples | Callee      | Location |
| -----: | -----: | ------: | ----------- | -------- |
| 100.0% | 36.0ms |      36 | `0x1855c0c` | `./node` |

##### `0x14bce80` (`[kernel.kallsyms]`)

|     % |   Time | Samples | Callee      | Location            |
| ----: | -----: | ------: | ----------- | ------------------- |
| 93.3% | 28.0ms |      28 | `0x14bbda0` | `[kernel.kallsyms]` |
|  6.7% |  2.0ms |       2 | `0x14bbd98` | `[kernel.kallsyms]` |

##### `0x2edd4` (`[kernel.kallsyms]`)

|     % |   Time | Samples | Callee     | Location            |
| ----: | -----: | ------: | ---------- | ------------------- |
| 96.4% | 27.0ms |      27 | `0x2ed18`  | `[kernel.kallsyms]` |
|  3.6% |  1.0ms |       1 | `0x13e2d8` | `[kernel.kallsyms]` |

##### `0x14bbda0` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Callee    | Location            |
| -----: | -----: | ------: | --------- | ------------------- |
| 100.0% | 28.0ms |      28 | `0x2edd4` | `[kernel.kallsyms]` |

##### `0x2ed18` (`[kernel.kallsyms]`)

|     % |   Time | Samples | Callee     | Location            |
| ----: | -----: | ------: | ---------- | ------------------- |
| 70.4% | 19.0ms |      19 | `0x13e3dc` | `[kernel.kallsyms]` |
| 14.8% |  4.0ms |       4 | `0x31c620` | `[kernel.kallsyms]` |
|  7.4% |  2.0ms |       2 | `0x3229fc` | `[kernel.kallsyms]` |
|  3.7% |  1.0ms |       1 | `0xb2e74c` | `[kernel.kallsyms]` |
|  3.7% |  1.0ms |       1 | `0x3bf214` | `[kernel.kallsyms]` |

##### `0xe7c28` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Samples | Callee   | Location            |
| ----: | -----: | ------: | -------- | ------------------- |
| 92.3% | 24.0ms |      24 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x13e3dc` (`[kernel.kallsyms]`)

|     % |   Time | Samples | Callee     | Location            |
| ----: | -----: | ------: | ---------- | ------------------- |
| 73.7% | 14.0ms |      14 | `0x13e224` | `[kernel.kallsyms]` |
| 15.8% |  3.0ms |       3 | `0x13e244` | `[kernel.kallsyms]` |
|  5.3% |  1.0ms |       1 | `0x13e2b4` | `[kernel.kallsyms]` |
|  5.3% |  1.0ms |       1 | `0x13e2c0` | `[kernel.kallsyms]` |

##### `0x348110` (`[kernel.kallsyms]`)

|     % |  Time | Samples | Callee      | Location            |
| ----: | ----: | ------: | ----------- | ------------------- |
| 38.9% | 7.0ms |       7 | `0x3434a4`  | `[kernel.kallsyms]` |
| 33.3% | 6.0ms |       6 | `0x148ca88` | `[kernel.kallsyms]` |
| 22.2% | 4.0ms |       4 | `0x3465d4`  | `[kernel.kallsyms]` |
|  5.6% | 1.0ms |       1 | `0x148ca8c` | `[kernel.kallsyms]` |

##### `0x349964` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Callee     | Location            |
| -----: | -----: | ------: | ---------- | ------------------- |
| 100.0% | 18.0ms |      18 | `0x348110` | `[kernel.kallsyms]` |

##### `0x9e654` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Callee   | Location            |
| ----: | ----: | ------: | -------- | ------------------- |
| 56.3% | 9.0ms |       9 | `0x15a0` | `[kernel.kallsyms]` |

##### `0xa5e7c` (`[kernel.kallsyms]`)

|     % |  Time | Samples | Callee      | Location            |
| ----: | ----: | ------: | ----------- | ------------------- |
| 64.3% | 9.0ms |       9 | `0xa5640`   | `[kernel.kallsyms]` |
| 21.4% | 3.0ms |       3 | `0xa563c`   | `[kernel.kallsyms]` |
|  7.1% | 1.0ms |       1 | `0x14cc078` | `[kernel.kallsyms]` |
|  7.1% | 1.0ms |       1 | `0x14cc08c` | `[kernel.kallsyms]` |

##### `0x141554` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Callee    | Location            |
| -----: | -----: | ------: | --------- | ------------------- |
| 100.0% | 14.0ms |      14 | `0xa5e7c` | `[kernel.kallsyms]` |

##### `0xe7e0c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee   | Location            |
| -----: | ----: | ------: | -------- | ------------------- |
| 100.0% | 4.0ms |       4 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x93454` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Callee    | Location                                |
| ----: | ----: | ------: | --------- | --------------------------------------- |
| 33.3% | 1.0ms |       1 | `0x90ba0` | `../../lib/aarch64-linux-gnu/libc.so.6` |
| 33.3% | 1.0ms |       1 | `0x90e4c` | `../../lib/aarch64-linux-gnu/libc.so.6` |
| 33.3% | 1.0ms |       1 | `0x9123c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x91e6c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Callee    | Location                                |
| ----: | ----: | ------: | --------- | --------------------------------------- |
| 66.7% | 2.0ms |       2 | `0x9189c` | `../../lib/aarch64-linux-gnu/libc.so.6` |
| 33.3% | 1.0ms |       1 | `0x9157c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x926a0` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x91e6c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9405c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x926a0` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x133a60` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee    | Location                                            |
| -----: | ----: | ------: | --------- | --------------------------------------------------- |
| 100.0% | 2.0ms |       2 | `0x7df64` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  50.0% | 1.0ms |       1 | `0xadb0`  | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
|  50.0% | 1.0ms |       1 | `0xa3e4`  | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
|  50.0% | 1.0ms |       1 | `0xa448`  | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0xa7ec` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|      % |  Time | Samples | Callee     | Location                                |
| -----: | ----: | ------: | ---------- | --------------------------------------- |
| 100.0% | 2.0ms |       2 | `0x133a60` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x7df64` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee   | Location                                            |
| -----: | ----: | ------: | -------- | --------------------------------------------------- |
| 100.0% | 2.0ms |       2 | `0xa7ec` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x133b34` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee     | Location                                |
| -----: | ----: | ------: | ---------- | --------------------------------------- |
| 100.0% | 2.0ms |       2 | `0x133a60` | `../../lib/aarch64-linux-gnu/libc.so.6` |

## Hottest call stacks

Call stacks with the most time spent in their leaf frame.

Common call stack: `0x2ea4fc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x19ff88` ← `0x32d298` ← `0x82030` (`../../lib/aarch64-linux-gnu/libc.so.6`) ← `0xebf5c`

|     % |    Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----: | ------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 18.7% | 971.0ms |     970 | `0x1cb098` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 11.8% | 613.6ms |     613 | `0x1cb07c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  5.0% | 260.3ms |     260 | `0x20412c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  4.7% | 243.2ms |     243 | `0x204128` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  4.2% | 216.2ms |     216 | `0x1cb03c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  3.1% | 162.2ms |     162 | `0x486360` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x470288` ← `0x46bf68` ← `0x44014c` ← `0x21c51c` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18f098` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x14a128` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x29d8e4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28f5f0` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1bf59c` ← `0x1c8208` ← `0x29d9f4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28b49c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988` |
|  3.1% | 159.2ms |     159 | `0x486298` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x470288` ← `0x46bf68` ← `0x44014c` ← `0x21c51c` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18f098` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x14a128` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x29d8e4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28f5f0` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1bf59c` ← `0x1c8208` ← `0x29d9f4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28b49c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988` |
|  2.8% | 146.1ms |     146 | `0x1cb084` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  2.8% | 143.1ms |     143 | `0x1cb094` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  2.2% | 114.1ms |     114 | `0x1cb060` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  2.1% | 108.1ms |     108 | `0x486268` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x470288` ← `0x46bf68` ← `0x44014c` ← `0x21c51c` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18f098` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x14a128` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x29d8e4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28f5f0` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1bf59c` ← `0x1c8208` ← `0x29d9f4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28b49c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988` |
|  1.9% |  98.1ms |      98 | `0x19e124` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x19f2a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.9% |  98.1ms |      98 | `0x4861c8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x470288` ← `0x46bf68` ← `0x44014c` ← `0x21c51c` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18f098` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x14a128` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x29d8e4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28f5f0` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1bf59c` ← `0x1c8208` ← `0x29d9f4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28b49c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988` |
|  1.8% |  93.1ms |      93 | `0x4866e8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x470288` ← `0x46bf68` ← `0x44014c` ← `0x21c51c` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18f098` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x14a128` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x29d8e4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28f5f0` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1bf59c` ← `0x1c8208` ← `0x29d9f4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28b49c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988` |
|  1.4% |  72.1ms |      72 | `0x1cb09c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.3% |  68.1ms |      68 | `0x148ca88` (`[kernel.kallsyms]`) ← `0x38a930` ← `0x38fdbc` ← `0x3176cc` ← `0x318498` ← `0x14cfba8` ← `0x14d01d8` ← `0x368f0` ← `0x14bc534` ← `0x14bceb0` ← `0x15a0` ← `0x48c40c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x46d1f0` ← `0x468648` ← `0x43fbc0` ← `0x15ce58` ← `0x1b7dbc`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  1.2% |  61.1ms |      61 | `0x48c148` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x46bf68` ← `0x44014c` ← `0x21c51c` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18f098` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x14a128` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x29d8e4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28f5f0` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1bf59c` ← `0x1c8208` ← `0x29d9f4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28b49c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`              |
|  1.0% |  53.1ms |      53 | `0x19dfec` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x19f2a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.0% |  52.1ms |      52 | `0x4861c0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x470288` ← `0x46bf68` ← `0x44014c` ← `0x21c51c` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18f098` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x14a128` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x29d8e4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28f5f0` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1bf59c` ← `0x1c8208` ← `0x29d9f4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28b49c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988` |
|  0.8% |  43.0ms |      43 | `0x148ca88` (`[kernel.kallsyms]`) ← `0x38a930` ← `0x38fdbc` ← `0x3176cc` ← `0x318498` ← `0x14cfba8` ← `0x14d01d8` ← `0x368f0` ← `0x14bc534` ← `0x14bceb0` ← `0x15a0` ← `0x46dc48` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x46d1f0` ← `0x468648` ← `0x43fbc0` ← `0x15ce58` ← `0x1b7dbc`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
