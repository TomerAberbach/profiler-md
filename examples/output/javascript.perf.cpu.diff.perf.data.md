# CPU profile diff

Spent 5.11s → 5.18s (+76.08ms, +1.5%) over 5,103 → 5,179 samples (1.0ms per sample) in a 4.68s → 4.70s recording (1.09 → 1.10 cores busy on average).

| Category    |  Change |    Delta |             % |              Time |       Samples |
| ----------- | ------: | -------: | ------------: | ----------------: | ------------: |
| Third-party |   -0.4% | -19.02ms | 94.4% → 92.6% |     4.82s → 4.80s | 4,816 → 4,797 |
| Kernel      |  +34.3% | +47.05ms |   2.7% → 3.6% | 137.1ms → 184.2ms |     137 → 184 |
| Native      |  +41.3% | +31.03ms |   1.5% → 2.0% |  75.1ms → 106.1ms |      75 → 106 |
| Ours        |  +16.4% | +12.01ms |   1.4% → 1.6% |   73.1ms → 85.1ms |       73 → 85 |
| JIT         | +250.0% |  +5.01ms |  <0.1% → 0.1% |     2.0ms → 7.0ms |         2 → 7 |

Paths starting with `./` or `../` are relative to `/usr/local/bin/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 5.03s → 5.10s (98.5% → 98.4%) 0xebf5c at ../../lib/aarch64-linux-gnu/libc.so.6
│   └── 5.03s → 5.10s (98.5% → 98.4%) 0x82030
│       ├── … 4.87s → 0ms (95.3% → 0.0%) 0x2e9c7c at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6
│       │   ├── … 4.43s → 0ms (86.8% → 0.0%) 0x1bedbc at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6
│       │   │   ├── … 3.20s → 0ms (62.6% → 0.0%) 0x1bd990 at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6
│       │   │   │   ├── 985.0ms → 0ms (19.3% → 0.0%, self 19.3% → 0.0%) 0x1ca8b8
│       │   │   │   ├── 606.6ms → 0ms (11.9% → 0.0%) 0x1ca89c
│       │   │   │   ├── 249.2ms → 0ms (4.9% → 0.0%) 0x20394c
│       │   │   │   ├── 249.2ms → 0ms (4.9% → 0.0%, self 4.9% → 0.0%) 0x203948
│       │   │   │   ├── 231.2ms → 0ms (4.5% → 0.0%) 0x1ca85c
│       │   │   │   ├── 154.2ms → 0ms (3.0% → 0.0%) 0x1ca8b4
│       │   │   │   └── 723.7ms → 0ms (14.2% → 0.0%) 35 more callees, led by (3.4% → 0.0%) 0x19eac0
│       │   │   ├── … 1.16s → 0ms (22.7% → 0.0%) 0x46bc28 at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6
│       │   │   │   ├── 961.0ms → 0ms (18.8% → 0.0%) 0x46ff48
│       │   │   │   │   ├── 167.2ms → 0ms (3.3% → 0.0%) 0x486020
│       │   │   │   │   └── 793.8ms → 0ms (15.5% → 0.0%) 52 more callees, led by (2.9% → 0.0%) 0x485f58
│       │   │   │   └── 198.2ms → 0ms (3.9% → 0.0%) 48 more callees, led by (1.4% → 0.0%) 0x48be08
│       │   │   └── 61.1ms → 0ms (1.2% → 0.0%) 10 more callees, led by (0.6% → 0.0%) 0x28ed70
│       │   └── 414.4ms → 0ms (8.1% → 0.0%) 3 more callees, led by (8.0% → 0.0%) 0x1b75dc
│       ├── … 0ms → 4.94s (0.0% → 95.3%) 0x2ea4fc at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7
│       │   ├── … 0ms → 4.47s (0.0% → 86.2%) 0x1c8208 at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7
│       │   │   ├── … 0ms → 4.44s (0.0% → 85.7%) 0x1bf59c at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7
│       │   │   │   ├── … 0ms → 3.20s (0.0% → 61.7%) 0x1be170 at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7
│       │   │   │   │   ├── 0ms → 971.0ms (0.0% → 18.7%) 0x1cb098
│       │   │   │   │   ├── 0ms → 613.6ms (0.0% → 11.8%) 0x1cb07c
│       │   │   │   │   ├── 0ms → 260.3ms (0.0% → 5.0%) 0x20412c
│       │   │   │   │   ├── 0ms → 243.2ms (0.0% → 4.7%) 0x204128
│       │   │   │   │   ├── 0ms → 216.2ms (0.0% → 4.2%) 0x1cb03c
│       │   │   │   │   └── 0ms → 893.9ms (0.0% → 17.2%) 44 more callees, led by (0.0% → 3.4%) 0x19f2a0
│       │   │   │   ├── … 0ms → 1.16s (0.0% → 22.5%) 0x46bf68 at /src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7
│       │   │   │   │   ├── 0ms → 975.0ms (0.0% → 18.8%) 0x470288
│       │   │   │   │   │   ├── 0ms → 173.2ms (0.0% → 3.3%) 0x486360
│       │   │   │   │   │   ├── 0ms → 162.2ms (0.0% → 3.1%) 0x486298
│       │   │   │   │   │   └── 0ms → 638.6ms (0.0% → 12.3%) 60 more callees, led by (0.0% → 2.2%) 0x486268
│       │   │   │   │   └── 0ms → 189.2ms (0.0% → 3.6%) 48 more callees, led by (0.0% → 1.3%) 0x48c148
│       │   │   │   └── 0ms → 61.1ms (0.0% → 1.2%) 6 more callees, led by (0.0% → 0.6%) 0x28f5f0
│       │   │   └── 0ms → 22.0ms (0.0% → 0.4%, self 0.8% → 1.1% globally) 0x9d200 at ../../lib/aarch64-linux-gnu/libc.so.6
│       │   └── 0ms → 467.5ms (0.0% → 9.0%) 6 more callees, led by (0.0% → 8.7%) 0x1b7dbc
│       └── 159.2ms → 161.2ms (3.1%) 3 more callees, led by (2.4%) 0x182e5fc at ./node
└── 78.1ms → 81.1ms (1.5% → 1.6%) 3 more root frames, led by (1.5%) 0xa5d1f0 at ./node
```

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

##### Third-party

| Change |     Delta |            % |          Time | Samples | Function   | Location                                                                            |
| -----: | --------: | -----------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +970.97ms | 0.0% → 18.7% | 0ms → 971.0ms | 0 → 970 | `0x1cb098` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +613.61ms | 0.0% → 11.8% | 0ms → 613.6ms | 0 → 613 | `0x1cb07c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +260.26ms |  0.0% → 5.0% | 0ms → 260.3ms | 0 → 260 | `0x20412c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +243.24ms |  0.0% → 4.7% | 0ms → 243.2ms | 0 → 243 | `0x204128` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +216.22ms |  0.0% → 4.2% | 0ms → 216.2ms | 0 → 216 | `0x1cb03c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +173.17ms |  0.0% → 3.3% | 0ms → 173.2ms | 0 → 173 | `0x486360` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +162.16ms |  0.0% → 3.1% | 0ms → 162.2ms | 0 → 162 | `0x486298` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +146.15ms |  0.0% → 2.8% | 0ms → 146.1ms | 0 → 146 | `0x1cb084` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +143.14ms |  0.0% → 2.8% | 0ms → 143.1ms | 0 → 143 | `0x1cb094` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +114.11ms |  0.0% → 2.2% | 0ms → 114.1ms | 0 → 114 | `0x1cb060` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +112.11ms |  0.0% → 2.2% | 0ms → 112.1ms | 0 → 112 | `0x486268` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +101.10ms |  0.0% → 2.0% | 0ms → 101.1ms | 0 → 101 | `0x4861c8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new |  +98.10ms |  0.0% → 1.9% |  0ms → 98.1ms |  0 → 98 | `0x19e124` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new |  +95.10ms |  0.0% → 1.8% |  0ms → 95.1ms |  0 → 95 | `0x4866e8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new |  +72.07ms |  0.0% → 1.4% |  0ms → 72.1ms |  0 → 72 | `0x1cb09c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new |  +65.07ms |  0.0% → 1.3% |  0ms → 65.1ms |  0 → 65 | `0x48c148` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new |  +53.05ms |  0.0% → 1.0% |  0ms → 53.1ms |  0 → 53 | `0x19dfec` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new |  +52.05ms |  0.0% → 1.0% |  0ms → 52.1ms |  0 → 52 | `0x4861c0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new |  +42.04ms |  0.0% → 0.8% |  0ms → 42.0ms |  0 → 42 | `0x48627c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new |  +39.04ms |  0.0% → 0.8% |  0ms → 39.0ms |  0 → 39 | `0x204118` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### Kernel

|  Change |    Delta |            % |             Time |  Samples | Function    | Location            |
| ------: | -------: | -----------: | ---------------: | -------: | ----------- | ------------------- |
|  +48.1% | +38.04ms |  1.5% → 2.3% | 79.1ms → 117.1ms | 79 → 117 | `0x148ca88` | `[kernel.kallsyms]` |
| +200.0% |  +6.01ms |  0.1% → 0.2% |    3.0ms → 9.0ms |    3 → 9 | `0xa5640`   | `[kernel.kallsyms]` |
| +250.0% |  +5.01ms | <0.1% → 0.1% |    2.0ms → 7.0ms |    2 → 7 | `0x3434a4`  | `[kernel.kallsyms]` |
|     new |  +3.00ms |  0.0% → 0.1% |      0ms → 3.0ms |    0 → 3 | `0x344514`  | `[kernel.kallsyms]` |
| +200.0% |  +2.00ms | <0.1% → 0.1% |    1.0ms → 3.0ms |    1 → 3 | `0xa563c`   | `[kernel.kallsyms]` |
|     new |  +2.00ms | 0.0% → <0.1% |      0ms → 2.0ms |    0 → 2 | `0x3a022c`  | `[kernel.kallsyms]` |
|     new |  +2.00ms | 0.0% → <0.1% |      0ms → 2.0ms |    0 → 2 | `0x2e6e9c`  | `[kernel.kallsyms]` |
|     new |  +2.00ms | 0.0% → <0.1% |      0ms → 2.0ms |    0 → 2 | `0x3a02c4`  | `[kernel.kallsyms]` |
|     new |  +2.00ms | 0.0% → <0.1% |      0ms → 2.0ms |    0 → 2 | `0x99d00`   | `[kernel.kallsyms]` |
|  +25.0% |  +1.00ms |         0.1% |    4.0ms → 5.0ms |    4 → 5 | `0x14bc52c` | `[kernel.kallsyms]` |
| +100.0% |  +1.00ms |        <0.1% |    1.0ms → 2.0ms |    1 → 2 | `0x148ca8c` | `[kernel.kallsyms]` |
|     new |  +1.00ms | 0.0% → <0.1% |      0ms → 1.0ms |    0 → 1 | `0x3a5c98`  | `[kernel.kallsyms]` |
|     new |  +1.00ms | 0.0% → <0.1% |      0ms → 1.0ms |    0 → 1 | `0x11cca0`  | `[kernel.kallsyms]` |
|     new |  +1.00ms | 0.0% → <0.1% |      0ms → 1.0ms |    0 → 1 | `0x2e6e0c`  | `[kernel.kallsyms]` |
|     new |  +1.00ms | 0.0% → <0.1% |      0ms → 1.0ms |    0 → 1 | `0x3facf8`  | `[kernel.kallsyms]` |
|     new |  +1.00ms | 0.0% → <0.1% |      0ms → 1.0ms |    0 → 1 | `0x317fe8`  | `[kernel.kallsyms]` |
|     new |  +1.00ms | 0.0% → <0.1% |      0ms → 1.0ms |    0 → 1 | `0x14a0b10` | `[kernel.kallsyms]` |
|     new |  +1.00ms | 0.0% → <0.1% |      0ms → 1.0ms |    0 → 1 | `0x27a268`  | `[kernel.kallsyms]` |
|     new |  +1.00ms | 0.0% → <0.1% |      0ms → 1.0ms |    0 → 1 | `0x370d0`   | `[kernel.kallsyms]` |
|     new |  +1.00ms | 0.0% → <0.1% |      0ms → 1.0ms |    0 → 1 | `0x14cc078` | `[kernel.kallsyms]` |

##### Native

|  Change |    Delta |            % |            Time | Samples | Function   | Location                                            |
| ------: | -------: | -----------: | --------------: | ------: | ---------- | --------------------------------------------------- |
|  +37.5% | +15.02ms |  0.8% → 1.1% | 40.0ms → 55.1ms | 40 → 55 | `0x9d200`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| +600.0% |  +6.01ms | <0.1% → 0.1% |   1.0ms → 7.0ms |   1 → 7 | `0x9e654`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  +42.9% |  +3.00ms |  0.1% → 0.2% |  7.0ms → 10.0ms |  7 → 10 | `0x9d210`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| +200.0% |  +2.00ms | <0.1% → 0.1% |   1.0ms → 3.0ms |   1 → 3 | `0x9e580`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +2.00ms | 0.0% → <0.1% |     0ms → 2.0ms |   0 → 2 | `0xe7c00`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms | 0.0% → <0.1% |     0ms → 1.0ms |   0 → 1 | `0x8520`   | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
|     new |  +1.00ms | 0.0% → <0.1% |     0ms → 1.0ms |   0 → 1 | `0xa2c90`  | `../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`   |
|     new |  +1.00ms | 0.0% → <0.1% |     0ms → 1.0ms |   0 → 1 | `0x8eb18`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms | 0.0% → <0.1% |     0ms → 1.0ms |   0 → 1 | `0xd278`   | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
|     new |  +1.00ms | 0.0% → <0.1% |     0ms → 1.0ms |   0 → 1 | `0x8d10`   | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
|     new |  +1.00ms | 0.0% → <0.1% |     0ms → 1.0ms |   0 → 1 | `0x90ba0`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms | 0.0% → <0.1% |     0ms → 1.0ms |   0 → 1 | `0x90b50`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms | 0.0% → <0.1% |     0ms → 1.0ms |   0 → 1 | `0x27be0`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms | 0.0% → <0.1% |     0ms → 1.0ms |   0 → 1 | `0x9e590`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms | 0.0% → <0.1% |     0ms → 1.0ms |   0 → 1 | `0x137460` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms | 0.0% → <0.1% |     0ms → 1.0ms |   0 → 1 | `0x94004`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms | 0.0% → <0.1% |     0ms → 1.0ms |   0 → 1 | `0x90e4c`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms | 0.0% → <0.1% |     0ms → 1.0ms |   0 → 1 | `0x9157c`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms | 0.0% → <0.1% |     0ms → 1.0ms |   0 → 1 | `0x923e0`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms | 0.0% → <0.1% |     0ms → 1.0ms |   0 → 1 | `0x9123c`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |

##### Ours

|  Change |   Delta |            % |          Time | Samples | Function    | Location |
| ------: | ------: | -----------: | ------------: | ------: | ----------- | -------- |
|     new | +2.00ms | 0.0% → <0.1% |   0ms → 2.0ms |   0 → 2 | `0x18c7540` | `./node` |
| +100.0% | +1.00ms |        <0.1% | 1.0ms → 2.0ms |   1 → 2 | `0x11446a8` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x2353380` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x2657930` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x26d84a4` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x23f401c` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x24a1644` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x247badc` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x28dd24c` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x292f57c` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x294f6ac` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x25bad14` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x25f0d88` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x25fbed4` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x25e9ec0` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x25eab84` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x25fea0c` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x17919f8` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x24762c4` | `./node` |
|     new | +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |   0 → 1 | `0x1086764` | `./node` |

#### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

##### Third-party

|  Change |     Delta |            % |          Time | Samples | Function   | Location                                                                            |
| ------: | --------: | -----------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -983.98ms | 19.3% → 0.0% | 984.0ms → 0ms | 983 → 0 | `0x1ca8b8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -606.61ms | 11.9% → 0.0% | 606.6ms → 0ms | 606 → 0 | `0x1ca89c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -249.25ms |  4.9% → 0.0% | 249.2ms → 0ms | 249 → 0 | `0x20394c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -248.25ms |  4.9% → 0.0% | 248.2ms → 0ms | 248 → 0 | `0x203948` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -231.23ms |  4.5% → 0.0% | 231.2ms → 0ms | 231 → 0 | `0x1ca85c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -167.17ms |  3.3% → 0.0% | 167.2ms → 0ms | 167 → 0 | `0x486020` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -154.15ms |  3.0% → 0.0% | 154.2ms → 0ms | 154 → 0 | `0x1ca8b4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -148.15ms |  2.9% → 0.0% | 148.1ms → 0ms | 148 → 0 | `0x485f58` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -136.14ms |  2.7% → 0.0% | 136.1ms → 0ms | 136 → 0 | `0x1ca8a4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -130.13ms |  2.5% → 0.0% | 130.1ms → 0ms | 130 → 0 | `0x1ca880` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -102.10ms |  2.0% → 0.0% | 102.1ms → 0ms | 102 → 0 | `0x485e88` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -100.10ms |  2.0% → 0.0% | 100.1ms → 0ms | 100 → 0 | `0x4863a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed |  -96.10ms |  1.9% → 0.0% |  96.1ms → 0ms |  96 → 0 | `0x19d944` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed |  -94.09ms |  1.8% → 0.0% |  94.1ms → 0ms |  94 → 0 | `0x485f28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed |  -79.08ms |  1.5% → 0.0% |  79.1ms → 0ms |  79 → 0 | `0x1ca8bc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed |  -73.07ms |  1.4% → 0.0% |  73.1ms → 0ms |  73 → 0 | `0x48be08` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed |  -59.06ms |  1.2% → 0.0% |  59.1ms → 0ms |  59 → 0 | `0x485e80` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed |  -49.05ms |  1.0% → 0.0% |  49.0ms → 0ms |  49 → 0 | `0x485f3c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed |  -46.05ms |  0.9% → 0.0% |  46.0ms → 0ms |  46 → 0 | `0x19d80c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed |  -34.03ms |  0.7% → 0.0% |  34.0ms → 0ms |  34 → 0 | `0x4795e4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### Kernel

|  Change |   Delta |            % |          Time | Samples | Function    | Location            |
| ------: | ------: | -----------: | ------------: | ------: | ----------- | ------------------- |
| removed | -2.00ms | <0.1% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0x3a02a4`  | `[kernel.kallsyms]` |
| removed | -2.00ms | <0.1% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0xb1ae68`  | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x30d618`  | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x2e6d9c`  | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x327c00`  | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x779ac8`  | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x14bc12c` | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x14cc5d4` | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0xa93b80`  | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x3d9d1c`  | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x35f4cc`  | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x3dc0dc`  | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x3dba38`  | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x3dbc6c`  | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x148f8ec` | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x370bc`   | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x48b9ec`  | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x370a4`   | `[kernel.kallsyms]` |
|  -33.3% | -1.00ms | 0.1% → <0.1% | 3.0ms → 2.0ms |   3 → 2 | `0x14bbd98` | `[kernel.kallsyms]` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x3a5c64`  | `[kernel.kallsyms]` |

##### Native

|  Change |   Delta |            % |          Time | Samples | Function   | Location                                            |
| ------: | ------: | -----------: | ------------: | ------: | ---------- | --------------------------------------------------- |
|  -20.0% | -1.00ms |         0.1% | 5.0ms → 4.0ms |   5 → 4 | `0x9e658`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0xb93b0`  | `../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`   |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0xb9a84`  | `../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`   |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x8cd8`   | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x92318`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  -33.3% | -1.00ms | 0.1% → <0.1% | 3.0ms → 2.0ms |   3 → 2 | `0xe7c28`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x3db50`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x1c3e0`  | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x3a5c0`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x36f34`  | `../../lib/aarch64-linux-gnu/libm.so.6`             |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x9e650`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x138260` | `../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`   |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x8fbf0`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x8e988`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  -50.0% | -1.00ms |        <0.1% | 2.0ms → 1.0ms |   2 → 1 | `0x9d214`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x8e998`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x8ea9c`  | `../../lib/aarch64-linux-gnu/libc.so.6`             |

##### Ours

|  Change |   Delta |            % |        Time | Samples | Function    | Location |
| ------: | ------: | -----------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x233f518` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x23f47c8` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x24c3f14` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x244c4f4` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x23e12f0` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x27019ac` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x2567b7c` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x273498c` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x25f0e00` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x25f9b88` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x25fea3c` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x159c440` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x244f6b0` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x248af0c` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x2474a9c` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x2993520` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x27159ac` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x25f560c` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x25f15d0` | `./node` |
| removed | -1.00ms | <0.1% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x25f46d0` | `./node` |

#### Callers

Callers with the largest change in contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `0x1cb098` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| -----: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +970.97ms | 0.0% → 100.0% | 0ms → 971.0ms | 0 → 970 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1cb07c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| -----: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +613.61ms | 0.0% → 100.0% | 0ms → 613.6ms | 0 → 613 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x20412c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| -----: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +260.26ms | 0.0% → 100.0% | 0ms → 260.3ms | 0 → 260 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x204128` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| -----: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +243.24ms | 0.0% → 100.0% | 0ms → 243.2ms | 0 → 243 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1cb03c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| -----: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +216.22ms | 0.0% → 100.0% | 0ms → 216.2ms | 0 → 216 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x486360` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| -----: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +173.17ms | 0.0% → 100.0% | 0ms → 173.2ms | 0 → 173 | `0x470288` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x486298` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| -----: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +162.16ms | 0.0% → 100.0% | 0ms → 162.2ms | 0 → 162 | `0x470288` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1cb084` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| -----: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +146.15ms | 0.0% → 100.0% | 0ms → 146.1ms | 0 → 146 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1cb094` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| -----: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +143.14ms | 0.0% → 100.0% | 0ms → 143.1ms | 0 → 143 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1cb060` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| -----: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +114.11ms | 0.0% → 100.0% | 0ms → 114.1ms | 0 → 114 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x486268` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| -----: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +112.11ms | 0.0% → 100.0% | 0ms → 112.1ms | 0 → 112 | `0x470288` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x4861c8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| -----: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +101.10ms | 0.0% → 100.0% | 0ms → 101.1ms | 0 → 101 | `0x470288` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x19e124` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| -----: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +98.10ms | 0.0% → 100.0% | 0ms → 98.1ms |  0 → 98 | `0x19f2a0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x4866e8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| -----: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +95.10ms | 0.0% → 100.0% | 0ms → 95.1ms |  0 → 95 | `0x470288` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1cb09c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| -----: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +72.07ms | 0.0% → 100.0% | 0ms → 72.1ms |  0 → 72 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x48c148` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| -----: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +65.07ms | 0.0% → 100.0% | 0ms → 65.1ms |  0 → 65 | `0x46bf68` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x19dfec` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| -----: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +53.05ms | 0.0% → 100.0% | 0ms → 53.1ms |  0 → 53 | `0x19f2a0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x4861c0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| -----: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +52.05ms | 0.0% → 100.0% | 0ms → 52.1ms |  0 → 52 | `0x470288` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x48627c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| -----: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +42.04ms | 0.0% → 100.0% | 0ms → 42.0ms |  0 → 42 | `0x470288` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x204118` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| -----: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +39.04ms | 0.0% → 100.0% | 0ms → 39.0ms |  0 → 39 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x148ca88` (`[kernel.kallsyms]`)

| Change |    Delta |     % |             Time |  Samples | Caller     | Location            |
| -----: | -------: | ----: | ---------------: | -------: | ---------- | ------------------- |
| +48.0% | +36.04ms | 94.9% | 75.1ms → 111.1ms | 75 → 111 | `0x38a930` | `[kernel.kallsyms]` |
| +50.0% |  +2.00ms |  5.1% |    4.0ms → 6.0ms |    4 → 6 | `0x348110` | `[kernel.kallsyms]` |

##### `0xa5640` (`[kernel.kallsyms]`)

|  Change |   Delta |      % |          Time | Samples | Caller    | Location            |
| ------: | ------: | -----: | ------------: | ------: | --------- | ------------------- |
| +200.0% | +6.01ms | 100.0% | 3.0ms → 9.0ms |   3 → 9 | `0xa5e7c` | `[kernel.kallsyms]` |

##### `0x3434a4` (`[kernel.kallsyms]`)

|  Change |   Delta |      % |          Time | Samples | Caller     | Location            |
| ------: | ------: | -----: | ------------: | ------: | ---------- | ------------------- |
| +250.0% | +5.01ms | 100.0% | 2.0ms → 7.0ms |   2 → 7 | `0x348110` | `[kernel.kallsyms]` |

##### `0x344514` (`[kernel.kallsyms]`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
|    new | +3.00ms | 0.0% → 100.0% | 0ms → 3.0ms |   0 → 3 | `0x3465d4` | `[kernel.kallsyms]` |

##### `0xa563c` (`[kernel.kallsyms]`)

|  Change |   Delta |      % |          Time | Samples | Caller    | Location            |
| ------: | ------: | -----: | ------------: | ------: | --------- | ------------------- |
| +200.0% | +2.00ms | 100.0% | 1.0ms → 3.0ms |   1 → 3 | `0xa5e7c` | `[kernel.kallsyms]` |

##### `0x3a022c` (`[kernel.kallsyms]`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
|    new | +2.00ms | 0.0% → 100.0% | 0ms → 2.0ms |   0 → 2 | `0x3a7250` | `[kernel.kallsyms]` |

##### `0x2e6e9c` (`[kernel.kallsyms]`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
|    new | +2.00ms | 0.0% → 100.0% | 0ms → 2.0ms |   0 → 2 | `0x3a152c` | `[kernel.kallsyms]` |

##### `0x3a02c4` (`[kernel.kallsyms]`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
|    new | +2.00ms | 0.0% → 100.0% | 0ms → 2.0ms |   0 → 2 | `0x3a7250` | `[kernel.kallsyms]` |

##### `0x99d00` (`[kernel.kallsyms]`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location            |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | ------------------- |
|    new | +2.00ms | 0.0% → 100.0% | 0ms → 2.0ms |   0 → 2 | `0x14c11cc` | `[kernel.kallsyms]` |

##### `0x14bc52c` (`[kernel.kallsyms]`)

| Change |   Delta |      % |          Time | Samples | Caller      | Location            |
| -----: | ------: | -----: | ------------: | ------: | ----------- | ------------------- |
| +25.0% | +1.00ms | 100.0% | 4.0ms → 5.0ms |   4 → 5 | `0x14bceb0` | `[kernel.kallsyms]` |

##### `0x148ca8c` (`[kernel.kallsyms]`)

| Change |   Delta |            % |        Time | Samples | Caller     | Location            |
| -----: | ------: | -----------: | ----------: | ------: | ---------- | ------------------- |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `0x348110` | `[kernel.kallsyms]` |

##### `0x3a5c98` (`[kernel.kallsyms]`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x3a7264` | `[kernel.kallsyms]` |

##### `0x11cca0` (`[kernel.kallsyms]`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x11d228` | `[kernel.kallsyms]` |

##### `0x2e6e0c` (`[kernel.kallsyms]`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x2e6f8c` | `[kernel.kallsyms]` |

##### `0x3facf8` (`[kernel.kallsyms]`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x432f70` | `[kernel.kallsyms]` |

##### `0x317fe8` (`[kernel.kallsyms]`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x318498` | `[kernel.kallsyms]` |

##### `0x14a0b10` (`[kernel.kallsyms]`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location            |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x14a0f04` | `[kernel.kallsyms]` |

##### `0x27a268` (`[kernel.kallsyms]`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x3c7404` | `[kernel.kallsyms]` |

##### `0x370d0` (`[kernel.kallsyms]`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location            |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x37850` | `[kernel.kallsyms]` |

##### `0x14cc078` (`[kernel.kallsyms]`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location            |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0xa5e7c` | `[kernel.kallsyms]` |

##### `0x9d200` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |    Delta |            % |         Time | Samples | Caller     | Location                                                                            |
| ------: | -------: | -----------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|     new | +22.02ms | 0.0% → 40.0% | 0ms → 22.0ms |  0 → 22 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|     new | +18.02ms | 0.0% → 32.7% | 0ms → 18.0ms |  0 → 18 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -17.02ms | 42.5% → 0.0% | 17.0ms → 0ms |  17 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -16.02ms | 40.0% → 0.0% | 16.0ms → 0ms |  16 → 0 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|     new |  +6.01ms | 0.0% → 10.9% |  0ms → 6.0ms |   0 → 6 | `0x4695dc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x9e654` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|     new | +7.01ms | 0.0% → 100.0% | 0ms → 7.0ms |   0 → 7 | `0x1ce8dc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x1ce0fc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x9d210` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |            % |        Time | Samples | Caller     | Location                                                                            |
| ------: | ------: | -----------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|     new | +6.01ms | 0.0% → 60.0% | 0ms → 6.0ms |   0 → 6 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -5.01ms | 71.4% → 0.0% | 5.0ms → 0ms |   5 → 0 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|     new | +4.00ms | 0.0% → 40.0% | 0ms → 4.0ms |   0 → 4 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -2.00ms | 28.6% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x9e580` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | ----------------------------------------------------------------------------------- |
|     new | +2.00ms |  0.0% → 66.7% | 0ms → 2.0ms |   0 → 2 | `0x46bf68`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x25cb8cc` | `./node`                                                                            |
|     new | +1.00ms |  0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `0xe72ef0`  | `./node`                                                                            |

##### `0xe7c00` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |            % |        Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | -----------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `0x1c8b0c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `0x1c89bc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x8520` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

| Change |   Delta |             % |        Time | Samples | Caller   | Location                                            |
| -----: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x8d94` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0xa2c90` (`../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0xe72ef0` | `./node` |

##### `0x8eb18` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location                                |
| -----: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x9102c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0xd278` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

| Change |   Delta |             % |        Time | Samples | Caller   | Location                                            |
| -----: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0xadb0` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x8d10` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

| Change |   Delta |             % |        Time | Samples | Caller   | Location                                            |
| -----: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0xe5e0` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x90ba0` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location                                |
| -----: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x93454` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x90b50` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x31ac88` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x27be0` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x1c89bc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x9e590` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x46bf68` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x137460` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x31ace4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x94004` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x1ce8dc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x90e4c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location                                |
| -----: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x93454` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9157c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location                                |
| -----: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x91e6c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x923e0` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x31ac88` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x9123c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location                                |
| -----: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x93454` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x18c7540` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +2.00ms | 0.0% → 100.0% | 0ms → 2.0ms |   0 → 2 | `0x1857ef0` | `./node` |

##### `0x11446a8` (`./node`)

|  Change |   Delta |      % |          Time | Samples | Caller      | Location |
| ------: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| +100.0% | +1.00ms | 100.0% | 1.0ms → 2.0ms |   1 → 2 | `0x1420b64` | `./node` |

##### `0x2353380` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x23c9a8c` | `./node` |

##### `0x2657930` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x245961c` | `./node` |

##### `0x26d84a4` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x26d97bc` | `./node` |

##### `0x23f401c` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x23f4c64` | `./node` |

##### `0x24a1644` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x24ab0bc` | `./node` |

##### `0x247badc` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x247cb58` | `./node` |

##### `0x28dd24c` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x28dda78` | `./node` |

##### `0x292f57c` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x292f69c` | `./node` |

##### `0x294f6ac` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x29514b4` | `./node` |

##### `0x25bad14` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x25cd84c` | `./node` |

##### `0x25f0d88` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x25f6c60` | `./node` |

##### `0x25fbed4` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x24582a4` | `./node` |

##### `0x25e9ec0` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x25fbca0` | `./node` |

##### `0x25eab84` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x25fb950` | `./node` |

##### `0x25fea0c` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x245ea40` | `./node` |

##### `0x17919f8` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x25b6694` | `./node` |

##### `0x24762c4` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x247cb48` | `./node` |

##### `0x1086764` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x108789c` | `./node` |

##### `0x1ca8b8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| ------: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -983.98ms | 100.0% → 0.0% | 984.0ms → 0ms | 983 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1ca89c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| ------: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -606.61ms | 100.0% → 0.0% | 606.6ms → 0ms | 606 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x20394c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| ------: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -249.25ms | 100.0% → 0.0% | 249.2ms → 0ms | 249 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x203948` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| ------: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -248.25ms | 100.0% → 0.0% | 248.2ms → 0ms | 248 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1ca85c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| ------: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -231.23ms | 100.0% → 0.0% | 231.2ms → 0ms | 231 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x486020` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| ------: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -167.17ms | 100.0% → 0.0% | 167.2ms → 0ms | 167 → 0 | `0x46ff48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1ca8b4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| ------: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -154.15ms | 100.0% → 0.0% | 154.2ms → 0ms | 154 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x485f58` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| ------: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -148.15ms | 100.0% → 0.0% | 148.1ms → 0ms | 148 → 0 | `0x46ff48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1ca8a4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| ------: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -136.14ms | 100.0% → 0.0% | 136.1ms → 0ms | 136 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1ca880` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| ------: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -130.13ms | 100.0% → 0.0% | 130.1ms → 0ms | 130 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x485e88` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| ------: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -102.10ms | 100.0% → 0.0% | 102.1ms → 0ms | 102 → 0 | `0x46ff48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x4863a8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |     Delta |             % |          Time | Samples | Caller     | Location                                                                            |
| ------: | --------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -100.10ms | 100.0% → 0.0% | 100.1ms → 0ms | 100 → 0 | `0x46ff48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x19d944` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| ------: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -96.10ms | 100.0% → 0.0% | 96.1ms → 0ms |  96 → 0 | `0x19eac0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x485f28` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| ------: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -94.09ms | 100.0% → 0.0% | 94.1ms → 0ms |  94 → 0 | `0x46ff48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1ca8bc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| ------: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -79.08ms | 100.0% → 0.0% | 79.1ms → 0ms |  79 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x48be08` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| ------: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -73.07ms | 100.0% → 0.0% | 73.1ms → 0ms |  73 → 0 | `0x46bc28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x485e80` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| ------: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -59.06ms | 100.0% → 0.0% | 59.1ms → 0ms |  59 → 0 | `0x46ff48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x485f3c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| ------: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -49.05ms | 100.0% → 0.0% | 49.0ms → 0ms |  49 → 0 | `0x46ff48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x19d80c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| ------: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -46.05ms | 100.0% → 0.0% | 46.0ms → 0ms |  46 → 0 | `0x19eac0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x4795e4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| ------: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -34.03ms | 100.0% → 0.0% | 34.0ms → 0ms |  34 → 0 | `0x46c93c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x3a02a4` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x3a7250` | `[kernel.kallsyms]` |

##### `0xb1ae68` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x14bbde0` | `[kernel.kallsyms]` |

##### `0x30d618` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x317e1c` | `[kernel.kallsyms]` |

##### `0x2e6d9c` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x2e6f8c` | `[kernel.kallsyms]` |

##### `0x327c00` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3107a4` | `[kernel.kallsyms]` |

##### `0x779ac8` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3be908` | `[kernel.kallsyms]` |

##### `0x14bc12c` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x14bce30` | `[kernel.kallsyms]` |

##### `0x14cc5d4` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x30d634` | `[kernel.kallsyms]` |

##### `0xa93b80` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3c7404` | `[kernel.kallsyms]` |

##### `0x3d9d1c` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3d9e54` | `[kernel.kallsyms]` |

##### `0x35f4cc` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3612e4` | `[kernel.kallsyms]` |

##### `0x3dc0dc` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3dc1cc` | `[kernel.kallsyms]` |

##### `0x3dba38` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3cb93c` | `[kernel.kallsyms]` |

##### `0x3dbc6c` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3c6fb4` | `[kernel.kallsyms]` |

##### `0x148f8ec` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x13bd08` | `[kernel.kallsyms]` |

##### `0x370bc` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location            |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x37850` | `[kernel.kallsyms]` |

##### `0x48b9ec` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3b1400` | `[kernel.kallsyms]` |

##### `0x370a4` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location            |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x37850` | `[kernel.kallsyms]` |

##### `0x14bbd98` (`[kernel.kallsyms]`)

| Change |   Delta |      % |          Time | Samples | Caller      | Location            |
| -----: | ------: | -----: | ------------: | ------: | ----------- | ------------------- |
| -33.3% | -1.00ms | 100.0% | 3.0ms → 2.0ms |   3 → 2 | `0x14bce80` | `[kernel.kallsyms]` |

##### `0x3a5c64` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3a7264` | `[kernel.kallsyms]` |

##### `0x9e658` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | ----------------------------------------------------------------------------------- |
|     new | +4.00ms | 0.0% → 100.0% | 0ms → 4.0ms |   0 → 4 | `0x46bf68`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -3.00ms |  60.0% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0x46bc28`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.00ms |  20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x2998a8c` | `./node`                                                                            |
| removed | -1.00ms |  20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x1ce0fc`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0xb93b0` (`../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x25fbd90` | `./node` |

##### `0xb9a84` (`../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x24582a4` | `./node` |

##### `0x8cd8` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location                                            |
| ------: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0xd3b0` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x92318` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                                          |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0xa2cac` | `../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |

##### `0xe7c28` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -2.00ms |  66.7% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x1871f4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|     new | +2.00ms | 0.0% → 100.0% | 0ms → 2.0ms |   0 → 2 | `0x1c8b0c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -1.00ms |  33.3% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x1c832c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x3db50` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0xb68310` | `./node` |

##### `0x1c3e0` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location                                            |
| ------: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x85b8` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x3a5c0` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x1bedbc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x36f34` (`../../lib/aarch64-linux-gnu/libm.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x28f4f4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x9e650` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x1ce0fc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x138260` (`../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ----------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x24598` | `/src/resize/node_modules/@img/sharp-linux-arm64/lib/sharp-linux-arm64-0.35.4.node` |

##### `0x8fbf0` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                                |
| ------: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x92a9c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x8e988` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                                |
| ------: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x91560` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9d214` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|     new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x8e998` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                                |
| ------: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x8fcb4` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x8ea9c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                                |
| ------: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x90214` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x233f518` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x2340b7c` | `./node` |

##### `0x23f47c8` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x23f4c64` | `./node` |

##### `0x24c3f14` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x23f2cd8` | `./node` |

##### `0x244c4f4` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x24c40a0` | `./node` |

##### `0x23e12f0` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x23f2dc4` | `./node` |

##### `0x27019ac` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x282ccbc` | `./node` |

##### `0x2567b7c` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x296b9cc` | `./node` |

##### `0x273498c` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x27352a8` | `./node` |

##### `0x25f0e00` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x25f6c60` | `./node` |

##### `0x25f9b88` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x25fbbbc` | `./node` |

##### `0x25fea3c` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x245ea40` | `./node` |

##### `0x159c440` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x24e604c` | `./node` |

##### `0x244f6b0` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x23f2cd8` | `./node` |

##### `0x248af0c` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x2492830` | `./node` |

##### `0x2474a9c` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x247cb50` | `./node` |

##### `0x2993520` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x2998bb4` | `./node` |

##### `0x27159ac` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x273b2f4` | `./node` |

##### `0x25f560c` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x25f6c70` | `./node` |

##### `0x25f15d0` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x25f72a0` | `./node` |

##### `0x25f46d0` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x25fb950` | `./node` |

### Total time

Every value includes callees.

#### Regressions

Functions with the largest increase in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

##### Third-party

| Change |   Delta |            % |        Time |   Samples | Function   | Location                                                                            |
| -----: | ------: | -----------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.942s | 0.0% → 95.3% | 0ms → 4.94s | 0 → 4,937 | `0x19ff88` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +4.942s | 0.0% → 95.3% | 0ms → 4.94s | 0 → 4,937 | `0x32d298` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +4.941s | 0.0% → 95.3% | 0ms → 4.94s | 0 → 4,936 | `0x2ea4fc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +4.473s | 0.0% → 86.3% | 0ms → 4.47s | 0 → 4,469 | `0x1a0988` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +4.468s | 0.0% → 86.2% | 0ms → 4.47s | 0 → 4,464 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +4.468s | 0.0% → 86.2% | 0ms → 4.47s | 0 → 4,464 | `0x1b7d4c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +4.442s | 0.0% → 85.7% | 0ms → 4.44s | 0 → 4,438 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +4.442s | 0.0% → 85.7% | 0ms → 4.44s | 0 → 4,438 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +4.442s | 0.0% → 85.7% | 0ms → 4.44s | 0 → 4,438 | `0x1bee40` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +4.442s | 0.0% → 85.7% | 0ms → 4.44s | 0 → 4,438 | `0x1af968` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +4.442s | 0.0% → 85.7% | 0ms → 4.44s | 0 → 4,438 | `0x1bf59c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +4.440s | 0.0% → 85.7% | 0ms → 4.44s | 0 → 4,436 | `0x18dac8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +3.110s | 0.0% → 60.0% | 0ms → 3.11s | 0 → 3,107 | `0x18fc9c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +2.933s | 0.0% → 56.6% | 0ms → 2.93s | 0 → 2,930 | `0x19f1b4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +2.932s | 0.0% → 56.6% | 0ms → 2.93s | 0 → 2,929 | `0x1a55ac` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.242s | 0.0% → 24.0% | 0ms → 1.24s | 0 → 1,241 | `0x28b49c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.240s | 0.0% → 23.9% | 0ms → 1.24s | 0 → 1,239 | `0x29d9f4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.236s | 0.0% → 23.8% | 0ms → 1.24s | 0 → 1,235 | `0x188358` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.222s | 0.0% → 23.6% | 0ms → 1.22s | 0 → 1,221 | `0x1879a0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.215s | 0.0% → 23.4% | 0ms → 1.22s | 0 → 1,214 | `0x28f5f0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### Kernel

|  Change |    Delta |            % |              Time |   Samples | Function    | Location            |
| ------: | -------: | -----------: | ----------------: | --------: | ----------- | ------------------- |
|  +35.6% | +48.05ms |  2.6% → 3.5% | 135.1ms → 183.2ms | 135 → 183 | `0x15a0`    | `[kernel.kallsyms]` |
|  +46.5% | +47.05ms |  2.0% → 2.9% | 101.1ms → 148.1ms | 101 → 148 | `0x318498`  | `[kernel.kallsyms]` |
|  +45.1% | +46.05ms |  2.0% → 2.9% | 102.1ms → 148.1ms | 102 → 148 | `0x14d01d8` | `[kernel.kallsyms]` |
|  +42.5% | +45.05ms |  2.1% → 2.9% | 106.1ms → 151.2ms | 106 → 151 | `0x14bceb0` | `[kernel.kallsyms]` |
|  +43.7% | +45.05ms |  2.0% → 2.9% | 103.1ms → 148.1ms | 103 → 148 | `0x14cfba8` | `[kernel.kallsyms]` |
|  +43.7% | +45.05ms |  2.0% → 2.9% | 103.1ms → 148.1ms | 103 → 148 | `0x368f0`   | `[kernel.kallsyms]` |
|  +57.7% | +45.05ms |  1.5% → 2.4% |  78.1ms → 123.1ms |  78 → 123 | `0x38fdbc`  | `[kernel.kallsyms]` |
|  +57.7% | +45.05ms |  1.5% → 2.4% |  78.1ms → 123.1ms |  78 → 123 | `0x3176cc`  | `[kernel.kallsyms]` |
|  +43.1% | +44.04ms |  2.0% → 2.8% | 102.1ms → 146.1ms | 102 → 146 | `0x14bc534` | `[kernel.kallsyms]` |
|  +48.1% | +38.04ms |  1.5% → 2.3% |  79.1ms → 117.1ms |  79 → 117 | `0x148ca88` | `[kernel.kallsyms]` |
|  +48.7% | +37.04ms |  1.5% → 2.2% |  76.1ms → 113.1ms |  76 → 113 | `0x38a930`  | `[kernel.kallsyms]` |
| +216.7% | +13.01ms |  0.1% → 0.4% |    6.0ms → 19.0ms |    6 → 19 | `0x13e3dc`  | `[kernel.kallsyms]` |
| +200.0% | +12.01ms |  0.1% → 0.3% |    6.0ms → 18.0ms |    6 → 18 | `0x348110`  | `[kernel.kallsyms]` |
| +200.0% | +12.01ms |  0.1% → 0.3% |    6.0ms → 18.0ms |    6 → 18 | `0x349964`  | `[kernel.kallsyms]` |
| +250.0% | +10.01ms |  0.1% → 0.3% |    4.0ms → 14.0ms |    4 → 14 | `0xa5e7c`   | `[kernel.kallsyms]` |
| +250.0% | +10.01ms |  0.1% → 0.3% |    4.0ms → 14.0ms |    4 → 14 | `0x141554`  | `[kernel.kallsyms]` |
| +250.0% | +10.01ms |  0.1% → 0.3% |    4.0ms → 14.0ms |    4 → 14 | `0x13e224`  | `[kernel.kallsyms]` |
| +400.0% |  +8.01ms | <0.1% → 0.2% |    2.0ms → 10.0ms |    2 → 10 | `0x38a8f4`  | `[kernel.kallsyms]` |
|  +27.3% |  +6.01ms |  0.4% → 0.5% |   22.0ms → 28.0ms |   22 → 28 | `0x2edd4`   | `[kernel.kallsyms]` |
|  +27.3% |  +6.01ms |  0.4% → 0.5% |   22.0ms → 28.0ms |   22 → 28 | `0x14bbda0` | `[kernel.kallsyms]` |

##### Native

|  Change |    Delta |             % |            Time |       Samples | Function  | Location                                            |
| ------: | -------: | ------------: | --------------: | ------------: | --------- | --------------------------------------------------- |
|   +1.5% | +73.07ms | 98.5% → 98.4% |   5.03s → 5.10s | 5,025 → 5,098 | `0x82030` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|   +1.5% | +73.07ms | 98.5% → 98.4% |   5.03s → 5.10s | 5,025 → 5,098 | `0xebf5c` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  +39.0% | +16.02ms |   0.8% → 1.1% | 41.0ms → 57.1ms |       41 → 57 | `0x9d200` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  +36.8% |  +7.01ms |   0.4% → 0.5% | 19.0ms → 26.0ms |       19 → 26 | `0xe7c28` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|   +5.3% |  +4.00ms |          1.5% | 76.1ms → 80.1ms |       76 → 80 | `0x27818` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  +23.1% |  +3.00ms |          0.3% | 13.0ms → 16.0ms |       13 → 16 | `0x9e654` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  +42.9% |  +3.00ms |   0.1% → 0.2% |  7.0ms → 10.0ms |        7 → 10 | `0x9d210` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|   +3.9% |  +3.00ms |          1.5% | 76.1ms → 79.1ms |       76 → 79 | `0x27744` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +3.00ms |   0.0% → 0.1% |     0ms → 3.0ms |         0 → 3 | `0x93454` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| +200.0% |  +2.00ms |  <0.1% → 0.1% |   1.0ms → 3.0ms |         1 → 3 | `0x9e580` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +2.00ms |  0.0% → <0.1% |     0ms → 2.0ms |         0 → 2 | `0xe7c00` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  +33.3% |  +1.00ms |          0.1% |   3.0ms → 4.0ms |         3 → 4 | `0xe7e0c` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms |  0.0% → <0.1% |     0ms → 1.0ms |         0 → 1 | `0x9e674` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms |  0.0% → <0.1% |     0ms → 1.0ms |         0 → 1 | `0x8520`  | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
|     new |  +1.00ms |  0.0% → <0.1% |     0ms → 1.0ms |         0 → 1 | `0x9e614` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms |  0.0% → <0.1% |     0ms → 1.0ms |         0 → 1 | `0x9e610` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms |  0.0% → <0.1% |     0ms → 1.0ms |         0 → 1 | `0xa2c90` | `../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`   |
|     new |  +1.00ms |  0.0% → <0.1% |     0ms → 1.0ms |         0 → 1 | `0x9e5a8` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms |  0.0% → <0.1% |     0ms → 1.0ms |         0 → 1 | `0x8eb18` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|     new |  +1.00ms |  0.0% → <0.1% |     0ms → 1.0ms |         0 → 1 | `0x9102c` | `../../lib/aarch64-linux-gnu/libc.so.6`             |

##### Ours

|  Change |   Delta |            % |              Time |   Samples | Function    | Location |
| ------: | ------: | -----------: | ----------------: | --------: | ----------- | -------- |
|  +30.0% | +6.01ms |  0.4% → 0.5% |   20.0ms → 26.0ms |   20 → 26 | `0xf32fdc`  | `./node` |
|  +25.0% | +5.01ms |  0.4% → 0.5% |   20.0ms → 25.0ms |   20 → 25 | `0xde50e4`  | `./node` |
|   +5.3% | +4.00ms |         1.5% |   76.1ms → 80.1ms |   76 → 80 | `0xa5d1f0`  | `./node` |
|   +6.3% | +4.00ms |         1.3% |   64.1ms → 68.1ms |   64 → 68 | `0xb19834`  | `./node` |
|  +12.5% | +4.00ms |  0.6% → 0.7% |   32.0ms → 36.0ms |   32 → 36 | `0x1855c0c` | `./node` |
|  +12.5% | +4.00ms |  0.6% → 0.7% |   32.0ms → 36.0ms |   32 → 36 | `0x18558f4` | `./node` |
|  +12.5% | +4.00ms |  0.6% → 0.7% |   32.0ms → 36.0ms |   32 → 36 | `0xf32214`  | `./node` |
| +300.0% | +3.00ms | <0.1% → 0.1% |     1.0ms → 4.0ms |     1 → 4 | `0x1517ebc` | `./node` |
| +150.0% | +3.00ms | <0.1% → 0.1% |     2.0ms → 5.0ms |     2 → 5 | `0x13dc124` | `./node` |
| +150.0% | +3.00ms | <0.1% → 0.1% |     2.0ms → 5.0ms |     2 → 5 | `0x19d83a4` | `./node` |
|  +60.0% | +3.00ms |  0.1% → 0.2% |     5.0ms → 8.0ms |     5 → 8 | `0xbb7d80`  | `./node` |
|     new | +3.00ms |  0.0% → 0.1% |       0ms → 3.0ms |     0 → 3 | `0x17908c4` | `./node` |
|     new | +3.00ms |  0.0% → 0.1% |       0ms → 3.0ms |     0 → 3 | `0x179f138` | `./node` |
|     new | +3.00ms |  0.0% → 0.1% |       0ms → 3.0ms |     0 → 3 | `0x179f3ac` | `./node` |
|     new | +3.00ms |  0.0% → 0.1% |       0ms → 3.0ms |     0 → 3 | `0x17b2938` | `./node` |
|     new | +3.00ms |  0.0% → 0.1% |       0ms → 3.0ms |     0 → 3 | `0xb23344`  | `./node` |
|     new | +3.00ms |  0.0% → 0.1% |       0ms → 3.0ms |     0 → 3 | `0xa6abd0`  | `./node` |
|   +1.6% | +2.00ms |         2.4% | 124.1ms → 126.1ms | 124 → 126 | `0xb22fa0`  | `./node` |
|   +1.6% | +2.00ms |         2.4% | 124.1ms → 126.1ms | 124 → 126 | `0x182e5fc` | `./node` |
| +200.0% | +2.00ms | <0.1% → 0.1% |     1.0ms → 3.0ms |     1 → 3 | `0x25fbca0` | `./node` |

#### Improvements

Functions with the largest decrease in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

##### Third-party

|  Change |   Delta |            % |        Time |   Samples | Function   | Location                                                                            |
| ------: | ------: | -----------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.871s | 95.4% → 0.0% | 4.87s → 0ms | 4,866 → 0 | `0x19f7a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -4.871s | 95.4% → 0.0% | 4.87s → 0ms | 4,866 → 0 | `0x32ca04` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -4.870s | 95.3% → 0.0% | 4.87s → 0ms | 4,865 → 0 | `0x2e9c7c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -4.455s | 87.2% → 0.0% | 4.46s → 0ms | 4,451 → 0 | `0x1a01a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -4.454s | 87.2% → 0.0% | 4.45s → 0ms | 4,450 → 0 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -4.454s | 87.2% → 0.0% | 4.45s → 0ms | 4,450 → 0 | `0x1b756c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -4.433s | 86.8% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -4.433s | 86.8% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -4.433s | 86.8% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1be660` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -4.433s | 86.8% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x18d2e8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -4.433s | 86.8% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1af188` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -4.433s | 86.8% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1bedbc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -3.116s | 61.0% → 0.0% | 3.12s → 0ms | 3,113 → 0 | `0x18f4bc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -2.941s | 57.6% → 0.0% | 2.94s → 0ms | 2,938 → 0 | `0x1a4dcc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -2.941s | 57.6% → 0.0% | 2.94s → 0ms | 2,938 → 0 | `0x19e9d4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.231s | 24.1% → 0.0% | 1.23s → 0ms | 1,230 → 0 | `0x28ac1c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.230s | 24.1% → 0.0% | 1.23s → 0ms | 1,229 → 0 | `0x29d174` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.228s | 24.0% → 0.0% | 1.23s → 0ms | 1,227 → 0 | `0x187b78` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.217s | 23.8% → 0.0% | 1.22s → 0ms | 1,216 → 0 | `0x1871c0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.201s | 23.5% → 0.0% | 1.20s → 0ms | 1,200 → 0 | `0x28ed70` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### Kernel

|  Change |   Delta |            % |          Time | Samples | Function   | Location            |
| ------: | ------: | -----------: | ------------: | ------: | ---------- | ------------------- |
|  -83.3% | -5.01ms | 0.1% → <0.1% | 6.0ms → 1.0ms |   6 → 1 | `0x3befa4` | `[kernel.kallsyms]` |
|  -83.3% | -5.01ms | 0.1% → <0.1% | 6.0ms → 1.0ms |   6 → 1 | `0x3bf214` | `[kernel.kallsyms]` |
|  -75.0% | -3.00ms | 0.1% → <0.1% | 4.0ms → 1.0ms |   4 → 1 | `0x2e6f8c` | `[kernel.kallsyms]` |
|  -60.0% | -3.00ms | 0.1% → <0.1% | 5.0ms → 2.0ms |   5 → 2 | `0x328aa8` | `[kernel.kallsyms]` |
|  -60.0% | -3.00ms | 0.1% → <0.1% | 5.0ms → 2.0ms |   5 → 2 | `0x32b174` | `[kernel.kallsyms]` |
|  -60.0% | -3.00ms | 0.1% → <0.1% | 5.0ms → 2.0ms |   5 → 2 | `0x317eb0` | `[kernel.kallsyms]` |
|  -75.0% | -3.00ms | 0.1% → <0.1% | 4.0ms → 1.0ms |   4 → 1 | `0x3cd3b0` | `[kernel.kallsyms]` |
|  -75.0% | -3.00ms | 0.1% → <0.1% | 4.0ms → 1.0ms |   4 → 1 | `0x3be8dc` | `[kernel.kallsyms]` |
| removed | -3.00ms |  0.1% → 0.0% |   3.0ms → 0ms |   3 → 0 | `0x3a1314` | `[kernel.kallsyms]` |
| removed | -3.00ms |  0.1% → 0.0% |   3.0ms → 0ms |   3 → 0 | `0x3a1540` | `[kernel.kallsyms]` |
| removed | -2.00ms | <0.1% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0x317e1c` | `[kernel.kallsyms]` |
| removed | -2.00ms | <0.1% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0x3a02a4` | `[kernel.kallsyms]` |
| removed | -2.00ms | <0.1% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0x361390` | `[kernel.kallsyms]` |
| removed | -2.00ms | <0.1% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0x773300` | `[kernel.kallsyms]` |
| removed | -2.00ms | <0.1% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0x773788` | `[kernel.kallsyms]` |
| removed | -2.00ms | <0.1% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0x774a70` | `[kernel.kallsyms]` |
| removed | -2.00ms | <0.1% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0x7759dc` | `[kernel.kallsyms]` |
| removed | -2.00ms | <0.1% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0x3c6fe4` | `[kernel.kallsyms]` |
| removed | -2.00ms | <0.1% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0x3c7108` | `[kernel.kallsyms]` |
| removed | -2.00ms | <0.1% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0x3cbb00` | `[kernel.kallsyms]` |

##### Native

|  Change |   Delta |            % |          Time | Samples | Function  | Location                                            |
| ------: | ------: | -----------: | ------------: | ------: | --------- | --------------------------------------------------- |
|  -60.0% | -3.00ms | 0.1% → <0.1% | 5.0ms → 2.0ms |   5 → 2 | `0x92a9c` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -2.00ms | <0.1% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0xe7f4c` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  -50.0% | -2.00ms | 0.1% → <0.1% | 4.0ms → 2.0ms |   4 → 2 | `0x9189c` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -2.00ms | <0.1% → 0.0% |   2.0ms → 0ms |   2 → 0 | `0x9d208` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  -20.0% | -1.00ms |         0.1% | 5.0ms → 4.0ms |   5 → 4 | `0x9e658` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0xb93b0` | `../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`   |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0xb9a84` | `../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`   |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x8cd8`  | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
|  -50.0% | -1.00ms |        <0.1% | 2.0ms → 1.0ms |   2 → 1 | `0xd3b0`  | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x9e644` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x92318` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  -50.0% | -1.00ms |        <0.1% | 2.0ms → 1.0ms |   2 → 1 | `0xa2cac` | `../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`   |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x9e5b4` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x3db50` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0xebf38` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x82654` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
|  -50.0% | -1.00ms |        <0.1% | 2.0ms → 1.0ms |   2 → 1 | `0x87020` | `../../lib/aarch64-linux-gnu/libc.so.6`             |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x69e0`  | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x7680`  | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
| removed | -1.00ms | <0.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x200c`  | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### Ours

|  Change |   Delta |            % |            Time | Samples | Function    | Location |
| ------: | ------: | -----------: | --------------: | ------: | ----------- | -------- |
|  -19.5% | -8.01ms |  0.8% → 0.6% | 41.0ms → 33.0ms | 41 → 33 | `0x1859f98` | `./node` |
|  -83.3% | -5.01ms | 0.1% → <0.1% |   6.0ms → 1.0ms |   6 → 1 | `0x1836234` | `./node` |
|  -83.3% | -5.01ms | 0.1% → <0.1% |   6.0ms → 1.0ms |   6 → 1 | `0x1837624` | `./node` |
|  -83.3% | -5.01ms | 0.1% → <0.1% |   6.0ms → 1.0ms |   6 → 1 | `0x1839a30` | `./node` |
|  -83.3% | -5.01ms | 0.1% → <0.1% |   6.0ms → 1.0ms |   6 → 1 | `0xb73068`  | `./node` |
|  -50.0% | -3.00ms |         0.1% |   6.0ms → 3.0ms |   6 → 3 | `0x23f2dc4` | `./node` |
|  -50.0% | -3.00ms |         0.1% |   6.0ms → 3.0ms |   6 → 3 | `0x23f4828` | `./node` |
|  -33.3% | -3.00ms |  0.2% → 0.1% |   9.0ms → 6.0ms |   9 → 6 | `0x23f4c64` | `./node` |
|  -27.3% | -3.00ms |         0.2% |  11.0ms → 8.0ms |  11 → 8 | `0x1896b64` | `./node` |
|  -27.3% | -3.00ms |         0.2% |  11.0ms → 8.0ms |  11 → 8 | `0x12beb28` | `./node` |
|  -27.3% | -3.00ms |         0.2% |  11.0ms → 8.0ms |  11 → 8 | `0x12bf048` | `./node` |
|  -42.9% | -3.00ms |         0.1% |   7.0ms → 4.0ms |   7 → 4 | `0xaf7858`  | `./node` |
|  -40.0% | -2.00ms |         0.1% |   5.0ms → 3.0ms |   5 → 3 | `0x23f2cd8` | `./node` |
|  -40.0% | -2.00ms |         0.1% |   5.0ms → 3.0ms |   5 → 3 | `0x2450a64` | `./node` |
|  -33.3% | -2.00ms |         0.1% |   6.0ms → 4.0ms |   6 → 4 | `0x14192bc` | `./node` |
|   -3.4% | -2.00ms |  1.2% → 1.1% | 59.1ms → 57.1ms | 59 → 57 | `0x1894850` | `./node` |
|  -66.7% | -2.00ms | 0.1% → <0.1% |   3.0ms → 1.0ms |   3 → 1 | `0xe7db58`  | `./node` |
|  -66.7% | -2.00ms | 0.1% → <0.1% |   3.0ms → 1.0ms |   3 → 1 | `0x1517da4` | `./node` |
| removed | -2.00ms | <0.1% → 0.0% |     2.0ms → 0ms |   2 → 0 | `0x13da324` | `./node` |
| removed | -2.00ms | <0.1% → 0.0% |     2.0ms → 0ms |   2 → 0 | `0x13dc0a4` | `./node` |

#### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `0x19ff88` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.942s | 0.0% → 100.0% | 0ms → 4.94s | 0 → 4,937 | `0x32d298` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x32d298` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller    | Location                                |
| -----: | ------: | ------------: | ----------: | --------: | --------- | --------------------------------------- |
|    new | +4.942s | 0.0% → 100.0% | 0ms → 4.94s | 0 → 4,937 | `0x82030` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x2ea4fc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.941s | 0.0% → 100.0% | 0ms → 4.94s | 0 → 4,936 | `0x19ff88` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1a0988` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.473s | 0.0% → 100.0% | 0ms → 4.47s | 0 → 4,469 | `0x2ea4fc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1c8208` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.468s | 0.0% → 100.0% | 0ms → 4.47s | 0 → 4,464 | `0x1b7d4c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.240s |  0.0% → 27.8% | 0ms → 1.24s | 0 → 1,239 | `0x29d9f4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.221s |  0.0% → 27.3% | 0ms → 1.22s | 0 → 1,220 | `0x1879a0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1b7d4c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.468s | 0.0% → 100.0% | 0ms → 4.47s | 0 → 4,464 | `0x1a0988` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1c803c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.442s | 0.0% → 100.0% | 0ms → 4.44s | 0 → 4,438 | `0x1af968` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +4.440s | 0.0% → 100.0% | 0ms → 4.44s | 0 → 4,436 | `0x18dac8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +3.110s |  0.0% → 70.0% | 0ms → 3.11s | 0 → 3,107 | `0x18fc9c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +2.931s |  0.0% → 66.0% | 0ms → 2.93s | 0 → 2,928 | `0x1a55ac` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.242s |  0.0% → 28.0% | 0ms → 1.24s | 0 → 1,241 | `0x28b49c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1be170` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.442s | 0.0% → 100.0% | 0ms → 4.44s | 0 → 4,438 | `0x1bee40` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1bee40` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.442s | 0.0% → 100.0% | 0ms → 4.44s | 0 → 4,438 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1af968` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.442s | 0.0% → 100.0% | 0ms → 4.44s | 0 → 4,438 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +4.442s | 0.0% → 100.0% | 0ms → 4.44s | 0 → 4,438 | `0x1bf59c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1bf59c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.442s | 0.0% → 100.0% | 0ms → 4.44s | 0 → 4,438 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x18dac8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.440s | 0.0% → 100.0% | 0ms → 4.44s | 0 → 4,436 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.238s |  0.0% → 27.9% | 0ms → 1.24s | 0 → 1,237 | `0x1bf59c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x18fc9c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +3.110s | 0.0% → 100.0% | 0ms → 3.11s | 0 → 3,107 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x19f1b4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +2.933s | 0.0% → 100.0% | 0ms → 2.93s | 0 → 2,930 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1a55ac` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +2.932s | 0.0% → 100.0% | 0ms → 2.93s | 0 → 2,929 | `0x19f1b4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x28b49c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.242s | 0.0% → 100.0% | 0ms → 1.24s | 0 → 1,241 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x29d9f4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.240s | 0.0% → 100.0% | 0ms → 1.24s | 0 → 1,239 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x188358` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.236s | 0.0% → 100.0% | 0ms → 1.24s | 0 → 1,235 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1879a0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.222s | 0.0% → 100.0% | 0ms → 1.22s | 0 → 1,221 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x28f5f0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.215s | 0.0% → 100.0% | 0ms → 1.22s | 0 → 1,214 | `0x1bf59c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x15a0` (`[kernel.kallsyms]`)

|  Change |    Delta |             % |            Time | Samples | Caller     | Location                                                                            |
| ------: | -------: | ------------: | --------------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|     new | +73.07ms |  0.0% → 39.9% |    0ms → 73.1ms |  0 → 73 | `0x48c40c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|     new | +60.06ms |  0.0% → 32.8% |    0ms → 60.1ms |  0 → 60 | `0x46dc48` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -41.04ms |  30.4% → 0.0% |    41.0ms → 0ms |  41 → 0 | `0x48c0cc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -38.04ms |  28.1% → 0.0% |    38.0ms → 0ms |  38 → 0 | `0x46d908` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|  +50.0% |  +8.01ms | 11.9% → 13.1% | 16.0ms → 24.0ms | 16 → 24 | `0xe7c28`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |

##### `0x318498` (`[kernel.kallsyms]`)

| Change |    Delta |      % |              Time |   Samples | Caller      | Location            |
| -----: | -------: | -----: | ----------------: | --------: | ----------- | ------------------- |
| +46.5% | +47.05ms | 100.0% | 101.1ms → 148.1ms | 101 → 148 | `0x14cfba8` | `[kernel.kallsyms]` |

##### `0x14d01d8` (`[kernel.kallsyms]`)

| Change |    Delta |      % |              Time |   Samples | Caller    | Location            |
| -----: | -------: | -----: | ----------------: | --------: | --------- | ------------------- |
| +45.1% | +46.05ms | 100.0% | 102.1ms → 148.1ms | 102 → 148 | `0x368f0` | `[kernel.kallsyms]` |

##### `0x14bceb0` (`[kernel.kallsyms]`)

| Change |    Delta |      % |              Time |   Samples | Caller   | Location            |
| -----: | -------: | -----: | ----------------: | --------: | -------- | ------------------- |
| +42.5% | +45.05ms | 100.0% | 106.1ms → 151.2ms | 106 → 151 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x14cfba8` (`[kernel.kallsyms]`)

|  Change |    Delta |              % |              Time |   Samples | Caller      | Location            |
| ------: | -------: | -------------: | ----------------: | --------: | ----------- | ------------------- |
|  +45.1% | +46.05ms | 99.0% → 100.0% | 102.1ms → 148.1ms | 102 → 148 | `0x14d01d8` | `[kernel.kallsyms]` |
| removed |  -1.00ms |    1.0% → 0.0% |       1.0ms → 0ms |     1 → 0 | `0x368f0`   | `[kernel.kallsyms]` |

##### `0x368f0` (`[kernel.kallsyms]`)

|  Change |    Delta |             % |              Time |   Samples | Caller      | Location            |
| ------: | -------: | ------------: | ----------------: | --------: | ----------- | ------------------- |
|  +43.1% | +44.04ms | 99.0% → 98.6% | 102.1ms → 146.1ms | 102 → 146 | `0x14bc534` | `[kernel.kallsyms]` |
| +100.0% |  +1.00ms |   1.0% → 1.4% |     1.0ms → 2.0ms |     1 → 2 | `0x14bc804` | `[kernel.kallsyms]` |

##### `0x38fdbc` (`[kernel.kallsyms]`)

| Change |    Delta |      % |             Time |  Samples | Caller     | Location            |
| -----: | -------: | -----: | ---------------: | -------: | ---------- | ------------------- |
| +57.7% | +45.05ms | 100.0% | 78.1ms → 123.1ms | 78 → 123 | `0x3176cc` | `[kernel.kallsyms]` |

##### `0x3176cc` (`[kernel.kallsyms]`)

| Change |    Delta |      % |             Time |  Samples | Caller     | Location            |
| -----: | -------: | -----: | ---------------: | -------: | ---------- | ------------------- |
| +57.7% | +45.05ms | 100.0% | 78.1ms → 123.1ms | 78 → 123 | `0x318498` | `[kernel.kallsyms]` |

##### `0x14bc534` (`[kernel.kallsyms]`)

| Change |    Delta |      % |              Time |   Samples | Caller      | Location            |
| -----: | -------: | -----: | ----------------: | --------: | ----------- | ------------------- |
| +43.1% | +44.04ms | 100.0% | 102.1ms → 146.1ms | 102 → 146 | `0x14bceb0` | `[kernel.kallsyms]` |

##### `0x148ca88` (`[kernel.kallsyms]`)

| Change |    Delta |     % |             Time |  Samples | Caller     | Location            |
| -----: | -------: | ----: | ---------------: | -------: | ---------- | ------------------- |
| +48.0% | +36.04ms | 94.9% | 75.1ms → 111.1ms | 75 → 111 | `0x38a930` | `[kernel.kallsyms]` |
| +50.0% |  +2.00ms |  5.1% |    4.0ms → 6.0ms |    4 → 6 | `0x348110` | `[kernel.kallsyms]` |

##### `0x38a930` (`[kernel.kallsyms]`)

| Change |    Delta |      % |             Time |  Samples | Caller     | Location            |
| -----: | -------: | -----: | ---------------: | -------: | ---------- | ------------------- |
| +48.7% | +37.04ms | 100.0% | 76.1ms → 113.1ms | 76 → 113 | `0x38fdbc` | `[kernel.kallsyms]` |

##### `0x13e3dc` (`[kernel.kallsyms]`)

|  Change |    Delta |      % |           Time | Samples | Caller    | Location            |
| ------: | -------: | -----: | -------------: | ------: | --------- | ------------------- |
| +216.7% | +13.01ms | 100.0% | 6.0ms → 19.0ms |  6 → 19 | `0x2ed18` | `[kernel.kallsyms]` |

##### `0x348110` (`[kernel.kallsyms]`)

|  Change |    Delta |      % |           Time | Samples | Caller     | Location            |
| ------: | -------: | -----: | -------------: | ------: | ---------- | ------------------- |
| +200.0% | +12.01ms | 100.0% | 6.0ms → 18.0ms |  6 → 18 | `0x349964` | `[kernel.kallsyms]` |

##### `0x349964` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |           Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | -------------: | ------: | ---------- | ------------------- |
| +400.0% | +8.01ms | 33.3% → 55.6% | 2.0ms → 10.0ms |  2 → 10 | `0x38a8f4` | `[kernel.kallsyms]` |
| +100.0% | +4.00ms | 66.7% → 44.4% |  4.0ms → 8.0ms |   4 → 8 | `0x36dcc`  | `[kernel.kallsyms]` |

##### `0xa5e7c` (`[kernel.kallsyms]`)

|  Change |    Delta |      % |           Time | Samples | Caller     | Location            |
| ------: | -------: | -----: | -------------: | ------: | ---------- | ------------------- |
| +250.0% | +10.01ms | 100.0% | 4.0ms → 14.0ms |  4 → 14 | `0x141554` | `[kernel.kallsyms]` |

##### `0x141554` (`[kernel.kallsyms]`)

|  Change |    Delta |      % |           Time | Samples | Caller     | Location            |
| ------: | -------: | -----: | -------------: | ------: | ---------- | ------------------- |
| +250.0% | +10.01ms | 100.0% | 4.0ms → 14.0ms |  4 → 14 | `0x13e224` | `[kernel.kallsyms]` |

##### `0x13e224` (`[kernel.kallsyms]`)

|  Change |    Delta |      % |           Time | Samples | Caller     | Location            |
| ------: | -------: | -----: | -------------: | ------: | ---------- | ------------------- |
| +250.0% | +10.01ms | 100.0% | 4.0ms → 14.0ms |  4 → 14 | `0x13e3dc` | `[kernel.kallsyms]` |

##### `0x38a8f4` (`[kernel.kallsyms]`)

|  Change |   Delta |      % |           Time | Samples | Caller     | Location            |
| ------: | ------: | -----: | -------------: | ------: | ---------- | ------------------- |
| +400.0% | +8.01ms | 100.0% | 2.0ms → 10.0ms |  2 → 10 | `0x38fdbc` | `[kernel.kallsyms]` |

##### `0x2edd4` (`[kernel.kallsyms]`)

| Change |   Delta |      % |            Time | Samples | Caller      | Location            |
| -----: | ------: | -----: | --------------: | ------: | ----------- | ------------------- |
| +27.3% | +6.01ms | 100.0% | 22.0ms → 28.0ms | 22 → 28 | `0x14bbda0` | `[kernel.kallsyms]` |

##### `0x14bbda0` (`[kernel.kallsyms]`)

| Change |   Delta |      % |            Time | Samples | Caller      | Location            |
| -----: | ------: | -----: | --------------: | ------: | ----------- | ------------------- |
| +27.3% | +6.01ms | 100.0% | 22.0ms → 28.0ms | 22 → 28 | `0x14bce80` | `[kernel.kallsyms]` |

##### `0x82030` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |    Delta |      % |          Time |       Samples | Caller    | Location                                |
| -----: | -------: | -----: | ------------: | ------------: | --------- | --------------------------------------- |
|  +1.5% | +73.07ms | 100.0% | 5.03s → 5.10s | 5,025 → 5,098 | `0xebf5c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9d200` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |    Delta |            % |         Time | Samples | Caller     | Location                                                                            |
| ------: | -------: | -----------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|     new | +22.02ms | 0.0% → 38.6% | 0ms → 22.0ms |  0 → 22 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|     new | +18.02ms | 0.0% → 31.6% | 0ms → 18.0ms |  0 → 18 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -17.02ms | 41.5% → 0.0% | 17.0ms → 0ms |  17 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -16.02ms | 39.0% → 0.0% | 16.0ms → 0ms |  16 → 0 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|     new |  +6.01ms | 0.0% → 10.5% |  0ms → 6.0ms |   0 → 6 | `0x4695dc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0xe7c28` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |    Delta |            % |          Time | Samples | Caller      | Location                                                                            |
| ------: | -------: | -----------: | ------------: | ------: | ----------- | ----------------------------------------------------------------------------------- |
|     new | +16.02ms | 0.0% → 61.5% |  0ms → 16.0ms |  0 → 16 | `0x1c89bc`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|     new |  +7.01ms | 0.0% → 26.9% |   0ms → 7.0ms |   0 → 7 | `0x1c8b0c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|  -83.3% |  -5.01ms | 31.6% → 3.8% | 6.0ms → 1.0ms |   6 → 1 | `0x1836234` | `./node`                                                                            |
| removed |  -5.01ms | 26.3% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x1c81dc`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed |  -5.01ms | 26.3% → 0.0% |   5.0ms → 0ms |   5 → 0 | `0x1c832c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x27818` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |      % |            Time | Samples | Caller     | Location |
| -----: | ------: | -----: | --------------: | ------: | ---------- | -------- |
|  +5.3% | +4.00ms | 100.0% | 76.1ms → 80.1ms | 76 → 80 | `0xa5d1f0` | `./node` |

##### `0x9e654` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |    Delta |             % |         Time | Samples | Caller     | Location                                                                            |
| ------: | -------: | ------------: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|     new | +16.02ms | 0.0% → 100.0% | 0ms → 16.0ms |  0 → 16 | `0x1ce8dc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -13.01ms | 100.0% → 0.0% | 13.0ms → 0ms |  13 → 0 | `0x1ce0fc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x9d210` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |            % |        Time | Samples | Caller     | Location                                                                            |
| ------: | ------: | -----------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|     new | +6.01ms | 0.0% → 60.0% | 0ms → 6.0ms |   0 → 6 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -5.01ms | 71.4% → 0.0% | 5.0ms → 0ms |   5 → 0 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|     new | +4.00ms | 0.0% → 40.0% | 0ms → 4.0ms |   0 → 4 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -2.00ms | 28.6% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x27744` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |      % |            Time | Samples | Caller    | Location                                |
| -----: | ------: | -----: | --------------: | ------: | --------- | --------------------------------------- |
|  +3.9% | +3.00ms | 100.0% | 76.1ms → 79.1ms | 76 → 79 | `0x27818` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x93454` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +3.00ms | 0.0% → 100.0% | 0ms → 3.0ms |   0 → 3 | `0x31ace4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x9e580` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | ----------------------------------------------------------------------------------- |
|     new | +2.00ms |  0.0% → 66.7% | 0ms → 2.0ms |   0 → 2 | `0x46bf68`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x25cb8cc` | `./node`                                                                            |
|     new | +1.00ms |  0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `0xe72ef0`  | `./node`                                                                            |

##### `0xe7c00` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |            % |        Time | Samples | Caller     | Location                                                                            |
| -----: | ------: | -----------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `0x1c8b0c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `0x1c89bc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0xe7e0c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |            % |        Time | Samples | Caller      | Location                                                                            |
| ------: | ------: | -----------: | ----------: | ------: | ----------- | ----------------------------------------------------------------------------------- |
| removed | -2.00ms | 66.7% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x44b60c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|     new | +2.00ms | 0.0% → 50.0% | 0ms → 2.0ms |   0 → 2 | `0x44b94c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -1.00ms | 33.3% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x1b8048`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|     new | +1.00ms | 0.0% → 25.0% | 0ms → 1.0ms |   0 → 1 | `0x1b8828`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|     new | +1.00ms | 0.0% → 25.0% | 0ms → 1.0ms |   0 → 1 | `0x2321a24` | `./node`                                                                            |

##### `0x9e674` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x29942d8` | `./node` |

##### `0x8520` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

| Change |   Delta |             % |        Time | Samples | Caller   | Location                                            |
| -----: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x8d94` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x9e614` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x14192bc` | `./node` |

##### `0x9e610` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x14192bc` | `./node` |

##### `0xa2c90` (`../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0xe72ef0` | `./node` |

##### `0x9e5a8` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x14192bc` | `./node` |

##### `0x8eb18` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location                                |
| -----: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x9102c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9102c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Caller    | Location                                |
| -----: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x922f0` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0xf32fdc` (`./node`)

| Change |   Delta |              % |            Time | Samples | Caller      | Location |
| -----: | ------: | -------------: | --------------: | ------: | ----------- | -------- |
| +25.0% | +5.01ms | 100.0% → 96.2% | 20.0ms → 25.0ms | 20 → 25 | `0xde50e4`  | `./node` |
|    new | +1.00ms |    0.0% → 3.8% |     0ms → 1.0ms |   0 → 1 | `0x128475c` | `./node` |

##### `0xde50e4` (`./node`)

| Change |   Delta |             % |            Time | Samples | Caller     | Location |
| -----: | ------: | ------------: | --------------: | ------: | ---------- | -------- |
|    new | +3.00ms |  0.0% → 12.0% |     0ms → 3.0ms |   0 → 3 | `0xa6abd0` | `./node` |
| +50.0% | +1.00ms | 10.0% → 12.0% |   2.0ms → 3.0ms |   2 → 3 | `0xb40f94` | `./node` |
|  +5.6% | +1.00ms | 90.0% → 76.0% | 18.0ms → 19.0ms | 18 → 19 | `0xb0d978` | `./node` |
| +33.3% | +1.00ms | 15.0% → 16.0% |   3.0ms → 4.0ms |   3 → 4 | `0xc6d2e4` | `./node` |

##### `0xb19834` (`./node`)

| Change |   Delta |      % |            Time | Samples | Caller    | Location                                |
| -----: | ------: | -----: | --------------: | ------: | --------- | --------------------------------------- |
|  +6.3% | +4.00ms | 100.0% | 64.1ms → 68.1ms | 64 → 68 | `0x27744` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x1855c0c` (`./node`)

| Change |   Delta |      % |            Time | Samples | Caller      | Location |
| -----: | ------: | -----: | --------------: | ------: | ----------- | -------- |
| +12.5% | +4.00ms | 100.0% | 32.0ms → 36.0ms | 32 → 36 | `0x18558f4` | `./node` |

##### `0x18558f4` (`./node`)

| Change |   Delta |      % |            Time | Samples | Caller     | Location |
| -----: | ------: | -----: | --------------: | ------: | ---------- | -------- |
| +12.5% | +4.00ms | 100.0% | 32.0ms → 36.0ms | 32 → 36 | `0xf32214` | `./node` |

##### `0xf32214` (`./node`)

| Change |   Delta |             % |            Time | Samples | Caller     | Location |
| -----: | ------: | ------------: | --------------: | ------: | ---------- | -------- |
| +30.0% | +6.01ms | 62.5% → 72.2% | 20.0ms → 26.0ms | 20 → 26 | `0xf32fdc` | `./node` |
| -16.7% | -2.00ms | 37.5% → 27.8% | 12.0ms → 10.0ms | 12 → 10 | `0xf32f20` | `./node` |

##### `0x1517ebc` (`./node`)

|  Change |   Delta |      % |          Time | Samples | Caller     | Location |
| ------: | ------: | -----: | ------------: | ------: | ---------- | -------- |
| +300.0% | +3.00ms | 100.0% | 1.0ms → 4.0ms |   1 → 4 | `0xf67c64` | `./node` |

##### `0x13dc124` (`./node`)

|  Change |   Delta |      % |          Time | Samples | Caller      | Location |
| ------: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| +150.0% | +3.00ms | 100.0% | 2.0ms → 5.0ms |   2 → 5 | `0x18edcd4` | `./node` |

##### `0x19d83a4` (`./node`)

|  Change |   Delta |      % |          Time | Samples | Caller      | Location |
| ------: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| +150.0% | +3.00ms | 100.0% | 2.0ms → 5.0ms |   2 → 5 | `0x1857ef0` | `./node` |

##### `0xbb7d80` (`./node`)

| Change |   Delta |      % |          Time | Samples | Caller     | Location |
| -----: | ------: | -----: | ------------: | ------: | ---------- | -------- |
| +60.0% | +3.00ms | 100.0% | 5.0ms → 8.0ms |   5 → 8 | `0xb19834` | `./node` |

##### `0x17908c4` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +3.00ms | 0.0% → 100.0% | 0ms → 3.0ms |   0 → 3 | `0x179f138` | `./node` |

##### `0x179f138` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +3.00ms | 0.0% → 100.0% | 0ms → 3.0ms |   0 → 3 | `0x179f3ac` | `./node` |

##### `0x179f3ac` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +3.00ms | 0.0% → 100.0% | 0ms → 3.0ms |   0 → 3 | `0x17b2938` | `./node` |

##### `0x17b2938` (`./node`)

| Change |   Delta |            % |        Time | Samples | Caller      | Location |
| -----: | ------: | -----------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `0x24cfbc0` | `./node` |
|    new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `0x152db84` | `./node` |
|    new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `0x1526550` | `./node` |

##### `0xb23344` (`./node`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +3.00ms | 0.0% → 100.0% | 0ms → 3.0ms |   0 → 3 | `0x182ebdc` | `./node` |

##### `0xa6abd0` (`./node`)

| Change |   Delta |            % |        Time | Samples | Caller     | Location |
| -----: | ------: | -----------: | ----------: | ------: | ---------- | -------- |
|    new | +2.00ms | 0.0% → 66.7% | 0ms → 2.0ms |   0 → 2 | `0xa6b408` | `./node` |
|    new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `0xa6ad0c` | `./node` |

##### `0xb22fa0` (`./node`)

| Change |   Delta |      % |              Time |   Samples | Caller      | Location |
| -----: | ------: | -----: | ----------------: | --------: | ----------- | -------- |
|  +1.6% | +2.00ms | 100.0% | 124.1ms → 126.1ms | 124 → 126 | `0x182e5fc` | `./node` |

##### `0x182e5fc` (`./node`)

| Change |   Delta |      % |              Time |   Samples | Caller    | Location                                |
| -----: | ------: | -----: | ----------------: | --------: | --------- | --------------------------------------- |
|  +1.6% | +2.00ms | 100.0% | 124.1ms → 126.1ms | 124 → 126 | `0x82030` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x25fbca0` (`./node`)

|  Change |   Delta |      % |          Time | Samples | Caller      | Location |
| ------: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| +200.0% | +2.00ms | 100.0% | 1.0ms → 3.0ms |   1 → 3 | `0x24582a4` | `./node` |

##### `0x19f7a8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.871s | 100.0% → 0.0% | 4.87s → 0ms | 4,866 → 0 | `0x32ca04` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x32ca04` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller    | Location                                |
| ------: | ------: | ------------: | ----------: | --------: | --------- | --------------------------------------- |
| removed | -4.871s | 100.0% → 0.0% | 4.87s → 0ms | 4,866 → 0 | `0x82030` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x2e9c7c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.870s | 100.0% → 0.0% | 4.87s → 0ms | 4,865 → 0 | `0x19f7a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1a01a8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.455s | 100.0% → 0.0% | 4.46s → 0ms | 4,451 → 0 | `0x2e9c7c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1c7a28` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.454s | 100.0% → 0.0% | 4.45s → 0ms | 4,450 → 0 | `0x1b756c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.230s |  27.6% → 0.0% | 1.23s → 0ms | 1,229 → 0 | `0x29d174` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.217s |  27.3% → 0.0% | 1.22s → 0ms | 1,216 → 0 | `0x1871c0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1b756c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.454s | 100.0% → 0.0% | 4.45s → 0ms | 4,450 → 0 | `0x1a01a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1c785c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.433s | 100.0% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x18d2e8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -4.433s | 100.0% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1af188` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -3.116s |  70.3% → 0.0% | 3.12s → 0ms | 3,113 → 0 | `0x18f4bc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -2.941s |  66.3% → 0.0% | 2.94s → 0ms | 2,938 → 0 | `0x1a4dcc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.231s |  27.8% → 0.0% | 1.23s → 0ms | 1,230 → 0 | `0x28ac1c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1bd990` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.433s | 100.0% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1be660` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1be660` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.433s | 100.0% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x18d2e8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.433s | 100.0% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.229s |  27.7% → 0.0% | 1.23s → 0ms | 1,228 → 0 | `0x1bedbc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1af188` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.433s | 100.0% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -4.433s | 100.0% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1bedbc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1bedbc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.433s | 100.0% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x18f4bc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -3.116s | 100.0% → 0.0% | 3.12s → 0ms | 3,113 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1a4dcc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -2.941s | 100.0% → 0.0% | 2.94s → 0ms | 2,938 → 0 | `0x19e9d4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x19e9d4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -2.941s | 100.0% → 0.0% | 2.94s → 0ms | 2,938 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x28ac1c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -1.231s | 100.0% → 0.0% | 1.23s → 0ms | 1,230 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x29d174` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -1.230s | 100.0% → 0.0% | 1.23s → 0ms | 1,229 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x187b78` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -1.228s | 100.0% → 0.0% | 1.23s → 0ms | 1,227 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1871c0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -1.217s | 100.0% → 0.0% | 1.22s → 0ms | 1,216 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x28ed70` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Caller     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -1.201s | 100.0% → 0.0% | 1.20s → 0ms | 1,200 → 0 | `0x1bedbc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x3befa4` (`[kernel.kallsyms]`)

| Change |   Delta |      % |          Time | Samples | Caller     | Location            |
| -----: | ------: | -----: | ------------: | ------: | ---------- | ------------------- |
| -83.3% | -5.01ms | 100.0% | 6.0ms → 1.0ms |   6 → 1 | `0x3bf214` | `[kernel.kallsyms]` |

##### `0x3bf214` (`[kernel.kallsyms]`)

| Change |   Delta |      % |          Time | Samples | Caller    | Location            |
| -----: | ------: | -----: | ------------: | ------: | --------- | ------------------- |
| -83.3% | -5.01ms | 100.0% | 6.0ms → 1.0ms |   6 → 1 | `0x2ed18` | `[kernel.kallsyms]` |

##### `0x2e6f8c` (`[kernel.kallsyms]`)

| Change |   Delta |      % |          Time | Samples | Caller     | Location            |
| -----: | ------: | -----: | ------------: | ------: | ---------- | ------------------- |
| -75.0% | -3.00ms | 100.0% | 4.0ms → 1.0ms |   4 → 1 | `0x3a152c` | `[kernel.kallsyms]` |

##### `0x328aa8` (`[kernel.kallsyms]`)

| Change |   Delta |      % |          Time | Samples | Caller     | Location            |
| -----: | ------: | -----: | ------------: | ------: | ---------- | ------------------- |
| -60.0% | -3.00ms | 100.0% | 5.0ms → 2.0ms |   5 → 2 | `0x32b174` | `[kernel.kallsyms]` |

##### `0x32b174` (`[kernel.kallsyms]`)

| Change |   Delta |      % |          Time | Samples | Caller     | Location            |
| -----: | ------: | -----: | ------------: | ------: | ---------- | ------------------- |
| -60.0% | -3.00ms | 100.0% | 5.0ms → 2.0ms |   5 → 2 | `0x317eb0` | `[kernel.kallsyms]` |

##### `0x317eb0` (`[kernel.kallsyms]`)

| Change |   Delta |      % |          Time | Samples | Caller     | Location            |
| -----: | ------: | -----: | ------------: | ------: | ---------- | ------------------- |
| -60.0% | -3.00ms | 100.0% | 5.0ms → 2.0ms |   5 → 2 | `0x318498` | `[kernel.kallsyms]` |

##### `0x3cd3b0` (`[kernel.kallsyms]`)

| Change |   Delta |      % |          Time | Samples | Caller     | Location            |
| -----: | ------: | -----: | ------------: | ------: | ---------- | ------------------- |
| -75.0% | -3.00ms | 100.0% | 4.0ms → 1.0ms |   4 → 1 | `0x3be8dc` | `[kernel.kallsyms]` |

##### `0x3be8dc` (`[kernel.kallsyms]`)

| Change |   Delta |      % |          Time | Samples | Caller     | Location            |
| -----: | ------: | -----: | ------------: | ------: | ---------- | ------------------- |
| -75.0% | -3.00ms | 100.0% | 4.0ms → 1.0ms |   4 → 1 | `0x3befa4` | `[kernel.kallsyms]` |

##### `0x3a1314` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -3.00ms | 100.0% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0x3a1540` | `[kernel.kallsyms]` |

##### `0x3a1540` (`[kernel.kallsyms]`)

|  Change |   Delta |            % |        Time | Samples | Caller     | Location            |
| ------: | ------: | -----------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 66.7% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x32b978` | `[kernel.kallsyms]` |
| removed | -1.00ms | 33.3% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x328aa8` | `[kernel.kallsyms]` |

##### `0x317e1c` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x318498` | `[kernel.kallsyms]` |

##### `0x3a02a4` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x3a7250` | `[kernel.kallsyms]` |

##### `0x361390` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location            |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x2ed18` | `[kernel.kallsyms]` |

##### `0x773300` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x773788` | `[kernel.kallsyms]` |

##### `0x773788` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x774a70` | `[kernel.kallsyms]` |

##### `0x774a70` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x7759dc` | `[kernel.kallsyms]` |

##### `0x7759dc` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x3c6fe4` | `[kernel.kallsyms]` |

##### `0x3c6fe4` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x3c7108` | `[kernel.kallsyms]` |

##### `0x3c7108` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x3cbb00` | `[kernel.kallsyms]` |
| removed | -1.00ms |  50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3cde70` | `[kernel.kallsyms]` |

##### `0x3cbb00` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x3cd3b0` | `[kernel.kallsyms]` |

##### `0x92a9c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |            % |        Time | Samples | Caller      | Location                                                                            |
| ------: | ------: | -----------: | ----------: | ------: | ----------- | ----------------------------------------------------------------------------------- |
| removed | -2.00ms | 40.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x1b8048`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x14524d8` | `./node`                                                                            |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x31470c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x12c57c4` | `./node`                                                                            |
|     new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `0x2952c8c` | `./node`                                                                            |

##### `0xe7f4c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |            % |        Time | Samples | Caller      | Location                                |
| ------: | ------: | -----------: | ----------: | ------: | ----------- | --------------------------------------- |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x144e440` | `./node`                                |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x92a9c`   | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9189c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |              % |          Time | Samples | Caller    | Location                                |
| ------: | ------: | -------------: | ------------: | ------: | --------- | --------------------------------------- |
|  -33.3% | -1.00ms | 75.0% → 100.0% | 3.0ms → 2.0ms |   3 → 2 | `0x91e6c` | `../../lib/aarch64-linux-gnu/libc.so.6` |
| removed | -1.00ms |   25.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x922f0` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9d208` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |            % |        Time | Samples | Caller     | Location                                                                            |
| ------: | ------: | -----------: | ----------: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x92d44`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x1a304c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x9e658` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | ----------------------------------------------------------------------------------- |
|     new | +4.00ms | 0.0% → 100.0% | 0ms → 4.0ms |   0 → 4 | `0x46bf68`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -3.00ms |  60.0% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0x46bc28`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.00ms |  20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x2998a8c` | `./node`                                                                            |
| removed | -1.00ms |  20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x1ce0fc`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0xb93b0` (`../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x25fbd90` | `./node` |

##### `0xb9a84` (`../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x24582a4` | `./node` |

##### `0x8cd8` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location                                            |
| ------: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0xd3b0` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0xd3b0` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|  Change |   Delta |            % |        Time | Samples | Caller   | Location                                            |
| ------: | ------: | -----------: | ----------: | ------: | -------- | --------------------------------------------------- |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0xadb0` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x9e644` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x14192bc` | `./node` |

##### `0x92318` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                                          |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0xa2cac` | `../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |

##### `0xa2cac` (`../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms |  50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0xb3c898`  | `./node` |
| removed | -1.00ms |  50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x17bd644` | `./node` |
|     new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0xe72388`  | `./node` |

##### `0x9e5b4` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x14192bc` | `./node` |

##### `0x3db50` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0xb68310` | `./node` |

##### `0xebf38` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                                |
| ------: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x82654` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x82654` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x1841b98` | `./node` |

##### `0x87020` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | ----------------------------------------------------------------------------------- |
| removed | -1.00ms |  50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x18421bc` | `./node`                                                                            |
| removed | -1.00ms |  50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3a620`   | `/src/resize/node_modules/@img/sharp-linux-arm64/lib/sharp-linux-arm64-0.35.4.node` |
|     new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x3aa10`   | `/src/resize/node_modules/@img/sharp-linux-arm64/lib/sharp-linux-arm64-0.35.5.node` |

##### `0x69e0` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location                                            |
| ------: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x7680` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x7680` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location                                            |
| ------: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x200c` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x200c` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                                |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | --------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x133a60` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x1859f98` (`./node`)

|  Change |   Delta |             % |            Time | Samples | Caller           | Location |
| ------: | ------: | ------------: | --------------: | ------: | ---------------- | -------- |
|  -13.9% | -5.01ms | 87.8% → 93.9% | 36.0ms → 31.0ms | 36 → 31 | `0x1857ef0`      | `./node` |
| removed | -3.00ms |   7.3% → 0.0% |     3.0ms → 0ms |   3 → 0 | `0xffff84004094` | `//anon` |
| removed | -3.00ms |   7.3% → 0.0% |     3.0ms → 0ms |   3 → 0 | `0xffff84051a68` | `//anon` |
|     new | +3.00ms |   0.0% → 9.1% |     0ms → 3.0ms |   0 → 3 | `0xffff7b01b390` | `//anon` |
|     new | +2.00ms |   0.0% → 6.1% |     0ms → 2.0ms |   0 → 2 | `0xffff7afc4094` | `//anon` |

##### `0x1836234` (`./node`)

| Change |   Delta |      % |          Time | Samples | Caller      | Location |
| -----: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| -83.3% | -5.01ms | 100.0% | 6.0ms → 1.0ms |   6 → 1 | `0x1837624` | `./node` |

##### `0x1837624` (`./node`)

| Change |   Delta |      % |          Time | Samples | Caller      | Location |
| -----: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| -83.3% | -5.01ms | 100.0% | 6.0ms → 1.0ms |   6 → 1 | `0x1839a30` | `./node` |

##### `0x1839a30` (`./node`)

| Change |   Delta |      % |          Time | Samples | Caller     | Location |
| -----: | ------: | -----: | ------------: | ------: | ---------- | -------- |
| -83.3% | -5.01ms | 100.0% | 6.0ms → 1.0ms |   6 → 1 | `0xb73068` | `./node` |

##### `0xb73068` (`./node`)

| Change |   Delta |      % |          Time | Samples | Caller      | Location |
| -----: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| -83.3% | -5.01ms | 100.0% | 6.0ms → 1.0ms |   6 → 1 | `0x1859f98` | `./node` |

##### `0x23f2dc4` (`./node`)

| Change |   Delta |      % |          Time | Samples | Caller      | Location |
| -----: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| -50.0% | -3.00ms | 100.0% | 6.0ms → 3.0ms |   6 → 3 | `0x23f4828` | `./node` |

##### `0x23f4828` (`./node`)

| Change |   Delta |      % |          Time | Samples | Caller      | Location |
| -----: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| -50.0% | -3.00ms | 100.0% | 6.0ms → 3.0ms |   6 → 3 | `0x23f4c64` | `./node` |

##### `0x23f4c64` (`./node`)

|  Change |   Delta |             % |          Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ------------: | ------: | ----------- | -------- |
| +100.0% | +1.00ms | 11.1% → 33.3% | 1.0ms → 2.0ms |   1 → 2 | `0x246380c` | `./node` |
| removed | -1.00ms |  11.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x24c3c04` | `./node` |
|  -33.3% | -1.00ms |         33.3% | 3.0ms → 2.0ms |   3 → 2 | `0x2467c68` | `./node` |
|  -33.3% | -1.00ms |         33.3% | 3.0ms → 2.0ms |   3 → 2 | `0x24682e0` | `./node` |
| removed | -1.00ms |  11.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x2467758` | `./node` |

##### `0x1896b64` (`./node`)

| Change |   Delta |      % |           Time | Samples | Caller      | Location |
| -----: | ------: | -----: | -------------: | ------: | ----------- | -------- |
| -27.3% | -3.00ms | 100.0% | 11.0ms → 8.0ms |  11 → 8 | `0x1855c0c` | `./node` |

##### `0x12beb28` (`./node`)

| Change |   Delta |      % |           Time | Samples | Caller      | Location |
| -----: | ------: | -----: | -------------: | ------: | ----------- | -------- |
| -27.3% | -3.00ms | 100.0% | 11.0ms → 8.0ms |  11 → 8 | `0x12bf048` | `./node` |

##### `0x12bf048` (`./node`)

| Change |   Delta |      % |           Time | Samples | Caller      | Location |
| -----: | ------: | -----: | -------------: | ------: | ----------- | -------- |
| -27.3% | -3.00ms | 100.0% | 11.0ms → 8.0ms |  11 → 8 | `0x12bed18` | `./node` |

##### `0xaf7858` (`./node`)

| Change |   Delta |      % |          Time | Samples | Caller      | Location |
| -----: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| -42.9% | -3.00ms | 100.0% | 7.0ms → 4.0ms |   7 → 4 | `0x1859f98` | `./node` |

##### `0x23f2cd8` (`./node`)

| Change |   Delta |      % |          Time | Samples | Caller      | Location |
| -----: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| -40.0% | -2.00ms | 100.0% | 5.0ms → 3.0ms |   5 → 3 | `0x2450a64` | `./node` |

##### `0x2450a64` (`./node`)

| Change |   Delta |      % |          Time | Samples | Caller      | Location |
| -----: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| -40.0% | -2.00ms | 100.0% | 5.0ms → 3.0ms |   5 → 3 | `0x23f2dc4` | `./node` |

##### `0x14192bc` (`./node`)

| Change |   Delta |      % |          Time | Samples | Caller      | Location |
| -----: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| -33.3% | -2.00ms | 100.0% | 6.0ms → 4.0ms |   6 → 4 | `0x1419f7c` | `./node` |

##### `0x1894850` (`./node`)

| Change |   Delta |      % |            Time | Samples | Caller      | Location |
| -----: | ------: | -----: | --------------: | ------: | ----------- | -------- |
|  -3.4% | -2.00ms | 100.0% | 59.1ms → 57.1ms | 59 → 57 | `0x19611b8` | `./node` |

##### `0xe7db58` (`./node`)

| Change |   Delta |      % |          Time | Samples | Caller      | Location |
| -----: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| -66.7% | -2.00ms | 100.0% | 3.0ms → 1.0ms |   3 → 1 | `0x1517da4` | `./node` |

##### `0x1517da4` (`./node`)

| Change |   Delta |      % |          Time | Samples | Caller     | Location |
| -----: | ------: | -----: | ------------: | ------: | ---------- | -------- |
| -66.7% | -2.00ms | 100.0% | 3.0ms → 1.0ms |   3 → 1 | `0xf67c64` | `./node` |

##### `0x13da324` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x13dc0a4` | `./node` |

##### `0x13dc0a4` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x18edcd4` | `./node` |

#### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `0x19ff88` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.941s | 0.0% → 100.0% | 0ms → 4.94s | 0 → 4,936 | `0x2ea4fc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.00ms |  0.0% → <0.1% | 0ms → 1.0ms |     0 → 1 | `0x2ea500` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x32d298` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.942s | 0.0% → 100.0% | 0ms → 4.94s | 0 → 4,937 | `0x19ff88` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x2ea4fc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |     Delta |            % |          Time |   Samples | Callee     | Location                                                                            |
| -----: | --------: | -----------: | ------------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new |   +4.473s | 0.0% → 90.5% |   0ms → 4.47s | 0 → 4,469 | `0x1a0988` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +450.45ms |  0.0% → 9.1% | 0ms → 450.5ms |   0 → 450 | `0x1b7dbc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new |  +12.01ms |  0.0% → 0.2% |  0ms → 12.0ms |    0 → 12 | `0x1a09a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new |   +2.00ms | 0.0% → <0.1% |   0ms → 2.0ms |     0 → 2 | `0x1a0950` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new |   +1.00ms | 0.0% → <0.1% |   0ms → 1.0ms |     0 → 1 | `0x1a09d4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1a0988` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |            % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | -----------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.468s | 0.0% → 99.9% | 0ms → 4.47s | 0 → 4,464 | `0x1b7d4c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +5.01ms |  0.0% → 0.1% | 0ms → 5.0ms |     0 → 5 | `0x1b7d60` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1c8208` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |    Delta |            % |         Time |   Samples | Callee     | Location                                                                            |
| -----: | -------: | -----------: | -----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new |  +4.442s | 0.0% → 99.4% |  0ms → 4.44s | 0 → 4,438 | `0x1bf59c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +22.02ms |  0.0% → 0.5% | 0ms → 22.0ms |    0 → 22 | `0x9d200`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
|    new |  +4.00ms |  0.0% → 0.1% |  0ms → 4.0ms |     0 → 4 | `0x9d210`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
|    new |  +2.00ms | 0.0% → <0.1% |  0ms → 2.0ms |     0 → 2 | `0x1bf5d8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1b7d4c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.468s | 0.0% → 100.0% | 0ms → 4.47s | 0 → 4,464 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1c803c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.442s | 0.0% → 100.0% | 0ms → 4.44s | 0 → 4,438 | `0x1bee40` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +9.01ms |   0.0% → 0.2% | 0ms → 9.0ms |     0 → 9 | `0x1bee20` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.00ms |  0.0% → <0.1% | 0ms → 1.0ms |     0 → 1 | `0x1bee50` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1be170` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.442s | 0.0% → 100.0% | 0ms → 4.44s | 0 → 4,438 | `0x1af968` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +4.440s | 0.0% → 100.0% | 0ms → 4.44s | 0 → 4,436 | `0x18dac8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +3.110s |  0.0% → 70.0% | 0ms → 3.11s | 0 → 3,107 | `0x18fc9c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +2.933s |  0.0% → 66.0% | 0ms → 2.93s | 0 → 2,930 | `0x19f1b4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.242s |  0.0% → 28.0% | 0ms → 1.24s | 0 → 1,241 | `0x28b49c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1bee40` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.442s | 0.0% → 100.0% | 0ms → 4.44s | 0 → 4,438 | `0x1be170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.00ms |  0.0% → <0.1% | 0ms → 1.0ms |     0 → 1 | `0x1be1dc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1af968` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.442s | 0.0% → 100.0% | 0ms → 4.44s | 0 → 4,438 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1bf59c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.442s | 0.0% → 100.0% | 0ms → 4.44s | 0 → 4,438 | `0x1af968` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.238s |  0.0% → 27.9% | 0ms → 1.24s | 0 → 1,237 | `0x18dac8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.215s |  0.0% → 27.4% | 0ms → 1.22s | 0 → 1,214 | `0x28f5f0` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.177s |  0.0% → 26.5% | 0ms → 1.18s | 0 → 1,176 | `0x21c51c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +2.00ms |  0.0% → <0.1% | 0ms → 2.0ms |     0 → 2 | `0x2926a4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x18dac8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +4.440s | 0.0% → 100.0% | 0ms → 4.44s | 0 → 4,436 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x18fc9c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +3.110s | 0.0% → 100.0% | 0ms → 3.11s | 0 → 3,107 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x19f1b4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +2.932s | 0.0% → 100.0% | 0ms → 2.93s | 0 → 2,929 | `0x1a55ac` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.00ms |  0.0% → <0.1% | 0ms → 1.0ms |     0 → 1 | `0x1a556c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1a55ac` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +2.931s | 0.0% → 100.0% | 0ms → 2.93s | 0 → 2,928 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.00ms |  0.0% → <0.1% | 0ms → 1.0ms |     0 → 1 | `0x1b0300` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x28b49c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.242s | 0.0% → 100.0% | 0ms → 1.24s | 0 → 1,241 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x29d9f4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.240s | 0.0% → 100.0% | 0ms → 1.24s | 0 → 1,239 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x188358` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.236s | 0.0% → 100.0% | 0ms → 1.24s | 0 → 1,235 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x1879a0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |            % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | -----------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.221s | 0.0% → 99.9% | 0ms → 1.22s | 0 → 1,220 | `0x1c8208` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
|    new | +1.00ms |  0.0% → 0.1% | 0ms → 1.0ms |     0 → 1 | `0x1c8740` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x28f5f0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`)

| Change |   Delta |            % |        Time |   Samples | Callee     | Location                                                                            |
| -----: | ------: | -----------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
|    new | +1.214s | 0.0% → 99.9% | 0ms → 1.21s | 0 → 1,213 | `0x1c803c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x15a0` (`[kernel.kallsyms]`)

|  Change |    Delta |             % |              Time |   Samples | Callee      | Location            |
| ------: | -------: | ------------: | ----------------: | --------: | ----------- | ------------------- |
|  +42.5% | +45.05ms | 78.5% → 82.5% | 106.1ms → 151.2ms | 106 → 151 | `0x14bceb0` | `[kernel.kallsyms]` |
|  +11.1% |  +3.00ms | 20.0% → 16.4% |   27.0ms → 30.0ms |   27 → 30 | `0x14bce80` | `[kernel.kallsyms]` |
| removed |  -1.00ms |   0.7% → 0.0% |       1.0ms → 0ms |     1 → 0 | `0x14bce30` | `[kernel.kallsyms]` |
| +100.0% |  +1.00ms |   0.7% → 1.1% |     1.0ms → 2.0ms |     1 → 2 | `0x14bcec0` | `[kernel.kallsyms]` |

##### `0x318498` (`[kernel.kallsyms]`)

|  Change |    Delta |             % |             Time |  Samples | Callee     | Location            |
| ------: | -------: | ------------: | ---------------: | -------: | ---------- | ------------------- |
|  +57.7% | +45.05ms | 77.2% → 83.1% | 78.1ms → 123.1ms | 78 → 123 | `0x3176cc` | `[kernel.kallsyms]` |
| +100.0% |  +4.00ms |   4.0% → 5.4% |    4.0ms → 8.0ms |    4 → 8 | `0x317ce8` | `[kernel.kallsyms]` |
|  -60.0% |  -3.00ms |   5.0% → 1.4% |    5.0ms → 2.0ms |    5 → 2 | `0x317eb0` | `[kernel.kallsyms]` |
| removed |  -2.00ms |   2.0% → 0.0% |      2.0ms → 0ms |    2 → 0 | `0x317e1c` | `[kernel.kallsyms]` |
|  +28.6% |  +2.00ms |   6.9% → 6.1% |    7.0ms → 9.0ms |    7 → 9 | `0x317d04` | `[kernel.kallsyms]` |

##### `0x14d01d8` (`[kernel.kallsyms]`)

| Change |    Delta |      % |              Time |   Samples | Callee      | Location            |
| -----: | -------: | -----: | ----------------: | --------: | ----------- | ------------------- |
| +45.1% | +46.05ms | 100.0% | 102.1ms → 148.1ms | 102 → 148 | `0x14cfba8` | `[kernel.kallsyms]` |

##### `0x14bceb0` (`[kernel.kallsyms]`)

| Change |    Delta |             % |              Time |   Samples | Callee      | Location            |
| -----: | -------: | ------------: | ----------------: | --------: | ----------- | ------------------- |
| +43.1% | +44.04ms | 96.2% → 96.7% | 102.1ms → 146.1ms | 102 → 146 | `0x14bc534` | `[kernel.kallsyms]` |
| +25.0% |  +1.00ms |   3.8% → 3.3% |     4.0ms → 5.0ms |     4 → 5 | `0x14bc52c` | `[kernel.kallsyms]` |

##### `0x14cfba8` (`[kernel.kallsyms]`)

|  Change |    Delta |              % |              Time |   Samples | Callee     | Location            |
| ------: | -------: | -------------: | ----------------: | --------: | ---------- | ------------------- |
|  +46.5% | +47.05ms | 98.1% → 100.0% | 101.1ms → 148.1ms | 101 → 148 | `0x318498` | `[kernel.kallsyms]` |
| removed |  -1.00ms |    1.0% → 0.0% |       1.0ms → 0ms |     1 → 0 | `0x318408` | `[kernel.kallsyms]` |
| removed |  -1.00ms |    1.0% → 0.0% |       1.0ms → 0ms |     1 → 0 | `0x3185b8` | `[kernel.kallsyms]` |

##### `0x368f0` (`[kernel.kallsyms]`)

|  Change |    Delta |              % |              Time |   Samples | Callee      | Location            |
| ------: | -------: | -------------: | ----------------: | --------: | ----------- | ------------------- |
|  +45.1% | +46.05ms | 99.0% → 100.0% | 102.1ms → 148.1ms | 102 → 148 | `0x14d01d8` | `[kernel.kallsyms]` |
| removed |  -1.00ms |    1.0% → 0.0% |       1.0ms → 0ms |     1 → 0 | `0x14cfba8` | `[kernel.kallsyms]` |

##### `0x38fdbc` (`[kernel.kallsyms]`)

|  Change |    Delta |             % |             Time |  Samples | Callee     | Location            |
| ------: | -------: | ------------: | ---------------: | -------: | ---------- | ------------------- |
|  +48.7% | +37.04ms | 97.4% → 91.9% | 76.1ms → 113.1ms | 76 → 113 | `0x38a930` | `[kernel.kallsyms]` |
| +400.0% |  +8.01ms |   2.6% → 8.1% |   2.0ms → 10.0ms |   2 → 10 | `0x38a8f4` | `[kernel.kallsyms]` |

##### `0x3176cc` (`[kernel.kallsyms]`)

| Change |    Delta |      % |             Time |  Samples | Callee     | Location            |
| -----: | -------: | -----: | ---------------: | -------: | ---------- | ------------------- |
| +57.7% | +45.05ms | 100.0% | 78.1ms → 123.1ms | 78 → 123 | `0x38fdbc` | `[kernel.kallsyms]` |

##### `0x14bc534` (`[kernel.kallsyms]`)

| Change |    Delta |      % |              Time |   Samples | Callee    | Location            |
| -----: | -------: | -----: | ----------------: | --------: | --------- | ------------------- |
| +43.1% | +44.04ms | 100.0% | 102.1ms → 146.1ms | 102 → 146 | `0x368f0` | `[kernel.kallsyms]` |

##### `0x38a930` (`[kernel.kallsyms]`)

| Change |    Delta |             % |             Time |  Samples | Callee      | Location            |
| -----: | -------: | ------------: | ---------------: | -------: | ----------- | ------------------- |
| +48.0% | +36.04ms | 98.7% → 98.2% | 75.1ms → 111.1ms | 75 → 111 | `0x148ca88` | `[kernel.kallsyms]` |
|    new |  +1.00ms |   0.0% → 0.9% |      0ms → 1.0ms |    0 → 1 | `0x317078`  | `[kernel.kallsyms]` |

##### `0x13e3dc` (`[kernel.kallsyms]`)

|  Change |    Delta |             % |           Time | Samples | Callee     | Location            |
| ------: | -------: | ------------: | -------------: | ------: | ---------- | ------------------- |
| +250.0% | +10.01ms | 66.7% → 73.7% | 4.0ms → 14.0ms |  4 → 14 | `0x13e224` | `[kernel.kallsyms]` |
|  +50.0% |  +1.00ms | 33.3% → 15.8% |  2.0ms → 3.0ms |   2 → 3 | `0x13e244` | `[kernel.kallsyms]` |
|     new |  +1.00ms |   0.0% → 5.3% |    0ms → 1.0ms |   0 → 1 | `0x13e2b4` | `[kernel.kallsyms]` |
|     new |  +1.00ms |   0.0% → 5.3% |    0ms → 1.0ms |   0 → 1 | `0x13e2c0` | `[kernel.kallsyms]` |

##### `0x348110` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |          Time | Samples | Callee      | Location            |
| ------: | ------: | ------------: | ------------: | ------: | ----------- | ------------------- |
| +250.0% | +5.01ms | 33.3% → 38.9% | 2.0ms → 7.0ms |   2 → 7 | `0x3434a4`  | `[kernel.kallsyms]` |
|     new | +4.00ms |  0.0% → 22.2% |   0ms → 4.0ms |   0 → 4 | `0x3465d4`  | `[kernel.kallsyms]` |
|  +50.0% | +2.00ms | 66.7% → 33.3% | 4.0ms → 6.0ms |   4 → 6 | `0x148ca88` | `[kernel.kallsyms]` |
|     new | +1.00ms |   0.0% → 5.6% |   0ms → 1.0ms |   0 → 1 | `0x148ca8c` | `[kernel.kallsyms]` |

##### `0x349964` (`[kernel.kallsyms]`)

|  Change |    Delta |      % |           Time | Samples | Callee     | Location            |
| ------: | -------: | -----: | -------------: | ------: | ---------- | ------------------- |
| +200.0% | +12.01ms | 100.0% | 6.0ms → 18.0ms |  6 → 18 | `0x348110` | `[kernel.kallsyms]` |

##### `0xa5e7c` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |          Time | Samples | Callee      | Location            |
| ------: | ------: | ------------: | ------------: | ------: | ----------- | ------------------- |
| +200.0% | +6.01ms | 75.0% → 64.3% | 3.0ms → 9.0ms |   3 → 9 | `0xa5640`   | `[kernel.kallsyms]` |
| +200.0% | +2.00ms | 25.0% → 21.4% | 1.0ms → 3.0ms |   1 → 3 | `0xa563c`   | `[kernel.kallsyms]` |
|     new | +1.00ms |   0.0% → 7.1% |   0ms → 1.0ms |   0 → 1 | `0x14cc078` | `[kernel.kallsyms]` |
|     new | +1.00ms |   0.0% → 7.1% |   0ms → 1.0ms |   0 → 1 | `0x14cc08c` | `[kernel.kallsyms]` |

##### `0x141554` (`[kernel.kallsyms]`)

|  Change |    Delta |      % |           Time | Samples | Callee    | Location            |
| ------: | -------: | -----: | -------------: | ------: | --------- | ------------------- |
| +250.0% | +10.01ms | 100.0% | 4.0ms → 14.0ms |  4 → 14 | `0xa5e7c` | `[kernel.kallsyms]` |

##### `0x13e224` (`[kernel.kallsyms]`)

|  Change |    Delta |      % |           Time | Samples | Callee     | Location            |
| ------: | -------: | -----: | -------------: | ------: | ---------- | ------------------- |
| +250.0% | +10.01ms | 100.0% | 4.0ms → 14.0ms |  4 → 14 | `0x141554` | `[kernel.kallsyms]` |

##### `0x38a8f4` (`[kernel.kallsyms]`)

|  Change |   Delta |      % |           Time | Samples | Callee     | Location            |
| ------: | ------: | -----: | -------------: | ------: | ---------- | ------------------- |
| +400.0% | +8.01ms | 100.0% | 2.0ms → 10.0ms |  2 → 10 | `0x349964` | `[kernel.kallsyms]` |

##### `0x2edd4` (`[kernel.kallsyms]`)

| Change |   Delta |              % |            Time | Samples | Callee     | Location            |
| -----: | ------: | -------------: | --------------: | ------: | ---------- | ------------------- |
| +22.7% | +5.01ms | 100.0% → 96.4% | 22.0ms → 27.0ms | 22 → 27 | `0x2ed18`  | `[kernel.kallsyms]` |
|    new | +1.00ms |    0.0% → 3.6% |     0ms → 1.0ms |   0 → 1 | `0x13e2d8` | `[kernel.kallsyms]` |

##### `0x14bbda0` (`[kernel.kallsyms]`)

| Change |   Delta |      % |            Time | Samples | Callee    | Location            |
| -----: | ------: | -----: | --------------: | ------: | --------- | ------------------- |
| +27.3% | +6.01ms | 100.0% | 22.0ms → 28.0ms | 22 → 28 | `0x2edd4` | `[kernel.kallsyms]` |

##### `0x82030` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |            % |              Time |   Samples | Callee      | Location                                                                            |
| ------: | ------: | -----------: | ----------------: | --------: | ----------- | ----------------------------------------------------------------------------------- |
|     new | +4.942s | 0.0% → 96.8% |       0ms → 4.94s | 0 → 4,937 | `0x32d298`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |
| removed | -4.871s | 96.8% → 0.0% |       4.87s → 0ms | 4,866 → 0 | `0x32ca04`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|   +1.6% | +2.00ms |         2.5% | 124.1ms → 126.1ms | 124 → 126 | `0x182e5fc` | `./node`                                                                            |
|   +2.9% | +1.00ms |         0.7% |   34.0ms → 35.0ms |   34 → 35 | `0xbef63c`  | `./node`                                                                            |
| removed | -1.00ms | <0.1% → 0.0% |       1.0ms → 0ms |     1 → 0 | `0xbef588`  | `./node`                                                                            |

##### `0xebf5c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |    Delta |      % |          Time |       Samples | Callee    | Location                                |
| -----: | -------: | -----: | ------------: | ------------: | --------- | --------------------------------------- |
|  +1.5% | +73.07ms | 100.0% | 5.03s → 5.10s | 5,025 → 5,098 | `0x82030` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9d200` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |           % |          Time | Samples | Callee   | Location            |
| ------: | ------: | ----------: | ------------: | ------: | -------- | ------------------- |
| +100.0% | +1.00ms | 2.4% → 3.5% | 1.0ms → 2.0ms |   1 → 2 | `0x15a0` | `[kernel.kallsyms]` |

##### `0xe7c28` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |            Time | Samples | Callee   | Location            |
| -----: | ------: | ------------: | --------------: | ------: | -------- | ------------------- |
| +50.0% | +8.01ms | 84.2% → 92.3% | 16.0ms → 24.0ms | 16 → 24 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x27818` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |              % |            Time | Samples | Callee    | Location                                |
| -----: | ------: | -------------: | --------------: | ------: | --------- | --------------------------------------- |
|  +3.9% | +3.00ms | 100.0% → 98.8% | 76.1ms → 79.1ms | 76 → 79 | `0x27744` | `../../lib/aarch64-linux-gnu/libc.so.6` |
|    new | +1.00ms |    0.0% → 1.3% |     0ms → 1.0ms |   0 → 1 | `0x27748` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9e654` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |           Time | Samples | Callee   | Location            |
| -----: | ------: | ------------: | -------------: | ------: | -------- | ------------------- |
| -25.0% | -3.00ms | 92.3% → 56.3% | 12.0ms → 9.0ms |  12 → 9 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x27744` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |            Time | Samples | Callee     | Location |
| -----: | ------: | ------------: | --------------: | ------: | ---------- | -------- |
|  +6.3% | +4.00ms | 84.2% → 86.1% | 64.1ms → 68.1ms | 64 → 68 | `0xb19834` | `./node` |
| -12.5% | -1.00ms |  10.5% → 8.9% |   8.0ms → 7.0ms |   8 → 7 | `0xb1982c` | `./node` |

##### `0x93454` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |            % |        Time | Samples | Callee    | Location                                |
| -----: | ------: | -----------: | ----------: | ------: | --------- | --------------------------------------- |
|    new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `0x90ba0` | `../../lib/aarch64-linux-gnu/libc.so.6` |
|    new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `0x90e4c` | `../../lib/aarch64-linux-gnu/libc.so.6` |
|    new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `0x9123c` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0xe7e0c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |      % |          Time | Samples | Callee   | Location            |
| -----: | ------: | -----: | ------------: | ------: | -------- | ------------------- |
| +33.3% | +1.00ms | 100.0% | 3.0ms → 4.0ms |   3 → 4 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x9e674` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Callee   | Location            |
| -----: | ------: | ------------: | ----------: | ------: | -------- | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x9e614` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Callee   | Location            |
| -----: | ------: | ------------: | ----------: | ------: | -------- | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x9e610` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Callee   | Location            |
| -----: | ------: | ------------: | ----------: | ------: | -------- | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x9e5a8` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Callee   | Location            |
| -----: | ------: | ------------: | ----------: | ------: | -------- | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x9102c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

| Change |   Delta |             % |        Time | Samples | Callee    | Location                                |
| -----: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x8eb18` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0xf32fdc` (`./node`)

| Change |   Delta |      % |            Time | Samples | Callee     | Location |
| -----: | ------: | -----: | --------------: | ------: | ---------- | -------- |
| +30.0% | +6.01ms | 100.0% | 20.0ms → 26.0ms | 20 → 26 | `0xf32214` | `./node` |

##### `0xde50e4` (`./node`)

| Change |   Delta |      % |            Time | Samples | Callee     | Location |
| -----: | ------: | -----: | --------------: | ------: | ---------- | -------- |
| +25.0% | +5.01ms | 100.0% | 20.0ms → 25.0ms | 20 → 25 | `0xf32fdc` | `./node` |

##### `0xa5d1f0` (`./node`)

| Change |   Delta |      % |            Time | Samples | Callee    | Location                                |
| -----: | ------: | -----: | --------------: | ------: | --------- | --------------------------------------- |
|  +5.3% | +4.00ms | 100.0% | 76.1ms → 80.1ms | 76 → 80 | `0x27818` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0xb19834` (`./node`)

| Change |   Delta |             % |            Time | Samples | Callee     | Location |
| -----: | ------: | ------------: | --------------: | ------: | ---------- | -------- |
| +60.0% | +3.00ms |  7.8% → 11.8% |   5.0ms → 8.0ms |   5 → 8 | `0xbb7d80` | `./node` |
|  +3.6% | +2.00ms | 87.5% → 85.3% | 56.1ms → 58.1ms | 56 → 58 | `0xbb7dac` | `./node` |
| -33.3% | -1.00ms |   4.7% → 2.9% |   3.0ms → 2.0ms |   3 → 2 | `0xbb7d00` | `./node` |

##### `0x1855c0c` (`./node`)

|  Change |   Delta |             % |            Time | Samples | Callee           | Location |
| ------: | ------: | ------------: | --------------: | ------: | ---------------- | -------- |
|  +20.0% | +4.00ms | 62.5% → 66.7% | 20.0ms → 24.0ms | 20 → 24 | `0x1857ef0`      | `./node` |
|     new | +4.00ms |  0.0% → 11.1% |     0ms → 4.0ms |   0 → 4 | `0xffff7afc3dfc` | `//anon` |
| removed | -3.00ms |   9.4% → 0.0% |     3.0ms → 0ms |   3 → 0 | `0xffff84003dfc` | `//anon` |
|  -27.3% | -3.00ms | 34.4% → 22.2% |  11.0ms → 8.0ms |  11 → 8 | `0x1896b64`      | `./node` |
| +100.0% | +1.00ms |   3.1% → 5.6% |   1.0ms → 2.0ms |   1 → 2 | `0x18f9404`      | `./node` |

##### `0x18558f4` (`./node`)

| Change |   Delta |      % |            Time | Samples | Callee      | Location |
| -----: | ------: | -----: | --------------: | ------: | ----------- | -------- |
| +12.5% | +4.00ms | 100.0% | 32.0ms → 36.0ms | 32 → 36 | `0x1855c0c` | `./node` |

##### `0xf32214` (`./node`)

| Change |   Delta |      % |            Time | Samples | Callee      | Location |
| -----: | ------: | -----: | --------------: | ------: | ----------- | -------- |
| +12.5% | +4.00ms | 100.0% | 32.0ms → 36.0ms | 32 → 36 | `0x18558f4` | `./node` |

##### `0x1517ebc` (`./node`)

|  Change |   Delta |      % |          Time | Samples | Callee     | Location |
| ------: | ------: | -----: | ------------: | ------: | ---------- | -------- |
| +300.0% | +3.00ms | 100.0% | 1.0ms → 4.0ms |   1 → 4 | `0xe7d840` | `./node` |

##### `0x13dc124` (`./node`)

|  Change |   Delta |      % |          Time | Samples | Callee     | Location |
| ------: | ------: | -----: | ------------: | ------: | ---------- | -------- |
| +150.0% | +3.00ms | 100.0% | 2.0ms → 5.0ms |   2 → 5 | `0xf67c64` | `./node` |

##### `0x19d83a4` (`./node`)

|  Change |   Delta |      % |          Time | Samples | Callee      | Location |
| ------: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| +150.0% | +3.00ms | 100.0% | 2.0ms → 5.0ms |   2 → 5 | `0x18edcd4` | `./node` |

##### `0xbb7d80` (`./node`)

| Change |   Delta |              % |          Time | Samples | Callee     | Location |
| -----: | ------: | -------------: | ------------: | ------: | ---------- | -------- |
| +40.0% | +2.00ms | 100.0% → 87.5% | 5.0ms → 7.0ms |   5 → 7 | `0xa6d8a8` | `./node` |
|    new | +1.00ms |   0.0% → 12.5% |   0ms → 1.0ms |   0 → 1 | `0xa6d8ec` | `./node` |

##### `0x17908c4` (`./node`)

| Change |   Delta |            % |        Time | Samples | Callee     | Location |
| -----: | ------: | -----------: | ----------: | ------: | ---------- | -------- |
|    new | +2.00ms | 0.0% → 66.7% | 0ms → 2.0ms |   0 → 2 | `0xe72ef0` | `./node` |
|    new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `0xe72f38` | `./node` |

##### `0x179f138` (`./node`)

| Change |   Delta |             % |        Time | Samples | Callee      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +3.00ms | 0.0% → 100.0% | 0ms → 3.0ms |   0 → 3 | `0x17908c4` | `./node` |

##### `0x179f3ac` (`./node`)

| Change |   Delta |             % |        Time | Samples | Callee      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +3.00ms | 0.0% → 100.0% | 0ms → 3.0ms |   0 → 3 | `0x179f138` | `./node` |

##### `0x17b2938` (`./node`)

| Change |   Delta |             % |        Time | Samples | Callee      | Location |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
|    new | +3.00ms | 0.0% → 100.0% | 0ms → 3.0ms |   0 → 3 | `0x179f3ac` | `./node` |

##### `0xb23344` (`./node`)

| Change |   Delta |             % |        Time | Samples | Callee    | Location                                                                            |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ----------------------------------------------------------------------------------- |
|    new | +3.00ms | 0.0% → 100.0% | 0ms → 3.0ms |   0 → 3 | `0x25ffc` | `/src/resize/node_modules/@img/sharp-linux-arm64/lib/sharp-linux-arm64-0.35.5.node` |

##### `0xa6abd0` (`./node`)

| Change |   Delta |             % |        Time | Samples | Callee     | Location |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | -------- |
|    new | +3.00ms | 0.0% → 100.0% | 0ms → 3.0ms |   0 → 3 | `0xde50e4` | `./node` |

##### `0xb22fa0` (`./node`)

|  Change |     Delta |             % |          Time | Samples | Callee    | Location                                                                            |
| ------: | --------: | ------------: | ------------: | ------: | --------- | ----------------------------------------------------------------------------------- |
|     new | +126.13ms | 0.0% → 100.0% | 0ms → 126.1ms | 0 → 126 | `0x22a4c` | `/src/resize/node_modules/@img/sharp-linux-arm64/lib/sharp-linux-arm64-0.35.5.node` |
| removed | -124.12ms | 100.0% → 0.0% | 124.1ms → 0ms | 124 → 0 | `0x22a4c` | `/src/resize/node_modules/@img/sharp-linux-arm64/lib/sharp-linux-arm64-0.35.4.node` |

##### `0x182e5fc` (`./node`)

| Change |   Delta |      % |              Time |   Samples | Callee     | Location |
| -----: | ------: | -----: | ----------------: | --------: | ---------- | -------- |
|  +1.6% | +2.00ms | 100.0% | 124.1ms → 126.1ms | 124 → 126 | `0xb22fa0` | `./node` |

##### `0x25fbca0` (`./node`)

| Change |   Delta |            % |        Time | Samples | Callee      | Location |
| -----: | ------: | -----------: | ----------: | ------: | ----------- | -------- |
|    new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `0x25e9ec0` | `./node` |
|    new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `0x25e9eac` | `./node` |

##### `0x19f7a8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.870s | 100.0% → 0.0% | 4.87s → 0ms | 4,865 → 0 | `0x2e9c7c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.00ms |  <0.1% → 0.0% | 1.0ms → 0ms |     1 → 0 | `0x2e9c80` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x32ca04` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.871s | 100.0% → 0.0% | 4.87s → 0ms | 4,866 → 0 | `0x19f7a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x2e9c7c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |     Delta |            % |          Time |   Samples | Callee     | Location                                                                            |
| ------: | --------: | -----------: | ------------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed |   -4.455s | 91.5% → 0.0% |   4.46s → 0ms | 4,451 → 0 | `0x1a01a8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -408.41ms |  8.4% → 0.0% | 408.4ms → 0ms |   408 → 0 | `0x1b75dc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed |   -4.00ms |  0.1% → 0.0% |   4.0ms → 0ms |     4 → 0 | `0x1a01c8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed |   -2.00ms | <0.1% → 0.0% |   2.0ms → 0ms |     2 → 0 | `0x1a0170` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1a01a8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.454s | 100.0% → 0.0% | 4.45s → 0ms | 4,450 → 0 | `0x1b756c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.00ms |  <0.1% → 0.0% | 1.0ms → 0ms |     1 → 0 | `0x1b7580` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1c7a28` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |    Delta |            % |         Time |   Samples | Callee     | Location                                                                            |
| ------: | -------: | -----------: | -----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed |  -4.433s | 99.5% → 0.0% |  4.43s → 0ms | 4,429 → 0 | `0x1bedbc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -16.02ms |  0.4% → 0.0% | 16.0ms → 0ms |    16 → 0 | `0x9d200`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
| removed |  -5.01ms |  0.1% → 0.0% |  5.0ms → 0ms |     5 → 0 | `0x9d210`  | `../../lib/aarch64-linux-gnu/libc.so.6`                                             |
| removed |  -1.00ms | <0.1% → 0.0% |  1.0ms → 0ms |     1 → 0 | `0x1bedf8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed |  -1.00ms | <0.1% → 0.0% |  1.0ms → 0ms |     1 → 0 | `0x1bdb00` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1b756c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.454s | 100.0% → 0.0% | 4.45s → 0ms | 4,450 → 0 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1c785c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.433s | 100.0% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1be660` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -8.01ms |   0.2% → 0.0% | 8.0ms → 0ms |     8 → 0 | `0x1be640` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.00ms |  <0.1% → 0.0% | 1.0ms → 0ms |     1 → 0 | `0x1be670` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1bd990` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.433s | 100.0% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x18d2e8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -4.433s | 100.0% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1af188` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -3.116s |  70.3% → 0.0% | 3.12s → 0ms | 3,113 → 0 | `0x18f4bc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -2.941s |  66.3% → 0.0% | 2.94s → 0ms | 2,938 → 0 | `0x19e9d4` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.231s |  27.8% → 0.0% | 1.23s → 0ms | 1,230 → 0 | `0x28ac1c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1be660` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.433s | 100.0% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1bd990` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.00ms |  <0.1% → 0.0% | 1.0ms → 0ms |     1 → 0 | `0x1bd9fc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x18d2e8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.433s | 100.0% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1af188` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.433s | 100.0% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1bedbc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -4.433s | 100.0% → 0.0% | 4.43s → 0ms | 4,429 → 0 | `0x1af188` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.229s |  27.7% → 0.0% | 1.23s → 0ms | 1,228 → 0 | `0x18d2e8` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.201s |  27.1% → 0.0% | 1.20s → 0ms | 1,200 → 0 | `0x28ed70` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -1.167s |  26.3% → 0.0% | 1.17s → 0ms | 1,166 → 0 | `0x21bd3c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
| removed | -5.01ms |   0.1% → 0.0% | 5.0ms → 0ms |     5 → 0 | `0x291e24` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x18f4bc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -3.116s | 100.0% → 0.0% | 3.12s → 0ms | 3,113 → 0 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1a4dcc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -2.941s | 100.0% → 0.0% | 2.94s → 0ms | 2,938 → 0 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x19e9d4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -2.941s | 100.0% → 0.0% | 2.94s → 0ms | 2,938 → 0 | `0x1a4dcc` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x28ac1c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -1.231s | 100.0% → 0.0% | 1.23s → 0ms | 1,230 → 0 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x29d174` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -1.230s | 100.0% → 0.0% | 1.23s → 0ms | 1,229 → 0 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x187b78` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -1.228s | 100.0% → 0.0% | 1.23s → 0ms | 1,227 → 0 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x1871c0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -1.217s | 100.0% → 0.0% | 1.22s → 0ms | 1,216 → 0 | `0x1c7a28` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x28ed70` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`)

|  Change |   Delta |             % |        Time |   Samples | Callee     | Location                                                                            |
| ------: | ------: | ------------: | ----------: | --------: | ---------- | ----------------------------------------------------------------------------------- |
| removed | -1.201s | 100.0% → 0.0% | 1.20s → 0ms | 1,200 → 0 | `0x1c785c` | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |

##### `0x3befa4` (`[kernel.kallsyms]`)

|  Change |   Delta |              % |          Time | Samples | Callee     | Location            |
| ------: | ------: | -------------: | ------------: | ------: | ---------- | ------------------- |
|  -75.0% | -3.00ms | 66.7% → 100.0% | 4.0ms → 1.0ms |   4 → 1 | `0x3be8dc` | `[kernel.kallsyms]` |
| removed | -1.00ms |   16.7% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x3be908` | `[kernel.kallsyms]` |
| removed | -1.00ms |   16.7% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x3be950` | `[kernel.kallsyms]` |

##### `0x3bf214` (`[kernel.kallsyms]`)

| Change |   Delta |      % |          Time | Samples | Callee     | Location            |
| -----: | ------: | -----: | ------------: | ------: | ---------- | ------------------- |
| -83.3% | -5.01ms | 100.0% | 6.0ms → 1.0ms |   6 → 1 | `0x3befa4` | `[kernel.kallsyms]` |

##### `0x2e6f8c` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms |  25.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x2e6d9c` | `[kernel.kallsyms]` |
| removed | -1.00ms |  25.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x2e6e98` | `[kernel.kallsyms]` |
| removed | -1.00ms |  25.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x2e6e64` | `[kernel.kallsyms]` |
| removed | -1.00ms |  25.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x2e6db8` | `[kernel.kallsyms]` |
|     new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x2e6e0c` | `[kernel.kallsyms]` |

##### `0x328aa8` (`[kernel.kallsyms]`)

|  Change |   Delta |              % |          Time | Samples | Callee     | Location            |
| ------: | ------: | -------------: | ------------: | ------: | ---------- | ------------------- |
|  -50.0% | -2.00ms | 80.0% → 100.0% | 4.0ms → 2.0ms |   4 → 2 | `0x3a152c` | `[kernel.kallsyms]` |
| removed | -1.00ms |   20.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x3a1540` | `[kernel.kallsyms]` |

##### `0x32b174` (`[kernel.kallsyms]`)

| Change |   Delta |      % |          Time | Samples | Callee     | Location            |
| -----: | ------: | -----: | ------------: | ------: | ---------- | ------------------- |
| -60.0% | -3.00ms | 100.0% | 5.0ms → 2.0ms |   5 → 2 | `0x328aa8` | `[kernel.kallsyms]` |

##### `0x317eb0` (`[kernel.kallsyms]`)

| Change |   Delta |      % |          Time | Samples | Callee     | Location            |
| -----: | ------: | -----: | ------------: | ------: | ---------- | ------------------- |
| -60.0% | -3.00ms | 100.0% | 5.0ms → 2.0ms |   5 → 2 | `0x32b174` | `[kernel.kallsyms]` |

##### `0x3cd3b0` (`[kernel.kallsyms]`)

|  Change |   Delta |            % |        Time | Samples | Callee     | Location            |
| ------: | ------: | -----------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 50.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x3cbb00` | `[kernel.kallsyms]` |
| removed | -1.00ms | 25.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3cb93c` | `[kernel.kallsyms]` |

##### `0x3be8dc` (`[kernel.kallsyms]`)

| Change |   Delta |      % |          Time | Samples | Callee     | Location            |
| -----: | ------: | -----: | ------------: | ------: | ---------- | ------------------- |
| -75.0% | -3.00ms | 100.0% | 4.0ms → 1.0ms |   4 → 1 | `0x3cd3b0` | `[kernel.kallsyms]` |

##### `0x3a1314` (`[kernel.kallsyms]`)

|  Change |   Delta |            % |        Time | Samples | Callee     | Location            |
| ------: | ------: | -----------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 33.3% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x157ce8` | `[kernel.kallsyms]` |
| removed | -1.00ms | 33.3% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x157cf4` | `[kernel.kallsyms]` |
| removed | -1.00ms | 33.3% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x39f6a4` | `[kernel.kallsyms]` |

##### `0x3a1540` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -3.00ms | 100.0% → 0.0% | 3.0ms → 0ms |   3 → 0 | `0x3a1314` | `[kernel.kallsyms]` |

##### `0x317e1c` (`[kernel.kallsyms]`)

|  Change |   Delta |            % |        Time | Samples | Callee     | Location            |
| ------: | ------: | -----------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x30d618` | `[kernel.kallsyms]` |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x30d634` | `[kernel.kallsyms]` |

##### `0x361390` (`[kernel.kallsyms]`)

|  Change |   Delta |            % |        Time | Samples | Callee     | Location            |
| ------: | ------: | -----------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3612e4` | `[kernel.kallsyms]` |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x36130c` | `[kernel.kallsyms]` |

##### `0x773300` (`[kernel.kallsyms]`)

|  Change |   Delta |            % |        Time | Samples | Callee     | Location            |
| ------: | ------: | -----------: | ----------: | ------: | ---------- | ------------------- |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3cde5c` | `[kernel.kallsyms]` |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3cde70` | `[kernel.kallsyms]` |

##### `0x773788` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x773300` | `[kernel.kallsyms]` |

##### `0x774a70` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x773788` | `[kernel.kallsyms]` |

##### `0x7759dc` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x774a70` | `[kernel.kallsyms]` |

##### `0x3c6fe4` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x7759dc` | `[kernel.kallsyms]` |

##### `0x3c7108` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x3c6fe4` | `[kernel.kallsyms]` |
| removed | -1.00ms |  50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x3c6fb4` | `[kernel.kallsyms]` |

##### `0x3cbb00` (`[kernel.kallsyms]`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x3c7108` | `[kernel.kallsyms]` |

##### `0x92a9c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |            % |        Time | Samples | Callee    | Location                                |
| ------: | ------: | -----------: | ----------: | ------: | --------- | --------------------------------------- |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0xe7f4c` | `../../lib/aarch64-linux-gnu/libc.so.6` |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x8fbf0` | `../../lib/aarch64-linux-gnu/libc.so.6` |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x8fcb4` | `../../lib/aarch64-linux-gnu/libc.so.6` |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x90214` | `../../lib/aarch64-linux-gnu/libc.so.6` |
|     new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `0x8fc04` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0xe7f4c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Callee   | Location            |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x9189c` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |              % |          Time | Samples | Callee    | Location                                |
| ------: | ------: | -------------: | ------------: | ------: | --------- | --------------------------------------- |
|  -33.3% | -1.00ms | 75.0% → 100.0% | 3.0ms → 2.0ms |   3 → 2 | `0xe7e4c` | `../../lib/aarch64-linux-gnu/libc.so.6` |
| removed | -1.00ms |   25.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x90574` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9d208` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Callee   | Location            |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x15a0` | `[kernel.kallsyms]` |

##### `0xd3b0` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|  Change |   Delta |            % |        Time | Samples | Callee   | Location                                            |
| ------: | ------: | -----------: | ----------: | ------: | -------- | --------------------------------------------------- |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x8cd8` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x9e644` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Callee   | Location            |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x15a0` | `[kernel.kallsyms]` |

##### `0xa2cac` (`../../lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|  Change |   Delta |             % |        Time | Samples | Callee    | Location                                |
| ------: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------- |
| removed | -1.00ms |  50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x92318` | `../../lib/aarch64-linux-gnu/libc.so.6` |
| removed | -1.00ms |  50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x922bc` | `../../lib/aarch64-linux-gnu/libc.so.6` |
|     new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x922f0` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x9e5b4` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Callee   | Location            |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x15a0` | `[kernel.kallsyms]` |

##### `0xebf38` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Callee   | Location            |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x82654` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Callee    | Location                                |
| ------: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0xebf38` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x87020` (`../../lib/aarch64-linux-gnu/libc.so.6`)

|  Change |   Delta |             % |        Time | Samples | Callee      | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | ----------------------------------------------------------------------------------- |
| removed | -1.00ms |  50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x182e878` | `./node`                                                                            |
| removed | -1.00ms |  50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x1cb87c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6` |
|     new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `0x1cc05c`  | `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7` |

##### `0x69e0` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|  Change |   Delta |             % |        Time | Samples | Callee   | Location            |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x15a0` | `[kernel.kallsyms]` |

##### `0x7680` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|  Change |   Delta |             % |        Time | Samples | Callee   | Location                                            |
| ------: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x69e0` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x200c` (`../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1`)

|  Change |   Delta |             % |        Time | Samples | Callee   | Location                                            |
| ------: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x7680` | `../../lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |

##### `0x1859f98` (`./node`)

|  Change |   Delta |             % |          Time | Samples | Callee     | Location |
| ------: | ------: | ------------: | ------------: | ------: | ---------- | -------- |
|  -83.3% | -5.01ms |  14.6% → 3.0% | 6.0ms → 1.0ms |   6 → 1 | `0xb73068` | `./node` |
|  -42.9% | -3.00ms | 17.1% → 12.1% | 7.0ms → 4.0ms |   7 → 4 | `0xaf7858` | `./node` |
| +200.0% | +2.00ms |   2.4% → 9.1% | 1.0ms → 3.0ms |   1 → 3 | `0xb54d40` | `./node` |
| removed | -1.00ms |   2.4% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0xbd66c4` | `./node` |
| removed | -1.00ms |   2.4% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0xb0c46c` | `./node` |

##### `0x1836234` (`./node`)

| Change |   Delta |      % |          Time | Samples | Callee    | Location                                |
| -----: | ------: | -----: | ------------: | ------: | --------- | --------------------------------------- |
| -83.3% | -5.01ms | 100.0% | 6.0ms → 1.0ms |   6 → 1 | `0xe7c28` | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x1837624` (`./node`)

| Change |   Delta |      % |          Time | Samples | Callee      | Location |
| -----: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| -83.3% | -5.01ms | 100.0% | 6.0ms → 1.0ms |   6 → 1 | `0x1836234` | `./node` |

##### `0x1839a30` (`./node`)

| Change |   Delta |      % |          Time | Samples | Callee      | Location |
| -----: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| -83.3% | -5.01ms | 100.0% | 6.0ms → 1.0ms |   6 → 1 | `0x1837624` | `./node` |

##### `0xb73068` (`./node`)

| Change |   Delta |      % |          Time | Samples | Callee      | Location |
| -----: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| -83.3% | -5.01ms | 100.0% | 6.0ms → 1.0ms |   6 → 1 | `0x1839a30` | `./node` |

##### `0x23f2dc4` (`./node`)

|  Change |   Delta |              % |          Time | Samples | Callee      | Location |
| ------: | ------: | -------------: | ------------: | ------: | ----------- | -------- |
|  -40.0% | -2.00ms | 83.3% → 100.0% | 5.0ms → 3.0ms |   5 → 3 | `0x2450a64` | `./node` |
| removed | -1.00ms |   16.7% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x23e12f0` | `./node` |

##### `0x23f4828` (`./node`)

| Change |   Delta |      % |          Time | Samples | Callee      | Location |
| -----: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| -50.0% | -3.00ms | 100.0% | 6.0ms → 3.0ms |   6 → 3 | `0x23f2dc4` | `./node` |

##### `0x23f4c64` (`./node`)

|  Change |   Delta |             % |          Time | Samples | Callee      | Location |
| ------: | ------: | ------------: | ------------: | ------: | ----------- | -------- |
|  -50.0% | -3.00ms | 66.7% → 50.0% | 6.0ms → 3.0ms |   6 → 3 | `0x23f4828` | `./node` |
| removed | -1.00ms |  11.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x23f47c8` | `./node` |
| removed | -1.00ms |  11.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x23f4740` | `./node` |
| removed | -1.00ms |  11.1% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x23f47a4` | `./node` |
|     new | +1.00ms |  0.0% → 16.7% |   0ms → 1.0ms |   0 → 1 | `0x23f401c` | `./node` |

##### `0x1896b64` (`./node`)

| Change |   Delta |              % |           Time | Samples | Callee      | Location |
| -----: | ------: | -------------: | -------------: | ------: | ----------- | -------- |
| -36.4% | -4.00ms | 100.0% → 87.5% | 11.0ms → 7.0ms |  11 → 7 | `0x1857ef0` | `./node` |
|    new | +1.00ms |   0.0% → 12.5% |    0ms → 1.0ms |   0 → 1 | `0x19c4ea0` | `./node` |

##### `0x12beb28` (`./node`)

| Change |   Delta |      % |           Time | Samples | Callee     | Location |
| -----: | ------: | -----: | -------------: | ------: | ---------- | -------- |
| -27.3% | -3.00ms | 100.0% | 11.0ms → 8.0ms |  11 → 8 | `0xf3337c` | `./node` |

##### `0x12bf048` (`./node`)

| Change |   Delta |      % |           Time | Samples | Callee      | Location |
| -----: | ------: | -----: | -------------: | ------: | ----------- | -------- |
| -27.3% | -3.00ms | 100.0% | 11.0ms → 8.0ms |  11 → 8 | `0x12beb28` | `./node` |

##### `0xaf7858` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Callee    | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | --------- | ----------------------------------------------------------------------------------- |
| removed | -7.01ms | 100.0% → 0.0% | 7.0ms → 0ms |   7 → 0 | `0x38d70` | `/src/resize/node_modules/@img/sharp-linux-arm64/lib/sharp-linux-arm64-0.35.4.node` |
|     new | +4.00ms | 0.0% → 100.0% | 0ms → 4.0ms |   0 → 4 | `0x3914c` | `/src/resize/node_modules/@img/sharp-linux-arm64/lib/sharp-linux-arm64-0.35.5.node` |

##### `0x23f2cd8` (`./node`)

|  Change |   Delta |            % |        Time | Samples | Callee      | Location |
| ------: | ------: | -----------: | ----------: | ------: | ----------- | -------- |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x268b808` | `./node` |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x24c3f14` | `./node` |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x24c40a0` | `./node` |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x244f6b0` | `./node` |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `0x2604864` | `./node` |

##### `0x2450a64` (`./node`)

| Change |   Delta |      % |          Time | Samples | Callee      | Location |
| -----: | ------: | -----: | ------------: | ------: | ----------- | -------- |
| -40.0% | -2.00ms | 100.0% | 5.0ms → 3.0ms |   5 → 3 | `0x23f2cd8` | `./node` |

##### `0x14192bc` (`./node`)

|  Change |   Delta |             % |          Time | Samples | Callee      | Location                                |
| ------: | ------: | ------------: | ------------: | ------: | ----------- | --------------------------------------- |
|  -33.3% | -2.00ms |        100.0% | 6.0ms → 4.0ms |   6 → 4 | `0x141a244` | `./node`                                |
| removed | -1.00ms |  16.7% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x9e644`   | `../../lib/aarch64-linux-gnu/libc.so.6` |
|  -50.0% | -1.00ms | 33.3% → 25.0% | 2.0ms → 1.0ms |   2 → 1 | `0x141a258` | `./node`                                |
| removed | -1.00ms |  16.7% → 0.0% |   1.0ms → 0ms |   1 → 0 | `0x9e5b4`   | `../../lib/aarch64-linux-gnu/libc.so.6` |
|     new | +1.00ms |  0.0% → 25.0% |   0ms → 1.0ms |   0 → 1 | `0x9e614`   | `../../lib/aarch64-linux-gnu/libc.so.6` |

##### `0x1894850` (`./node`)

|  Change |    Delta |             % |            Time | Samples | Callee           | Location |
| ------: | -------: | ------------: | --------------: | ------: | ---------------- | -------- |
|     new | +20.02ms |  0.0% → 35.1% |    0ms → 20.0ms |  0 → 20 | `0xffff7afdba8c` | `//anon` |
| removed | -19.02ms |  32.2% → 0.0% |    19.0ms → 0ms |  19 → 0 | `0xffff8401ba8c` | `//anon` |
|   -8.1% |  -3.00ms | 62.7% → 59.6% | 37.0ms → 34.0ms | 37 → 34 | `0x1857ef0`      | `./node` |
|     new |  +3.00ms |   0.0% → 5.3% |     0ms → 3.0ms |   0 → 3 | `0xffff7afda8b0` | `//anon` |
| removed |  -1.00ms |   1.7% → 0.0% |     1.0ms → 0ms |   1 → 0 | `0x19c4fe0`      | `./node` |

##### `0xe7db58` (`./node`)

| Change |   Delta |      % |          Time | Samples | Callee     | Location |
| -----: | ------: | -----: | ------------: | ------: | ---------- | -------- |
| -66.7% | -2.00ms | 100.0% | 3.0ms → 1.0ms |   3 → 1 | `0xe7d840` | `./node` |

##### `0x1517da4` (`./node`)

| Change |   Delta |      % |          Time | Samples | Callee     | Location |
| -----: | ------: | -----: | ------------: | ------: | ---------- | -------- |
| -66.7% | -2.00ms | 100.0% | 3.0ms → 1.0ms |   3 → 1 | `0xe7db58` | `./node` |

##### `0x13da324` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Callee     | Location |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | -------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0xf67c64` | `./node` |

##### `0x13dc0a4` (`./node`)

|  Change |   Delta |             % |        Time | Samples | Callee      | Location |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `0x13da324` | `./node` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in time spent in their leaf frame.

Common call stack: `0x2ea4fc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x19ff88` ← `0x32d298` ← `0x82030` (`../../lib/aarch64-linux-gnu/libc.so.6`) ← `0xebf5c`

| Change |     Delta |            % |          Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -----: | --------: | -----------: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    new | +970.97ms | 0.0% → 18.7% | 0ms → 971.0ms | 0 → 970 | `0x1cb098` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|    new | +613.61ms | 0.0% → 11.8% | 0ms → 613.6ms | 0 → 613 | `0x1cb07c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|    new | +260.26ms |  0.0% → 5.0% | 0ms → 260.3ms | 0 → 260 | `0x20412c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|    new | +243.24ms |  0.0% → 4.7% | 0ms → 243.2ms | 0 → 243 | `0x204128` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|    new | +216.22ms |  0.0% → 4.2% | 0ms → 216.2ms | 0 → 216 | `0x1cb03c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|    new | +162.16ms |  0.0% → 3.1% | 0ms → 162.2ms | 0 → 162 | `0x486360` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x470288` ← `0x46bf68` ← `0x44014c` ← `0x21c51c` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18f098` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x14a128` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x29d8e4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28f5f0` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1bf59c` ← `0x1c8208` ← `0x29d9f4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28b49c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988` |
|    new | +159.16ms |  0.0% → 3.1% | 0ms → 159.2ms | 0 → 159 | `0x486298` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x470288` ← `0x46bf68` ← `0x44014c` ← `0x21c51c` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18f098` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x14a128` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x29d8e4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28f5f0` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1bf59c` ← `0x1c8208` ← `0x29d9f4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28b49c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988` |
|    new | +146.15ms |  0.0% → 2.8% | 0ms → 146.1ms | 0 → 146 | `0x1cb084` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|    new | +143.14ms |  0.0% → 2.8% | 0ms → 143.1ms | 0 → 143 | `0x1cb094` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|    new | +114.11ms |  0.0% → 2.2% | 0ms → 114.1ms | 0 → 114 | `0x1cb060` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|    new | +108.11ms |  0.0% → 2.1% | 0ms → 108.1ms | 0 → 108 | `0x486268` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x470288` ← `0x46bf68` ← `0x44014c` ← `0x21c51c` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18f098` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x14a128` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x29d8e4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28f5f0` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1bf59c` ← `0x1c8208` ← `0x29d9f4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28b49c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988` |
|    new |  +98.10ms |  0.0% → 1.9% |  0ms → 98.1ms |  0 → 98 | `0x19e124` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x19f2a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|    new |  +98.10ms |  0.0% → 1.9% |  0ms → 98.1ms |  0 → 98 | `0x4861c8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x470288` ← `0x46bf68` ← `0x44014c` ← `0x21c51c` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18f098` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x14a128` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x29d8e4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28f5f0` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1bf59c` ← `0x1c8208` ← `0x29d9f4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28b49c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988` |
|    new |  +93.09ms |  0.0% → 1.8% |  0ms → 93.1ms |  0 → 93 | `0x4866e8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x470288` ← `0x46bf68` ← `0x44014c` ← `0x21c51c` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18f098` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x14a128` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x29d8e4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28f5f0` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1bf59c` ← `0x1c8208` ← `0x29d9f4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28b49c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988` |
|    new |  +72.07ms |  0.0% → 1.4% |  0ms → 72.1ms |  0 → 72 | `0x1cb09c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1a55ac` ← `0x19f1b4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|    new |  +68.07ms |  0.0% → 1.3% |  0ms → 68.1ms |  0 → 68 | `0x148ca88` (`[kernel.kallsyms]`) ← `0x38a930` ← `0x38fdbc` ← `0x3176cc` ← `0x318498` ← `0x14cfba8` ← `0x14d01d8` ← `0x368f0` ← `0x14bc534` ← `0x14bceb0` ← `0x15a0` ← `0x48c40c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x46d1f0` ← `0x468648` ← `0x43fbc0` ← `0x15ce58` ← `0x1b7dbc`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|    new |  +61.06ms |  0.0% → 1.2% |  0ms → 61.1ms |  0 → 61 | `0x48c148` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x46bf68` ← `0x44014c` ← `0x21c51c` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18f098` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x14a128` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x29d8e4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28f5f0` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1bf59c` ← `0x1c8208` ← `0x29d9f4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28b49c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`              |
|    new |  +53.05ms |  0.0% → 1.0% |  0ms → 53.1ms |  0 → 53 | `0x19dfec` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x19f2a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18fc9c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|    new |  +52.05ms |  0.0% → 1.0% |  0ms → 52.1ms |  0 → 52 | `0x4861c0` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x470288` ← `0x46bf68` ← `0x44014c` ← `0x21c51c` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18f098` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x14a128` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x29d8e4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28f5f0` ← `0x1bf59c` ← `0x1c8208` ← `0x1879a0` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x188358` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1bf59c` ← `0x1c8208` ← `0x29d9f4` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x28b49c` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x18dac8` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1be170` ← `0x1bee40` ← `0x1c803c` ← `0x1af968` ← `0x1bf59c` ← `0x1c8208` ← `0x1b7d4c` ← `0x1a0988` |
|    new |  +43.04ms |  0.0% → 0.8% |  0ms → 43.0ms |  0 → 43 | `0x148ca88` (`[kernel.kallsyms]`) ← `0x38a930` ← `0x38fdbc` ← `0x3176cc` ← `0x318498` ← `0x14cfba8` ← `0x14d01d8` ← `0x368f0` ← `0x14bc534` ← `0x14bceb0` ← `0x15a0` ← `0x46dc48` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.7`) ← `0x46d1f0` ← `0x468648` ← `0x43fbc0` ← `0x15ce58` ← `0x1b7dbc`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

### Improvements

Call stacks with the largest decrease in time spent in their leaf frame.

Common call stack: `0x2e9c7c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x19f7a8` ← `0x32ca04` ← `0x82030` (`../../lib/aarch64-linux-gnu/libc.so.6`) ← `0xebf5c`

|  Change |     Delta |            % |          Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------: | --------: | -----------: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -983.98ms | 19.3% → 0.0% | 984.0ms → 0ms | 983 → 0 | `0x1ca8b8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed | -606.61ms | 11.9% → 0.0% | 606.6ms → 0ms | 606 → 0 | `0x1ca89c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed | -249.25ms |  4.9% → 0.0% | 249.2ms → 0ms | 249 → 0 | `0x20394c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed | -248.25ms |  4.9% → 0.0% | 248.2ms → 0ms | 248 → 0 | `0x203948` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed | -231.23ms |  4.5% → 0.0% | 231.2ms → 0ms | 231 → 0 | `0x1ca85c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed | -164.16ms |  3.2% → 0.0% | 164.2ms → 0ms | 164 → 0 | `0x486020` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ff48` ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8` |
| removed | -154.15ms |  3.0% → 0.0% | 154.2ms → 0ms | 154 → 0 | `0x1ca8b4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed | -141.14ms |  2.8% → 0.0% | 141.1ms → 0ms | 141 → 0 | `0x485f58` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ff48` ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8` |
| removed | -136.14ms |  2.7% → 0.0% | 136.1ms → 0ms | 136 → 0 | `0x1ca8a4` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed | -130.13ms |  2.5% → 0.0% | 130.1ms → 0ms | 130 → 0 | `0x1ca880` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |  -98.10ms |  1.9% → 0.0% |  98.1ms → 0ms |  98 → 0 | `0x4863a8` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ff48` ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8` |
| removed |  -98.10ms |  1.9% → 0.0% |  98.1ms → 0ms |  98 → 0 | `0x485e88` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ff48` ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8` |
| removed |  -96.10ms |  1.9% → 0.0% |  96.1ms → 0ms |  96 → 0 | `0x19d944` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x19eac0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed |  -88.09ms |  1.7% → 0.0% |  88.1ms → 0ms |  88 → 0 | `0x485f28` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ff48` ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8` |
| removed |  -79.08ms |  1.5% → 0.0% |  79.1ms → 0ms |  79 → 0 | `0x1ca8bc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1a4dcc` ← `0x19e9d4` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |  -72.07ms |  1.4% → 0.0% |  72.1ms → 0ms |  72 → 0 | `0x48be08` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`              |
| removed |  -57.06ms |  1.1% → 0.0% |  57.1ms → 0ms |  57 → 0 | `0x485e80` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ff48` ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8` |
| removed |  -48.05ms |  0.9% → 0.0% |  48.0ms → 0ms |  48 → 0 | `0x485f3c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ff48` ← `0x46bc28` ← `0x43fe0c` ← `0x21bd3c` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18e8b8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x149968` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x29d064` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ed70` ← `0x1bedbc` ← `0x1c7a28` ← `0x1871c0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x187b78` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bedbc` ← `0x1c7a28` ← `0x29d174` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x28ac1c` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8` |
| removed |  -46.05ms |  0.9% → 0.0% |  46.0ms → 0ms |  46 → 0 | `0x19d80c` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x19eac0` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18f4bc` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x18d2e8` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bd990` ← `0x1be660` ← `0x1c785c` ← `0x1af188` ← `0x1bedbc` ← `0x1c7a28` ← `0x1b756c` ← `0x1a01a8`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed |  -39.04ms |  0.8% → 0.0% |  39.0ms → 0ms |  39 → 0 | `0x148ca88` (`[kernel.kallsyms]`) ← `0x38a930` ← `0x38fdbc` ← `0x3176cc` ← `0x318498` ← `0x14cfba8` ← `0x14d01d8` ← `0x368f0` ← `0x14bc534` ← `0x14bceb0` ← `0x15a0` ← `0x48c0cc` (`/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`) ← `0x46ceb0` ← `0x468308` ← `0x43f880` ← `0x15c678` ← `0x1b75dc`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
