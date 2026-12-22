# CPU profile

Spent 5.11s over 5,103 samples (1.0ms per sample) in a 4.68s recording (1.09 cores busy on average).

| Category    |     % |    Time | Samples |
| ----------- | ----: | ------: | ------: |
| Third-party | 94.4% |   4.82s |   4,816 |
| Kernel      |  2.7% | 137.1ms |     137 |
| Native      |  1.5% |  75.1ms |      75 |
| Ours        |  1.4% |  73.1ms |      73 |
| JIT         | <0.1% |   2.0ms |       2 |

Paths starting with `./` or `../` are relative to `/usr/local/bin/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 5.03s (98.5%) 0xebf5c at ../../lib/aarch64-linux-gnu/libc.so.6
│   └── 5.03s (98.5%) 0x82030
│       ├── … 4.87s (95.3%) 0x2e9c7c at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6
│       │   ├── … 4.43s (86.8%) 0x1bedbc at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6
│       │   │   ├── … 3.20s (62.6%) 0x1bd990 at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6
│       │   │   │   ├── 985.0ms (19.3%, self 19.3%) 0x1ca8b8
│       │   │   │   ├── 606.6ms (11.9%) 0x1ca89c
│       │   │   │   ├── 249.2ms (4.9%, self 4.9%) 0x203948
│       │   │   │   ├── 249.2ms (4.9%) 0x20394c
│       │   │   │   ├── 231.2ms (4.5%) 0x1ca85c
│       │   │   │   ├── 174.2ms (3.4%) 0x19eac0
│       │   │   │   │   ├── 96.1ms (1.9%) 0x19d944
│       │   │   │   │   └── 78.1ms (1.5%) 4 more callees, led by (0.9%) 0x19d80c
│       │   │   │   ├── 154.2ms (3.0%) 0x1ca8b4
│       │   │   │   ├── 136.1ms (2.7%) 0x1ca8a4
│       │   │   │   ├── 130.1ms (2.5%) 0x1ca880
│       │   │   │   ├── 79.1ms (1.5%) 0x1ca8bc
│       │   │   │   └── 204.2ms (4.0%) 31 more callees, led by (0.6%) 0x20392c
│       │   │   ├── … 1.16s (22.7%) 0x46bc28 at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6
│       │   │   │   ├── 961.0ms (18.8%) 0x46ff48
│       │   │   │   │   ├── 167.2ms (3.3%) 0x486020
│       │   │   │   │   ├── 148.1ms (2.9%) 0x485f58
│       │   │   │   │   ├── 102.1ms (2.0%) 0x485e88
│       │   │   │   │   ├── 100.1ms (2.0%) 0x4863a8
│       │   │   │   │   ├── 94.1ms (1.8%) 0x485f28
│       │   │   │   │   ├── 59.1ms (1.2%) 0x485e80
│       │   │   │   │   ├── 49.0ms (1.0%) 0x485f3c
│       │   │   │   │   └── 241.2ms (4.7%) 46 more callees, led by (0.6%) 0x485f4c
│       │   │   │   ├── 73.1ms (1.4%) 0x48be08
│       │   │   │   └── 125.1ms (2.4%) 47 more callees, led by (0.5%) 0x48bea0
│       │   │   └── 61.1ms (1.2%) 10 more callees, led by (0.6%) 0x28ed70
│       │   └── … 408.4ms (8.0%) 0x43f880 at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6
│       │       ├── 360.4ms (7.1%) 0x468308
│       │       │   ├── 179.2ms (3.5%) 0x46ceb0
│       │       │   │   ├── … 39.0ms (0.8%, self 1.5% globally) 0x148ca88 at [kernel.kallsyms]
│       │       │   │   └── 138.1ms (2.7%) 24 more callees, led by (1.1%) 0x46d908
│       │       │   └── 181.2ms (3.5%) 3 more callees, led by (3.5%) 0x46c93c
│       │       └── 48.0ms (0.9%) 0x4682e8 …
│       └── 159.2ms (3.1%) 3 more callees, led by (2.4%) 0x182e5fc at ./node
└── 78.1ms (1.5%) 3 more root frames, led by (1.5%) 0xa5d1f0 at ./node
```

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Samples | Function    | Location                                                                            |
| ----: | ------: | ------: | ----------- | ----------------------------------------------------------------------------------- |
| 19.3% | 984.0ms |     983 | `0x1ca8b8`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 11.9% | 606.6ms |     606 | `0x1ca89c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  4.9% | 249.2ms |     249 | `0x20394c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  4.9% | 248.2ms |     248 | `0x203948`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  4.5% | 231.2ms |     231 | `0x1ca85c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  3.3% | 167.2ms |     167 | `0x486020`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  3.0% | 154.2ms |     154 | `0x1ca8b4`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  2.9% | 148.1ms |     148 | `0x485f58`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  2.7% | 136.1ms |     136 | `0x1ca8a4`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  2.5% | 130.1ms |     130 | `0x1ca880`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  2.0% | 102.1ms |     102 | `0x485e88`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  2.0% | 100.1ms |     100 | `0x4863a8`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  1.9% |  96.1ms |      96 | `0x19d944`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  1.8% |  94.1ms |      94 | `0x485f28`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  1.5% |  79.1ms |      79 | `0x148ca88` | `[kernel.kallsyms]`                                                                 |
|  1.5% |  79.1ms |      79 | `0x1ca8bc`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  1.4% |  73.1ms |      73 | `0x48be08`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  1.2% |  59.1ms |      59 | `0x485e80`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  1.0% |  49.0ms |      49 | `0x485f3c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  0.9% |  46.0ms |      46 | `0x19d80c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Samples | Function   | Location                                                                            |
| ----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 19.3% | 984.0ms |     983 | `0x1ca8b8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 11.9% | 606.6ms |     606 | `0x1ca89c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  4.9% | 249.2ms |     249 | `0x20394c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  4.9% | 248.2ms |     248 | `0x203948` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  4.5% | 231.2ms |     231 | `0x1ca85c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  3.3% | 167.2ms |     167 | `0x486020` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  3.0% | 154.2ms |     154 | `0x1ca8b4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  2.9% | 148.1ms |     148 | `0x485f58` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  2.7% | 136.1ms |     136 | `0x1ca8a4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  2.5% | 130.1ms |     130 | `0x1ca880` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  2.0% | 102.1ms |     102 | `0x485e88` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  2.0% | 100.1ms |     100 | `0x4863a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  1.9% |  96.1ms |      96 | `0x19d944` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  1.8% |  94.1ms |      94 | `0x485f28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  1.5% |  79.1ms |      79 | `0x1ca8bc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  1.4% |  73.1ms |      73 | `0x48be08` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  1.2% |  59.1ms |      59 | `0x485e80` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  1.0% |  49.0ms |      49 | `0x485f3c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  0.9% |  46.0ms |      46 | `0x19d80c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  0.7% |  34.0ms |      34 | `0x4795e4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### Kernel

|     % |   Time | Samples | Function    | Location            |
| ----: | -----: | ------: | ----------- | ------------------- |
|  1.5% | 79.1ms |      79 | `0x148ca88` | `[kernel.kallsyms]` |
|  0.1% |  4.0ms |       4 | `0x14bc52c` | `[kernel.kallsyms]` |
|  0.1% |  3.0ms |       3 | `0x14bbd98` | `[kernel.kallsyms]` |
|  0.1% |  3.0ms |       3 | `0xa5640`   | `[kernel.kallsyms]` |
| <0.1% |  2.0ms |       2 | `0x2c06f8`  | `[kernel.kallsyms]` |
| <0.1% |  2.0ms |       2 | `0x3434a4`  | `[kernel.kallsyms]` |
| <0.1% |  2.0ms |       2 | `0x3a02a4`  | `[kernel.kallsyms]` |
| <0.1% |  2.0ms |       2 | `0x3a7640`  | `[kernel.kallsyms]` |
| <0.1% |  2.0ms |       2 | `0xb1ae68`  | `[kernel.kallsyms]` |
| <0.1% |  1.0ms |       1 | `0x10d384`  | `[kernel.kallsyms]` |
| <0.1% |  1.0ms |       1 | `0x13b748`  | `[kernel.kallsyms]` |
| <0.1% |  1.0ms |       1 | `0x148ca8c` | `[kernel.kallsyms]` |
| <0.1% |  1.0ms |       1 | `0x148f520` | `[kernel.kallsyms]` |
| <0.1% |  1.0ms |       1 | `0x148f8ec` | `[kernel.kallsyms]` |
| <0.1% |  1.0ms |       1 | `0x14a71c0` | `[kernel.kallsyms]` |
| <0.1% |  1.0ms |       1 | `0x14bc12c` | `[kernel.kallsyms]` |
| <0.1% |  1.0ms |       1 | `0x14cc110` | `[kernel.kallsyms]` |
| <0.1% |  1.0ms |       1 | `0x14cc5d4` | `[kernel.kallsyms]` |
| <0.1% |  1.0ms |       1 | `0x157ce8`  | `[kernel.kallsyms]` |
| <0.1% |  1.0ms |       1 | `0x157cf4`  | `[kernel.kallsyms]` |

##### Native

|     % |   Time | Samples | Function   | Location                                            |
| ----: | -----: | ------: | ---------- | --------------------------------------------------- |
|  0.8% | 40.0ms |      40 | `0x9d200`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  7.0ms |       7 | `0x9d210`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  5.0ms |       5 | `0x9e658`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0xe7c28`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  2.0ms |       2 | `0x9d214`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x138260` | `../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`   |
| <0.1% |  1.0ms |       1 | `0x1c3e0`  | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
| <0.1% |  1.0ms |       1 | `0x36f34`  | `../../lib/aarch64-linux-gnu/libm.so.6`             |
| <0.1% |  1.0ms |       1 | `0x3a5c0`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x3db50`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x8cd8`   | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
| <0.1% |  1.0ms |       1 | `0x8e988`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x8e998`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x8ea9c`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x8fbf0`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x900b4`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x922bc`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x92318`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x9e580`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| <0.1% |  1.0ms |       1 | `0x9e650`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |

##### Ours

|     % |  Time | Samples | Function    | Location |
| ----: | ----: | ------: | ----------- | -------- |
|  0.1% | 3.0ms |       3 | `0x18c36e0` | `./node` |
| <0.1% | 1.0ms |       1 | `0x101bd90` | `./node` |
| <0.1% | 1.0ms |       1 | `0x107c038` | `./node` |
| <0.1% | 1.0ms |       1 | `0x108938c` | `./node` |
| <0.1% | 1.0ms |       1 | `0x10dea20` | `./node` |
| <0.1% | 1.0ms |       1 | `0x10fd844` | `./node` |
| <0.1% | 1.0ms |       1 | `0x11445cc` | `./node` |
| <0.1% | 1.0ms |       1 | `0x11446a8` | `./node` |
| <0.1% | 1.0ms |       1 | `0x11446c4` | `./node` |
| <0.1% | 1.0ms |       1 | `0x1159340` | `./node` |
| <0.1% | 1.0ms |       1 | `0x1265b24` | `./node` |
| <0.1% | 1.0ms |       1 | `0x126bd30` | `./node` |
| <0.1% | 1.0ms |       1 | `0x127add4` | `./node` |
| <0.1% | 1.0ms |       1 | `0x1288490` | `./node` |
| <0.1% | 1.0ms |       1 | `0x12c538c` | `./node` |
| <0.1% | 1.0ms |       1 | `0x12c62a0` | `./node` |
| <0.1% | 1.0ms |       1 | `0x12ca3cc` | `./node` |
| <0.1% | 1.0ms |       1 | `0x12ca858` | `./node` |
| <0.1% | 1.0ms |       1 | `0x12d5fe0` | `./node` |
| <0.1% | 1.0ms |       1 | `0x132ac6c` | `./node` |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `0x1ca8b8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 984.0ms |     983 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1ca89c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 606.6ms |     606 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x20394c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 249.2ms |     249 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x203948` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 248.2ms |     248 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1ca85c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 231.2ms |     231 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x486020` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 167.2ms |     167 | `0x46ff48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1ca8b4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 154.2ms |     154 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x485f58` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 148.1ms |     148 | `0x46ff48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1ca8a4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 136.1ms |     136 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1ca880` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 130.1ms |     130 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x485e88` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 102.1ms |     102 | `0x46ff48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x4863a8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |    Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 100.1ms |     100 | `0x46ff48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x19d944` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 96.1ms |      96 | `0x19eac0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x485f28` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 94.1ms |      94 | `0x46ff48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x148ca88` (`[kernel.kallsyms]`)

|     % |   Time | Samples | Caller     | Location            |
| ----: | -----: | ------: | ---------- | ------------------- |
| 94.9% | 75.1ms |      75 | `0x38a930` | `[kernel.kallsyms]` |
|  5.1% |  4.0ms |       4 | `0x348110` | `[kernel.kallsyms]` |

##### `0x1ca8bc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 79.1ms |      79 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x48be08` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 73.1ms |      73 | `0x46bc28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x485e80` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 59.1ms |      59 | `0x46ff48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x485f3c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 49.0ms |      49 | `0x46ff48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x19d80c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 46.0ms |      46 | `0x19eac0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x9d200` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Samples | Caller     | Location                                                                            |
| ----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 42.5% | 17.0ms |      17 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 40.0% | 16.0ms |      16 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  5.0% |  2.0ms |       2 | `0x15c40c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  5.0% |  2.0ms |       2 | `0x1a304c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  5.0% |  2.0ms |       2 | `0x46929c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x4795e4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 34.0ms |      34 | `0x46c93c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x9d210` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Caller     | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 71.4% | 5.0ms |       5 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 28.6% | 2.0ms |       2 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x9e658` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Caller      | Location                                                                            |
| ----: | ----: | ------: | ----------- | ----------------------------------------------------------------------------------- |
| 60.0% | 3.0ms |       3 | `0x46bc28`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 20.0% | 1.0ms |       1 | `0x1ce0fc`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 20.0% | 1.0ms |       1 | `0x2998a8c` | `./node`                                                                            |

##### `0x14bc52c` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller      | Location            |
| -----: | ----: | ------: | ----------- | ------------------- |
| 100.0% | 4.0ms |       4 | `0x14bceb0` | `[kernel.kallsyms]` |

##### `0x14bbd98` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller      | Location            |
| -----: | ----: | ------: | ----------- | ------------------- |
| 100.0% | 3.0ms |       3 | `0x14bce80` | `[kernel.kallsyms]` |

##### `0xa5640` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller    | Location            |
| -----: | ----: | ------: | --------- | ------------------- |
| 100.0% | 3.0ms |       3 | `0xa5e7c` | `[kernel.kallsyms]` |

##### `0xe7c28` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Caller     | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 66.7% | 2.0ms |       2 | `0x1871f4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 33.3% | 1.0ms |       1 | `0x1c832c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x18c36e0` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 3.0ms |       3 | `0x1857ef0` | `./node` |

##### `0x2c06f8` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 2.0ms |       2 | `0x2c10e4` | `[kernel.kallsyms]` |

##### `0x3434a4` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 2.0ms |       2 | `0x348110` | `[kernel.kallsyms]` |

##### `0x3a02a4` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 2.0ms |       2 | `0x3a7250` | `[kernel.kallsyms]` |

##### `0x3a7640` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 2.0ms |       2 | `0x364388` | `[kernel.kallsyms]` |

##### `0xb1ae68` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller      | Location            |
| -----: | ----: | ------: | ----------- | ------------------- |
| 100.0% | 2.0ms |       2 | `0x14bbde0` | `[kernel.kallsyms]` |

##### `0x9d214` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 2.0ms |       2 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x10d384` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller      | Location            |
| -----: | ----: | ------: | ----------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x14bca3c` | `[kernel.kallsyms]` |

##### `0x13b748` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x13c368` | `[kernel.kallsyms]` |

##### `0x148ca8c` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x38a930` | `[kernel.kallsyms]` |

##### `0x148f520` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x14263c` | `[kernel.kallsyms]` |

##### `0x148f8ec` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x13bd08` | `[kernel.kallsyms]` |

##### `0x14a71c0` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x33a648` | `[kernel.kallsyms]` |

##### `0x14bc12c` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller      | Location            |
| -----: | ----: | ------: | ----------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x14bce30` | `[kernel.kallsyms]` |

##### `0x14cc110` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x11d024` | `[kernel.kallsyms]` |

##### `0x14cc5d4` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x30d634` | `[kernel.kallsyms]` |

##### `0x157ce8` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x3a1314` | `[kernel.kallsyms]` |

##### `0x157cf4` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 1.0ms |       1 | `0x3a1314` | `[kernel.kallsyms]` |

##### `0x138260` (`../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|      % |  Time | Samples | Caller    | Location                                                                            |
| -----: | ----: | ------: | --------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x24598` | `/src/resize/node_modules/@img/sharp-linux-arm64/lib/sharp-linux-arm64-0.35.4.node` |

##### `0x1c3e0` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|      % |  Time | Samples | Caller   | Location                                            |
| -----: | ----: | ------: | -------- | --------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x85b8` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x36f34` (`../../lib/aarch64-linux-gnu/libm.so.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x28f4f4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x3a5c0` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x1bedbc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x3db50` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location |
| -----: | ----: | ------: | ---------- | -------- |
| 100.0% | 1.0ms |       1 | `0xb68310` | `./node` |

##### `0x8cd8` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|      % |  Time | Samples | Caller   | Location                                            |
| -----: | ----: | ------: | -------- | --------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0xd3b0` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x8e988` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x91560` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x8e998` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x8fcb4` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x8ea9c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x90214` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x8fbf0` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x92a9c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x900b4` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x92a9c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x922bc` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                          |
| -----: | ----: | ------: | --------- | ------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0xa2cac` | `../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |

##### `0x92318` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                          |
| -----: | ----: | ------: | --------- | ------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0xa2cac` | `../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |

##### `0x9e580` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x25cb8cc` | `./node` |

##### `0x9e650` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `0x1ce0fc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x101bd90` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x13dc84c` | `./node` |

##### `0x107c038` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x107d754` | `./node` |

##### `0x108938c` (`./node`)

|      % |  Time | Samples | Caller     | Location |
| -----: | ----: | ------: | ---------- | -------- |
| 100.0% | 1.0ms |       1 | `0xfefa40` | `./node` |

##### `0x10dea20` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x10d28b8` | `./node` |

##### `0x10fd844` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x10d7070` | `./node` |

##### `0x11445cc` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x1420b64` | `./node` |

##### `0x11446a8` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x1420b64` | `./node` |

##### `0x11446c4` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x1420b64` | `./node` |

##### `0x1159340` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x12bd660` | `./node` |

##### `0x1265b24` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x1268e74` | `./node` |

##### `0x126bd30` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x120b1b4` | `./node` |

##### `0x127add4` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x1288b20` | `./node` |

##### `0x1288490` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x12a31d0` | `./node` |

##### `0x12c538c` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x12c58c0` | `./node` |

##### `0x12c62a0` (`./node`)

|      % |  Time | Samples | Caller     | Location |
| -----: | ----: | ------: | ---------- | -------- |
| 100.0% | 1.0ms |       1 | `0xfad5d4` | `./node` |

##### `0x12ca3cc` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x142cc44` | `./node` |

##### `0x12ca858` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x12cad60` | `./node` |

##### `0x12d5fe0` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x1418314` | `./node` |

##### `0x132ac6c` (`./node`)

|      % |  Time | Samples | Caller      | Location |
| -----: | ----: | ------: | ----------- | -------- |
| 100.0% | 1.0ms |       1 | `0x13253b0` | `./node` |

### Total time

Functions with the most time spent within the function and its callees. Every value includes callees.

|     % |  Time | Samples | Function   | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 98.5% | 5.03s |   5,025 | `0x82030`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
| 98.5% | 5.03s |   5,025 | `0xebf5c`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
| 95.4% | 4.87s |   4,866 | `0x19f7a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 95.4% | 4.87s |   4,866 | `0x32ca04` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 95.3% | 4.87s |   4,865 | `0x2e9c7c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 87.2% | 4.46s |   4,451 | `0x1a01a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 87.2% | 4.45s |   4,450 | `0x1b756c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 87.2% | 4.45s |   4,450 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 86.8% | 4.43s |   4,429 | `0x18d2e8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 86.8% | 4.43s |   4,429 | `0x1af188` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 86.8% | 4.43s |   4,429 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 86.8% | 4.43s |   4,429 | `0x1be660` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 86.8% | 4.43s |   4,429 | `0x1bedbc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 86.8% | 4.43s |   4,429 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 61.0% | 3.12s |   3,113 | `0x18f4bc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 57.6% | 2.94s |   2,938 | `0x19e9d4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 57.6% | 2.94s |   2,938 | `0x1a4dcc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 24.1% | 1.23s |   1,230 | `0x28ac1c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 24.1% | 1.23s |   1,229 | `0x29d174` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 24.0% | 1.23s |   1,227 | `0x187b78` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |  Time | Samples | Function   | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 95.4% | 4.87s |   4,866 | `0x19f7a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 95.4% | 4.87s |   4,866 | `0x32ca04` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 95.3% | 4.87s |   4,865 | `0x2e9c7c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 87.2% | 4.46s |   4,451 | `0x1a01a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 87.2% | 4.45s |   4,450 | `0x1b756c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 87.2% | 4.45s |   4,450 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 86.8% | 4.43s |   4,429 | `0x18d2e8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 86.8% | 4.43s |   4,429 | `0x1af188` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 86.8% | 4.43s |   4,429 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 86.8% | 4.43s |   4,429 | `0x1be660` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 86.8% | 4.43s |   4,429 | `0x1bedbc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 86.8% | 4.43s |   4,429 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 61.0% | 3.12s |   3,113 | `0x18f4bc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 57.6% | 2.94s |   2,938 | `0x19e9d4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 57.6% | 2.94s |   2,938 | `0x1a4dcc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 24.1% | 1.23s |   1,230 | `0x28ac1c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 24.1% | 1.23s |   1,229 | `0x29d174` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 24.0% | 1.23s |   1,227 | `0x187b78` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 23.8% | 1.22s |   1,216 | `0x1871c0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 23.5% | 1.20s |   1,200 | `0x28ed70` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### Kernel

|    % |    Time | Samples | Function    | Location            |
| ---: | ------: | ------: | ----------- | ------------------- |
| 2.6% | 135.1ms |     135 | `0x15a0`    | `[kernel.kallsyms]` |
| 2.1% | 106.1ms |     106 | `0x14bceb0` | `[kernel.kallsyms]` |
| 2.0% | 103.1ms |     103 | `0x14cfba8` | `[kernel.kallsyms]` |
| 2.0% | 103.1ms |     103 | `0x368f0`   | `[kernel.kallsyms]` |
| 2.0% | 102.1ms |     102 | `0x14bc534` | `[kernel.kallsyms]` |
| 2.0% | 102.1ms |     102 | `0x14d01d8` | `[kernel.kallsyms]` |
| 2.0% | 101.1ms |     101 | `0x318498`  | `[kernel.kallsyms]` |
| 1.5% |  79.1ms |      79 | `0x148ca88` | `[kernel.kallsyms]` |
| 1.5% |  78.1ms |      78 | `0x3176cc`  | `[kernel.kallsyms]` |
| 1.5% |  78.1ms |      78 | `0x38fdbc`  | `[kernel.kallsyms]` |
| 1.5% |  76.1ms |      76 | `0x38a930`  | `[kernel.kallsyms]` |
| 0.5% |  27.0ms |      27 | `0x14bce80` | `[kernel.kallsyms]` |
| 0.4% |  22.0ms |      22 | `0x14bbda0` | `[kernel.kallsyms]` |
| 0.4% |  22.0ms |      22 | `0x2ed18`   | `[kernel.kallsyms]` |
| 0.4% |  22.0ms |      22 | `0x2edd4`   | `[kernel.kallsyms]` |
| 0.1% |   7.0ms |       7 | `0x317d04`  | `[kernel.kallsyms]` |
| 0.1% |   6.0ms |       6 | `0x13e3dc`  | `[kernel.kallsyms]` |
| 0.1% |   6.0ms |       6 | `0x348110`  | `[kernel.kallsyms]` |
| 0.1% |   6.0ms |       6 | `0x349964`  | `[kernel.kallsyms]` |
| 0.1% |   6.0ms |       6 | `0x3befa4`  | `[kernel.kallsyms]` |

##### Native

|     % |   Time | Samples | Function   | Location                                            |
| ----: | -----: | ------: | ---------- | --------------------------------------------------- |
| 98.5% |  5.03s |   5,025 | `0x82030`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| 98.5% |  5.03s |   5,025 | `0xebf5c`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  1.5% | 76.1ms |      76 | `0x27744`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  1.5% | 76.1ms |      76 | `0x27818`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.8% | 41.0ms |      41 | `0x9d200`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.4% | 19.0ms |      19 | `0xe7c28`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.3% | 13.0ms |      13 | `0x9e654`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  7.0ms |       7 | `0x9d210`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  5.0ms |       5 | `0x92a9c`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  5.0ms |       5 | `0x9e658`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  4.0ms |       4 | `0x9189c`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0x133a60` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0x133b34` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0x7d9e4`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0x7df64`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0x7e040`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0x91e6c`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0x926a0`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0x9405c`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  0.1% |  3.0ms |       3 | `0xa7ec`   | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### Ours

|    % |    Time | Samples | Function    | Location |
| ---: | ------: | ------: | ----------- | -------- |
| 2.4% | 124.1ms |     124 | `0x182e5fc` | `./node` |
| 2.4% | 124.1ms |     124 | `0xb22fa0`  | `./node` |
| 1.5% |  76.1ms |      76 | `0xa5d1f0`  | `./node` |
| 1.3% |  64.1ms |      64 | `0xb19834`  | `./node` |
| 1.2% |  59.1ms |      59 | `0x1855af4` | `./node` |
| 1.2% |  59.1ms |      59 | `0x1884b34` | `./node` |
| 1.2% |  59.1ms |      59 | `0x1894850` | `./node` |
| 1.2% |  59.1ms |      59 | `0x19611b8` | `./node` |
| 1.2% |  59.1ms |      59 | `0xa6a6d8`  | `./node` |
| 1.2% |  59.1ms |      59 | `0xf32424`  | `./node` |
| 1.2% |  59.1ms |      59 | `0xf33460`  | `./node` |
| 1.2% |  59.1ms |      59 | `0xf63504`  | `./node` |
| 1.2% |  59.1ms |      59 | `0xf638d0`  | `./node` |
| 1.1% |  57.1ms |      57 | `0x1857ef0` | `./node` |
| 1.1% |  56.1ms |      56 | `0xa722a8`  | `./node` |
| 1.1% |  56.1ms |      56 | `0xbb7dac`  | `./node` |
| 1.1% |  54.1ms |      54 | `0xa6a8e8`  | `./node` |
| 1.1% |  54.1ms |      54 | `0xb19a1c`  | `./node` |
| 0.8% |  41.0ms |      41 | `0x1859f98` | `./node` |
| 0.7% |  34.0ms |      34 | `0x1d507d8` | `./node` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `0x82030` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 5.03s |   5,025 | `0xebf5c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x19f7a8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.87s |   4,866 | `0x32ca04` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x32ca04` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 4.87s |   4,866 | `0x82030` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x2e9c7c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.87s |   4,865 | `0x19f7a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1a01a8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.46s |   4,451 | `0x2e9c7c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1b756c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.45s |   4,450 | `0x1a01a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1c7a28` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.45s |   4,450 | `0x1b756c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  27.6% | 1.23s |   1,229 | `0x29d174` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  27.3% | 1.22s |   1,216 | `0x1871c0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x18d2e8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.43s |   4,429 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  27.7% | 1.23s |   1,228 | `0x1bedbc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1af188` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.43s |   4,429 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 100.0% | 4.43s |   4,429 | `0x1bedbc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1bd990` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.43s |   4,429 | `0x1be660` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1be660` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.43s |   4,429 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1bedbc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.43s |   4,429 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1c785c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.43s |   4,429 | `0x18d2e8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 100.0% | 4.43s |   4,429 | `0x1af188` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  70.3% | 3.12s |   3,113 | `0x18f4bc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  66.3% | 2.94s |   2,938 | `0x1a4dcc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  27.8% | 1.23s |   1,230 | `0x28ac1c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x18f4bc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 3.12s |   3,113 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x19e9d4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 2.94s |   2,938 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1a4dcc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 2.94s |   2,938 | `0x19e9d4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x28ac1c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.23s |   1,230 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x29d174` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.23s |   1,229 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x187b78` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.23s |   1,227 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1871c0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.22s |   1,216 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x28ed70` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Caller     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.20s |   1,200 | `0x1bedbc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x15a0` (`[kernel.kallsyms]`)

|     % |   Time | Samples | Caller     | Location                                                                            |
| ----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 30.4% | 41.0ms |      41 | `0x48c0cc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 28.1% | 38.0ms |      38 | `0x46d908` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 11.9% | 16.0ms |      16 | `0xe7c28`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
|  8.9% | 12.0ms |      12 | `0x9e654`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
|  2.2% |  3.0ms |       3 | `0xe7e0c`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |

##### `0x182e5fc` (`./node`)

|      % |    Time | Samples | Caller    | Location                                |
| -----: | ------: | ------: | --------- | --------------------------------------- |
| 100.0% | 124.1ms |     124 | `0x82030` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0xb22fa0` (`./node`)

|      % |    Time | Samples | Caller      | Location |
| -----: | ------: | ------: | ----------- | -------- |
| 100.0% | 124.1ms |     124 | `0x182e5fc` | `./node` |

##### `0x14bceb0` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Caller   | Location            |
| -----: | ------: | ------: | -------- | ------------------- |
| 100.0% | 106.1ms |     106 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x14cfba8` (`[kernel.kallsyms]`)

|     % |    Time | Samples | Caller      | Location            |
| ----: | ------: | ------: | ----------- | ------------------- |
| 99.0% | 102.1ms |     102 | `0x14d01d8` | `[kernel.kallsyms]` |
|  1.0% |   1.0ms |       1 | `0x368f0`   | `[kernel.kallsyms]` |

##### `0x368f0` (`[kernel.kallsyms]`)

|     % |    Time | Samples | Caller      | Location            |
| ----: | ------: | ------: | ----------- | ------------------- |
| 99.0% | 102.1ms |     102 | `0x14bc534` | `[kernel.kallsyms]` |
|  1.0% |   1.0ms |       1 | `0x14bc804` | `[kernel.kallsyms]` |

##### `0x14bc534` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Caller      | Location            |
| -----: | ------: | ------: | ----------- | ------------------- |
| 100.0% | 102.1ms |     102 | `0x14bceb0` | `[kernel.kallsyms]` |

##### `0x14d01d8` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Caller    | Location            |
| -----: | ------: | ------: | --------- | ------------------- |
| 100.0% | 102.1ms |     102 | `0x368f0` | `[kernel.kallsyms]` |

##### `0x318498` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Caller      | Location            |
| -----: | ------: | ------: | ----------- | ------------------- |
| 100.0% | 101.1ms |     101 | `0x14cfba8` | `[kernel.kallsyms]` |

##### `0x148ca88` (`[kernel.kallsyms]`)

|     % |   Time | Samples | Caller     | Location            |
| ----: | -----: | ------: | ---------- | ------------------- |
| 94.9% | 75.1ms |      75 | `0x38a930` | `[kernel.kallsyms]` |
|  5.1% |  4.0ms |       4 | `0x348110` | `[kernel.kallsyms]` |

##### `0x3176cc` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Caller     | Location            |
| -----: | -----: | ------: | ---------- | ------------------- |
| 100.0% | 78.1ms |      78 | `0x318498` | `[kernel.kallsyms]` |

##### `0x38fdbc` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Caller     | Location            |
| -----: | -----: | ------: | ---------- | ------------------- |
| 100.0% | 78.1ms |      78 | `0x3176cc` | `[kernel.kallsyms]` |

##### `0x38a930` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Caller     | Location            |
| -----: | -----: | ------: | ---------- | ------------------- |
| 100.0% | 76.1ms |      76 | `0x38fdbc` | `[kernel.kallsyms]` |

##### `0x27744` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |   Time | Samples | Caller    | Location                                |
| -----: | -----: | ------: | --------- | --------------------------------------- |
| 100.0% | 76.1ms |      76 | `0x27818` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x27818` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 76.1ms |      76 | `0xa5d1f0` | `./node` |

##### `0xb19834` (`./node`)

|      % |   Time | Samples | Caller    | Location                                |
| -----: | -----: | ------: | --------- | --------------------------------------- |
| 100.0% | 64.1ms |      64 | `0x27744` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x1855af4` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 59.1ms |      59 | `0xf32424` | `./node` |

##### `0x1884b34` (`./node`)

|      % |   Time | Samples | Caller      | Location |
| -----: | -----: | ------: | ----------- | -------- |
| 100.0% | 59.1ms |      59 | `0x1855af4` | `./node` |

##### `0x1894850` (`./node`)

|      % |   Time | Samples | Caller      | Location |
| -----: | -----: | ------: | ----------- | -------- |
| 100.0% | 59.1ms |      59 | `0x19611b8` | `./node` |

##### `0x19611b8` (`./node`)

|      % |   Time | Samples | Caller      | Location |
| -----: | -----: | ------: | ----------- | -------- |
| 100.0% | 59.1ms |      59 | `0x1884b34` | `./node` |

##### `0xa6a6d8` (`./node`)

|     % |   Time | Samples | Caller     | Location |
| ----: | -----: | ------: | ---------- | -------- |
| 91.5% | 54.1ms |      54 | `0xa6a8e8` | `./node` |
|  8.5% |  5.0ms |       5 | `0xa6a964` | `./node` |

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

##### `0x1857ef0` (`./node`)

|     % |   Time | Samples | Caller           | Location |
| ----: | -----: | ------: | ---------------- | -------- |
| 71.9% | 41.0ms |      41 | `0x1857ef0`      | `./node` |
| 64.9% | 37.0ms |      37 | `0x1894850`      | `./node` |
| 35.1% | 20.0ms |      20 | `0x1855c0c`      | `./node` |
| 28.1% | 16.0ms |      16 | `0xffff840193ec` | `//anon` |
| 19.3% | 11.0ms |      11 | `0x1896b64`      | `./node` |

##### `0xa722a8` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 56.1ms |      56 | `0xbb7dac` | `./node` |

##### `0xbb7dac` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 56.1ms |      56 | `0xb19834` | `./node` |

##### `0xa6a8e8` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 54.1ms |      54 | `0xb19a1c` | `./node` |

##### `0xb19a1c` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 54.1ms |      54 | `0xa722a8` | `./node` |

##### `0x9d200` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Samples | Caller     | Location                                                                            |
| ----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 41.5% | 17.0ms |      17 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 39.0% | 16.0ms |      16 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  7.3% |  3.0ms |       3 | `0x1a304c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  4.9% |  2.0ms |       2 | `0x15c40c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  4.9% |  2.0ms |       2 | `0x46929c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1859f98` (`./node`)

|     % |   Time | Samples | Caller           | Location |
| ----: | -----: | ------: | ---------------- | -------- |
| 87.8% | 36.0ms |      36 | `0x1857ef0`      | `./node` |
|  7.3% |  3.0ms |       3 | `0xffff84004094` | `//anon` |
|  7.3% |  3.0ms |       3 | `0xffff84051a68` | `//anon` |
|  2.4% |  1.0ms |       1 | `0xffff8400d898` | `//anon` |
|  2.4% |  1.0ms |       1 | `0xffff8401a3e4` | `//anon` |

##### `0x1d507d8` (`./node`)

|      % |   Time | Samples | Caller     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 34.0ms |      34 | `0xbef63c` | `./node` |

##### `0x14bce80` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Caller   | Location            |
| -----: | -----: | ------: | -------- | ------------------- |
| 100.0% | 27.0ms |      27 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x14bbda0` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Caller      | Location            |
| -----: | -----: | ------: | ----------- | ------------------- |
| 100.0% | 22.0ms |      22 | `0x14bce80` | `[kernel.kallsyms]` |

##### `0x2ed18` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Caller    | Location            |
| -----: | -----: | ------: | --------- | ------------------- |
| 100.0% | 22.0ms |      22 | `0x2edd4` | `[kernel.kallsyms]` |

##### `0x2edd4` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Caller      | Location            |
| -----: | -----: | ------: | ----------- | ------------------- |
| 100.0% | 22.0ms |      22 | `0x14bbda0` | `[kernel.kallsyms]` |

##### `0xe7c28` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Caller      | Location                                                                            |
| ----: | ----: | ------: | ----------- | ----------------------------------------------------------------------------------- |
| 31.6% | 6.0ms |       6 | `0x1836234` | `./node`                                                                            |
| 26.3% | 5.0ms |       5 | `0x1c81dc`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 26.3% | 5.0ms |       5 | `0x1c832c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 10.5% | 2.0ms |       2 | `0x1871f4`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  5.3% | 1.0ms |       1 | `0x1c81bc`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x9e654` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |   Time | Samples | Caller     | Location                                                                            |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 13.0ms |      13 | `0x1ce0fc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x317d04` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 7.0ms |       7 | `0x318498` | `[kernel.kallsyms]` |

##### `0x9d210` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Caller     | Location                                                                            |
| ----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 71.4% | 5.0ms |       5 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 28.6% | 2.0ms |       2 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x13e3dc` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller    | Location            |
| -----: | ----: | ------: | --------- | ------------------- |
| 100.0% | 6.0ms |       6 | `0x2ed18` | `[kernel.kallsyms]` |

##### `0x348110` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 6.0ms |       6 | `0x349964` | `[kernel.kallsyms]` |

##### `0x349964` (`[kernel.kallsyms]`)

|     % |  Time | Samples | Caller     | Location            |
| ----: | ----: | ------: | ---------- | ------------------- |
| 66.7% | 4.0ms |       4 | `0x36dcc`  | `[kernel.kallsyms]` |
| 33.3% | 2.0ms |       2 | `0x38a8f4` | `[kernel.kallsyms]` |

##### `0x3befa4` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Caller     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 6.0ms |       6 | `0x3bf214` | `[kernel.kallsyms]` |

##### `0x92a9c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Caller      | Location                                                                            |
| ----: | ----: | ------: | ----------- | ----------------------------------------------------------------------------------- |
| 40.0% | 2.0ms |       2 | `0x1b8048`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 20.0% | 1.0ms |       1 | `0x12c57c4` | `./node`                                                                            |
| 20.0% | 1.0ms |       1 | `0x14524d8` | `./node`                                                                            |
| 20.0% | 1.0ms |       1 | `0x31470c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x9e658` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Caller      | Location                                                                            |
| ----: | ----: | ------: | ----------- | ----------------------------------------------------------------------------------- |
| 60.0% | 3.0ms |       3 | `0x46bc28`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 20.0% | 1.0ms |       1 | `0x1ce0fc`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 20.0% | 1.0ms |       1 | `0x2998a8c` | `./node`                                                                            |

##### `0x9189c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Caller    | Location                                |
| ----: | ----: | ------: | --------- | --------------------------------------- |
| 75.0% | 3.0ms |       3 | `0x91e6c` | `../../lib/aarch64-linux-gnu/libc.so.6` |
| 25.0% | 1.0ms |       1 | `0x922f0` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x133a60` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                            |
| -----: | ----: | ------: | ---------- | --------------------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x133b34` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| 100.0% | 3.0ms |       3 | `0xa7ec`   | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
|  66.7% | 2.0ms |       2 | `0xa3e4`   | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
|  33.3% | 1.0ms |       1 | `0x24bc`   | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x133b34` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x7d9e4` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x7d9e4` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x7e040` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x7df64` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location                                |
| -----: | ----: | ------: | ---------- | --------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x133a60` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x7e040` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Caller     | Location |
| -----: | ----: | ------: | ---------- | -------- |
| 100.0% | 3.0ms |       3 | `0xb264c8` | `./node` |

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
| 100.0% | 3.0ms |       3 | `0x1b821c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0xa7ec` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|      % |  Time | Samples | Caller    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x7df64` | `../../lib/aarch64-linux-gnu/libc.so.6` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `0x82030` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |    Time | Samples | Callee      | Location                                                                            |
| ----: | ------: | ------: | ----------- | ----------------------------------------------------------------------------------- |
| 96.8% |   4.87s |   4,866 | `0x32ca04`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  2.5% | 124.1ms |     124 | `0x182e5fc` | `./node`                                                                            |
|  0.7% |  34.0ms |      34 | `0xbef63c`  | `./node`                                                                            |
| <0.1% |   1.0ms |       1 | `0xbef588`  | `./node`                                                                            |

##### `0xebf5c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 5.03s |   5,025 | `0x82030` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x19f7a8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.87s |   4,865 | `0x2e9c7c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  <0.1% | 1.0ms |       1 | `0x2e9c80` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x32ca04` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.87s |   4,866 | `0x19f7a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x2e9c7c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|     % |    Time | Samples | Callee     | Location                                                                            |
| ----: | ------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 91.5% |   4.46s |   4,451 | `0x1a01a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  8.4% | 408.4ms |     408 | `0x1b75dc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  0.1% |   4.0ms |       4 | `0x1a01c8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| <0.1% |   2.0ms |       2 | `0x1a0170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1a01a8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.45s |   4,450 | `0x1b756c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  <0.1% | 1.0ms |       1 | `0x1b7580` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1b756c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.45s |   4,450 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1c7a28` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|     % |   Time | Samples | Callee     | Location                                                                            |
| ----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 99.5% |  4.43s |   4,429 | `0x1bedbc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  0.4% | 16.0ms |      16 | `0x9d200`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
|  0.1% |  5.0ms |       5 | `0x9d210`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
| <0.1% |  1.0ms |       1 | `0x1bdb00` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| <0.1% |  1.0ms |       1 | `0x1bedf8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x18d2e8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.43s |   4,429 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1af188` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.43s |   4,429 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1bd990` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.43s |   4,429 | `0x18d2e8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| 100.0% | 4.43s |   4,429 | `0x1af188` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  70.3% | 3.12s |   3,113 | `0x18f4bc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  66.3% | 2.94s |   2,938 | `0x19e9d4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  27.8% | 1.23s |   1,230 | `0x28ac1c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1be660` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.43s |   4,429 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  <0.1% | 1.0ms |       1 | `0x1bd9fc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1bedbc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.43s |   4,429 | `0x1af188` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  27.7% | 1.23s |   1,228 | `0x18d2e8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  27.1% | 1.20s |   1,200 | `0x28ed70` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  26.3% | 1.17s |   1,166 | `0x21bd3c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|   0.1% | 5.0ms |       5 | `0x291e24` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1c785c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 4.43s |   4,429 | `0x1be660` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|   0.2% | 8.0ms |       8 | `0x1be640` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  <0.1% | 1.0ms |       1 | `0x1be670` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x18f4bc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 3.12s |   3,113 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x19e9d4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 2.94s |   2,938 | `0x1a4dcc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1a4dcc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 2.94s |   2,938 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x28ac1c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.23s |   1,230 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x29d174` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.23s |   1,229 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x187b78` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.23s |   1,227 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1871c0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.22s |   1,216 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x28ed70` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|      % |  Time | Samples | Callee     | Location                                                                            |
| -----: | ----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.20s |   1,200 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x15a0` (`[kernel.kallsyms]`)

|     % |    Time | Samples | Callee      | Location            |
| ----: | ------: | ------: | ----------- | ------------------- |
| 78.5% | 106.1ms |     106 | `0x14bceb0` | `[kernel.kallsyms]` |
| 20.0% |  27.0ms |      27 | `0x14bce80` | `[kernel.kallsyms]` |
|  0.7% |   1.0ms |       1 | `0x14bce30` | `[kernel.kallsyms]` |
|  0.7% |   1.0ms |       1 | `0x14bcec0` | `[kernel.kallsyms]` |

##### `0x182e5fc` (`./node`)

|      % |    Time | Samples | Callee     | Location |
| -----: | ------: | ------: | ---------- | -------- |
| 100.0% | 124.1ms |     124 | `0xb22fa0` | `./node` |

##### `0xb22fa0` (`./node`)

|      % |    Time | Samples | Callee    | Location                                                                            |
| -----: | ------: | ------: | --------- | ----------------------------------------------------------------------------------- |
| 100.0% | 124.1ms |     124 | `0x22a4c` | `/src/resize/node_modules/@img/sharp-linux-arm64/lib/sharp-linux-arm64-0.35.4.node` |

##### `0x14bceb0` (`[kernel.kallsyms]`)

|     % |    Time | Samples | Callee      | Location            |
| ----: | ------: | ------: | ----------- | ------------------- |
| 96.2% | 102.1ms |     102 | `0x14bc534` | `[kernel.kallsyms]` |
|  3.8% |   4.0ms |       4 | `0x14bc52c` | `[kernel.kallsyms]` |

##### `0x14cfba8` (`[kernel.kallsyms]`)

|     % |    Time | Samples | Callee     | Location            |
| ----: | ------: | ------: | ---------- | ------------------- |
| 98.1% | 101.1ms |     101 | `0x318498` | `[kernel.kallsyms]` |
|  1.0% |   1.0ms |       1 | `0x318408` | `[kernel.kallsyms]` |
|  1.0% |   1.0ms |       1 | `0x3185b8` | `[kernel.kallsyms]` |

##### `0x368f0` (`[kernel.kallsyms]`)

|     % |    Time | Samples | Callee      | Location            |
| ----: | ------: | ------: | ----------- | ------------------- |
| 99.0% | 102.1ms |     102 | `0x14d01d8` | `[kernel.kallsyms]` |
|  1.0% |   1.0ms |       1 | `0x14cfba8` | `[kernel.kallsyms]` |

##### `0x14bc534` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Callee    | Location            |
| -----: | ------: | ------: | --------- | ------------------- |
| 100.0% | 102.1ms |     102 | `0x368f0` | `[kernel.kallsyms]` |

##### `0x14d01d8` (`[kernel.kallsyms]`)

|      % |    Time | Samples | Callee      | Location            |
| -----: | ------: | ------: | ----------- | ------------------- |
| 100.0% | 102.1ms |     102 | `0x14cfba8` | `[kernel.kallsyms]` |

##### `0x318498` (`[kernel.kallsyms]`)

|     % |   Time | Samples | Callee     | Location            |
| ----: | -----: | ------: | ---------- | ------------------- |
| 77.2% | 78.1ms |      78 | `0x3176cc` | `[kernel.kallsyms]` |
|  6.9% |  7.0ms |       7 | `0x317d04` | `[kernel.kallsyms]` |
|  5.0% |  5.0ms |       5 | `0x317eb0` | `[kernel.kallsyms]` |
|  4.0% |  4.0ms |       4 | `0x317ce8` | `[kernel.kallsyms]` |
|  2.0% |  2.0ms |       2 | `0x317ca0` | `[kernel.kallsyms]` |

##### `0x3176cc` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Callee     | Location            |
| -----: | -----: | ------: | ---------- | ------------------- |
| 100.0% | 78.1ms |      78 | `0x38fdbc` | `[kernel.kallsyms]` |

##### `0x38fdbc` (`[kernel.kallsyms]`)

|     % |   Time | Samples | Callee     | Location            |
| ----: | -----: | ------: | ---------- | ------------------- |
| 97.4% | 76.1ms |      76 | `0x38a930` | `[kernel.kallsyms]` |
|  2.6% |  2.0ms |       2 | `0x38a8f4` | `[kernel.kallsyms]` |

##### `0x38a930` (`[kernel.kallsyms]`)

|     % |   Time | Samples | Callee      | Location            |
| ----: | -----: | ------: | ----------- | ------------------- |
| 98.7% | 75.1ms |      75 | `0x148ca88` | `[kernel.kallsyms]` |
|  1.3% |  1.0ms |       1 | `0x148ca8c` | `[kernel.kallsyms]` |

##### `0x27744` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Samples | Callee     | Location |
| ----: | -----: | ------: | ---------- | -------- |
| 84.2% | 64.1ms |      64 | `0xb19834` | `./node` |
| 10.5% |  8.0ms |       8 | `0xb1982c` | `./node` |
|  2.6% |  2.0ms |       2 | `0xb195f8` | `./node` |
|  2.6% |  2.0ms |       2 | `0xb19840` | `./node` |

##### `0x27818` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |   Time | Samples | Callee    | Location                                |
| -----: | -----: | ------: | --------- | --------------------------------------- |
| 100.0% | 76.1ms |      76 | `0x27744` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0xa5d1f0` (`./node`)

|      % |   Time | Samples | Callee    | Location                                |
| -----: | -----: | ------: | --------- | --------------------------------------- |
| 100.0% | 76.1ms |      76 | `0x27818` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0xb19834` (`./node`)

|     % |   Time | Samples | Callee     | Location |
| ----: | -----: | ------: | ---------- | -------- |
| 87.5% | 56.1ms |      56 | `0xbb7dac` | `./node` |
|  7.8% |  5.0ms |       5 | `0xbb7d80` | `./node` |
|  4.7% |  3.0ms |       3 | `0xbb7d00` | `./node` |

##### `0x1855af4` (`./node`)

|      % |   Time | Samples | Callee      | Location |
| -----: | -----: | ------: | ----------- | -------- |
| 100.0% | 59.1ms |      59 | `0x1884b34` | `./node` |

##### `0x1884b34` (`./node`)

|      % |   Time | Samples | Callee      | Location |
| -----: | -----: | ------: | ----------- | -------- |
| 100.0% | 59.1ms |      59 | `0x19611b8` | `./node` |

##### `0x1894850` (`./node`)

|     % |   Time | Samples | Callee           | Location |
| ----: | -----: | ------: | ---------------- | -------- |
| 62.7% | 37.0ms |      37 | `0x1857ef0`      | `./node` |
| 32.2% | 19.0ms |      19 | `0xffff8401ba8c` | `//anon` |
|  1.7% |  1.0ms |       1 | `0x19c4fe0`      | `./node` |
|  1.7% |  1.0ms |       1 | `0xffff8401a3e4` | `//anon` |
|  1.7% |  1.0ms |       1 | `0xffff8401a8b0` | `//anon` |

##### `0x19611b8` (`./node`)

|      % |   Time | Samples | Callee      | Location |
| -----: | -----: | ------: | ----------- | -------- |
| 100.0% | 59.1ms |      59 | `0x1894850` | `./node` |

##### `0xa6a6d8` (`./node`)

|      % |   Time | Samples | Callee     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 59.1ms |      59 | `0xf638d0` | `./node` |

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

##### `0x1857ef0` (`./node`)

|     % |   Time | Samples | Callee           | Location |
| ----: | -----: | ------: | ---------------- | -------- |
| 71.9% | 41.0ms |      41 | `0x1857ef0`      | `./node` |
| 63.2% | 36.0ms |      36 | `0x1859f98`      | `./node` |
| 29.8% | 17.0ms |      17 | `0xffff8405b07c` | `//anon` |
| 10.5% |  6.0ms |       6 | `0x19d0990`      | `./node` |
|  8.8% |  5.0ms |       5 | `0xffff84003dfc` | `//anon` |

##### `0xa722a8` (`./node`)

|     % |   Time | Samples | Callee     | Location |
| ----: | -----: | ------: | ---------- | -------- |
| 96.4% | 54.1ms |      54 | `0xb19a1c` | `./node` |
|  3.6% |  2.0ms |       2 | `0xb19f6c` | `./node` |

##### `0xbb7dac` (`./node`)

|      % |   Time | Samples | Callee     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 56.1ms |      56 | `0xa722a8` | `./node` |

##### `0xa6a8e8` (`./node`)

|      % |   Time | Samples | Callee     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 54.1ms |      54 | `0xa6a6d8` | `./node` |

##### `0xb19a1c` (`./node`)

|      % |   Time | Samples | Callee     | Location |
| -----: | -----: | ------: | ---------- | -------- |
| 100.0% | 54.1ms |      54 | `0xa6a8e8` | `./node` |

##### `0x9d200` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|    % |  Time | Samples | Callee   | Location            |
| ---: | ----: | ------: | -------- | ------------------- |
| 2.4% | 1.0ms |       1 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x1859f98` (`./node`)

|     % |   Time | Samples | Callee     | Location |
| ----: | -----: | ------: | ---------- | -------- |
| 73.2% | 30.0ms |      30 | `0xb122a0` | `./node` |
| 17.1% |  7.0ms |       7 | `0xaf7858` | `./node` |
| 14.6% |  6.0ms |       6 | `0xb73068` | `./node` |
|  9.8% |  4.0ms |       4 | `0xb24cd0` | `./node` |
|  7.3% |  3.0ms |       3 | `0xb40e28` | `./node` |

##### `0x1d507d8` (`./node`)

|     % |   Time | Samples | Callee      | Location |
| ----: | -----: | ------: | ----------- | -------- |
| 97.1% | 33.0ms |      33 | `0xebcdd4`  | `./node` |
|  2.9% |  1.0ms |       1 | `0x1087a2c` | `./node` |

##### `0x14bce80` (`[kernel.kallsyms]`)

|     % |   Time | Samples | Callee      | Location            |
| ----: | -----: | ------: | ----------- | ------------------- |
| 81.5% | 22.0ms |      22 | `0x14bbda0` | `[kernel.kallsyms]` |
| 11.1% |  3.0ms |       3 | `0x14bbd98` | `[kernel.kallsyms]` |
|  7.4% |  2.0ms |       2 | `0x14bbde0` | `[kernel.kallsyms]` |

##### `0x14bbda0` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Callee    | Location            |
| -----: | -----: | ------: | --------- | ------------------- |
| 100.0% | 22.0ms |      22 | `0x2edd4` | `[kernel.kallsyms]` |

##### `0x2ed18` (`[kernel.kallsyms]`)

|     % |  Time | Samples | Callee     | Location            |
| ----: | ----: | ------: | ---------- | ------------------- |
| 27.3% | 6.0ms |       6 | `0x13e3dc` | `[kernel.kallsyms]` |
| 27.3% | 6.0ms |       6 | `0x3bf214` | `[kernel.kallsyms]` |
| 13.6% | 3.0ms |       3 | `0x31c620` | `[kernel.kallsyms]` |
| 13.6% | 3.0ms |       3 | `0x3229fc` | `[kernel.kallsyms]` |
|  9.1% | 2.0ms |       2 | `0x361390` | `[kernel.kallsyms]` |

##### `0x2edd4` (`[kernel.kallsyms]`)

|      % |   Time | Samples | Callee    | Location            |
| -----: | -----: | ------: | --------- | ------------------- |
| 100.0% | 22.0ms |      22 | `0x2ed18` | `[kernel.kallsyms]` |

##### `0xe7c28` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Samples | Callee   | Location            |
| ----: | -----: | ------: | -------- | ------------------- |
| 84.2% | 16.0ms |      16 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x9e654` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Samples | Callee   | Location            |
| ----: | -----: | ------: | -------- | ------------------- |
| 92.3% | 12.0ms |      12 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x317d04` (`[kernel.kallsyms]`)

|     % |  Time | Samples | Callee     | Location            |
| ----: | ----: | ------: | ---------- | ------------------- |
| 57.1% | 4.0ms |       4 | `0x3a7250` | `[kernel.kallsyms]` |
| 28.6% | 2.0ms |       2 | `0x3a7264` | `[kernel.kallsyms]` |
| 14.3% | 1.0ms |       1 | `0x3a7288` | `[kernel.kallsyms]` |

##### `0x13e3dc` (`[kernel.kallsyms]`)

|     % |  Time | Samples | Callee     | Location            |
| ----: | ----: | ------: | ---------- | ------------------- |
| 66.7% | 4.0ms |       4 | `0x13e224` | `[kernel.kallsyms]` |
| 33.3% | 2.0ms |       2 | `0x13e244` | `[kernel.kallsyms]` |

##### `0x348110` (`[kernel.kallsyms]`)

|     % |  Time | Samples | Callee      | Location            |
| ----: | ----: | ------: | ----------- | ------------------- |
| 66.7% | 4.0ms |       4 | `0x148ca88` | `[kernel.kallsyms]` |
| 33.3% | 2.0ms |       2 | `0x3434a4`  | `[kernel.kallsyms]` |

##### `0x349964` (`[kernel.kallsyms]`)

|      % |  Time | Samples | Callee     | Location            |
| -----: | ----: | ------: | ---------- | ------------------- |
| 100.0% | 6.0ms |       6 | `0x348110` | `[kernel.kallsyms]` |

##### `0x3befa4` (`[kernel.kallsyms]`)

|     % |  Time | Samples | Callee     | Location            |
| ----: | ----: | ------: | ---------- | ------------------- |
| 66.7% | 4.0ms |       4 | `0x3be8dc` | `[kernel.kallsyms]` |
| 16.7% | 1.0ms |       1 | `0x3be908` | `[kernel.kallsyms]` |
| 16.7% | 1.0ms |       1 | `0x3be950` | `[kernel.kallsyms]` |

##### `0x92a9c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Callee    | Location                                |
| ----: | ----: | ------: | --------- | --------------------------------------- |
| 20.0% | 1.0ms |       1 | `0x8fbf0` | `../../lib/aarch64-linux-gnu/libc.so.6` |
| 20.0% | 1.0ms |       1 | `0x8fcb4` | `../../lib/aarch64-linux-gnu/libc.so.6` |
| 20.0% | 1.0ms |       1 | `0x900b4` | `../../lib/aarch64-linux-gnu/libc.so.6` |
| 20.0% | 1.0ms |       1 | `0x90214` | `../../lib/aarch64-linux-gnu/libc.so.6` |
| 20.0% | 1.0ms |       1 | `0xe7f4c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9189c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Samples | Callee    | Location                                |
| ----: | ----: | ------: | --------- | --------------------------------------- |
| 75.0% | 3.0ms |       3 | `0xe7e4c` | `../../lib/aarch64-linux-gnu/libc.so.6` |
| 25.0% | 1.0ms |       1 | `0x90574` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x133a60` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee    | Location                                            |
| -----: | ----: | ------: | --------- | --------------------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x7df64` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  66.7% | 2.0ms |       2 | `0xa3e4`  | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
|  33.3% | 1.0ms |       1 | `0x200c`  | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
|  33.3% | 1.0ms |       1 | `0xa448`  | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
|  33.3% | 1.0ms |       1 | `0xac80`  | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x133b34` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee     | Location                                |
| -----: | ----: | ------: | ---------- | --------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x133a60` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x7d9e4` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee     | Location                                |
| -----: | ----: | ------: | ---------- | --------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x133b34` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x7df64` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee   | Location                                            |
| -----: | ----: | ------: | -------- | --------------------------------------------------- |
| 100.0% | 3.0ms |       3 | `0xa7ec` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x7e040` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x7d9e4` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x91e6c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x9189c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x926a0` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x91e6c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9405c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Samples | Callee    | Location                                |
| -----: | ----: | ------: | --------- | --------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x926a0` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0xa7ec` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|      % |  Time | Samples | Callee     | Location                                |
| -----: | ----: | ------: | ---------- | --------------------------------------- |
| 100.0% | 3.0ms |       3 | `0x133a60` | `../../lib/aarch64-linux-gnu/libc.so.6` |

## Hottest call stacks

Call stacks with the most time spent in their leaf frame.

Common call stack: `0x2e9c7c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x19f7a8` ← `0x32ca04` ← `0x82030` (`../../lib/aarch64-linux-gnu/libc.so.6`) ← `0xebf5c`

|     % |    Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----: | ------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 19.3% | 984.0ms |     983 | `0x1ca8b8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 11.9% | 606.6ms |     606 | `0x1ca89c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  4.9% | 249.2ms |     249 | `0x20394c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  4.9% | 248.2ms |     248 | `0x203948` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  4.5% | 231.2ms |     231 | `0x1ca85c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  3.2% | 164.2ms |     164 | `0x486020` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ff48` ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8` |
|  3.0% | 154.2ms |     154 | `0x1ca8b4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  2.8% | 141.1ms |     141 | `0x485f58` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ff48` ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8` |
|  2.7% | 136.1ms |     136 | `0x1ca8a4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  2.5% | 130.1ms |     130 | `0x1ca880` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.9% |  98.1ms |      98 | `0x485e88` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ff48` ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8` |
|  1.9% |  98.1ms |      98 | `0x4863a8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ff48` ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8` |
|  1.9% |  96.1ms |      96 | `0x19d944` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x19eac0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.7% |  88.1ms |      88 | `0x485f28` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ff48` ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8` |
|  1.5% |  79.1ms |      79 | `0x1ca8bc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.4% |  72.1ms |      72 | `0x48be08` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`              |
|  1.1% |  57.1ms |      57 | `0x485e80` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ff48` ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8` |
|  0.9% |  48.0ms |      48 | `0x485f3c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ff48` ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8` |
|  0.9% |  46.0ms |      46 | `0x19d80c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x19eac0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.8% |  39.0ms |      39 | `0x148ca88` (`[kernel.kallsyms]`) ← `0x38a930` ← `0x38fdbc` ← `0x3176cc` ← `0x318498` ← `0x14cfba8` ← `0x14d01d8` ← `0x368f0` ← `0x14bc534` ← `0x14bceb0` ← `0x15a0` ← `0x48c0cc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ceb0` ← `0x468308` ← `0x43f880` ← `0x15c678` ← `0x1b75dc`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
