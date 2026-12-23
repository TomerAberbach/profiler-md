# Instruction profile diff

Recorded 39,557,650 → 40,483,273 instructions (+925,623 instructions, +2.3%).

| Category | Change |    Delta |     % |            Instructions |
| -------- | -----: | -------: | ----: | ----------------------: |
| Ours     |  +2.3% | +910,282 | 98.8% | 39,096,811 → 40,007,093 |
| Native   |  +3.3% |  +15,341 |  1.2% |       460,839 → 476,180 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

`—` stands for an unrecorded number of calls or a recursive call's cost, which may be overcounted.

## Hottest functions

### Self instructions

#### Regressions

Functions with the largest increase in instructions recorded within the function body, excluding callees. Categories account for at least 1.0% of self instructions on the base or the current side.

| Change |      Delta |             % |            Instructions |             Calls |                    Mean | Function                        | Location                                  |
| -----: | ---------: | ------------: | ----------------------: | ----------------: | ----------------------: | ------------------------------- | ----------------------------------------- |
| +12.3% | +1,022,933 | 21.0% → 23.1% |   8,326,805 → 9,349,738 | 122,230 → 122,236 |         68.124 → 76.489 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h` |
|    new |   +613,032 |   0.0% → 1.5% |             0 → 613,032 |           0 → 112 |             0 → 5,473.5 | `ZSTD_recordFingerprint_43`     | `./lib/compress/zstd_preSplit.c`          |
| +20.4% |    +15,587 |          0.2% |         76,590 → 92,177 |          63 → 182 |     1,215.714 → 506.467 | `__GI_memset`                   | `sysdeps/aarch64/memset.S`                |
|  +1.1% |     +1,039 |          0.2% |         98,005 → 99,044 |         324 → 330 |       302.485 → 300.133 | `HUF_buildCTable_wksp`          | `./lib/compress/huf_compress.c`           |
|    new |       +536 |  0.0% → <0.1% |                 0 → 536 |             0 → 7 |              0 → 76.571 | `ZSTD_splitBlock`               | `./lib/compress/zstd_preSplit.c`          |
|    ~0% |       +396 | 30.6% → 29.9% | 12,117,184 → 12,117,580 | 122,397 → 122,401 |                  98.999 | `ZSTD_encodeSequences`          | `./lib/common/bitstream.h`                |
|  +0.1% |       +141 |          0.6% |       224,938 → 225,079 |     1,052 → 1,060 |       213.819 → 212.339 | `FSE_buildCTable_wksp`          | `./lib/compress/fse_compress.c`           |
|  +0.6% |       +141 |          0.1% |         24,175 → 24,316 |         737 → 745 |         32.802 → 32.639 | `FSE_writeNCount_generic`       | `./lib/compress/fse_compress.c`           |
|    new |        +76 |  0.0% → <0.1% |                  0 → 76 |             0 → 1 |                  0 → 76 | `ZSTD_checkCParams`             | `./lib/compress/zstd_compress.c`          |
|  +0.4% |        +70 |         <0.1% |         16,343 → 16,413 |                64 |       255.359 → 256.453 | `FSE_normalizeCount`            | `./lib/compress/fse_compress.c`           |
|    ~0% |        +48 |   3.1% → 3.0% |   1,224,426 → 1,224,474 |                 8 | 153,053.25 → 153,059.25 | `ZSTD_seqToCodes`               | `./lib/compress/zstd_compress.c`          |
|    new |        +35 |  0.0% → <0.1% |                  0 → 35 |             0 → 1 |                  0 → 35 | `0x0000000000008840`            | `./programs/zstd`                         |
|  +0.2% |        +28 |         <0.1% |         12,356 → 12,384 |                 3 |       4,118.667 → 4,128 | `_dl_relocate_object`           | `sysdeps/generic/ldsodefs.h`              |
|  +6.0% |        +22 |         <0.1% |               366 → 388 |           33 → 32 |         11.091 → 12.125 | `ZSTD_cParam_getBounds`         | `./lib/compress/zstd_compress.c`          |
|  +1.3% |        +21 |         <0.1% |           1,557 → 1,578 |                31 |         50.226 → 50.903 | `ZSTDMT_compressStream_generic` | `./lib/compress/zstdmt_compress.c`        |
| +13.3% |        +17 |         <0.1% |               128 → 145 |                 7 |         18.286 → 20.714 | `ZSTDMT_compressionJob`         | `./lib/compress/zstdmt_compress.c`        |
|  +0.6% |        +14 |         <0.1% |           2,523 → 2,537 |                21 |        120.143 → 120.81 | `_dl_relocate_object`           | `elf/elf/do-rel.h`                        |
|  +6.1% |        +13 |         <0.1% |               214 → 227 |                 1 |               214 → 227 | `strcspn`                       | `string/string/strcspn.c`                 |
|    new |        +10 |  0.0% → <0.1% |                  0 → 10 |             0 → 1 |                  0 → 10 | `0x0000000000008800`            | `./programs/zstd`                         |
|  +0.6% |         +8 |         <0.1% |           1,257 → 1,265 |                16 |         78.563 → 79.063 | `ZSTD_buildSeqStore`            | `./lib/compress/zstd_compress.c`          |

##### Ours

| Change |      Delta |             % |            Instructions |             Calls |                    Mean | Function                        | Location                                  |
| -----: | ---------: | ------------: | ----------------------: | ----------------: | ----------------------: | ------------------------------- | ----------------------------------------- |
| +12.3% | +1,022,933 | 21.0% → 23.1% |   8,326,805 → 9,349,738 | 122,230 → 122,236 |         68.124 → 76.489 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h` |
|    new |   +613,032 |   0.0% → 1.5% |             0 → 613,032 |           0 → 112 |             0 → 5,473.5 | `ZSTD_recordFingerprint_43`     | `./lib/compress/zstd_preSplit.c`          |
|  +1.1% |     +1,039 |          0.2% |         98,005 → 99,044 |         324 → 330 |       302.485 → 300.133 | `HUF_buildCTable_wksp`          | `./lib/compress/huf_compress.c`           |
|    new |       +536 |  0.0% → <0.1% |                 0 → 536 |             0 → 7 |              0 → 76.571 | `ZSTD_splitBlock`               | `./lib/compress/zstd_preSplit.c`          |
|    ~0% |       +396 | 30.6% → 29.9% | 12,117,184 → 12,117,580 | 122,397 → 122,401 |                  98.999 | `ZSTD_encodeSequences`          | `./lib/common/bitstream.h`                |
|  +0.1% |       +141 |          0.6% |       224,938 → 225,079 |     1,052 → 1,060 |       213.819 → 212.339 | `FSE_buildCTable_wksp`          | `./lib/compress/fse_compress.c`           |
|  +0.6% |       +141 |          0.1% |         24,175 → 24,316 |         737 → 745 |         32.802 → 32.639 | `FSE_writeNCount_generic`       | `./lib/compress/fse_compress.c`           |
|    new |        +76 |  0.0% → <0.1% |                  0 → 76 |             0 → 1 |                  0 → 76 | `ZSTD_checkCParams`             | `./lib/compress/zstd_compress.c`          |
|  +0.4% |        +70 |         <0.1% |         16,343 → 16,413 |                64 |       255.359 → 256.453 | `FSE_normalizeCount`            | `./lib/compress/fse_compress.c`           |
|    ~0% |        +48 |   3.1% → 3.0% |   1,224,426 → 1,224,474 |                 8 | 153,053.25 → 153,059.25 | `ZSTD_seqToCodes`               | `./lib/compress/zstd_compress.c`          |
|    new |        +35 |  0.0% → <0.1% |                  0 → 35 |             0 → 1 |                  0 → 35 | `0x0000000000008840`            | `./programs/zstd`                         |
|  +6.0% |        +22 |         <0.1% |               366 → 388 |           33 → 32 |         11.091 → 12.125 | `ZSTD_cParam_getBounds`         | `./lib/compress/zstd_compress.c`          |
|  +1.3% |        +21 |         <0.1% |           1,557 → 1,578 |                31 |         50.226 → 50.903 | `ZSTDMT_compressStream_generic` | `./lib/compress/zstdmt_compress.c`        |
| +13.3% |        +17 |         <0.1% |               128 → 145 |                 7 |         18.286 → 20.714 | `ZSTDMT_compressionJob`         | `./lib/compress/zstdmt_compress.c`        |
|    new |        +10 |  0.0% → <0.1% |                  0 → 10 |             0 → 1 |                  0 → 10 | `0x0000000000008800`            | `./programs/zstd`                         |
|  +0.6% |         +8 |         <0.1% |           1,257 → 1,265 |                16 |         78.563 → 79.063 | `ZSTD_buildSeqStore`            | `./lib/compress/zstd_compress.c`          |
|  +1.7% |         +8 |         <0.1% |               464 → 472 |                24 |         19.333 → 19.667 | `ZSTD_compressBlock_internal`   | `./lib/compress/zstd_compress.c`          |
|    new |         +7 |  0.0% → <0.1% |                   0 → 7 |             0 → 1 |                   0 → 7 | `0x00000000000087d0`            | `./programs/zstd`                         |
|    new |         +5 |  0.0% → <0.1% |                   0 → 5 |             0 → 1 |                   0 → 5 | `0x0000000000008874`            | `./programs/zstd`                         |
|  +1.3% |         +5 |         <0.1% |               389 → 394 |                14 |         27.786 → 28.143 | `main`                          | `./programs/zstdcli.c`                    |

##### Native

| Change |   Delta |            % |    Instructions |    Calls |                Mean | Function              | Location                     |
| -----: | ------: | -----------: | --------------: | -------: | ------------------: | --------------------- | ---------------------------- |
| +20.4% | +15,587 |         0.2% | 76,590 → 92,177 | 63 → 182 | 1,215.714 → 506.467 | `__GI_memset`         | `sysdeps/aarch64/memset.S`   |
|  +0.2% |     +28 |        <0.1% | 12,356 → 12,384 |        3 |   4,118.667 → 4,128 | `_dl_relocate_object` | `sysdeps/generic/ldsodefs.h` |
|  +0.6% |     +14 |        <0.1% |   2,523 → 2,537 |       21 |    120.143 → 120.81 | `_dl_relocate_object` | `elf/elf/do-rel.h`           |
|  +6.1% |     +13 |        <0.1% |       214 → 227 |        1 |           214 → 227 | `strcspn`             | `string/string/strcspn.c`    |
|    new |      +6 | 0.0% → <0.1% |           0 → 6 |    0 → 1 |               0 → 6 | `0x000000000010c580`  | `<unknown>`                  |
|  +0.2% |      +5 |        <0.1% |   2,391 → 2,396 |       42 |     56.929 → 57.048 | `calloc`              | `malloc/malloc/malloc.c`     |

#### Improvements

Functions with the largest decrease in instructions recorded within the function body, excluding callees. Categories account for at least 1.0% of self instructions on the base or the current side.

|  Change |    Delta |             % |            Instructions |             Calls |                     Mean | Function                                          | Location                                  |
| ------: | -------: | ------------: | ----------------------: | ----------------: | -----------------------: | ------------------------------------------------- | ----------------------------------------- |
|   -6.2% | -721,751 | 29.6% → 27.2% | 11,716,441 → 10,994,690 | 460,678 → 366,532 |          25.433 → 29.997 | `ZSTD_compressBlock_doubleFast`                   | `./lib/compress/zstd_double_fast.c`       |
|   -0.7% |   -3,124 |          1.1% |       428,664 → 425,540 |           67 → 66 |     6,397.97 → 6,447.576 | `HUF_compress1X_usingCTable_internal.constprop.0` | `./lib/compress/huf_compress.c`           |
|   -0.1% |   -1,982 |   5.0% → 4.8% |   1,959,721 → 1,957,739 |                32 |  61,241.281 → 61,179.344 | `HIST_count_parallel_wksp`                        | `./lib/compress/hist.c`                   |
|   -8.4% |     -820 |         <0.1% |           9,792 → 8,972 |           57 → 55 |        171.789 → 163.127 | `HUF_simpleQuickSort`                             | `./lib/compress/huf_compress.c`           |
|     ~0% |     -279 |   3.5% → 3.4% |   1,370,282 → 1,370,003 |                 8 | 171,285.25 → 171,250.375 | `ZSTD_seqToCodes`                                 | `./lib/compress/zstd_compress_internal.h` |
|  -23.8% |     -146 |         <0.1% |               613 → 467 |           16 → 14 |          38.313 → 33.357 | `ZSTD_compress_frameChunk`                        | `./lib/compress/zstd_compress.c`          |
|  -33.0% |     -125 |         <0.1% |               379 → 254 |                11 |          34.455 → 23.091 | `strcmp (libc.so.6)`                              | `sysdeps/aarch64/strcmp.S`                |
|  -50.0% |      -86 |         <0.1% |                172 → 86 |             2 → 1 |                       86 | `getenv`                                          | `stdlib/stdlib/getenv.c`                  |
|  -62.2% |      -79 |         <0.1% |                127 → 48 |                 1 |                 127 → 48 | `ZSTD_compressBegin_advanced_internal`            | `./lib/compress/zstd_compress.c`          |
|     ~0% |      -64 |          0.5% |       183,023 → 182,959 |                38 |    4,816.395 → 4,814.711 | `__GI_memcpy`                                     | `sysdeps/aarch64/memcpy.S`                |
| removed |      -35 |  <0.1% → 0.0% |                  35 → 0 |             1 → 0 |                   35 → 0 | `0x0000000000008740`                              | `./programs/zstd`                         |
|  -50.0% |      -20 |         <0.1% |                 40 → 20 |             2 → 1 |                       20 | `__GI_strlen`                                     | `sysdeps/aarch64/strlen.S`                |
|  -10.1% |      -13 |         <0.1% |               129 → 116 |                 2 |                64.5 → 58 | `UTIL_allocateFileNamesTable`                     | `./programs/util.c`                       |
|   -0.1% |      -11 |         <0.1% |           8,444 → 8,433 |               384 |           21.99 → 21.961 | `__pthread_mutex_unlock_usercnt`                  | `nptl/nptl/pthread_mutex_unlock.c`        |
| removed |      -10 |  <0.1% → 0.0% |                  10 → 0 |             1 → 0 |                   10 → 0 | `0x0000000000008700`                              | `./programs/zstd`                         |
|   -2.6% |       -9 |         <0.1% |               351 → 342 |                 9 |                  39 → 38 | `ZSTD_compressBlock_doubleFast`                   | `./lib/common/mem.h`                      |
|   -1.8% |       -9 |         <0.1% |               500 → 491 |                26 |          19.231 → 18.885 | `exeNameMatch`                                    | `./programs/zstdcli.c`                    |
| removed |       -7 |  <0.1% → 0.0% |                   7 → 0 |             1 → 0 |                    7 → 0 | `0x00000000000086d0`                              | `./programs/zstd`                         |
| removed |       -6 |  <0.1% → 0.0% |                   6 → 0 |             1 → 0 |                    6 → 0 | `0x000000000010c4e8`                              | `<unknown>`                               |
| removed |       -5 |  <0.1% → 0.0% |                   5 → 0 |             1 → 0 |                    5 → 0 | `0x0000000000008774`                              | `./programs/zstd`                         |

##### Ours

|  Change |    Delta |             % |            Instructions |             Calls |                     Mean | Function                                          | Location                                  |
| ------: | -------: | ------------: | ----------------------: | ----------------: | -----------------------: | ------------------------------------------------- | ----------------------------------------- |
|   -6.2% | -721,751 | 29.6% → 27.2% | 11,716,441 → 10,994,690 | 460,678 → 366,532 |          25.433 → 29.997 | `ZSTD_compressBlock_doubleFast`                   | `./lib/compress/zstd_double_fast.c`       |
|   -0.7% |   -3,124 |          1.1% |       428,664 → 425,540 |           67 → 66 |     6,397.97 → 6,447.576 | `HUF_compress1X_usingCTable_internal.constprop.0` | `./lib/compress/huf_compress.c`           |
|   -0.1% |   -1,982 |   5.0% → 4.8% |   1,959,721 → 1,957,739 |                32 |  61,241.281 → 61,179.344 | `HIST_count_parallel_wksp`                        | `./lib/compress/hist.c`                   |
|   -8.4% |     -820 |         <0.1% |           9,792 → 8,972 |           57 → 55 |        171.789 → 163.127 | `HUF_simpleQuickSort`                             | `./lib/compress/huf_compress.c`           |
|     ~0% |     -279 |   3.5% → 3.4% |   1,370,282 → 1,370,003 |                 8 | 171,285.25 → 171,250.375 | `ZSTD_seqToCodes`                                 | `./lib/compress/zstd_compress_internal.h` |
|  -23.8% |     -146 |         <0.1% |               613 → 467 |           16 → 14 |          38.313 → 33.357 | `ZSTD_compress_frameChunk`                        | `./lib/compress/zstd_compress.c`          |
|  -62.2% |      -79 |         <0.1% |                127 → 48 |                 1 |                 127 → 48 | `ZSTD_compressBegin_advanced_internal`            | `./lib/compress/zstd_compress.c`          |
| removed |      -35 |  <0.1% → 0.0% |                  35 → 0 |             1 → 0 |                   35 → 0 | `0x0000000000008740`                              | `./programs/zstd`                         |
|  -10.1% |      -13 |         <0.1% |               129 → 116 |                 2 |                64.5 → 58 | `UTIL_allocateFileNamesTable`                     | `./programs/util.c`                       |
| removed |      -10 |  <0.1% → 0.0% |                  10 → 0 |             1 → 0 |                   10 → 0 | `0x0000000000008700`                              | `./programs/zstd`                         |
|   -2.6% |       -9 |         <0.1% |               351 → 342 |                 9 |                  39 → 38 | `ZSTD_compressBlock_doubleFast`                   | `./lib/common/mem.h`                      |
|   -1.8% |       -9 |         <0.1% |               500 → 491 |                26 |          19.231 → 18.885 | `exeNameMatch`                                    | `./programs/zstdcli.c`                    |
| removed |       -7 |  <0.1% → 0.0% |                   7 → 0 |             1 → 0 |                    7 → 0 | `0x00000000000086d0`                              | `./programs/zstd`                         |
| removed |       -5 |  <0.1% → 0.0% |                   5 → 0 |             1 → 0 |                    5 → 0 | `0x0000000000008774`                              | `./programs/zstd`                         |
|   -2.4% |       -2 |         <0.1% |                 83 → 81 |                 2 |              41.5 → 40.5 | `ZSTDMT_createCCtx_advanced`                      | `./lib/compress/zstdmt_compress.c`        |
|   -4.4% |       -2 |         <0.1% |                 45 → 43 |                 2 |              22.5 → 21.5 | `ZSTD_compressBegin_internal`                     | `./lib/compress/zstd_compress.c`          |
| removed |       -1 |  <0.1% → 0.0% |                   1 → 0 |             1 → 0 |                    1 → 0 | `0x0000000000008790`                              | `./programs/zstd`                         |
|   -0.6% |       -1 |         <0.1% |               167 → 166 |                 2 |                83.5 → 83 | `FIO_determineHasStdinInput`                      | `./programs/fileio.c`                     |
|   -1.8% |       -1 |         <0.1% |                 56 → 55 |                 1 |                  56 → 55 | `ZSTDMT_createJobsTable`                          | `./lib/compress/zstdmt_compress.c`        |
|   -0.6% |       -1 |         <0.1% |               176 → 175 |                 5 |                35.2 → 35 | `ZSTD_CCtx_init_compressStream2`                  | `./lib/compress/zstd_compress.c`          |

##### Native

|  Change | Delta |            % |      Instructions | Calls |                  Mean | Function                         | Location                           |
| ------: | ----: | -----------: | ----------------: | ----: | --------------------: | -------------------------------- | ---------------------------------- |
|  -33.0% |  -125 |        <0.1% |         379 → 254 |    11 |       34.455 → 23.091 | `strcmp (libc.so.6)`             | `sysdeps/aarch64/strcmp.S`         |
|  -50.0% |   -86 |        <0.1% |          172 → 86 | 2 → 1 |                    86 | `getenv`                         | `stdlib/stdlib/getenv.c`           |
|     ~0% |   -64 |         0.5% | 183,023 → 182,959 |    38 | 4,816.395 → 4,814.711 | `__GI_memcpy`                    | `sysdeps/aarch64/memcpy.S`         |
|  -50.0% |   -20 |        <0.1% |           40 → 20 | 2 → 1 |                    20 | `__GI_strlen`                    | `sysdeps/aarch64/strlen.S`         |
|   -0.1% |   -11 |        <0.1% |     8,444 → 8,433 |   384 |        21.99 → 21.961 | `__pthread_mutex_unlock_usercnt` | `nptl/nptl/pthread_mutex_unlock.c` |
| removed |    -6 | <0.1% → 0.0% |             6 → 0 | 1 → 0 |                 6 → 0 | `0x000000000010c4e8`             | `<unknown>`                        |

#### Lines

Lines with the largest change in contribution to each function's self instructions.

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_compress_internal.h`)

|  Change |    Delta |           % | Instructions | Location                                      |
| ------: | -------: | ----------: | -----------: | --------------------------------------------- |
|     new | +619,974 | 0.0% → 6.6% |  0 → 619,974 | `./lib/compress/zstd_compress_internal.h:642` |
|     new | +431,524 | 0.0% → 4.6% |  0 → 431,524 | `./lib/common/mem.h:184`                      |
| removed | -395,972 | 4.8% → 0.0% |  395,972 → 0 | `./lib/compress/zstd_double_fast.c:209`       |
|     new | +395,900 | 0.0% → 4.2% |  0 → 395,900 | `./lib/compress/zstd_double_fast.c:220`       |
|     new | +373,327 | 0.0% → 4.0% |  0 → 373,327 | `./lib/compress/zstd_double_fast.c:271`       |

##### `ZSTD_recordFingerprint_43` (`./lib/compress/zstd_preSplit.c`)

| Change |    Delta |            % | Instructions | Location                             |
| -----: | -------: | -----------: | -----------: | ------------------------------------ |
|    new | +152,208 | 0.0% → 24.8% |  0 → 152,208 | `./lib/compress/zstd_preSplit.c:72`  |
|    new | +107,520 | 0.0% → 17.5% |  0 → 107,520 | `./lib/compress/zstd_preSplit.c:102` |
|    new | +107,520 | 0.0% → 17.5% |  0 → 107,520 | `./lib/compress/zstd_preSplit.c:128` |
|    new |  +80,955 | 0.0% → 13.2% |   0 → 80,955 | `./lib/compress/zstd_preSplit.c:100` |
|    new |  +80,640 | 0.0% → 13.2% |   0 → 80,640 | `./lib/compress/zstd_preSplit.c:127` |

##### `__GI_memset` (`sysdeps/aarch64/memset.S`)

| Change |  Delta |             % |    Instructions | Location                       |
| -----: | -----: | ------------: | --------------: | ------------------------------ |
| +17.1% | +2,570 | 19.6% → 19.1% | 15,041 → 17,611 | `sysdeps/aarch64/memset.S:131` |
| +17.1% | +2,570 | 19.6% → 19.1% | 15,041 → 17,611 | `sysdeps/aarch64/memset.S:132` |
| +17.1% | +2,570 | 19.6% → 19.1% | 15,041 → 17,611 | `sysdeps/aarch64/memset.S:133` |
| +17.1% | +2,570 | 19.6% → 19.1% | 15,041 → 17,611 | `sysdeps/aarch64/memset.S:134` |
| +17.1% | +2,570 | 19.6% → 19.1% | 15,041 → 17,611 | `sysdeps/aarch64/memset.S:135` |

##### `HUF_buildCTable_wksp` (`./lib/compress/huf_compress.c`)

|  Change |  Delta |           % | Instructions | Location                            |
| ------: | -----: | ----------: | -----------: | ----------------------------------- |
|     new | +1,043 | 0.0% → 1.1% |    0 → 1,043 | `./lib/common/bits.h:85`            |
| removed | -1,039 | 1.1% → 0.0% |    1,039 → 0 | `./lib/common/bits.h:84`            |
| +101.7% |   +243 | 0.2% → 0.5% |    239 → 482 | `./lib/compress/huf_compress.c:691` |
|  +98.5% |   +194 | 0.2% → 0.4% |    197 → 391 | `./lib/compress/huf_compress.c:696` |
|  +67.9% |    +74 | 0.1% → 0.2% |    109 → 183 | `./lib/compress/huf_compress.c:655` |

##### `ZSTD_splitBlock` (`./lib/compress/zstd_preSplit.c`)

| Change | Delta |            % | Instructions | Location                                       |
| -----: | ----: | -----------: | -----------: | ---------------------------------------------- |
|    new |   +91 | 0.0% → 17.0% |       0 → 91 | `./lib/compress/zstd_preSplit.c:53`            |
|    new |   +49 |  0.0% → 9.1% |       0 → 49 | `./lib/compress/zstd_compress.c:4646`          |
|    new |   +49 |  0.0% → 9.1% |       0 → 49 | `./lib/compress/zstd_preSplit.c:231`           |
|    new |   +46 |  0.0% → 8.6% |       0 → 46 | `./lib/compress/zstd_compress_internal.h:1315` |
|    new |   +42 |  0.0% → 7.8% |       0 → 42 | `./lib/compress/zstd_compress.c:4627`          |

##### `ZSTD_encodeSequences` (`./lib/common/bitstream.h`)

|  Change |    Delta |           % |          Instructions | Location                             |
| ------: | -------: | ----------: | --------------------: | ------------------------------------ |
|     new | +122,442 | 0.0% → 1.0% |           0 → 122,442 | `./lib/common/mem.h:189`             |
| removed | -122,438 | 1.0% → 0.0% |           122,438 → 0 | `./lib/common/mem.h:190`             |
|     ~0% |      +72 |       18.2% | 2,203,122 → 2,203,194 | `./lib/common/bitstream.h:172 → 173` |
|     ~0% |      +52 |       13.1% | 1,591,057 → 1,591,109 | `./lib/common/fse.h:469 → 460`       |
|     ~0% |      +44 |       11.1% | 1,346,327 → 1,346,371 | `./lib/common/bitstream.h:185 → 186` |

##### `FSE_buildCTable_wksp` (`./lib/compress/fse_compress.c`)

|  Change | Delta |           % |    Instructions | Location                            |
| ------: | ----: | ----------: | --------------: | ----------------------------------- |
|     new |  +695 | 0.0% → 0.3% |         0 → 695 | `./lib/common/bits.h:85`            |
| removed |  -691 | 0.3% → 0.0% |         691 → 0 | `./lib/common/bits.h:84`            |
|   +0.1% |   +23 |       14.3% | 32,108 → 32,131 | `./lib/compress/fse_compress.c:160` |
|   +0.7% |   +20 |        1.4% |   3,047 → 3,067 | `./lib/compress/fse_compress.c:157` |
|   +0.5% |   +16 |        1.4% |   3,052 → 3,068 | `./lib/compress/fse_compress.c:103` |

##### `FSE_writeNCount_generic` (`./lib/compress/fse_compress.c`)

| Change | Delta |           % |  Instructions | Location                            |
| -----: | ----: | ----------: | ------------: | ----------------------------------- |
|  +7.2% |   +24 | 1.4% → 1.5% |     334 → 358 | `./lib/compress/fse_compress.c:263` |
|  +6.5% |   +15 |        1.0% |     230 → 245 | `./lib/compress/fse_compress.c:275` |
|  +0.7% |   +10 | 5.5% → 5.6% | 1,340 → 1,350 | `./lib/compress/fse_compress.c:261` |
|  +7.5% |    +9 |        0.5% |     120 → 129 | `./lib/compress/fse_compress.c:265` |
|  +7.5% |    +9 |        0.5% |     120 → 129 | `./lib/compress/fse_compress.c:280` |

##### `ZSTD_checkCParams` (`./lib/compress/zstd_compress.c`)

| Change | Delta |            % | Instructions | Location                                      |
| -----: | ----: | -----------: | -----------: | --------------------------------------------- |
|    new |   +21 | 0.0% → 27.6% |       0 → 21 | `./lib/compress/zstd_compress_internal.h:623` |
|    new |   +14 | 0.0% → 18.4% |       0 → 14 | `./lib/compress/zstd_compress_internal.h:620` |
|    new |   +14 | 0.0% → 18.4% |       0 → 14 | `./lib/compress/zstd_compress_internal.h:621` |
|    new |   +14 | 0.0% → 18.4% |       0 → 14 | `./lib/compress/zstd_compress_internal.h:622` |
|    new |    +3 |  0.0% → 3.9% |        0 → 3 | `./lib/compress/zstd_compress.c:1389`         |

##### `FSE_normalizeCount` (`./lib/compress/fse_compress.c`)

|  Change | Delta |           % |  Instructions | Location                            |
| ------: | ----: | ----------: | ------------: | ----------------------------------- |
| removed |   -64 | 0.4% → 0.0% |        64 → 0 | `./lib/common/bits.h:84`            |
|     new |   +64 | 0.0% → 0.4% |        0 → 64 | `./lib/common/bits.h:85`            |
|   +0.6% |   +24 |       25.4% | 4,146 → 4,170 | `./lib/compress/fse_compress.c:487` |
|   +0.6% |   +12 |       12.9% | 2,105 → 2,117 | `./lib/compress/fse_compress.c:486` |
|   +0.6% |   +12 |       12.7% | 2,073 → 2,085 | `./lib/compress/fse_compress.c:488` |

##### `ZSTD_seqToCodes` (`./lib/compress/zstd_compress.c`)

|  Change |    Delta |            % |      Instructions | Location                                            |
| ------: | -------: | -----------: | ----------------: | --------------------------------------------------- |
|     new | +122,409 | 0.0% → 10.0% |       0 → 122,409 | `./lib/common/bits.h:85`                            |
| removed | -122,405 | 10.0% → 0.0% |       122,405 → 0 | `./lib/common/bits.h:84`                            |
|     ~0% |      +16 |        20.0% | 244,844 → 244,860 | `./lib/compress/zstd_compress_internal.h:528 → 595` |
|     ~0% |      +12 |        30.0% | 367,511 → 367,523 | `./lib/compress/zstd_compress.c:2691 → 2703`        |
|     ~0% |       +8 |        20.0% | 244,810 → 244,818 | `./lib/compress/zstd_compress.c:2692 → 2704`        |

##### `0x0000000000008840` (`./programs/zstd`)

| Change | Delta |            % | Instructions | Location                    |
| -----: | ----: | -----------: | -----------: | --------------------------- |
|    new |    +5 | 0.0% → 14.3% |        0 → 5 | `elf/elf/dl-call_fini.c:49` |
|    new |    +4 | 0.0% → 11.4% |        0 → 4 | `elf/elf/dl-call_fini.c:42` |
|    new |    +2 |  0.0% → 5.7% |        0 → 2 | `elf/elf/dl-call_fini.c:50` |
|    new |    +1 |  0.0% → 2.9% |        0 → 1 | `elf/elf/dl-call_fini.c:47` |
|    new |    +1 |  0.0% → 2.9% |        0 → 1 | `elf/elf/dl-call_fini.c:48` |

##### `_dl_relocate_object` (`sysdeps/generic/ldsodefs.h`)

| Change | Delta |     % |  Instructions | Location                           |
| -----: | ----: | ----: | ------------: | ---------------------------------- |
|  +0.2% |   +16 | 55.1% | 6,812 → 6,828 | `sysdeps/aarch64/dl-machine.h:301` |
|  +0.2% |   +12 | 41.4% | 5,115 → 5,127 | `elf/elf/do-rel.h:123`             |

##### `ZSTD_cParam_getBounds` (`./lib/compress/zstd_compress.c`)

| Change | Delta |             % | Instructions | Location                                   |
| -----: | ----: | ------------: | -----------: | ------------------------------------------ |
|  +8.8% |   +22 | 68.0% → 69.8% |    249 → 271 | `./lib/compress/zstd_compress.c:430 → 423` |

##### `ZSTDMT_compressStream_generic` (`./lib/compress/zstdmt_compress.c`)

|  Change | Delta |           % | Instructions | Location                                       |
| ------: | ----: | ----------: | -----------: | ---------------------------------------------- |
|  -33.3% |   -18 | 3.5% → 2.3% |      54 → 36 | `./lib/compress/zstd_compress.c:6189 → 6317`   |
|  +50.0% |   +18 | 2.3% → 3.4% |      36 → 54 | `./lib/compress/zstd_compress.c:6411 → 6544`   |
|     new |   +17 | 0.0% → 1.1% |       0 → 17 | `./lib/compress/zstdmt_compress.c:1587`        |
| +157.1% |   +11 | 0.4% → 1.1% |       7 → 18 | `./lib/compress/zstd_compress.c:6371 → 6504`   |
|  +33.3% |   +11 | 2.1% → 2.8% |      33 → 44 | `./lib/compress/zstdmt_compress.c:1829 → 1870` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

|  Change | Delta |            % | Instructions | Location                                     |
| ------: | ----: | -----------: | -----------: | -------------------------------------------- |
|     new |   +17 | 0.0% → 11.7% |       0 → 17 | `./lib/compress/zstdmt_compress.c:619`       |
|  -76.5% |   -13 | 13.3% → 2.8% |       17 → 4 | `./lib/compress/zstdmt_compress.c:617 → 615` |
|     new |    +8 |  0.0% → 5.5% |        0 → 8 | `./lib/compress/zstdmt_compress.c:586`       |
|     new |    +4 |  0.0% → 2.8% |        0 → 4 | `./lib/compress/zstdmt_compress.c:618`       |
| removed |    -4 |  3.1% → 0.0% |        4 → 0 | `./lib/compress/zstdmt_compress.c:718`       |

##### `_dl_relocate_object` (`elf/elf/do-rel.h`)

| Change | Delta |             % | Instructions | Location                           |
| -----: | ----: | ------------: | -----------: | ---------------------------------- |
|  +0.9% |    +3 |         13.0% |    327 → 330 | `elf/elf/do-rel.h:83`              |
|  +1.0% |    +3 | 12.2% → 12.3% |    309 → 312 | `sysdeps/aarch64/dl-machine.h:340` |
|  +1.0% |    +2 |   8.3% → 8.4% |    210 → 212 | `sysdeps/aarch64/dl-machine.h:314` |
|  +1.0% |    +2 |          8.2% |    206 → 208 | `sysdeps/aarch64/dl-machine.h:316` |
|  +1.0% |    +2 |          8.2% |    206 → 208 | `sysdeps/aarch64/dl-machine.h:339` |

##### `strcspn` (`string/string/strcspn.c`)

| Change | Delta |             % | Instructions | Location                     |
| -----: | ----: | ------------: | -----------: | ---------------------------- |
|  +8.3% |    +7 | 39.3% → 40.1% |      84 → 91 | `string/string/strcspn.c:67` |
|  +8.3% |    +2 | 11.2% → 11.5% |      24 → 26 | `string/string/strcspn.c:62` |
|  +8.3% |    +2 | 11.2% → 11.5% |      24 → 26 | `string/string/strcspn.c:64` |
|  +8.3% |    +1 |   5.6% → 5.7% |      12 → 13 | `string/string/strcspn.c:63` |
|  +8.3% |    +1 |   5.6% → 5.7% |      12 → 13 | `string/string/strcspn.c:65` |

##### `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |           % | Instructions | Location                                     |
| ------: | ----: | ----------: | -----------: | -------------------------------------------- |
| removed |   -48 | 3.8% → 0.0% |       48 → 0 | `./lib/compress/zstd_compress.c:2913`        |
| +200.0% |   +32 | 1.3% → 3.8% |      16 → 48 | `./lib/compress/zstd_compress.c:2911 → 2924` |
|     new |   +24 | 0.0% → 1.9% |       0 → 24 | `./lib/compress/zstd_compress.c:2915`        |
|     new |   +24 | 0.0% → 1.9% |       0 → 24 | `./lib/compress/zstd_compress.c:3057`        |
|  -33.3% |    -8 | 1.9% → 1.3% |      24 → 16 | `./lib/compress/zstd_compress.c:2891 → 2904` |

##### `ZSTD_compressBlock_internal` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |             % | Instructions | Location                                     |
| ------: | ----: | ------------: | -----------: | -------------------------------------------- |
|     new |   +16 |   0.0% → 3.4% |       0 → 16 | `./lib/common/mem.h:318`                     |
| removed |    -8 |   1.7% → 0.0% |        8 → 0 | `./lib/common/mem.h:316`                     |
|  -50.0% |    -8 |   3.4% → 1.7% |       16 → 8 | `./lib/common/mem.h:317`                     |
|  -14.3% |    -8 | 12.1% → 10.2% |      56 → 48 | `./lib/compress/zstd_compress.c:4551 → 4656` |
| +100.0% |    +8 |   1.7% → 3.4% |       8 → 16 | `./lib/compress/zstd_compress.c:4554 → 4659` |

##### `main` (`./programs/zstdcli.c`)

| Change | Delta |           % | Instructions | Location                           |
| -----: | ----: | ----------: | -----------: | ---------------------------------- |
| -33.3% |    -3 | 2.3% → 1.5% |        9 → 6 | `./programs/zstdcli.c:1301 → 1321` |
|    new |    +3 | 0.0% → 0.8% |        0 → 3 | `./programs/zstdcli.c:1335`        |
|    new |    +3 | 0.0% → 0.8% |        0 → 3 | `./programs/zstdcli.c:1343`        |
|    new |    +2 | 0.0% → 0.5% |        0 → 2 | `./programs/zstdcli.c:1342`        |
|  -5.0% |    -1 | 5.1% → 4.8% |      20 → 19 | `./programs/zstdcli.c:934 → 943`   |

##### `calloc` (`malloc/malloc/malloc.c`)

| Change | Delta |    % | Instructions | Location                       |
| -----: | ----: | ---: | -----------: | ------------------------------ |
|  +0.6% |    +1 | 7.4% |    177 → 178 | `sysdeps/aarch64/memset.S:131` |
|  +0.6% |    +1 | 7.4% |    177 → 178 | `sysdeps/aarch64/memset.S:132` |
|  +0.6% |    +1 | 7.4% |    177 → 178 | `sysdeps/aarch64/memset.S:133` |
|  +0.6% |    +1 | 7.4% |    177 → 178 | `sysdeps/aarch64/memset.S:134` |
|  +0.6% |    +1 | 7.4% |    177 → 178 | `sysdeps/aarch64/memset.S:135` |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_double_fast.c`)

|  Change |    Delta |            % |     Instructions | Location                                      |
| ------: | -------: | -----------: | ---------------: | --------------------------------------------- |
|  -99.7% | -487,074 | 4.2% → <0.1% |  488,642 → 1,568 | `./lib/common/mem.h:185`                      |
| removed | -349,858 |  3.0% → 0.0% |      349,858 → 0 | `./lib/compress/zstd_compress_internal.h:681` |
|     new | +339,720 |  0.0% → 3.1% |      0 → 339,720 | `./lib/compress/zstd_compress_internal.h:758` |
|     new | +338,975 |  0.0% → 3.1% |      0 → 338,975 | `./lib/compress/zstd_compress_internal.h:808` |
|  -96.0% | -244,446 |  2.2% → 0.1% | 254,746 → 10,300 | `./lib/compress/zstd_double_fast.c:199 → 209` |

##### `HUF_compress1X_usingCTable_internal.constprop.0` (`./lib/compress/huf_compress.c`)

|  Change |   Delta |           % |      Instructions | Location                            |
| ------: | ------: | ----------: | ----------------: | ----------------------------------- |
| removed | -12,782 | 3.0% → 0.0% |        12,782 → 0 | `./lib/common/mem.h:190`            |
|     new | +12,686 | 0.0% → 3.0% |        0 → 12,686 | `./lib/common/mem.h:189`            |
|   -0.8% |    -964 |       29.6% | 127,056 → 126,092 | `./lib/compress/huf_compress.c:987` |
|   -0.7% |    -427 |       13.3% |   57,187 → 56,760 | `./lib/compress/huf_compress.c:886` |
|   -0.7% |    -427 |       13.3% |   57,219 → 56,792 | `./lib/compress/huf_compress.c:891` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

| Change |  Delta |     % |          Instructions | Location                        |
| -----: | -----: | ----: | --------------------: | ------------------------------- |
|  -0.1% | -1,982 | 99.8% | 1,955,857 → 1,953,875 | `./lib/compress/hist.c:88 → 98` |

##### `HUF_simpleQuickSort` (`./lib/compress/huf_compress.c`)

| Change | Delta |             % |  Instructions | Location                            |
| -----: | ----: | ------------: | ------------: | ----------------------------------- |
| -14.8% |  -247 | 17.0% → 15.8% | 1,665 → 1,418 | `./lib/compress/huf_compress.c:691` |
| -12.6% |  -191 | 15.5% → 14.7% | 1,514 → 1,323 | `./lib/compress/huf_compress.c:696` |
| -14.4% |   -74 |   5.3% → 4.9% |     515 → 441 | `./lib/compress/huf_compress.c:655` |
| -14.4% |   -72 |   5.1% → 4.8% |     501 → 429 | `./lib/compress/huf_compress.c:656` |
| -14.1% |   -50 |   3.6% → 3.4% |     354 → 304 | `./lib/compress/huf_compress.c:660` |

##### `ZSTD_seqToCodes` (`./lib/compress/zstd_compress_internal.h`)

|  Change |    Delta |            % |      Instructions | Location                                     |
| ------: | -------: | -----------: | ----------------: | -------------------------------------------- |
| removed | -153,155 | 11.2% → 0.0% |       153,155 → 0 | `./lib/common/bits.h:84`                     |
|     new | +153,083 | 0.0% → 11.2% |       0 → 153,083 | `./lib/common/bits.h:85`                     |
| removed |  -30,717 |  2.2% → 0.0% |        30,717 → 0 | `./lib/common/bits.h:172`                    |
|     new |  +30,683 |  0.0% → 2.2% |        0 → 30,683 | `./lib/common/bits.h:177`                    |
|     ~0% |     -114 |        27.9% | 382,856 → 382,742 | `./lib/compress/zstd_compress.c:2691 → 2703` |

##### `ZSTD_compress_frameChunk` (`./lib/compress/zstd_compress.c`)

| Change | Delta |            % | Instructions | Location                                              |
| -----: | ----: | -----------: | -----------: | ----------------------------------------------------- |
| -93.5% |   -86 | 15.0% → 1.3% |       92 → 6 | `./lib/compress/zstd_compress.c:4522 → 4627`          |
| -89.1% |   -57 | 10.4% → 1.5% |       64 → 7 | `./lib/compress/zstd_compress.c:4541 → 4646`          |
|    new |   +56 | 0.0% → 12.0% |       0 → 56 | `./lib/compress/zstd_compress.c:4560`                 |
| -86.8% |   -46 |  8.6% → 1.5% |       53 → 7 | `./lib/compress/zstd_compress_internal.h:1209 → 1315` |
|    new |   +35 |  0.0% → 7.5% |       0 → 35 | `./lib/compress/zstd_compress.c:4581`                 |

##### `strcmp (libc.so.6)` (`sysdeps/aarch64/strcmp.S`)

| Change | Delta |           % | Instructions | Location                       |
| -----: | ----: | ----------: | -----------: | ------------------------------ |
| -83.3% |   -10 | 3.2% → 0.8% |       12 → 2 | `sysdeps/aarch64/strcmp.S:158` |
| -71.4% |    -5 | 1.8% → 0.8% |        7 → 2 | `sysdeps/aarch64/strcmp.S:98`  |
| -71.4% |    -5 | 1.8% → 0.8% |        7 → 2 | `sysdeps/aarch64/strcmp.S:99`  |
| -71.4% |    -5 | 1.8% → 0.8% |        7 → 2 | `sysdeps/aarch64/strcmp.S:100` |
| -71.4% |    -5 | 1.8% → 0.8% |        7 → 2 | `sysdeps/aarch64/strcmp.S:102` |

##### `getenv` (`stdlib/stdlib/getenv.c`)

| Change | Delta |     % | Instructions | Location                    |
| -----: | ----: | ----: | -----------: | --------------------------- |
| -50.0% |   -36 | 41.9% |      72 → 36 | `stdlib/stdlib/getenv.c:84` |
| -50.0% |   -25 | 29.1% |      50 → 25 | `stdlib/stdlib/getenv.c:75` |
| -50.0% |    -6 |  7.0% |       12 → 6 | `stdlib/stdlib/getenv.c:38` |
| -50.0% |    -5 |  5.8% |       10 → 5 | `stdlib/stdlib/getenv.c:91` |
| -50.0% |    -3 |  3.5% |        6 → 3 | `stdlib/stdlib/getenv.c:34` |

##### `ZSTD_compressBegin_advanced_internal` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |            % | Instructions | Location                                      |
| ------: | ----: | -----------: | -----------: | --------------------------------------------- |
| removed |   -25 | 19.7% → 0.0% |       25 → 0 | `./lib/compress/zstdmt_compress.c:585`        |
| removed |   -21 | 16.5% → 0.0% |       21 → 0 | `./lib/compress/zstd_compress_internal.h:556` |
| removed |   -18 | 14.2% → 0.0% |       18 → 0 | `./lib/compress/zstd_compress_internal.h:553` |
| removed |   -14 | 11.0% → 0.0% |       14 → 0 | `./lib/compress/zstd_compress_internal.h:554` |
| removed |   -14 | 11.0% → 0.0% |       14 → 0 | `./lib/compress/zstd_compress_internal.h:555` |

##### `__GI_memcpy` (`sysdeps/aarch64/memcpy.S`)

| Change | Delta |     % |    Instructions | Location                       |
| -----: | ----: | ----: | --------------: | ------------------------------ |
|    ~0% |    -8 | 12.4% | 22,779 → 22,771 | `sysdeps/aarch64/memcpy.S:166` |
|    ~0% |    -8 | 12.4% | 22,779 → 22,771 | `sysdeps/aarch64/memcpy.S:167` |
|    ~0% |    -8 | 12.4% | 22,779 → 22,771 | `sysdeps/aarch64/memcpy.S:168` |
|    ~0% |    -8 | 12.4% | 22,779 → 22,771 | `sysdeps/aarch64/memcpy.S:169` |
|    ~0% |    -8 | 12.4% | 22,779 → 22,771 | `sysdeps/aarch64/memcpy.S:170` |

##### `0x0000000000008740` (`./programs/zstd`)

|  Change | Delta |            % | Instructions | Location                    |
| ------: | ----: | -----------: | -----------: | --------------------------- |
| removed |    -5 | 14.3% → 0.0% |        5 → 0 | `elf/elf/dl-call_fini.c:49` |
| removed |    -4 | 11.4% → 0.0% |        4 → 0 | `elf/elf/dl-call_fini.c:42` |
| removed |    -2 |  5.7% → 0.0% |        2 → 0 | `elf/elf/dl-call_fini.c:50` |
| removed |    -1 |  2.9% → 0.0% |        1 → 0 | `elf/elf/dl-call_fini.c:47` |
| removed |    -1 |  2.9% → 0.0% |        1 → 0 | `elf/elf/dl-call_fini.c:48` |

##### `__GI_strlen` (`sysdeps/aarch64/strlen.S`)

| Change | Delta |    % | Instructions | Location                      |
| -----: | ----: | ---: | -----------: | ----------------------------- |
| -50.0% |    -1 | 5.0% |        2 → 1 | `sysdeps/aarch64/strlen.S:51` |
| -50.0% |    -1 | 5.0% |        2 → 1 | `sysdeps/aarch64/strlen.S:53` |
| -50.0% |    -1 | 5.0% |        2 → 1 | `sysdeps/aarch64/strlen.S:54` |
| -50.0% |    -1 | 5.0% |        2 → 1 | `sysdeps/aarch64/strlen.S:55` |
| -50.0% |    -1 | 5.0% |        2 → 1 | `sysdeps/aarch64/strlen.S:56` |

##### `UTIL_allocateFileNamesTable` (`./programs/util.c`)

| Change | Delta |             % | Instructions | Location                         |
| -----: | ----: | ------------: | -----------: | -------------------------------- |
| -20.3% |   -13 | 49.6% → 44.0% |      64 → 51 | `./programs/zstdcli.c:118 → 116` |

##### `__pthread_mutex_unlock_usercnt` (`nptl/nptl/pthread_mutex_unlock.c`)

|  Change | Delta |            % | Instructions | Location                                     |
| ------: | ----: | -----------: | -----------: | -------------------------------------------- |
|  -77.8% |    -7 | 0.1% → <0.1% |        9 → 2 | `./lib/compress/zstdmt_compress.c:755 → 771` |
|     new |    +4 | 0.0% → <0.1% |        0 → 4 | `./lib/compress/zstdmt_compress.c:733`       |
| removed |    -4 | <0.1% → 0.0% |        4 → 0 | `./lib/compress/zstdmt_compress.c:746`       |
| removed |    -2 | <0.1% → 0.0% |        2 → 0 | `./lib/compress/zstdmt_compress.c:620`       |
|     new |    +2 | 0.0% → <0.1% |        0 → 2 | `./lib/compress/zstdmt_compress.c:728`       |

##### `ZSTD_compressBlock_doubleFast` (`./lib/common/mem.h`)

|  Change | Delta |           % | Instructions | Location                                      |
| ------: | ----: | ----------: | -----------: | --------------------------------------------- |
| removed |   -18 | 5.1% → 0.0% |       18 → 0 | `./lib/compress/zstd_compress_internal.h:669` |
| removed |   -18 | 5.1% → 0.0% |       18 → 0 | `./lib/compress/zstd_compress_internal.h:689` |
| removed |   -18 | 5.1% → 0.0% |       18 → 0 | `./lib/compress/zstd_compress_internal.h:697` |
| removed |   -18 | 5.1% → 0.0% |       18 → 0 | `./lib/compress/zstd_compress_internal.h:705` |
|     new |   +18 | 0.0% → 5.3% |       0 → 18 | `./lib/compress/zstd_compress_internal.h:749` |

##### `exeNameMatch` (`./programs/zstdcli.c`)

|  Change | Delta |           % | Instructions | Location                         |
| ------: | ----: | ----------: | -----------: | -------------------------------- |
| +200.0% |    +2 | 0.2% → 0.6% |        1 → 3 | `./programs/zstdcli.c:847 → 860` |
|  -66.7% |    -2 | 0.6% → 0.2% |        3 → 1 | `./programs/zstdcli.c:871 → 884` |
|  -66.7% |    -2 | 0.6% → 0.2% |        3 → 1 | `./programs/zstdcli.c:897 → 910` |
|  -16.7% |    -2 | 2.4% → 2.0% |      12 → 10 | `./programs/zstdcli.c:923 → 932` |
|  -18.2% |    -2 | 2.2% → 1.8% |       11 → 9 | `./programs/zstdcli.c:925 → 934` |

##### `ZSTDMT_createCCtx_advanced` (`./lib/compress/zstdmt_compress.c`)

| Change | Delta |             % | Instructions | Location                                     |
| -----: | ----: | ------------: | -----------: | -------------------------------------------- |
|  -8.3% |    -2 | 28.9% → 27.2% |      24 → 22 | `./lib/compress/zstd_compress.c:6275 → 6408` |

##### `ZSTD_compressBegin_internal` (`./lib/compress/zstd_compress.c`)

| Change | Delta |            % | Instructions | Location                                     |
| -----: | ----: | -----------: | -----------: | -------------------------------------------- |
| -40.0% |    -2 | 11.1% → 7.0% |        5 → 3 | `./lib/compress/zstd_compress.c:5176 → 5301` |

##### `FIO_determineHasStdinInput` (`./programs/fileio.c`)

| Change | Delta |           % | Instructions | Location                           |
| -----: | ----: | ----------: | -----------: | ---------------------------------- |
|  -6.7% |    -1 | 9.0% → 8.4% |      15 → 14 | `./programs/zstdcli.c:1591 → 1624` |

##### `ZSTDMT_createJobsTable` (`./lib/compress/zstdmt_compress.c`)

|  Change | Delta |             % | Instructions | Location                        |
| ------: | ----: | ------------: | -----------: | ------------------------------- |
| removed |    -2 |   3.6% → 0.0% |        2 → 0 | `./lib/common/bits.h:84`        |
|     new |    +2 |   0.0% → 3.6% |        0 → 2 | `./lib/common/bits.h:85`        |
|   -4.0% |    -1 | 44.6% → 43.6% |      25 → 24 | `./lib/common/allocations.h:42` |

##### `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |            % | Instructions | Location                                     |
| ------: | ----: | -----------: | -----------: | -------------------------------------------- |
|     new |    +5 |  0.0% → 2.9% |        0 → 5 | `./lib/compress/zstd_compress.c:243`         |
|  -80.0% |    -4 |  2.8% → 0.6% |        5 → 1 | `./lib/compress/zstd_compress.c:247 → 240`   |
|  -11.1% |    -2 | 10.2% → 9.1% |      18 → 16 | `./lib/compress/zstd_compress.c:6220 → 6353` |
| removed |    -1 |  0.6% → 0.0% |        1 → 0 | `./lib/compress/zstd_compress.c:243`         |
|  +50.0% |    +1 |  1.1% → 1.7% |        2 → 3 | `./lib/compress/zstd_compress.c:6347 → 6480` |

### Total instructions

Means divide by every call, including recursive ones.

#### Regressions

Functions with the largest increase in instructions recorded within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self instructions on the base or the current side.

|    Change |    Delta |             % |            Instructions |             Calls |                          Mean | Function                        | Location                                   |
| --------: | -------: | ------------: | ----------------------: | ----------------: | ----------------------------: | ------------------------------- | ------------------------------------------ |
|     +2.4% | +925,823 | 96.9% → 97.0% | 38,347,827 → 39,273,650 |           16 → 14 | 2,396,739.188 → 2,805,260.714 | `ZSTD_compress_frameChunk`      | `./lib/compress/zstd_compress.c`           |
| +99963.9% | +753,728 |  <0.1% → 1.9% |           754 → 754,482 |                 7 |         107.714 → 107,783.143 | `ZSTDMT_compressionJob`         | `./lib/compress/zstdmt_compress.c`         |
|       new | +624,008 |   0.0% → 1.5% |             0 → 624,008 |           0 → 112 |                   0 → 5,571.5 | `ZSTD_recordFingerprint_43`     | `./lib/compress/zstd_preSplit.c`           |
|     +2.8% | +518,717 | 47.2% → 47.4% | 18,651,635 → 19,170,352 |                 2 |       9,325,817.5 → 9,585,176 | `ZSTD_compressEnd_public`       | `./lib/compress/zstd_compress.c`           |
|     +2.8% | +518,717 | 47.2% → 47.4% | 18,651,568 → 19,170,285 |                 1 |       18,651,568 → 19,170,285 | `ZSTD_compressEnd_public`       | `./lib/compress/zstd_compress_internal.h`  |
|       new | +449,422 |   0.0% → 1.1% |             0 → 449,422 |             0 → 7 |                0 → 64,203.143 | `ZSTD_splitBlock`               | `./lib/compress/zstd_preSplit.c`           |
|     +2.1% | +407,106 | 49.8% → 49.7% | 19,696,431 → 20,103,537 |                 2 |    9,848,215.5 → 10,051,768.5 | `ZSTD_compressContinue_public`  | `./lib/compress/zstd_compress.c`           |
|     +2.1% | +407,106 | 49.8% → 49.7% | 19,696,318 → 20,103,424 |                 1 |       19,696,318 → 20,103,424 | `ZSTD_compressContinue_public`  | `./lib/compress/zstd_compress_internal.h`  |
|     +1.5% | +301,189 | 50.7% → 50.3% | 20,043,157 → 20,344,346 | 122,230 → 122,236 |             163.979 → 166.435 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h`  |
|     +1.5% | +301,181 | 50.7% → 50.3% | 20,044,985 → 20,346,166 |                16 | 1,252,811.563 → 1,271,635.375 | `ZSTD_buildSeqStore`            | `./lib/compress/zstd_compress.c`           |
|     +1.5% | +301,173 | 50.7% → 50.3% | 20,043,888 → 20,345,061 | 460,678 → 366,532 |                43.51 → 55.507 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_double_fast.c`        |
|    +20.4% |  +15,587 |          0.2% |         76,590 → 92,177 |          63 → 182 |           1,215.714 → 506.467 | `__GI_memset`                   | `sysdeps/aarch64/memset.S`                 |
|       new |     +822 |  0.0% → <0.1% |                 0 → 822 |             0 → 1 |                       0 → 822 | `0x0000000000008840`            | `./programs/zstd`                          |
|       ~0% |     +488 |   4.9% → 4.8% |   1,935,430 → 1,935,918 |                24 |        80,642.917 → 80,663.25 | `HIST_countFast_wksp`           | `./lib/compress/hist.c`                    |
|       ~0% |     +439 |   3.5% → 3.4% |   1,376,670 → 1,377,109 |                48 |       28,680.625 → 28,689.771 | `ZSTD_buildCTable`              | `./lib/compress/zstd_compress_sequences.c` |
|       ~0% |     +396 | 30.6% → 29.9% | 12,117,184 → 12,117,580 | 122,397 → 122,401 |                        98.999 | `ZSTD_encodeSequences`          | `./lib/common/bitstream.h`                 |
|       ~0% |     +396 | 30.6% → 29.9% | 12,118,064 → 12,118,460 |                 8 |       1,514,758 → 1,514,807.5 | `ZSTD_encodeSequences`          | `./lib/common/mem.h`                       |
|       ~0% |     +396 | 30.6% → 29.9% | 12,119,320 → 12,119,716 |                 8 |       1,514,915 → 1,514,964.5 | `ZSTD_encodeSequences`          | `./lib/compress/zstd_compress_sequences.c` |
|       ~0% |     +257 | 11.5% → 11.2% |   4,530,626 → 4,530,883 |                 8 |      566,328.25 → 566,360.375 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c`           |
|       new |     +251 |  0.0% → <0.1% |                 0 → 251 |             0 → 1 |                       0 → 251 | `ZSTD_checkCParams`             | `./lib/compress/zstd_compress.c`           |

##### Ours

|    Change |    Delta |             % |            Instructions |             Calls |                          Mean | Function                        | Location                                   |
| --------: | -------: | ------------: | ----------------------: | ----------------: | ----------------------------: | ------------------------------- | ------------------------------------------ |
|     +2.4% | +925,823 | 96.9% → 97.0% | 38,347,827 → 39,273,650 |           16 → 14 | 2,396,739.188 → 2,805,260.714 | `ZSTD_compress_frameChunk`      | `./lib/compress/zstd_compress.c`           |
| +99963.9% | +753,728 |  <0.1% → 1.9% |           754 → 754,482 |                 7 |         107.714 → 107,783.143 | `ZSTDMT_compressionJob`         | `./lib/compress/zstdmt_compress.c`         |
|       new | +624,008 |   0.0% → 1.5% |             0 → 624,008 |           0 → 112 |                   0 → 5,571.5 | `ZSTD_recordFingerprint_43`     | `./lib/compress/zstd_preSplit.c`           |
|     +2.8% | +518,717 | 47.2% → 47.4% | 18,651,635 → 19,170,352 |                 2 |       9,325,817.5 → 9,585,176 | `ZSTD_compressEnd_public`       | `./lib/compress/zstd_compress.c`           |
|     +2.8% | +518,717 | 47.2% → 47.4% | 18,651,568 → 19,170,285 |                 1 |       18,651,568 → 19,170,285 | `ZSTD_compressEnd_public`       | `./lib/compress/zstd_compress_internal.h`  |
|       new | +449,422 |   0.0% → 1.1% |             0 → 449,422 |             0 → 7 |                0 → 64,203.143 | `ZSTD_splitBlock`               | `./lib/compress/zstd_preSplit.c`           |
|     +2.1% | +407,106 | 49.8% → 49.7% | 19,696,431 → 20,103,537 |                 2 |    9,848,215.5 → 10,051,768.5 | `ZSTD_compressContinue_public`  | `./lib/compress/zstd_compress.c`           |
|     +2.1% | +407,106 | 49.8% → 49.7% | 19,696,318 → 20,103,424 |                 1 |       19,696,318 → 20,103,424 | `ZSTD_compressContinue_public`  | `./lib/compress/zstd_compress_internal.h`  |
|     +1.5% | +301,189 | 50.7% → 50.3% | 20,043,157 → 20,344,346 | 122,230 → 122,236 |             163.979 → 166.435 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h`  |
|     +1.5% | +301,181 | 50.7% → 50.3% | 20,044,985 → 20,346,166 |                16 | 1,252,811.563 → 1,271,635.375 | `ZSTD_buildSeqStore`            | `./lib/compress/zstd_compress.c`           |
|     +1.5% | +301,173 | 50.7% → 50.3% | 20,043,888 → 20,345,061 | 460,678 → 366,532 |                43.51 → 55.507 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_double_fast.c`        |
|       new |     +822 |  0.0% → <0.1% |                 0 → 822 |             0 → 1 |                       0 → 822 | `0x0000000000008840`            | `./programs/zstd`                          |
|       ~0% |     +488 |   4.9% → 4.8% |   1,935,430 → 1,935,918 |                24 |        80,642.917 → 80,663.25 | `HIST_countFast_wksp`           | `./lib/compress/hist.c`                    |
|       ~0% |     +439 |   3.5% → 3.4% |   1,376,670 → 1,377,109 |                48 |       28,680.625 → 28,689.771 | `ZSTD_buildCTable`              | `./lib/compress/zstd_compress_sequences.c` |
|       ~0% |     +396 | 30.6% → 29.9% | 12,117,184 → 12,117,580 | 122,397 → 122,401 |                        98.999 | `ZSTD_encodeSequences`          | `./lib/common/bitstream.h`                 |
|       ~0% |     +396 | 30.6% → 29.9% | 12,118,064 → 12,118,460 |                 8 |       1,514,758 → 1,514,807.5 | `ZSTD_encodeSequences`          | `./lib/common/mem.h`                       |
|       ~0% |     +396 | 30.6% → 29.9% | 12,119,320 → 12,119,716 |                 8 |       1,514,915 → 1,514,964.5 | `ZSTD_encodeSequences`          | `./lib/compress/zstd_compress_sequences.c` |
|       ~0% |     +257 | 11.5% → 11.2% |   4,530,626 → 4,530,883 |                 8 |      566,328.25 → 566,360.375 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c`           |
|       new |     +251 |  0.0% → <0.1% |                 0 → 251 |             0 → 1 |                       0 → 251 | `ZSTD_checkCParams`             | `./lib/compress/zstd_compress.c`           |
|     +0.1% |     +141 |          0.6% |       249,363 → 249,504 |     1,052 → 1,060 |             237.037 → 235.381 | `FSE_buildCTable_wksp`          | `./lib/compress/fse_compress.c`            |

##### Native

| Change |   Delta |            % |    Instructions |    Calls |                  Mean | Function               | Location                                         |
| -----: | ------: | -----------: | --------------: | -------: | --------------------: | ---------------------- | ------------------------------------------------ |
| +20.4% | +15,587 |         0.2% | 76,590 → 92,177 | 63 → 182 |   1,215.714 → 506.467 | `__GI_memset`          | `sysdeps/aarch64/memset.S`                       |
|  +0.1% |     +55 |         0.2% | 85,718 → 85,773 |       25 |   3,428.72 → 3,430.92 | `__GI___tunables_init` | `elf/elf/dl-tunables.c`                          |
|  +0.1% |     +55 |         0.2% | 86,446 → 86,501 |        2 |     43,223 → 43,250.5 | `_dl_start`            | `elf/elf/do-rel.h`                               |
|  +0.1% |     +55 |         0.2% | 86,681 → 86,736 |        6 |   14,446.833 → 14,456 | `_dl_start`            | `elf/get-dynamic-info.h`                         |
|  +0.1% |     +55 |         0.2% | 80,883 → 80,938 |        1 |       80,883 → 80,938 | `_dl_sysdep_start`     | `sysdeps/unix/sysv/linux/aarch64/cpu-features.c` |
|  +0.1% |     +55 |         0.2% | 86,003 → 86,058 |        1 |       86,003 → 86,058 | `_dl_sysdep_start`     | `sysdeps/unix/sysv/linux/dl-sysdep.c`            |
|  +0.1% |     +55 |         0.2% | 80,782 → 80,837 |       23 | 3,512.261 → 3,514.652 | `dl_main`              | `elf/elf/rtld.c`                                 |
|  +0.2% |     +28 |        <0.1% | 12,356 → 12,384 |        3 |     4,118.667 → 4,128 | `_dl_relocate_object`  | `sysdeps/generic/ldsodefs.h`                     |
|  +0.6% |     +14 |        <0.1% |   2,523 → 2,537 |       21 |      120.143 → 120.81 | `_dl_relocate_object`  | `elf/elf/do-rel.h`                               |
|  +0.5% |     +13 |        <0.1% |   2,526 → 2,539 |        2 |       1,263 → 1,269.5 | `handle_preload_list`  | `elf/elf/rtld.c`                                 |
|  +6.1% |     +13 |        <0.1% |       214 → 227 |        1 |             214 → 227 | `strcspn`              | `string/string/strcspn.c`                        |
|    new |     +10 | 0.0% → <0.1% |          0 → 10 |    0 → 1 |                0 → 10 | `0x000000000010c580`   | `<unknown>`                                      |
|    ~0% |      +9 |         0.2% | 64,415 → 64,424 |       82 |     785.549 → 785.659 | `malloc`               | `malloc/malloc/malloc.c`                         |
|  +0.2% |      +5 |        <0.1% |   2,391 → 2,396 |       42 |       56.929 → 57.048 | `calloc`               | `malloc/malloc/malloc.c`                         |

#### Improvements

Functions with the largest decrease in instructions recorded within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self instructions on the base or the current side.

|  Change |  Delta |            % |          Instructions |   Calls |                     Mean | Function                                          | Location                                  |
| ------: | -----: | -----------: | --------------------: | ------: | -----------------------: | ------------------------------------------------- | ----------------------------------------- |
|   -0.6% | -5,023 |  2.3% → 2.2% |     894,080 → 889,057 |       8 |    111,760 → 111,132.125 | `HIST_count_wksp`                                 | `./lib/compress/hist.c`                   |
|   -0.6% | -5,023 |  2.3% → 2.2% |     894,944 → 889,921 |       8 |    111,868 → 111,240.125 | `HUF_compress4X_repeat`                           | `./lib/compress/huf_compress.c`           |
|   -0.6% | -5,023 |  2.3% → 2.2% |     894,608 → 889,585 |      34 |      26,312 → 26,164.265 | `HUF_compress_internal`                           | `./lib/compress/huf_compress.c`           |
|   -0.6% | -5,023 |  2.3% → 2.2% |     897,920 → 892,897 |      24 |  37,413.333 → 37,204.042 | `ZSTD_compressLiterals`                           | `./lib/compress/zstd_compress_literals.c` |
|   -0.2% | -4,535 |  7.2% → 7.0% | 2,829,254 → 2,824,719 |      32 |  88,414.188 → 88,272.469 | `HIST_count_parallel_wksp`                        | `./lib/compress/hist.c`                   |
|   -0.7% | -3,124 |         1.1% |     428,768 → 425,644 | 67 → 66 |    6,399.522 → 6,449.152 | `HUF_compress1X_usingCTable_internal.constprop.0` | `./lib/compress/huf_compress.c`           |
|   -0.7% | -3,124 |         1.1% |     429,016 → 425,892 |      16 |     26,813.5 → 26,618.25 | `HUF_compressCTable_internal.isra.0`              | `./lib/compress/huf_compress.c`           |
| removed |   -822 | <0.1% → 0.0% |               822 → 0 |   1 → 0 |                  822 → 0 | `0x0000000000008740`                              | `./programs/zstd`                         |
|   -8.4% |   -820 |        <0.1% |         9,792 → 8,972 | 57 → 55 |        171.789 → 163.127 | `HUF_simpleQuickSort`                             | `./lib/compress/huf_compress.c`           |
|     ~0% |   -279 |  3.5% → 3.4% | 1,370,282 → 1,370,003 |       8 | 171,285.25 → 171,250.375 | `ZSTD_seqToCodes`                                 | `./lib/compress/zstd_compress_internal.h` |
|   -0.1% |   -241 |         0.7% |     276,150 → 275,909 |       1 |        276,150 → 275,909 | `(below main)`                                    | `./programs/zstd`                         |
|   -0.1% |   -241 |         0.7% |     274,544 → 274,303 |       1 |        274,544 → 274,303 | `(below main)`                                    | `sysdeps/nptl/libc_start_call_main.h`     |
|   -0.1% |   -241 |         0.7% |     269,326 → 269,085 |       1 |        269,326 → 269,085 | `FIO_createContext`                               | `./programs/fileio.c`                     |
|   -0.1% |   -241 |         0.7% |     271,657 → 271,416 |       1 |        271,657 → 271,416 | `FIO_createPreferences`                           | `./programs/fileio.c`                     |
|   -0.1% |   -241 |         0.7% |     275,425 → 275,184 |       1 |        275,425 → 275,184 | `__cxa_atexit`                                    | `stdlib/stdlib/cxa_atexit.c`              |
|   -0.1% |   -241 |         0.7% |     275,422 → 275,181 |       1 |        275,422 → 275,181 | `__internal_atexit`                               | `stdlib/stdlib/cxa_atexit.c`              |
|   -0.1% |   -241 |         0.7% |     275,441 → 275,200 |       3 |  91,813.667 → 91,733.333 | `__libc_start_main@@GLIBC_2.34`                   | `csu/libc-start.c`                        |
|   -0.1% |   -241 |         0.7% |     277,173 → 276,932 |       2 |      138,586.5 → 138,466 | `_dl_init`                                        | `elf/elf/dl-init.c`                       |
|   -0.1% |   -241 |         0.7% |     283,536 → 283,295 |      49 |    5,786.449 → 5,781.531 | `_dl_runtime_resolve`                             | `sysdeps/aarch64/dl-trampoline.S`         |
|   -0.1% |   -241 |         0.7% |     274,481 → 274,240 |      14 |  19,605.786 → 19,588.571 | `main`                                            | `./programs/zstdcli.c`                    |

##### Ours

|  Change |  Delta |            % |          Instructions |   Calls |                     Mean | Function                                          | Location                                  |
| ------: | -----: | -----------: | --------------------: | ------: | -----------------------: | ------------------------------------------------- | ----------------------------------------- |
|   -0.6% | -5,023 |  2.3% → 2.2% |     894,080 → 889,057 |       8 |    111,760 → 111,132.125 | `HIST_count_wksp`                                 | `./lib/compress/hist.c`                   |
|   -0.6% | -5,023 |  2.3% → 2.2% |     894,944 → 889,921 |       8 |    111,868 → 111,240.125 | `HUF_compress4X_repeat`                           | `./lib/compress/huf_compress.c`           |
|   -0.6% | -5,023 |  2.3% → 2.2% |     894,608 → 889,585 |      34 |      26,312 → 26,164.265 | `HUF_compress_internal`                           | `./lib/compress/huf_compress.c`           |
|   -0.6% | -5,023 |  2.3% → 2.2% |     897,920 → 892,897 |      24 |  37,413.333 → 37,204.042 | `ZSTD_compressLiterals`                           | `./lib/compress/zstd_compress_literals.c` |
|   -0.2% | -4,535 |  7.2% → 7.0% | 2,829,254 → 2,824,719 |      32 |  88,414.188 → 88,272.469 | `HIST_count_parallel_wksp`                        | `./lib/compress/hist.c`                   |
|   -0.7% | -3,124 |         1.1% |     428,768 → 425,644 | 67 → 66 |    6,399.522 → 6,449.152 | `HUF_compress1X_usingCTable_internal.constprop.0` | `./lib/compress/huf_compress.c`           |
|   -0.7% | -3,124 |         1.1% |     429,016 → 425,892 |      16 |     26,813.5 → 26,618.25 | `HUF_compressCTable_internal.isra.0`              | `./lib/compress/huf_compress.c`           |
| removed |   -822 | <0.1% → 0.0% |               822 → 0 |   1 → 0 |                  822 → 0 | `0x0000000000008740`                              | `./programs/zstd`                         |
|   -8.4% |   -820 |        <0.1% |         9,792 → 8,972 | 57 → 55 |        171.789 → 163.127 | `HUF_simpleQuickSort`                             | `./lib/compress/huf_compress.c`           |
|     ~0% |   -279 |  3.5% → 3.4% | 1,370,282 → 1,370,003 |       8 | 171,285.25 → 171,250.375 | `ZSTD_seqToCodes`                                 | `./lib/compress/zstd_compress_internal.h` |
|   -0.1% |   -241 |         0.7% |     276,150 → 275,909 |       1 |        276,150 → 275,909 | `(below main)`                                    | `./programs/zstd`                         |
|   -0.1% |   -241 |         0.7% |     269,326 → 269,085 |       1 |        269,326 → 269,085 | `FIO_createContext`                               | `./programs/fileio.c`                     |
|   -0.1% |   -241 |         0.7% |     271,657 → 271,416 |       1 |        271,657 → 271,416 | `FIO_createPreferences`                           | `./programs/fileio.c`                     |
|   -0.1% |   -241 |         0.7% |     274,481 → 274,240 |      14 |  19,605.786 → 19,588.571 | `main`                                            | `./programs/zstdcli.c`                    |
|     ~0% |   -231 |  6.6% → 6.4% | 2,594,708 → 2,594,477 |       8 |  324,338.5 → 324,309.625 | `ZSTD_seqToCodes`                                 | `./lib/compress/zstd_compress.c`          |
|   -6.3% |   -120 |        <0.1% |         1,891 → 1,771 |       2 |            945.5 → 885.5 | `UTIL_allocateFileNamesTable`                     | `./programs/util.c`                       |
|     ~0% |    -98 |         0.6% |     235,987 → 235,889 |      22 |  10,726.682 → 10,722.227 | `FIO_compressFilename_srcFile`                    | `./programs/fileio.c`                     |
|     ~0% |    -94 |  0.7% → 0.6% |     259,779 → 259,685 |       2 |    129,889.5 → 129,842.5 | `FIO_compressFilename`                            | `./programs/fileio.c`                     |
|     ~0% |    -94 |  0.7% → 0.6% |     259,082 → 258,988 |       1 |        259,082 → 258,988 | `FIO_createCResources`                            | `./programs/fileio.c`                     |
|     ~0% |    -94 |  0.7% → 0.6% |     259,761 → 259,667 |       2 |    129,880.5 → 129,833.5 | `UTIL_getFileSize`                                | `./programs/util.c`                       |

##### Native

|  Change | Delta |            % |      Instructions | Calls |                    Mean | Function                         | Location                              |
| ------: | ----: | -----------: | ----------------: | ----: | ----------------------: | -------------------------------- | ------------------------------------- |
|   -0.1% |  -241 |         0.7% | 274,544 → 274,303 |     1 |       274,544 → 274,303 | `(below main)`                   | `sysdeps/nptl/libc_start_call_main.h` |
|   -0.1% |  -241 |         0.7% | 275,425 → 275,184 |     1 |       275,425 → 275,184 | `__cxa_atexit`                   | `stdlib/stdlib/cxa_atexit.c`          |
|   -0.1% |  -241 |         0.7% | 275,422 → 275,181 |     1 |       275,422 → 275,181 | `__internal_atexit`              | `stdlib/stdlib/cxa_atexit.c`          |
|   -0.1% |  -241 |         0.7% | 275,441 → 275,200 |     3 | 91,813.667 → 91,733.333 | `__libc_start_main@@GLIBC_2.34`  | `csu/libc-start.c`                    |
|   -0.1% |  -241 |         0.7% | 277,173 → 276,932 |     2 |     138,586.5 → 138,466 | `_dl_init`                       | `elf/elf/dl-init.c`                   |
|   -0.1% |  -241 |         0.7% | 283,536 → 283,295 |    49 |   5,786.449 → 5,781.531 | `_dl_runtime_resolve`            | `sysdeps/aarch64/dl-trampoline.S`     |
|   -0.1% |  -186 |         0.9% | 363,941 → 363,755 |     — |                       — | `(below main)`                   | `sysdeps/aarch64/dl-start.S`          |
|   -0.1% |  -186 |         0.9% | 363,936 → 363,750 |     2 |       181,968 → 181,875 | `_dl_start`                      | `elf/elf/rtld.c`                      |
|  -33.0% |  -125 |        <0.1% |         379 → 254 |    11 |         34.455 → 23.091 | `strcmp (libc.so.6)`             | `sysdeps/aarch64/strcmp.S`            |
|  -50.0% |  -106 |        <0.1% |         212 → 106 | 2 → 1 |                     106 | `getenv`                         | `stdlib/stdlib/getenv.c`              |
|     ~0% |   -64 |         0.5% | 183,023 → 182,959 |    38 |   4,816.395 → 4,814.711 | `__GI_memcpy`                    | `sysdeps/aarch64/memcpy.S`            |
|   -3.9% |   -32 |        <0.1% |         819 → 787 |     6 |         136.5 → 131.167 | `_IO_default_xsputn`             | `libio/libio/genops.c`                |
|   -2.0% |   -32 |        <0.1% |     1,622 → 1,590 |     3 |           540.667 → 530 | `_IO_do_write@@GLIBC_2.17`       | `libio/libio/fileops.c`               |
|   -1.7% |   -32 |        <0.1% |     1,866 → 1,834 |    12 |         155.5 → 152.833 | `new_do_write`                   | `libio/libio/fileops.c`               |
|  -50.0% |   -20 |        <0.1% |           40 → 20 | 2 → 1 |                      20 | `__GI_strlen`                    | `sysdeps/aarch64/strlen.S`            |
|   -0.1% |   -11 |        <0.1% |     8,444 → 8,433 |   384 |          21.99 → 21.961 | `__pthread_mutex_unlock_usercnt` | `nptl/nptl/pthread_mutex_unlock.c`    |
| removed |   -10 | <0.1% → 0.0% |            10 → 0 | 1 → 0 |                  10 → 0 | `0x000000000010c4e8`             | `<unknown>`                           |

#### Callers

Callers with the largest change in contribution to each function's total instructions. Inlining can make caller attribution imprecise.

##### `ZSTD_compress_frameChunk` (`./lib/compress/zstd_compress.c`)

| Change |    Delta |             % |            Instructions | Calls | Caller                         | Location                                  |
| -----: | -------: | ------------: | ----------------------: | ----: | ------------------------------ | ----------------------------------------- |
|  +2.5% | +925,823 | 98.0% → 98.1% | 37,593,868 → 38,519,691 |     2 | `ZSTD_compress_frameChunk`     | `./lib/compress/zstd_compress.c`          |
|  +2.8% | +518,717 | 48.6% → 48.8% | 18,651,550 → 19,170,267 |     1 | `ZSTD_compressEnd_public`      | `./lib/compress/zstd_compress_internal.h` |
|  +2.1% | +407,106 | 51.4% → 51.2% | 19,696,277 → 20,103,383 |     1 | `ZSTD_compressContinue_public` | `./lib/compress/zstd_compress.c`          |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

|  Change | Delta |  % | Instructions | Calls | Caller                                 | Location                         |
| ------: | ----: | -: | -----------: | ----: | -------------------------------------- | -------------------------------- |
| removed |     — |  — |            — | 1 → 0 | `ZSTD_XXH64_update`                    | `./lib/common/xxhash.h`          |
|     new |     — |  — |            — | 0 → 1 | `ZSTD_compressBegin_advanced_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_recordFingerprint_43` (`./lib/compress/zstd_preSplit.c`)

| Change |    Delta |             % | Instructions | Calls | Caller                      | Location                         |
| -----: | -------: | ------------: | -----------: | ----: | --------------------------- | -------------------------------- |
|    new | +624,008 | 0.0% → 100.0% |  0 → 624,008 | 0 → 7 | `ZSTD_splitBlock`           | `./lib/compress/zstd_preSplit.c` |
|    new | +613,655 |  0.0% → 98.3% |  0 → 613,655 | 0 → 7 | `ZSTD_recordFingerprint_43` | `./lib/compress/zstd_preSplit.c` |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress_internal.h`)

| Change |    Delta |      % |            Instructions | Calls | Caller                    | Location                         |
| -----: | -------: | -----: | ----------------------: | ----: | ------------------------- | -------------------------------- |
|  +2.8% | +518,717 | 100.0% | 18,651,568 → 19,170,285 |     1 | `ZSTD_compressEnd_public` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_splitBlock` (`./lib/compress/zstd_preSplit.c`)

| Change | Delta |  % | Instructions | Calls | Caller                     | Location                         |
| -----: | ----: | -: | -----------: | ----: | -------------------------- | -------------------------------- |
|    new |     — |  — |            — | 0 → 7 | `ZSTD_compress_frameChunk` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressContinue_public` (`./lib/compress/zstd_compress.c`)

| Change |    Delta |      % |            Instructions | Calls | Caller                         | Location                                  |
| -----: | -------: | -----: | ----------------------: | ----: | ------------------------------ | ----------------------------------------- |
|  +2.1% | +407,106 | 100.0% | 19,696,287 → 20,103,393 |     1 | `ZSTD_compressContinue_public` | `./lib/compress/zstd_compress_internal.h` |

##### `ZSTD_compressContinue_public` (`./lib/compress/zstd_compress_internal.h`)

| Change |    Delta |      % |            Instructions | Calls | Caller                         | Location                         |
| -----: | -------: | -----: | ----------------------: | ----: | ------------------------------ | -------------------------------- |
|  +2.1% | +407,106 | 100.0% | 19,696,318 → 20,103,424 |     1 | `ZSTD_compressContinue_public` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_compress_internal.h`)

| Change |    Delta |      % |            Instructions |             Calls | Caller                          | Location                                  |
| -----: | -------: | -----: | ----------------------: | ----------------: | ------------------------------- | ----------------------------------------- |
|  +1.5% | +301,189 | 100.0% | 20,042,901 → 20,344,090 |                 8 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h` |
|  +1.5% | +301,189 | 100.0% | 20,043,157 → 20,344,346 | 122,209 → 122,215 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_double_fast.c`       |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_double_fast.c`)

| Change |    Delta |      % |            Instructions |             Calls | Caller                          | Location                                  |
| -----: | -------: | -----: | ----------------------: | ----------------: | ------------------------------- | ----------------------------------------- |
|  +1.5% | +301,173 | 100.0% | 20,043,888 → 20,345,061 |                 8 | `ZSTD_buildSeqStore`            | `./lib/compress/zstd_compress.c`          |
|      — |        — |      — |                       — | 122,208 → 122,214 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h` |

##### `__GI_memset` (`sysdeps/aarch64/memset.S`)

| Change |   Delta |            % | Instructions |   Calls | Caller                      | Location                          |
| -----: | ------: | -----------: | -----------: | ------: | --------------------------- | --------------------------------- |
|    new | +10,976 | 0.0% → 11.9% |   0 → 10,976 | 0 → 112 | `ZSTD_recordFingerprint_43` | `./lib/compress/zstd_preSplit.c`  |
|    new |  +4,606 |  0.0% → 5.0% |    0 → 4,606 |   0 → 7 | `ZSTD_splitBlock`           | `./lib/compress/zstd_preSplit.c`  |
|  +1.2% |      +5 |  0.6% → 0.5% |    428 → 433 |       1 | `_dl_runtime_resolve`       | `sysdeps/aarch64/dl-trampoline.S` |

##### `0x0000000000008840` (`./programs/zstd`)

| Change | Delta |             % | Instructions | Calls | Caller          | Location                 |
| -----: | ----: | ------------: | -----------: | ----: | --------------- | ------------------------ |
|    new |  +822 | 0.0% → 100.0% |      0 → 822 | 0 → 1 | `_dl_call_fini` | `elf/elf/dl-call_fini.c` |

##### `HIST_countFast_wksp` (`./lib/compress/hist.c`)

| Change | Delta |      % |          Instructions | Calls | Caller                          | Location                                   |
| -----: | ----: | -----: | --------------------: | ----: | ------------------------------- | ------------------------------------------ |
|    ~0% |  +488 | 100.0% | 1,935,430 → 1,935,918 |     8 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c`           |
|    ~0% |  +409 |  66.2% | 1,280,691 → 1,281,100 |    16 | `ZSTD_buildCTable`              | `./lib/compress/zstd_compress_sequences.c` |

##### `ZSTD_buildCTable` (`./lib/compress/zstd_compress_sequences.c`)

| Change | Delta |      % |          Instructions | Calls | Caller                     | Location                |
| -----: | ----: | -----: | --------------------: | ----: | -------------------------- | ----------------------- |
|    ~0% |  +439 | 100.0% | 1,376,670 → 1,377,109 |    24 | `HIST_count_parallel_wksp` | `./lib/compress/hist.c` |

##### `ZSTD_encodeSequences` (`./lib/common/bitstream.h`)

| Change | Delta |      % |            Instructions | Calls | Caller                 | Location                   |
| -----: | ----: | -----: | ----------------------: | ----: | ---------------------- | -------------------------- |
|    ~0% |  +396 | 100.0% | 12,116,392 → 12,116,788 |     8 | `ZSTD_encodeSequences` | `./lib/common/bitstream.h` |
|    ~0% |  +396 | 100.0% | 12,117,184 → 12,117,580 |     8 | `ZSTD_encodeSequences` | `./lib/common/mem.h`       |

##### `ZSTD_encodeSequences` (`./lib/common/mem.h`)

| Change | Delta |      % |            Instructions | Calls | Caller                 | Location                                   |
| -----: | ----: | -----: | ----------------------: | ----: | ---------------------- | ------------------------------------------ |
|    ~0% |  +396 | 100.0% | 12,118,064 → 12,118,460 |     8 | `ZSTD_encodeSequences` | `./lib/compress/zstd_compress_sequences.c` |

##### `ZSTD_checkCParams` (`./lib/compress/zstd_compress.c`)

| Change | Delta |             % | Instructions | Calls | Caller                                 | Location                         |
| -----: | ----: | ------------: | -----------: | ----: | -------------------------------------- | -------------------------------- |
|    new |  +251 | 0.0% → 100.0% |      0 → 251 | 0 → 1 | `ZSTD_compressBegin_advanced_internal` | `./lib/compress/zstd_compress.c` |

##### `FSE_buildCTable_wksp` (`./lib/compress/fse_compress.c`)

| Change | Delta |     % |      Instructions | Calls | Caller                 | Location                        |
| -----: | ----: | ----: | ----------------: | ----: | ---------------------- | ------------------------------- |
|  +0.1% |  +141 | 91.6% | 228,349 → 228,490 |    32 | `FSE_buildCTable_wksp` | `./lib/compress/fse_compress.c` |

##### `__GI___tunables_init` (`elf/elf/dl-tunables.c`)

| Change | Delta |      % |    Instructions | Calls | Caller             | Location                              |
| -----: | ----: | -----: | --------------: | ----: | ------------------ | ------------------------------------- |
|  +0.1% |   +55 | 100.0% | 85,718 → 85,773 |     1 | `_dl_sysdep_start` | `sysdeps/unix/sysv/linux/dl-sysdep.c` |

##### `_dl_start` (`elf/elf/do-rel.h`)

| Change | Delta |      % |    Instructions | Calls | Caller      | Location                 |
| -----: | ----: | -----: | --------------: | ----: | ----------- | ------------------------ |
|  +0.1% |   +55 |  99.6% | 86,086 → 86,141 |     1 | `_dl_start` | `elf/elf/do-rel.h`       |
|  +0.1% |   +55 | 100.0% | 86,446 → 86,501 |     1 | `_dl_start` | `elf/get-dynamic-info.h` |

##### `_dl_start` (`elf/get-dynamic-info.h`)

| Change | Delta |      % |    Instructions | Calls | Caller      | Location                 |
| -----: | ----: | -----: | --------------: | ----: | ----------- | ------------------------ |
|  +0.1% |   +55 | 100.0% | 86,681 → 86,736 |     1 | `_dl_start` | `elf/elf/rtld.c`         |
|  +0.1% |   +55 |  99.9% | 86,613 → 86,668 |     1 | `_dl_start` | `elf/get-dynamic-info.h` |

##### `_dl_sysdep_start` (`sysdeps/unix/sysv/linux/aarch64/cpu-features.c`)

| Change | Delta |      % |    Instructions | Calls | Caller                 | Location                |
| -----: | ----: | -----: | --------------: | ----: | ---------------------- | ----------------------- |
|  +0.1% |   +55 | 100.0% | 80,883 → 80,938 |     1 | `__GI___tunables_init` | `elf/elf/dl-tunables.c` |

##### `_dl_sysdep_start` (`sysdeps/unix/sysv/linux/dl-sysdep.c`)

| Change | Delta |      % |    Instructions | Calls | Caller      | Location         |
| -----: | ----: | -----: | --------------: | ----: | ----------- | ---------------- |
|  +0.1% |   +55 | 100.0% | 86,003 → 86,058 |     1 | `_dl_start` | `elf/elf/rtld.c` |

##### `dl_main` (`elf/elf/rtld.c`)

| Change | Delta |      % |    Instructions | Calls | Caller             | Location                                         |
| -----: | ----: | -----: | --------------: | ----: | ------------------ | ------------------------------------------------ |
|  +0.1% |   +55 | 100.0% | 80,782 → 80,837 |     1 | `_dl_sysdep_start` | `sysdeps/unix/sysv/linux/aarch64/cpu-features.c` |
|  +0.1% |   +55 |  99.9% | 80,722 → 80,777 |     1 | `dl_main`          | `elf/elf/rtld.c`                                 |

##### `handle_preload_list` (`elf/elf/rtld.c`)

| Change | Delta |     % |  Instructions | Calls | Caller                | Location         |
| -----: | ----: | ----: | ------------: | ----: | --------------------- | ---------------- |
|  +0.5% |   +13 | 99.1% | 2,503 → 2,516 |     1 | `handle_preload_list` | `elf/elf/rtld.c` |

##### `strcspn` (`string/string/strcspn.c`)

| Change | Delta |      % | Instructions | Calls | Caller                | Location         |
| -----: | ----: | -----: | -----------: | ----: | --------------------- | ---------------- |
|  +6.1% |   +13 | 100.0% |    214 → 227 |     1 | `handle_preload_list` | `elf/elf/rtld.c` |

##### `0x000000000010c580` (`<unknown>`)

| Change | Delta |             % | Instructions | Calls | Caller              | Location                     |
| -----: | ----: | ------------: | -----------: | ----: | ------------------- | ---------------------------- |
|    new |   +10 | 0.0% → 100.0% |       0 → 10 | 0 → 1 | `__internal_atexit` | `stdlib/stdlib/cxa_atexit.c` |

##### `calloc` (`malloc/malloc/malloc.c`)

| Change | Delta |             % | Instructions | Calls | Caller                | Location                          |
| -----: | ----: | ------------: | -----------: | ----: | --------------------- | --------------------------------- |
|  +0.8% |    +5 | 26.2% → 26.4% |    627 → 632 |     1 | `_dl_runtime_resolve` | `sysdeps/aarch64/dl-trampoline.S` |

##### `HIST_count_wksp` (`./lib/compress/hist.c`)

| Change |  Delta |      % |      Instructions | Calls | Caller                  | Location                        |
| -----: | -----: | -----: | ----------------: | ----: | ----------------------- | ------------------------------- |
|  -0.6% | -5,023 | 100.0% | 894,080 → 889,057 |     8 | `HUF_compress_internal` | `./lib/compress/huf_compress.c` |

##### `HUF_compress_internal` (`./lib/compress/huf_compress.c`)

| Change |  Delta |             % |      Instructions | Calls | Caller                     | Location                        |
| -----: | -----: | ------------: | ----------------: | ----: | -------------------------- | ------------------------------- |
|  -0.6% | -5,023 |        100.0% | 894,608 → 889,585 |     8 | `HUF_compress4X_repeat`    | `./lib/compress/huf_compress.c` |
|  -0.6% | -2,841 | 49.4% → 49.3% | 441,661 → 438,820 |     7 | `HIST_count_parallel_wksp` | `./lib/compress/hist.c`         |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

| Change |  Delta |     % |      Instructions | Calls | Caller                  | Location                                  |
| -----: | -----: | ----: | ----------------: | ----: | ----------------------- | ----------------------------------------- |
|  -0.6% | -5,023 | 99.7% | 895,240 → 890,217 |     8 | `ZSTD_compressLiterals` | `./lib/compress/zstd_compress_literals.c` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

| Change |  Delta |             % |          Instructions | Calls | Caller                | Location                |
| -----: | -----: | ------------: | --------------------: | ----: | --------------------- | ----------------------- |
|  -0.6% | -5,023 | 31.6% → 31.5% |     893,896 → 888,873 |     8 | `HIST_count_wksp`     | `./lib/compress/hist.c` |
|    ~0% |   +488 | 68.4% → 68.5% | 1,935,358 → 1,935,846 |    24 | `HIST_countFast_wksp` | `./lib/compress/hist.c` |

##### `HUF_compress1X_usingCTable_internal.constprop.0` (`./lib/compress/huf_compress.c`)

| Change |  Delta |      % |      Instructions | Calls | Caller                                            | Location                        |
| -----: | -----: | -----: | ----------------: | ----: | ------------------------------------------------- | ------------------------------- |
|  -0.7% | -3,124 | 100.0% | 428,768 → 425,644 |     8 | `HUF_compressCTable_internal.isra.0`              | `./lib/compress/huf_compress.c` |
|  -0.7% | -2,353 |  75.0% | 321,697 → 319,344 |    16 | `HUF_compress1X_usingCTable_internal.constprop.0` | `./lib/compress/huf_compress.c` |

##### `0x0000000000008740` (`./programs/zstd`)

|  Change | Delta |             % | Instructions | Calls | Caller          | Location                 |
| ------: | ----: | ------------: | -----------: | ----: | --------------- | ------------------------ |
| removed |  -822 | 100.0% → 0.0% |      822 → 0 | 1 → 0 | `_dl_call_fini` | `elf/elf/dl-call_fini.c` |

##### `HUF_simpleQuickSort` (`./lib/compress/huf_compress.c`)

| Change | Delta |  % | Instructions |   Calls | Caller                 | Location                        |
| -----: | ----: | -: | -----------: | ------: | ---------------------- | ------------------------------- |
|      — |     — |  — |            — | 17 → 15 | `HUF_simpleQuickSort`  | `./lib/compress/huf_compress.c` |
|      — |     — |  — |            — |  9 → 10 | `HUF_buildCTable_wksp` | `./lib/compress/huf_compress.c` |

##### `ZSTD_seqToCodes` (`./lib/compress/zstd_compress_internal.h`)

| Change | Delta |      % |          Instructions | Calls | Caller            | Location                         |
| -----: | ----: | -----: | --------------------: | ----: | ----------------- | -------------------------------- |
|    ~0% |  -279 | 100.0% | 1,370,282 → 1,370,003 |     8 | `ZSTD_seqToCodes` | `./lib/compress/zstd_compress.c` |

##### `(below main)` (`./programs/zstd`)

| Change | Delta |      % |      Instructions | Calls | Caller     | Location            |
| -----: | ----: | -----: | ----------------: | ----: | ---------- | ------------------- |
|  -0.1% |  -241 | 100.0% | 276,150 → 275,909 |     1 | `_dl_init` | `elf/elf/dl-init.c` |

##### `(below main)` (`sysdeps/nptl/libc_start_call_main.h`)

| Change | Delta |      % |      Instructions | Calls | Caller                          | Location           |
| -----: | ----: | -----: | ----------------: | ----: | ------------------------------- | ------------------ |
|  -0.1% |  -241 | 100.0% | 274,544 → 274,303 |     1 | `__libc_start_main@@GLIBC_2.34` | `csu/libc-start.c` |

##### `FIO_createContext` (`./programs/fileio.c`)

| Change | Delta |      % |      Instructions | Calls | Caller                  | Location              |
| -----: | ----: | -----: | ----------------: | ----: | ----------------------- | --------------------- |
|  -0.1% |  -241 | 100.0% | 269,326 → 269,085 |     1 | `FIO_createPreferences` | `./programs/fileio.c` |

##### `FIO_createPreferences` (`./programs/fileio.c`)

| Change | Delta |      % |      Instructions | Calls | Caller | Location               |
| -----: | ----: | -----: | ----------------: | ----: | ------ | ---------------------- |
|  -0.1% |  -241 | 100.0% | 271,657 → 271,416 |     1 | `main` | `./programs/zstdcli.c` |

##### `__cxa_atexit` (`stdlib/stdlib/cxa_atexit.c`)

| Change | Delta |      % |      Instructions | Calls | Caller                          | Location           |
| -----: | ----: | -----: | ----------------: | ----: | ------------------------------- | ------------------ |
|  -0.1% |  -241 | 100.0% | 275,425 → 275,184 |     1 | `__libc_start_main@@GLIBC_2.34` | `csu/libc-start.c` |

##### `__internal_atexit` (`stdlib/stdlib/cxa_atexit.c`)

| Change | Delta |      % |      Instructions | Calls | Caller         | Location                     |
| -----: | ----: | -----: | ----------------: | ----: | -------------- | ---------------------------- |
|  -0.1% |  -241 | 100.0% | 275,422 → 275,181 |     1 | `__cxa_atexit` | `stdlib/stdlib/cxa_atexit.c` |

##### `__libc_start_main@@GLIBC_2.34` (`csu/libc-start.c`)

| Change | Delta |      % |      Instructions | Calls | Caller                | Location                          |
| -----: | ----: | -----: | ----------------: | ----: | --------------------- | --------------------------------- |
|  -0.1% |  -241 |  99.9% | 275,296 → 275,055 |     1 | `__internal_atexit`   | `stdlib/stdlib/cxa_atexit.c`      |
|  -0.1% |  -241 | 100.0% | 275,441 → 275,200 |     1 | `_dl_runtime_resolve` | `sysdeps/aarch64/dl-trampoline.S` |

##### `_dl_init` (`elf/elf/dl-init.c`)

| Change | Delta |      % |      Instructions | Calls | Caller      | Location         |
| -----: | ----: | -----: | ----------------: | ----: | ----------- | ---------------- |
|  -0.1% |  -241 | 100.0% | 277,173 → 276,932 |     1 | `_dl_start` | `elf/elf/rtld.c` |

##### `_dl_runtime_resolve` (`sysdeps/aarch64/dl-trampoline.S`)

|  Change | Delta |           % |      Instructions | Calls | Caller               | Location                         |
| ------: | ----: | ----------: | ----------------: | ----: | -------------------- | -------------------------------- |
| removed |  -775 | 0.3% → 0.0% |           775 → 0 | 1 → 0 | `0x0000000000008740` | `./programs/zstd`                |
|     new |  +775 | 0.0% → 0.3% |           0 → 775 | 0 → 1 | `0x0000000000008840` | `./programs/zstd`                |
|   -0.1% |  -241 |       97.4% | 276,129 → 275,888 |     1 | `(below main)`       | `./programs/zstd`                |
|   +0.4% |    +5 |        0.4% |     1,212 → 1,217 |     1 | `ZSTD_createCCtx`    | `./lib/compress/zstd_compress.c` |
|   +0.5% |    +5 |        0.4% |     1,054 → 1,059 |     1 | `malloc`             | `malloc/malloc/malloc.c`         |

##### `main` (`./programs/zstdcli.c`)

| Change | Delta |      % |      Instructions | Calls | Caller              | Location                              |
| -----: | ----: | -----: | ----------------: | ----: | ------------------- | ------------------------------------- |
|  -0.1% |  -241 | 100.0% | 274,481 → 274,240 |     1 | `(below main)`      | `sysdeps/nptl/libc_start_call_main.h` |
|  -0.1% |  -241 |  97.8% | 268,420 → 268,179 |     1 | `FIO_createContext` | `./programs/fileio.c`                 |

##### `ZSTD_seqToCodes` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % |          Instructions | Calls | Caller                          | Location                         |
| -----: | ----: | -----: | --------------------: | ----: | ------------------------------- | -------------------------------- |
|    ~0% |  -231 | 100.0% | 2,594,708 → 2,594,477 |     8 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

| Change | Delta |             % |      Instructions | Calls | Caller                 | Location              |
| -----: | ----: | ------------: | ----------------: | ----: | ---------------------- | --------------------- |
|    ~0% |   -98 |        100.0% | 235,987 → 235,889 |     1 | `FIO_createCResources` | `./programs/fileio.c` |
|    ~0% |   -25 | 92.9% → 93.0% | 219,348 → 219,323 |     1 | `UTIL_getFileSizeStat` | `./programs/util.c`   |

##### `FIO_compressFilename` (`./programs/fileio.c`)

| Change | Delta |    % |    Instructions | Calls | Caller                         | Location              |
| -----: | ----: | ---: | --------------: | ----: | ------------------------------ | --------------------- |
|    ~0% |    +2 | 5.3% | 13,756 → 13,758 |     1 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `FIO_createCResources` (`./programs/fileio.c`)

| Change | Delta |      % |      Instructions | Calls | Caller             | Location            |
| -----: | ----: | -----: | ----------------: | ----: | ------------------ | ------------------- |
|    ~0% |   -94 | 100.0% | 259,082 → 258,988 |     1 | `UTIL_getFileSize` | `./programs/util.c` |

##### `UTIL_getFileSize` (`./programs/util.c`)

| Change | Delta |      % |      Instructions | Calls | Caller                 | Location              |
| -----: | ----: | -----: | ----------------: | ----: | ---------------------- | --------------------- |
|    ~0% |   -94 | 100.0% | 259,761 → 259,667 |     1 | `FIO_compressFilename` | `./programs/fileio.c` |

##### `_dl_start` (`elf/elf/rtld.c`)

| Change | Delta |      % |      Instructions | Calls | Caller         | Location                     |
| -----: | ----: | -----: | ----------------: | ----: | -------------- | ---------------------------- |
|  -0.1% |  -186 | 100.0% | 363,936 → 363,750 |     1 | `(below main)` | `sysdeps/aarch64/dl-start.S` |
|  +0.1% |   +55 |  23.7% |   86,071 → 86,126 |     1 | `_dl_start`    | `elf/elf/do-rel.h`           |

##### `strcmp (libc.so.6)` (`sysdeps/aarch64/strcmp.S`)

| Change | Delta |             % | Instructions | Calls | Caller                         | Location                      |
| -----: | ----: | ------------: | -----------: | ----: | ------------------------------ | ----------------------------- |
| -54.3% |   -50 | 24.3% → 16.5% |      92 → 42 |     2 | `FIO_openSrcFile`              | `./programs/fileio.c`         |
| -37.3% |   -25 | 17.7% → 16.5% |      67 → 42 |     2 | `AIO_ReadPool_setFile`         | `./programs/fileio_asyncio.c` |
| -54.3% |   -25 |  12.1% → 8.3% |      46 → 21 |     1 | `FIO_compressFilename_srcFile` | `./programs/fileio.c`         |
| -28.4% |   -25 | 23.2% → 24.8% |      88 → 63 |     3 | `main`                         | `./programs/zstdcli.c`        |

##### `getenv` (`stdlib/stdlib/getenv.c`)

|  Change | Delta |            % | Instructions | Calls | Caller                        | Location            |
| ------: | ----: | -----------: | -----------: | ----: | ----------------------------- | ------------------- |
| removed |  -106 | 50.0% → 0.0% |      106 → 0 | 1 → 0 | `UTIL_allocateFileNamesTable` | `./programs/util.c` |

##### `__GI_memcpy` (`sysdeps/aarch64/memcpy.S`)

| Change | Delta |     % |      Instructions | Calls | Caller                          | Location                           |
| -----: | ----: | ----: | ----------------: | ----: | ------------------------------- | ---------------------------------- |
|    ~0% |   -32 | 88.1% | 161,300 → 161,268 |    10 | `ZSTDMT_compressStream_generic` | `./lib/compress/zstdmt_compress.c` |
|  -4.6% |   -32 |  0.4% |         690 → 658 |     3 | `_IO_default_xsputn`            | `libio/libio/genops.c`             |

##### `new_do_write` (`libio/libio/fileops.c`)

| Change | Delta |             % |  Instructions | Calls | Caller                     | Location                |
| -----: | ----: | ------------: | ------------: | ----: | -------------------------- | ----------------------- |
|  -2.0% |   -32 | 84.4% → 84.1% | 1,574 → 1,542 |     5 | `_IO_do_write@@GLIBC_2.17` | `libio/libio/fileops.c` |

##### `__GI_strlen` (`sysdeps/aarch64/strlen.S`)

| Change | Delta |      % | Instructions | Calls | Caller   | Location                 |
| -----: | ----: | -----: | -----------: | ----: | -------- | ------------------------ |
| -50.0% |   -20 | 100.0% |      40 → 20 | 2 → 1 | `getenv` | `stdlib/stdlib/getenv.c` |

##### `0x000000000010c4e8` (`<unknown>`)

|  Change | Delta |             % | Instructions | Calls | Caller              | Location                     |
| ------: | ----: | ------------: | -----------: | ----: | ------------------- | ---------------------------- |
| removed |   -10 | 100.0% → 0.0% |       10 → 0 | 1 → 0 | `__internal_atexit` | `stdlib/stdlib/cxa_atexit.c` |

#### Callees

Callees with the largest change in contribution to each function's total instructions. Inlining can make callee attribution imprecise.

##### `ZSTD_compress_frameChunk` (`./lib/compress/zstd_compress.c`)

| Change |    Delta |             % |            Instructions | Calls | Callee                         | Location                         |
| -----: | -------: | ------------: | ----------------------: | ----: | ------------------------------ | -------------------------------- |
|  +2.5% | +925,823 | 98.0% → 98.1% | 37,593,868 → 38,519,691 |     2 | `ZSTD_compress_frameChunk`     | `./lib/compress/zstd_compress.c` |
| -87.5% |      -42 |         <0.1% |                  48 → 6 | 8 → 1 | `ZSTD_overflowCorrectIfNeeded` | `./lib/compress/zstd_compress.c` |
|      — |        — |             — |                       — | 8 → 1 | `ZSTD_compressBlock_internal`  | `./lib/compress/zstd_compress.c` |
|    new |        — |             — |                       — | 0 → 7 | `ZSTD_splitBlock`              | `./lib/compress/zstd_preSplit.c` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

| Change |    Delta |            % | Instructions | Calls | Callee                           | Location                         |
| -----: | -------: | -----------: | -----------: | ----: | -------------------------------- | -------------------------------- |
|    new | +753,709 | 0.0% → 99.9% |  0 → 753,709 | 0 → 1 | `ZSTD_XXH64_update`              | `./lib/common/xxhash.h`          |
|      — |        — |            — |            — | 2 → 3 | `pthread_mutex_lock@@GLIBC_2.17` | `nptl/nptl/pthread_mutex_lock.c` |

##### `ZSTD_recordFingerprint_43` (`./lib/compress/zstd_preSplit.c`)

| Change |    Delta |            % | Instructions |   Calls | Callee                      | Location                         |
| -----: | -------: | -----------: | -----------: | ------: | --------------------------- | -------------------------------- |
|    new | +613,655 | 0.0% → 98.3% |  0 → 613,655 |   0 → 7 | `ZSTD_recordFingerprint_43` | `./lib/compress/zstd_preSplit.c` |
|    new |  +10,976 |  0.0% → 1.8% |   0 → 10,976 | 0 → 112 | `__GI_memset`               | `sysdeps/aarch64/memset.S`       |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress.c`)

| Change |    Delta |      % |            Instructions | Calls | Callee                    | Location                                  |
| -----: | -------: | -----: | ----------------------: | ----: | ------------------------- | ----------------------------------------- |
|  +2.8% | +518,717 | 100.0% | 18,651,568 → 19,170,285 |     1 | `ZSTD_compressEnd_public` | `./lib/compress/zstd_compress_internal.h` |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress_internal.h`)

| Change |    Delta |      % |            Instructions | Calls | Callee                     | Location                         |
| -----: | -------: | -----: | ----------------------: | ----: | -------------------------- | -------------------------------- |
|  +2.8% | +518,717 | 100.0% | 18,651,550 → 19,170,267 |     1 | `ZSTD_compress_frameChunk` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_splitBlock` (`./lib/compress/zstd_preSplit.c`)

| Change |    Delta |             % | Instructions | Calls | Callee                         | Location                         |
| -----: | -------: | ------------: | -----------: | ----: | ------------------------------ | -------------------------------- |
|    new | +624,008 | 0.0% → 138.8% |  0 → 624,008 | 0 → 7 | `ZSTD_recordFingerprint_43`    | `./lib/compress/zstd_preSplit.c` |
|    new |   +4,606 |   0.0% → 1.0% |    0 → 4,606 | 0 → 7 | `__GI_memset`                  | `sysdeps/aarch64/memset.S`       |
|    new |      +42 |  0.0% → <0.1% |       0 → 42 | 0 → 7 | `ZSTD_overflowCorrectIfNeeded` | `./lib/compress/zstd_compress.c` |
|    new |        — |             — |            — | 0 → 7 | `ZSTD_compressBlock_internal`  | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressContinue_public` (`./lib/compress/zstd_compress.c`)

| Change |    Delta |      % |            Instructions | Calls | Callee                         | Location                                  |
| -----: | -------: | -----: | ----------------------: | ----: | ------------------------------ | ----------------------------------------- |
|  +2.1% | +407,106 | 100.0% | 19,696,318 → 20,103,424 |     1 | `ZSTD_compressContinue_public` | `./lib/compress/zstd_compress_internal.h` |
|  +2.1% | +407,106 | 100.0% | 19,696,277 → 20,103,383 |     1 | `ZSTD_compress_frameChunk`     | `./lib/compress/zstd_compress.c`          |

##### `ZSTD_compressContinue_public` (`./lib/compress/zstd_compress_internal.h`)

| Change |    Delta |      % |            Instructions | Calls | Callee                         | Location                         |
| -----: | -------: | -----: | ----------------------: | ----: | ------------------------------ | -------------------------------- |
|  +2.1% | +407,106 | 100.0% | 19,696,287 → 20,103,393 |     1 | `ZSTD_compressContinue_public` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_compress_internal.h`)

| Change |    Delta |      % |            Instructions |             Calls | Callee                          | Location                                  |
| -----: | -------: | -----: | ----------------------: | ----------------: | ------------------------------- | ----------------------------------------- |
|  +1.5% | +301,189 | 100.0% | 20,042,901 → 20,344,090 |                 8 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h` |
|      — |        — |      — |                       — | 122,208 → 122,214 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_double_fast.c`       |

##### `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`)

| Change |    Delta |      % |            Instructions | Calls | Callee                          | Location                            |
| -----: | -------: | -----: | ----------------------: | ----: | ------------------------------- | ----------------------------------- |
|  +1.5% | +301,173 | 100.0% | 20,043,888 → 20,345,061 |     8 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_double_fast.c` |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_double_fast.c`)

| Change |    Delta |      % |            Instructions |             Calls | Callee                          | Location                                  |
| -----: | -------: | -----: | ----------------------: | ----------------: | ------------------------------- | ----------------------------------------- |
|  +1.5% | +301,189 | 100.0% | 20,043,157 → 20,344,346 | 122,209 → 122,215 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h` |

##### `0x0000000000008840` (`./programs/zstd`)

| Change | Delta |            % | Instructions | Calls | Callee                | Location                          |
| -----: | ----: | -----------: | -----------: | ----: | --------------------- | --------------------------------- |
|    new |  +775 | 0.0% → 94.3% |      0 → 775 | 0 → 1 | `_dl_runtime_resolve` | `sysdeps/aarch64/dl-trampoline.S` |
|    new |   +12 |  0.0% → 1.5% |       0 → 12 | 0 → 1 | `0x00000000000087d0`  | `./programs/zstd`                 |

##### `HIST_countFast_wksp` (`./lib/compress/hist.c`)

| Change | Delta |      % |          Instructions | Calls | Callee                     | Location                |
| -----: | ----: | -----: | --------------------: | ----: | -------------------------- | ----------------------- |
|    ~0% |  +488 | 100.0% | 1,935,358 → 1,935,846 |    24 | `HIST_count_parallel_wksp` | `./lib/compress/hist.c` |

##### `ZSTD_buildCTable` (`./lib/compress/zstd_compress_sequences.c`)

| Change | Delta |     % |          Instructions | Calls | Callee                | Location                        |
| -----: | ----: | ----: | --------------------: | ----: | --------------------- | ------------------------------- |
|    ~0% |  +409 | 93.0% | 1,280,691 → 1,281,100 |    16 | `HIST_countFast_wksp` | `./lib/compress/hist.c`         |
|    ~0% |   +30 |  6.9% |       95,363 → 95,393 |    24 | `FSE_normalizeCount`  | `./lib/compress/fse_compress.c` |

##### `ZSTD_encodeSequences` (`./lib/common/bitstream.h`)

| Change | Delta |      % |            Instructions | Calls | Callee                 | Location                   |
| -----: | ----: | -----: | ----------------------: | ----: | ---------------------- | -------------------------- |
|    ~0% |  +396 | 100.0% | 12,116,392 → 12,116,788 |     8 | `ZSTD_encodeSequences` | `./lib/common/bitstream.h` |

##### `ZSTD_encodeSequences` (`./lib/common/mem.h`)

| Change | Delta |      % |            Instructions | Calls | Callee                 | Location                   |
| -----: | ----: | -----: | ----------------------: | ----: | ---------------------- | -------------------------- |
|    ~0% |  +396 | 100.0% | 12,117,184 → 12,117,580 |     8 | `ZSTD_encodeSequences` | `./lib/common/bitstream.h` |

##### `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`)

| Change | Delta |      % |            Instructions | Calls | Callee                 | Location             |
| -----: | ----: | -----: | ----------------------: | ----: | ---------------------- | -------------------- |
|    ~0% |  +396 | 100.0% | 12,118,064 → 12,118,460 |     8 | `ZSTD_encodeSequences` | `./lib/common/mem.h` |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

| Change | Delta |     % |          Instructions | Calls | Callee                | Location                         |
| -----: | ----: | ----: | --------------------: | ----: | --------------------- | -------------------------------- |
|    ~0% |  +488 | 42.7% | 1,935,430 → 1,935,918 |     8 | `HIST_countFast_wksp` | `./lib/compress/hist.c`          |
|    ~0% |  -231 | 57.3% | 2,594,708 → 2,594,477 |     8 | `ZSTD_seqToCodes`     | `./lib/compress/zstd_compress.c` |

##### `ZSTD_checkCParams` (`./lib/compress/zstd_compress.c`)

| Change | Delta |            % | Instructions | Calls | Callee                  | Location                         |
| -----: | ----: | -----------: | -----------: | ----: | ----------------------- | -------------------------------- |
|    new |  +175 | 0.0% → 69.7% |      0 → 175 | 0 → 7 | `ZSTD_cParam_getBounds` | `./lib/compress/zstd_compress.c` |

##### `FSE_buildCTable_wksp` (`./lib/compress/fse_compress.c`)

| Change | Delta |     % |      Instructions | Calls | Callee                 | Location                        |
| -----: | ----: | ----: | ----------------: | ----: | ---------------------- | ------------------------------- |
|  +0.1% |  +141 | 91.6% | 228,349 → 228,490 |    32 | `FSE_buildCTable_wksp` | `./lib/compress/fse_compress.c` |

##### `__GI___tunables_init` (`elf/elf/dl-tunables.c`)

| Change | Delta |     % |    Instructions | Calls | Callee             | Location                                         |
| -----: | ----: | ----: | --------------: | ----: | ------------------ | ------------------------------------------------ |
|  +0.1% |   +55 | 94.4% | 80,883 → 80,938 |     1 | `_dl_sysdep_start` | `sysdeps/unix/sysv/linux/aarch64/cpu-features.c` |

##### `_dl_start` (`elf/elf/do-rel.h`)

| Change | Delta |     % |    Instructions | Calls | Callee      | Location           |
| -----: | ----: | ----: | --------------: | ----: | ----------- | ------------------ |
|  +0.1% |   +55 | 99.6% | 86,086 → 86,141 |     1 | `_dl_start` | `elf/elf/do-rel.h` |
|  +0.1% |   +55 | 99.6% | 86,071 → 86,126 |     1 | `_dl_start` | `elf/elf/rtld.c`   |

##### `_dl_start` (`elf/get-dynamic-info.h`)

| Change | Delta |     % |    Instructions | Calls | Callee      | Location                 |
| -----: | ----: | ----: | --------------: | ----: | ----------- | ------------------------ |
|  +0.1% |   +55 | 99.7% | 86,446 → 86,501 |     1 | `_dl_start` | `elf/elf/do-rel.h`       |
|  +0.1% |   +55 | 99.9% | 86,613 → 86,668 |     1 | `_dl_start` | `elf/get-dynamic-info.h` |

##### `_dl_sysdep_start` (`sysdeps/unix/sysv/linux/aarch64/cpu-features.c`)

| Change | Delta |     % |    Instructions | Calls | Callee    | Location         |
| -----: | ----: | ----: | --------------: | ----: | --------- | ---------------- |
|  +0.1% |   +55 | 99.9% | 80,782 → 80,837 |     1 | `dl_main` | `elf/elf/rtld.c` |

##### `_dl_sysdep_start` (`sysdeps/unix/sysv/linux/dl-sysdep.c`)

| Change | Delta |     % |    Instructions | Calls | Callee                 | Location                |
| -----: | ----: | ----: | --------------: | ----: | ---------------------- | ----------------------- |
|  +0.1% |   +55 | 99.7% | 85,718 → 85,773 |     1 | `__GI___tunables_init` | `elf/elf/dl-tunables.c` |

##### `dl_main` (`elf/elf/rtld.c`)

| Change | Delta |     % |    Instructions | Calls | Callee    | Location         |
| -----: | ----: | ----: | --------------: | ----: | --------- | ---------------- |
|  +0.1% |   +55 | 99.9% | 80,722 → 80,777 |     1 | `dl_main` | `elf/elf/rtld.c` |

##### `handle_preload_list` (`elf/elf/rtld.c`)

| Change | Delta |           % |  Instructions | Calls | Callee                | Location                  |
| -----: | ----: | ----------: | ------------: | ----: | --------------------- | ------------------------- |
|  +0.5% |   +13 |       99.1% | 2,503 → 2,516 |     1 | `handle_preload_list` | `elf/elf/rtld.c`          |
|  +6.1% |   +13 | 8.5% → 8.9% |     214 → 227 |     1 | `strcspn`             | `string/string/strcspn.c` |

##### `0x000000000010c580` (`<unknown>`)

| Change | Delta |            % | Instructions | Calls | Callee         | Location          |
| -----: | ----: | -----------: | -----------: | ----: | -------------- | ----------------- |
|    new |    +4 | 0.0% → 40.0% |        0 → 4 | 0 → 1 | `call_weak_fn` | `./programs/zstd` |

##### `malloc` (`malloc/malloc/malloc.c`)

| Change | Delta |     % |    Instructions | Calls | Callee                    | Location                          |
| -----: | ----: | ----: | --------------: | ----: | ------------------------- | --------------------------------- |
|  +0.5% |    +5 |  1.6% |   1,054 → 1,059 |     1 | `_dl_runtime_resolve`     | `sysdeps/aarch64/dl-trampoline.S` |
|    ~0% |    +4 | 95.9% | 61,786 → 61,790 |     1 | `ZSTD_resetCCtx_internal` | `./lib/compress/zstd_cwksp.h`     |

##### `HIST_count_wksp` (`./lib/compress/hist.c`)

| Change |  Delta |      % |      Instructions | Calls | Callee                     | Location                |
| -----: | -----: | -----: | ----------------: | ----: | -------------------------- | ----------------------- |
|  -0.6% | -5,023 | 100.0% | 893,896 → 888,873 |     8 | `HIST_count_parallel_wksp` | `./lib/compress/hist.c` |

##### `HUF_compress4X_repeat` (`./lib/compress/huf_compress.c`)

| Change |  Delta |      % |      Instructions | Calls | Callee                  | Location                        |
| -----: | -----: | -----: | ----------------: | ----: | ----------------------- | ------------------------------- |
|  -0.6% | -5,023 | 100.0% | 894,608 → 889,585 |     8 | `HUF_compress_internal` | `./lib/compress/huf_compress.c` |

##### `HUF_compress_internal` (`./lib/compress/huf_compress.c`)

| Change |  Delta |     % |      Instructions | Calls | Callee            | Location                |
| -----: | -----: | ----: | ----------------: | ----: | ----------------- | ----------------------- |
|  -0.6% | -5,023 | 99.9% | 894,080 → 889,057 |     8 | `HIST_count_wksp` | `./lib/compress/hist.c` |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

| Change |  Delta |     % |      Instructions | Calls | Callee                  | Location                                  |
| -----: | -----: | ----: | ----------------: | ----: | ----------------------- | ----------------------------------------- |
|  -0.6% | -5,023 | 99.7% | 895,240 → 890,217 |     8 | `ZSTD_compressLiterals` | `./lib/compress/zstd_compress_literals.c` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

| Change |  Delta |             % |          Instructions | Calls | Callee                  | Location                                   |
| -----: | -----: | ------------: | --------------------: | ----: | ----------------------- | ------------------------------------------ |
|  -0.6% | -2,841 | 15.6% → 15.5% |     441,661 → 438,820 |     7 | `HUF_compress_internal` | `./lib/compress/huf_compress.c`            |
|    ~0% |   +439 | 48.7% → 48.8% | 1,376,670 → 1,377,109 |    24 | `ZSTD_buildCTable`      | `./lib/compress/zstd_compress_sequences.c` |
|    ~0% |    -65 |          5.4% |     153,989 → 153,924 |     1 | `HUF_buildCTable_wksp`  | `./lib/compress/huf_compress.c`            |

##### `HUF_compress1X_usingCTable_internal.constprop.0` (`./lib/compress/huf_compress.c`)

| Change |  Delta |     % |      Instructions | Calls | Callee                                            | Location                        |
| -----: | -----: | ----: | ----------------: | ----: | ------------------------------------------------- | ------------------------------- |
|  -0.7% | -2,353 | 75.0% | 321,697 → 319,344 |    16 | `HUF_compress1X_usingCTable_internal.constprop.0` | `./lib/compress/huf_compress.c` |

##### `HUF_compressCTable_internal.isra.0` (`./lib/compress/huf_compress.c`)

| Change |  Delta |     % |      Instructions | Calls | Callee                                            | Location                        |
| -----: | -----: | ----: | ----------------: | ----: | ------------------------------------------------- | ------------------------------- |
|  -0.7% | -3,124 | 99.9% | 428,768 → 425,644 |     8 | `HUF_compress1X_usingCTable_internal.constprop.0` | `./lib/compress/huf_compress.c` |

##### `0x0000000000008740` (`./programs/zstd`)

|  Change | Delta |            % | Instructions | Calls | Callee                | Location                          |
| ------: | ----: | -----------: | -----------: | ----: | --------------------- | --------------------------------- |
| removed |  -775 | 94.3% → 0.0% |      775 → 0 | 1 → 0 | `_dl_runtime_resolve` | `sysdeps/aarch64/dl-trampoline.S` |
| removed |   -12 |  1.5% → 0.0% |       12 → 0 | 1 → 0 | `0x00000000000086d0`  | `./programs/zstd`                 |

##### `HUF_simpleQuickSort` (`./lib/compress/huf_compress.c`)

| Change | Delta |  % | Instructions |   Calls | Callee                 | Location                        |
| -----: | ----: | -: | -----------: | ------: | ---------------------- | ------------------------------- |
|      — |     — |  — |            — | 17 → 15 | `HUF_simpleQuickSort`  | `./lib/compress/huf_compress.c` |
|      — |     — |  — |            — |   7 → 6 | `HUF_buildCTable_wksp` | `./lib/compress/huf_compress.c` |

##### `(below main)` (`./programs/zstd`)

| Change | Delta |      % |      Instructions | Calls | Callee                | Location                          |
| -----: | ----: | -----: | ----------------: | ----: | --------------------- | --------------------------------- |
|  -0.1% |  -241 | 100.0% | 276,129 → 275,888 |     1 | `_dl_runtime_resolve` | `sysdeps/aarch64/dl-trampoline.S` |

##### `(below main)` (`sysdeps/nptl/libc_start_call_main.h`)

| Change | Delta |      % |      Instructions | Calls | Callee | Location               |
| -----: | ----: | -----: | ----------------: | ----: | ------ | ---------------------- |
|  -0.1% |  -241 | 100.0% | 274,481 → 274,240 |     1 | `main` | `./programs/zstdcli.c` |

##### `FIO_createContext` (`./programs/fileio.c`)

| Change | Delta |     % |      Instructions | Calls | Callee | Location               |
| -----: | ----: | ----: | ----------------: | ----: | ------ | ---------------------- |
|  -0.1% |  -241 | 99.7% | 268,420 → 268,179 |     1 | `main` | `./programs/zstdcli.c` |

##### `FIO_createPreferences` (`./programs/fileio.c`)

| Change | Delta |     % |      Instructions | Calls | Callee              | Location              |
| -----: | ----: | ----: | ----------------: | ----: | ------------------- | --------------------- |
|  -0.1% |  -241 | 99.1% | 269,326 → 269,085 |     1 | `FIO_createContext` | `./programs/fileio.c` |

##### `__cxa_atexit` (`stdlib/stdlib/cxa_atexit.c`)

| Change | Delta |      % |      Instructions | Calls | Callee              | Location                     |
| -----: | ----: | -----: | ----------------: | ----: | ------------------- | ---------------------------- |
|  -0.1% |  -241 | 100.0% | 275,422 → 275,181 |     1 | `__internal_atexit` | `stdlib/stdlib/cxa_atexit.c` |

##### `__internal_atexit` (`stdlib/stdlib/cxa_atexit.c`)

|  Change | Delta |            % |      Instructions | Calls | Callee                          | Location           |
| ------: | ----: | -----------: | ----------------: | ----: | ------------------------------- | ------------------ |
|   -0.1% |  -241 |       100.0% | 275,296 → 275,055 |     1 | `__libc_start_main@@GLIBC_2.34` | `csu/libc-start.c` |
| removed |   -10 | <0.1% → 0.0% |            10 → 0 | 1 → 0 | `0x000000000010c4e8`            | `<unknown>`        |
|     new |   +10 | 0.0% → <0.1% |            0 → 10 | 0 → 1 | `0x000000000010c580`            | `<unknown>`        |

##### `__libc_start_main@@GLIBC_2.34` (`csu/libc-start.c`)

|  Change | Delta |            % |      Instructions | Calls | Callee               | Location                              |
| ------: | ----: | -----------: | ----------------: | ----: | -------------------- | ------------------------------------- |
|   -0.1% |  -241 |        99.7% | 274,544 → 274,303 |     1 | `(below main)`       | `sysdeps/nptl/libc_start_call_main.h` |
|   -0.1% |  -241 |       100.0% | 275,425 → 275,184 |     1 | `__cxa_atexit`       | `stdlib/stdlib/cxa_atexit.c`          |
| removed |   -11 | <0.1% → 0.0% |            11 → 0 | 1 → 0 | `0x0000000000008790` | `./programs/zstd`                     |
|     new |   +11 | 0.0% → <0.1% |            0 → 11 | 0 → 1 | `0x0000000000008890` | `./programs/zstd`                     |

##### `_dl_init` (`elf/elf/dl-init.c`)

| Change | Delta |     % |      Instructions | Calls | Callee         | Location          |
| -----: | ----: | ----: | ----------------: | ----: | -------------- | ----------------- |
|  -0.1% |  -241 | 99.6% | 276,150 → 275,909 |     1 | `(below main)` | `./programs/zstd` |

##### `_dl_runtime_resolve` (`sysdeps/aarch64/dl-trampoline.S`)

| Change | Delta |     % |      Instructions | Calls | Callee                          | Location                   |
| -----: | ----: | ----: | ----------------: | ----: | ------------------------------- | -------------------------- |
|  -0.1% |  -241 | 97.1% | 275,441 → 275,200 |     1 | `__libc_start_main@@GLIBC_2.34` | `csu/libc-start.c`         |
|  +1.2% |    +5 |  0.2% |         428 → 433 |     1 | `__GI_memset`                   | `sysdeps/aarch64/memset.S` |
|  +0.8% |    +5 |  0.2% |         627 → 632 |     1 | `calloc`                        | `malloc/malloc/malloc.c`   |

##### `main` (`./programs/zstdcli.c`)

| Change | Delta |     % |      Instructions | Calls | Callee                  | Location                   |
| -----: | ----: | ----: | ----------------: | ----: | ----------------------- | -------------------------- |
|  -0.1% |  -241 | 99.0% | 271,657 → 271,416 |     1 | `FIO_createPreferences` | `./programs/fileio.c`      |
| -28.4% |   -25 | <0.1% |           88 → 63 |     3 | `strcmp (libc.so.6)`    | `sysdeps/aarch64/strcmp.S` |

##### `ZSTD_seqToCodes` (`./lib/compress/zstd_compress.c`)

| Change | Delta |     % |          Instructions | Calls | Callee            | Location                                  |
| -----: | ----: | ----: | --------------------: | ----: | ----------------- | ----------------------------------------- |
|    ~0% |  -279 | 52.8% | 1,370,282 → 1,370,003 |     8 | `ZSTD_seqToCodes` | `./lib/compress/zstd_compress_internal.h` |

##### `UTIL_allocateFileNamesTable` (`./programs/util.c`)

|  Change | Delta |           % | Instructions | Calls | Callee   | Location                 |
| ------: | ----: | ----------: | -----------: | ----: | -------- | ------------------------ |
| removed |  -106 | 5.6% → 0.0% |      106 → 0 | 1 → 0 | `getenv` | `stdlib/stdlib/getenv.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

| Change | Delta |     % |      Instructions | Calls | Callee                 | Location                   |
| -----: | ----: | ----: | ----------------: | ----: | ---------------------- | -------------------------- |
|    ~0% |   -75 | 93.9% | 221,565 → 221,490 |     1 | `UTIL_stat`            | `./programs/util.c`        |
| -54.3% |   -25 | <0.1% |           46 → 21 |     1 | `strcmp (libc.so.6)`   | `sysdeps/aarch64/strcmp.S` |
|    ~0% |    +2 |  5.8% |   13,756 → 13,758 |     1 | `FIO_compressFilename` | `./programs/fileio.c`      |

##### `FIO_compressFilename` (`./programs/fileio.c`)

| Change | Delta |      % |      Instructions | Calls | Callee               | Location                      |
| -----: | ----: | -----: | ----------------: | ----: | -------------------- | ----------------------------- |
|    ~0% |   -94 | 100.0% | 259,761 → 259,667 |     1 | `UTIL_getFileSize`   | `./programs/util.c`           |
|    ~0% |    +2 |   5.3% |   13,754 → 13,756 |     1 | `AIO_WritePool_free` | `./programs/fileio_asyncio.c` |

##### `FIO_createCResources` (`./programs/fileio.c`)

| Change | Delta |     % |      Instructions | Calls | Callee                         | Location                         |
| -----: | ----: | ----: | ----------------: | ----: | ------------------------------ | -------------------------------- |
|    ~0% |   -98 | 91.1% | 235,987 → 235,889 |     1 | `FIO_compressFilename_srcFile` | `./programs/fileio.c`            |
|    ~0% |    +4 |  8.9% |   23,042 → 23,046 |     1 | `ZSTD_createCCtx`              | `./lib/compress/zstd_compress.c` |

##### `UTIL_getFileSize` (`./programs/util.c`)

| Change | Delta |     % |      Instructions | Calls | Callee                 | Location              |
| -----: | ----: | ----: | ----------------: | ----: | ---------------------- | --------------------- |
|    ~0% |   -94 | 99.7% | 259,082 → 258,988 |     1 | `FIO_createCResources` | `./programs/fileio.c` |

##### `(below main)` (`sysdeps/aarch64/dl-start.S`)

| Change | Delta |      % |      Instructions | Calls | Callee      | Location         |
| -----: | ----: | -----: | ----------------: | ----: | ----------- | ---------------- |
|  -0.1% |  -186 | 100.0% | 363,936 → 363,750 |     1 | `_dl_start` | `elf/elf/rtld.c` |

##### `_dl_start` (`elf/elf/rtld.c`)

| Change | Delta |             % |      Instructions | Calls | Callee             | Location                              |
| -----: | ----: | ------------: | ----------------: | ----: | ------------------ | ------------------------------------- |
|  -0.1% |  -241 | 76.2% → 76.1% | 277,173 → 276,932 |     1 | `_dl_init`         | `elf/elf/dl-init.c`                   |
|  +0.1% |   +55 |         23.8% |   86,681 → 86,736 |     1 | `_dl_start`        | `elf/get-dynamic-info.h`              |
|  +0.1% |   +55 | 23.6% → 23.7% |   86,003 → 86,058 |     1 | `_dl_sysdep_start` | `sysdeps/unix/sysv/linux/dl-sysdep.c` |

##### `getenv` (`stdlib/stdlib/getenv.c`)

| Change | Delta |     % | Instructions | Calls | Callee        | Location                   |
| -----: | ----: | ----: | -----------: | ----: | ------------- | -------------------------- |
| -50.0% |   -20 | 18.9% |      40 → 20 | 2 → 1 | `__GI_strlen` | `sysdeps/aarch64/strlen.S` |

##### `_IO_default_xsputn` (`libio/libio/genops.c`)

| Change | Delta |             % | Instructions | Calls | Callee        | Location                   |
| -----: | ----: | ------------: | -----------: | ----: | ------------- | -------------------------- |
|  -4.6% |   -32 | 84.2% → 83.6% |    690 → 658 |     3 | `__GI_memcpy` | `sysdeps/aarch64/memcpy.S` |

##### `_IO_do_write@@GLIBC_2.17` (`libio/libio/fileops.c`)

| Change | Delta |     % |  Instructions | Calls | Callee         | Location                |
| -----: | ----: | ----: | ------------: | ----: | -------------- | ----------------------- |
|  -2.0% |   -32 | 97.0% | 1,574 → 1,542 |     5 | `new_do_write` | `libio/libio/fileops.c` |

##### `new_do_write` (`libio/libio/fileops.c`)

| Change | Delta |             % | Instructions | Calls | Callee                        | Location                |
| -----: | ----: | ------------: | -----------: | ----: | ----------------------------- | ----------------------- |
|  -3.8% |   -32 | 45.5% → 44.5% |    849 → 817 |     3 | `_IO_file_xsputn@@GLIBC_2.17` | `libio/libio/fileops.c` |

##### `0x000000000010c4e8` (`<unknown>`)

|  Change | Delta |            % | Instructions | Calls | Callee         | Location          |
| ------: | ----: | -----------: | -----------: | ----: | -------------- | ----------------- |
| removed |    -4 | 40.0% → 0.0% |        4 → 0 | 1 → 0 | `call_weak_fn` | `./programs/zstd` |
