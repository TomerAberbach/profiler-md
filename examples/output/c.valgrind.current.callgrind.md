# Instruction profile

Recorded 40,483,273 instructions.

| Category |     % | Instructions |
| -------- | ----: | -----------: |
| Ours     | 98.8% |   40,007,093 |
| Native   |  1.2% |      476,180 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

`—` stands for an unrecorded number of calls or a recursive call's cost, which may be overcounted.

## Hottest functions

### Self instructions

Functions with the most instructions recorded within the function body, excluding callees.

|     % | Instructions |   Calls |        Mean | Function                                          | Location                                  |
| ----: | -----------: | ------: | ----------: | ------------------------------------------------- | ----------------------------------------- |
| 29.9% |   12,117,580 | 122,401 |      98.999 | `ZSTD_encodeSequences`                            | `./lib/common/bitstream.h`                |
| 27.2% |   10,994,690 | 366,532 |      29.997 | `ZSTD_compressBlock_doubleFast`                   | `./lib/compress/zstd_double_fast.c`       |
| 23.1% |    9,349,738 | 122,236 |      76.489 | `ZSTD_compressBlock_doubleFast`                   | `./lib/compress/zstd_compress_internal.h` |
|  4.8% |    1,957,739 |      32 |  61,179.344 | `HIST_count_parallel_wksp`                        | `./lib/compress/hist.c`                   |
|  3.7% |    1,507,463 |       3 | 502,487.667 | `ZSTD_XXH64_update`                               | `./lib/common/xxhash.h`                   |
|  3.4% |    1,370,003 |       8 | 171,250.375 | `ZSTD_seqToCodes`                                 | `./lib/compress/zstd_compress_internal.h` |
|  3.0% |    1,224,474 |       8 |  153,059.25 | `ZSTD_seqToCodes`                                 | `./lib/compress/zstd_compress.c`          |
|  1.5% |      613,032 |     112 |     5,473.5 | `ZSTD_recordFingerprint_43`                       | `./lib/compress/zstd_preSplit.c`          |
|  1.1% |      425,540 |      66 |   6,447.576 | `HUF_compress1X_usingCTable_internal.constprop.0` | `./lib/compress/huf_compress.c`           |
|  0.6% |      225,079 |   1,060 |     212.339 | `FSE_buildCTable_wksp`                            | `./lib/compress/fse_compress.c`           |
|  0.5% |      182,959 |      38 |   4,814.711 | `__GI_memcpy`                                     | `sysdeps/aarch64/memcpy.S`                |
|  0.2% |       99,044 |     330 |     300.133 | `HUF_buildCTable_wksp`                            | `./lib/compress/huf_compress.c`           |
|  0.2% |       92,177 |     182 |     506.467 | `__GI_memset`                                     | `sysdeps/aarch64/memset.S`                |
|  0.1% |       28,664 |     395 |      72.567 | `do_lookup_x`                                     | `elf/elf/dl-lookup.c`                     |
|  0.1% |       24,316 |     745 |      32.639 | `FSE_writeNCount_generic`                         | `./lib/compress/fse_compress.c`           |
|  0.1% |       22,361 |     327 |      68.382 | `_dl_lookup_symbol_x`                             | `elf/elf/dl-lookup.c`                     |
| <0.1% |       19,193 |       9 |   2,132.556 | `FSE_compress_usingCTable_generic`                | `./lib/compress/fse_compress.c`           |
| <0.1% |       16,413 |      64 |     256.453 | `FSE_normalizeCount`                              | `./lib/compress/fse_compress.c`           |
| <0.1% |       13,490 |      16 |     843.125 | `HUF_writeCTable_wksp`                            | `./lib/compress/huf_compress.c`           |
| <0.1% |       12,385 |     475 |      26.074 | `_int_malloc`                                     | `malloc/malloc/malloc.c`                  |

#### Categories

Categories accounting for at least 1.0% of self instructions.

##### Ours

|     % | Instructions |   Calls |        Mean | Function                                          | Location                                   |
| ----: | -----------: | ------: | ----------: | ------------------------------------------------- | ------------------------------------------ |
| 29.9% |   12,117,580 | 122,401 |      98.999 | `ZSTD_encodeSequences`                            | `./lib/common/bitstream.h`                 |
| 27.2% |   10,994,690 | 366,532 |      29.997 | `ZSTD_compressBlock_doubleFast`                   | `./lib/compress/zstd_double_fast.c`        |
| 23.1% |    9,349,738 | 122,236 |      76.489 | `ZSTD_compressBlock_doubleFast`                   | `./lib/compress/zstd_compress_internal.h`  |
|  4.8% |    1,957,739 |      32 |  61,179.344 | `HIST_count_parallel_wksp`                        | `./lib/compress/hist.c`                    |
|  3.7% |    1,507,463 |       3 | 502,487.667 | `ZSTD_XXH64_update`                               | `./lib/common/xxhash.h`                    |
|  3.4% |    1,370,003 |       8 | 171,250.375 | `ZSTD_seqToCodes`                                 | `./lib/compress/zstd_compress_internal.h`  |
|  3.0% |    1,224,474 |       8 |  153,059.25 | `ZSTD_seqToCodes`                                 | `./lib/compress/zstd_compress.c`           |
|  1.5% |      613,032 |     112 |     5,473.5 | `ZSTD_recordFingerprint_43`                       | `./lib/compress/zstd_preSplit.c`           |
|  1.1% |      425,540 |      66 |   6,447.576 | `HUF_compress1X_usingCTable_internal.constprop.0` | `./lib/compress/huf_compress.c`            |
|  0.6% |      225,079 |   1,060 |     212.339 | `FSE_buildCTable_wksp`                            | `./lib/compress/fse_compress.c`            |
|  0.2% |       99,044 |     330 |     300.133 | `HUF_buildCTable_wksp`                            | `./lib/compress/huf_compress.c`            |
|  0.1% |       24,316 |     745 |      32.639 | `FSE_writeNCount_generic`                         | `./lib/compress/fse_compress.c`            |
| <0.1% |       19,193 |       9 |   2,132.556 | `FSE_compress_usingCTable_generic`                | `./lib/compress/fse_compress.c`            |
| <0.1% |       16,413 |      64 |     256.453 | `FSE_normalizeCount`                              | `./lib/compress/fse_compress.c`            |
| <0.1% |       13,490 |      16 |     843.125 | `HUF_writeCTable_wksp`                            | `./lib/compress/huf_compress.c`            |
| <0.1% |        8,972 |      55 |     163.127 | `HUF_simpleQuickSort`                             | `./lib/compress/huf_compress.c`            |
| <0.1% |        6,866 |       8 |      858.25 | `HIST_count_simple`                               | `./lib/compress/hist.c`                    |
| <0.1% |        5,152 |       8 |         644 | `FSE_buildCTable_wksp`                            | `./lib/common/mem.h`                       |
| <0.1% |        1,578 |      31 |      50.903 | `ZSTDMT_compressStream_generic`                   | `./lib/compress/zstdmt_compress.c`         |
| <0.1% |        1,432 |      48 |      29.833 | `ZSTD_buildCTable`                                | `./lib/compress/zstd_compress_sequences.c` |

##### Native

|     % | Instructions | Calls |      Mean | Function                          | Location                               |
| ----: | -----------: | ----: | --------: | --------------------------------- | -------------------------------------- |
|  0.5% |      182,959 |    38 | 4,814.711 | `__GI_memcpy`                     | `sysdeps/aarch64/memcpy.S`             |
|  0.2% |       92,177 |   182 |   506.467 | `__GI_memset`                     | `sysdeps/aarch64/memset.S`             |
|  0.1% |       28,664 |   395 |    72.567 | `do_lookup_x`                     | `elf/elf/dl-lookup.c`                  |
|  0.1% |       22,361 |   327 |    68.382 | `_dl_lookup_symbol_x`             | `elf/elf/dl-lookup.c`                  |
| <0.1% |       12,385 |   475 |    26.074 | `_int_malloc`                     | `malloc/malloc/malloc.c`               |
| <0.1% |       12,384 |     3 |     4,128 | `_dl_relocate_object`             | `sysdeps/generic/ldsodefs.h`           |
| <0.1% |       11,492 |   387 |    29.695 | `strcmp (ld-linux-aarch64.so.1)`  | `sysdeps/aarch64/strcmp.S`             |
| <0.1% |        8,433 |   384 |    21.961 | `__pthread_mutex_unlock_usercnt`  | `nptl/nptl/pthread_mutex_unlock.c`     |
| <0.1% |        6,442 |   181 |    35.591 | `pthread_mutex_lock@@GLIBC_2.17`  | `nptl/nptl/pthread_mutex_lock.c`       |
| <0.1% |        6,431 |   129 |    49.853 | `check_match`                     | `elf/elf/dl-lookup.c`                  |
| <0.1% |        5,124 |   112 |     45.75 | `_int_free`                       | `malloc/malloc/malloc.c`               |
| <0.1% |        4,590 |    25 |     183.6 | `__GI___tunables_init`            | `elf/elf/dl-tunables.c`                |
| <0.1% |        4,027 |   132 |    30.508 | `_dl_fixup`                       | `elf/elf/dl-runtime.c`                 |
| <0.1% |        3,908 |    96 |    40.708 | `pthread_cond_signal@@GLIBC_2.17` | `nptl/nptl/pthread_cond_signal.c`      |
| <0.1% |        3,484 |   125 |    27.872 | `do_lookup_x`                     | `sysdeps/generic/ldsodefs.h`           |
| <0.1% |        3,399 |    82 |    41.451 | `malloc`                          | `malloc/malloc/malloc.c`               |
| <0.1% |        3,278 |   159 |    20.616 | `free`                            | `malloc/malloc/malloc.c`               |
| <0.1% |        2,850 |   475 |         6 | `__aarch64_cas4_acq`              | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |        2,537 |    21 |    120.81 | `_dl_relocate_object`             | `elf/elf/do-rel.h`                     |
| <0.1% |        2,396 |    42 |    57.048 | `calloc`                          | `malloc/malloc/malloc.c`               |

#### Lines

Lines with the largest contribution to each function's self instructions.

##### `ZSTD_encodeSequences` (`./lib/common/bitstream.h`)

|     % | Instructions | Location                       |
| ----: | -----------: | ------------------------------ |
| 18.2% |    2,203,194 | `./lib/common/bitstream.h:173` |
| 13.1% |    1,591,109 | `./lib/common/fse.h:460`       |
| 11.1% |    1,346,371 | `./lib/common/bitstream.h:186` |
|  9.1% |    1,101,537 | `./lib/common/fse.h:458`       |
|  7.1% |      856,751 | `./lib/common/fse.h:456`       |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_double_fast.c`)

|     % | Instructions | Location                                      |
| ----: | -----------: | --------------------------------------------- |
| 13.3% |    1,464,036 | `./lib/compress/zstd_compress_internal.h:924` |
| 10.0% |    1,097,761 | `./lib/compress/zstd_compress_internal.h:909` |
|  5.6% |      611,369 | `./lib/compress/zstd_double_fast.c:310`       |
|  5.6% |      610,889 | `./lib/compress/zstd_double_fast.c:190`       |
|  4.4% |      488,700 | `./lib/compress/zstd_double_fast.c:178`       |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_compress_internal.h`)

|    % | Instructions | Location                                      |
| ---: | -----------: | --------------------------------------------- |
| 9.8% |      914,652 | `./lib/compress/zstd_double_fast.c:190`       |
| 6.6% |      619,974 | `./lib/compress/zstd_compress_internal.h:642` |
| 4.6% |      431,524 | `./lib/common/mem.h:184`                      |
| 4.4% |      407,781 | `./lib/compress/zstd_double_fast.c:206`       |
| 4.3% |      402,346 | `./lib/compress/zstd_compress_internal.h:861` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

|     % | Instructions | Location                              |
| ----: | -----------: | ------------------------------------- |
| 99.8% |    1,953,875 | `./lib/compress/hist.c:98`            |
|  0.1% |        1,614 | `./lib/compress/huf_compress.c:816`   |
| <0.1% |          411 | `./lib/compress/huf_compress.c:815`   |
| <0.1% |          347 | `./lib/compress/huf_compress.c:190`   |
| <0.1% |          184 | `./lib/compress/zstd_compress.c:2830` |

##### `ZSTD_XXH64_update` (`./lib/common/xxhash.h`)

|     % | Instructions | Location                     |
| ----: | -----------: | ---------------------------- |
| 34.8% |      524,300 | `./lib/common/xxhash.h:3378` |
| 17.4% |      262,159 | `./lib/common/xxhash.h:3380` |
| 17.4% |      262,144 | `./lib/common/xxhash.h:3379` |
|  8.7% |      131,081 | `./lib/common/xxhash.h:3608` |
|  8.7% |      131,081 | `./lib/common/xxhash.h:3609` |

##### `ZSTD_seqToCodes` (`./lib/compress/zstd_compress_internal.h`)

|     % | Instructions | Location                                      |
| ----: | -----------: | --------------------------------------------- |
| 27.9% |      382,742 | `./lib/compress/zstd_compress.c:2703`         |
| 17.9% |      244,864 | `./lib/compress/zstd_compress_internal.h:612` |
| 17.9% |      244,818 | `./lib/compress/zstd_compress.c:2706`         |
| 17.9% |      244,812 | `./lib/compress/zstd_compress.c:2709`         |
| 11.2% |      153,083 | `./lib/common/bits.h:85`                      |

##### `ZSTD_seqToCodes` (`./lib/compress/zstd_compress.c`)

|     % | Instructions | Location                                      |
| ----: | -----------: | --------------------------------------------- |
| 30.0% |      367,523 | `./lib/compress/zstd_compress.c:2703`         |
| 20.0% |      244,860 | `./lib/compress/zstd_compress_internal.h:595` |
| 20.0% |      244,818 | `./lib/compress/zstd_compress.c:2704`         |
| 20.0% |      244,816 | `./lib/compress/zstd_compress.c:2707`         |
| 10.0% |      122,409 | `./lib/common/bits.h:85`                      |

##### `ZSTD_recordFingerprint_43` (`./lib/compress/zstd_preSplit.c`)

|     % | Instructions | Location                             |
| ----: | -----------: | ------------------------------------ |
| 24.8% |      152,208 | `./lib/compress/zstd_preSplit.c:72`  |
| 17.5% |      107,520 | `./lib/compress/zstd_preSplit.c:102` |
| 17.5% |      107,520 | `./lib/compress/zstd_preSplit.c:128` |
| 13.2% |       80,955 | `./lib/compress/zstd_preSplit.c:100` |
| 13.2% |       80,640 | `./lib/compress/zstd_preSplit.c:127` |

##### `HUF_compress1X_usingCTable_internal.constprop.0` (`./lib/compress/huf_compress.c`)

|     % | Instructions | Location                            |
| ----: | -----------: | ----------------------------------- |
| 29.6% |      126,092 | `./lib/compress/huf_compress.c:987` |
| 13.3% |       56,792 | `./lib/compress/huf_compress.c:891` |
| 13.3% |       56,760 | `./lib/compress/huf_compress.c:886` |
| 11.9% |       50,490 | `./lib/compress/huf_compress.c:887` |
|  6.0% |       25,344 | `./lib/compress/huf_compress.c:943` |

##### `FSE_buildCTable_wksp` (`./lib/compress/fse_compress.c`)

|     % | Instructions | Location                            |
| ----: | -----------: | ----------------------------------- |
| 36.4% |       81,944 | `./lib/compress/fse_compress.c:172` |
| 14.3% |       32,131 | `./lib/compress/fse_compress.c:160` |
| 13.7% |       30,816 | `./lib/compress/fse_compress.c:170` |
|  9.2% |       20,727 | `./lib/compress/fse_compress.c:163` |
|  8.9% |       19,986 | `./lib/compress/fse_compress.c:162` |

##### `__GI_memcpy` (`sysdeps/aarch64/memcpy.S`)

|     % | Instructions | Location                       |
| ----: | -----------: | ------------------------------ |
| 12.4% |       22,771 | `sysdeps/aarch64/memcpy.S:166` |
| 12.4% |       22,771 | `sysdeps/aarch64/memcpy.S:167` |
| 12.4% |       22,771 | `sysdeps/aarch64/memcpy.S:168` |
| 12.4% |       22,771 | `sysdeps/aarch64/memcpy.S:169` |
| 12.4% |       22,771 | `sysdeps/aarch64/memcpy.S:170` |

##### `HUF_buildCTable_wksp` (`./lib/compress/huf_compress.c`)

|    % | Instructions | Location                            |
| ---: | -----------: | ----------------------------------- |
| 6.2% |        6,178 | `./lib/compress/huf_compress.c:533` |
| 6.2% |        6,112 | `./lib/compress/huf_compress.c:640` |
| 5.4% |        5,363 | `./lib/compress/huf_compress.c:702` |
| 5.4% |        5,355 | `./lib/compress/huf_compress.c:701` |
| 5.2% |        5,135 | `./lib/compress/huf_compress.c:648` |

##### `__GI_memset` (`sysdeps/aarch64/memset.S`)

|     % | Instructions | Location                       |
| ----: | -----------: | ------------------------------ |
| 19.1% |       17,611 | `sysdeps/aarch64/memset.S:131` |
| 19.1% |       17,611 | `sysdeps/aarch64/memset.S:132` |
| 19.1% |       17,611 | `sysdeps/aarch64/memset.S:133` |
| 19.1% |       17,611 | `sysdeps/aarch64/memset.S:134` |
| 19.1% |       17,611 | `sysdeps/aarch64/memset.S:135` |

##### `do_lookup_x` (`elf/elf/dl-lookup.c`)

|    % | Instructions | Location                  |
| ---: | -----------: | ------------------------- |
| 7.8% |        2,244 | `elf/elf/dl-lookup.c:348` |
| 5.8% |        1,664 | `elf/elf/dl-lookup.c:388` |
| 5.8% |        1,664 | `elf/elf/dl-lookup.c:403` |
| 5.7% |        1,624 | `elf/elf/dl-lookup.c:374` |
| 5.3% |        1,524 | `elf/elf/dl-lookup.c:416` |

##### `FSE_writeNCount_generic` (`./lib/compress/fse_compress.c`)

|     % | Instructions | Location                            |
| ----: | -----------: | ----------------------------------- |
| 10.4% |        2,531 | `./lib/compress/fse_compress.c:302` |
|  8.6% |        2,088 | `./lib/compress/fse_compress.c:260` |
|  8.2% |        1,992 | `./lib/compress/fse_compress.c:293` |
|  8.2% |        1,992 | `./lib/compress/fse_compress.c:296` |
|  8.2% |        1,992 | `./lib/compress/fse_compress.c:299` |

##### `_dl_lookup_symbol_x` (`elf/elf/dl-lookup.c`)

|    % | Instructions | Location                           |
| ---: | -----------: | ---------------------------------- |
| 8.9% |        1,980 | `elf/elf/dl-lookup.c:756`          |
| 7.9% |        1,770 | `sysdeps/generic/dl-new-hash.h:74` |
| 7.8% |        1,748 | `sysdeps/generic/dl-new-hash.h:80` |
| 6.5% |        1,452 | `elf/elf/dl-lookup.c:776`          |
| 4.3% |          951 | `sysdeps/generic/dl-new-hash.h:77` |

##### `FSE_compress_usingCTable_generic` (`./lib/compress/fse_compress.c`)

|     % | Instructions | Location                       |
| ----: | -----------: | ------------------------------ |
| 20.9% |        4,012 | `./lib/common/fse.h:460`       |
| 15.7% |        3,009 | `./lib/common/fse.h:456`       |
| 15.7% |        3,009 | `./lib/common/fse.h:458`       |
| 14.8% |        2,834 | `./lib/common/bitstream.h:173` |
|  9.3% |        1,786 | `./lib/common/bitstream.h:186` |

##### `FSE_normalizeCount` (`./lib/compress/fse_compress.c`)

|     % | Instructions | Location                            |
| ----: | -----------: | ----------------------------------- |
| 25.4% |        4,170 | `./lib/compress/fse_compress.c:487` |
| 12.9% |        2,117 | `./lib/compress/fse_compress.c:486` |
| 12.7% |        2,085 | `./lib/compress/fse_compress.c:488` |
|  7.6% |        1,242 | `./lib/compress/fse_compress.c:489` |
|  6.7% |        1,101 | `./lib/compress/fse_compress.c:498` |

##### `HUF_writeCTable_wksp` (`./lib/compress/huf_compress.c`)

|     % | Instructions | Location                            |
| ----: | -----------: | ----------------------------------- |
| 23.0% |        3,097 | `./lib/compress/huf_compress.c:270` |
| 22.7% |        3,057 | `./lib/compress/huf_compress.c:271` |
| 21.2% |        2,864 | `./lib/compress/huf_compress.c:190` |
| 16.5% |        2,232 | `./lib/compress/huf_compress.c:798` |
| 10.9% |        1,476 | `./lib/compress/huf_compress.c:799` |

##### `_int_malloc` (`malloc/malloc/malloc.c`)

|    % | Instructions | Location                      |
| ---: | -----------: | ----------------------------- |
| 6.5% |          810 | `malloc/malloc/malloc.c:1348` |
| 6.4% |          798 | `malloc/malloc/malloc.c:3980` |
| 5.6% |          696 | `malloc/malloc/malloc.c:4265` |
| 4.3% |          534 | `malloc/malloc/malloc.c:4268` |
| 4.3% |          534 | `malloc/malloc/malloc.c:4405` |

##### `_dl_relocate_object` (`sysdeps/generic/ldsodefs.h`)

|     % | Instructions | Location                           |
| ----: | -----------: | ---------------------------------- |
| 55.1% |        6,828 | `sysdeps/aarch64/dl-machine.h:301` |
| 41.4% |        5,127 | `elf/elf/do-rel.h:123`             |
|  1.1% |          138 | `elf/elf/dl-reloc.c:301`           |
|  0.2% |           27 | `elf/elf/dl-reloc.c:182`           |
|  0.2% |           24 | `elf/elf/dl-reloc.c:174`           |

##### `strcmp (ld-linux-aarch64.so.1)` (`sysdeps/aarch64/strcmp.S`)

|    % | Instructions | Location                       |
| ---: | -----------: | ------------------------------ |
| 3.5% |          397 | `sysdeps/aarch64/strcmp.S:136` |
| 3.5% |          397 | `sysdeps/aarch64/strcmp.S:137` |
| 3.5% |          397 | `sysdeps/aarch64/strcmp.S:138` |
| 3.5% |          397 | `sysdeps/aarch64/strcmp.S:139` |
| 3.5% |          397 | `sysdeps/aarch64/strcmp.S:140` |

##### `HUF_simpleQuickSort` (`./lib/compress/huf_compress.c`)

|     % | Instructions | Location                            |
| ----: | -----------: | ----------------------------------- |
| 15.8% |        1,418 | `./lib/compress/huf_compress.c:691` |
| 14.7% |        1,323 | `./lib/compress/huf_compress.c:696` |
| 11.8% |        1,062 | `./lib/compress/huf_compress.c:559` |
|  6.3% |          561 | `./lib/compress/huf_compress.c:562` |
|  4.9% |          441 | `./lib/compress/huf_compress.c:655` |

##### `__pthread_mutex_unlock_usercnt` (`nptl/nptl/pthread_mutex_unlock.c`)

|     % | Instructions | Location                              |
| ----: | -----------: | ------------------------------------- |
| 12.1% |        1,018 | `nptl/nptl/pthread_mutex_unlock.c:43` |
| 11.3% |          950 | `nptl/nptl/pthread_mutex_unlock.c:40` |
| 11.3% |          950 | `nptl/nptl/pthread_mutex_unlock.c:48` |
|  9.0% |          760 | `nptl/nptl/pthread_mutex_unlock.c:51` |
|  8.2% |          692 | `nptl/nptl/pthread_mutex_unlock.c:65` |

##### `HIST_count_simple` (`./lib/compress/hist.c`)

|     % | Instructions | Location                            |
| ----: | -----------: | ----------------------------------- |
| 96.7% |        6,642 | `./lib/compress/hist.c:47`          |
|  1.0% |           72 | `./lib/compress/hist.c:41`          |
|  0.9% |           64 | `./lib/compress/huf_compress.c:171` |
|  0.7% |           48 | `./lib/compress/huf_compress.c:170` |
|  0.2% |           16 | `./lib/compress/huf_compress.c:166` |

##### `pthread_mutex_lock@@GLIBC_2.17` (`nptl/nptl/pthread_mutex_lock.c`)

|     % | Instructions | Location                             |
| ----: | -----------: | ------------------------------------ |
| 13.6% |          873 | `nptl/nptl/pthread_mutex_lock.c:48`  |
| 13.4% |          865 | `nptl/nptl/pthread_mutex_lock.c:45`  |
| 10.7% |          692 | `nptl/nptl/pthread_mutex_lock.c:80`  |
| 10.7% |          692 | `nptl/nptl/pthread_mutex_lock.c:190` |
|  8.1% |          519 | `nptl/nptl/pthread_mutex_lock.c:77`  |

##### `check_match` (`elf/elf/dl-lookup.c`)

|     % | Instructions | Location                  |
| ----: | -----------: | ------------------------- |
| 23.7% |        1,524 | `elf/elf/dl-lookup.c:71`  |
| 17.4% |        1,116 | `elf/elf/dl-lookup.c:117` |
| 11.8% |          762 | `elf/elf/dl-lookup.c:74`  |
|  9.9% |          635 | `elf/elf/dl-lookup.c:87`  |
|  9.9% |          635 | `elf/elf/dl-lookup.c:163` |

##### `FSE_buildCTable_wksp` (`./lib/common/mem.h`)

|     % | Instructions | Location                            |
| ----: | -----------: | ----------------------------------- |
| 39.9% |        2,056 | `./lib/compress/fse_compress.c:172` |
| 15.5% |          800 | `./lib/compress/fse_compress.c:170` |
|  9.9% |          512 | `./lib/compress/fse_compress.c:148` |
|  8.1% |          416 | `./lib/compress/fse_compress.c:144` |
|  7.8% |          400 | `./lib/compress/fse_compress.c:147` |

##### `_int_free` (`malloc/malloc/malloc.c`)

|     % | Instructions | Location                      |
| ----: | -----------: | ----------------------------- |
| 14.5% |          742 | `malloc/malloc/malloc.c:4698` |
| 13.3% |          679 | `malloc/malloc/malloc.c:4446` |
| 12.4% |          636 | `malloc/malloc/malloc.c:4417` |
|  5.4% |          276 | `malloc/malloc/malloc.c:4455` |
|  5.2% |          265 | `malloc/malloc/malloc.c:3389` |

##### `__GI___tunables_init` (`elf/elf/dl-tunables.c`)

|     % | Instructions | Location                    |
| ----: | -----------: | --------------------------- |
| 36.1% |        1,656 | `elf/elf/dl-tunables.c:311` |
| 31.4% |        1,440 | `elf/elf/dl-tunables.c:305` |
| 15.0% |          690 | `elf/elf/dl-tunables.c:77`  |
|  7.5% |          342 | `elf/elf/dl-tunables.h:141` |
|  5.8% |          264 | `elf/elf/dl-tunables.h:140` |

##### `_dl_fixup` (`elf/elf/dl-runtime.c`)

|     % | Instructions | Location                   |
| ----: | -----------: | -------------------------- |
| 10.5% |          422 | `elf/elf/dl-runtime.c:95`  |
|  8.5% |          343 | `elf/elf/dl-runtime.c:56`  |
|  7.3% |          294 | `elf/elf/dl-runtime.c:46`  |
|  6.1% |          245 | `elf/elf/dl-runtime.c:163` |
|  4.9% |          196 | `elf/elf/dl-runtime.c:48`  |

##### `pthread_cond_signal@@GLIBC_2.17` (`nptl/nptl/pthread_cond_signal.c`)

|     % | Instructions | Location                              |
| ----: | -----------: | ------------------------------------- |
| 12.9% |          503 | `nptl/nptl/pthread_cond_signal.c:96`  |
| 10.5% |          410 | `nptl/nptl/pthread_cond_signal.c:35`  |
|  8.1% |          315 | `nptl/nptl/pthread_cond_common.c:119` |
|  8.1% |          315 | `nptl/nptl/pthread_cond_common.c:214` |
|  5.8% |          225 | `nptl/nptl/pthread_cond_common.c:151` |

##### `do_lookup_x` (`sysdeps/generic/ldsodefs.h`)

|     % | Instructions | Location                            |
| ----: | -----------: | ----------------------------------- |
| 28.7% |        1,000 | `elf/elf/dl-lookup.c:506`           |
| 26.9% |          936 | `elf/elf/dl-lookup.c:467`           |
| 14.4% |          500 | `sysdeps/generic/dl-protected.h:29` |
|  7.2% |          250 | `elf/elf/dl-lookup.c:460`           |
|  7.2% |          250 | `sysdeps/generic/ldsodefs.h:141`    |

##### `malloc` (`malloc/malloc/malloc.c`)

|     % | Instructions | Location                      |
| ----: | -----------: | ----------------------------- |
| 10.3% |          350 | `malloc/malloc/malloc.c:3321` |
| 10.1% |          342 | `malloc/malloc/malloc.c:3281` |
|  9.9% |          336 | `malloc/malloc/malloc.c:3300` |
|  8.2% |          280 | `malloc/malloc/malloc.c:3298` |
|  6.7% |          228 | `malloc/malloc/malloc.c:3288` |

##### `free` (`malloc/malloc/malloc.c`)

|     % | Instructions | Location                      |
| ----: | -----------: | ----------------------------- |
| 11.7% |          385 | `malloc/malloc/malloc.c:3346` |
|  9.4% |          308 | `malloc/malloc/malloc.c:3355` |
|  9.4% |          308 | `malloc/malloc/malloc.c:3358` |
|  8.1% |          265 | `malloc/malloc/malloc.c:3379` |
|  6.4% |          209 | `malloc/malloc/arena.c:162`   |

##### `_dl_relocate_object` (`elf/elf/do-rel.h`)

|     % | Instructions | Location                           |
| ----: | -----------: | ---------------------------------- |
| 13.0% |          330 | `elf/elf/do-rel.h:83`              |
| 12.3% |          312 | `sysdeps/aarch64/dl-machine.h:340` |
|  8.4% |          212 | `sysdeps/aarch64/dl-machine.h:314` |
|  8.2% |          208 | `sysdeps/aarch64/dl-machine.h:316` |
|  8.2% |          208 | `sysdeps/aarch64/dl-machine.h:339` |

##### `calloc` (`malloc/malloc/malloc.c`)

|    % | Instructions | Location                       |
| ---: | -----------: | ------------------------------ |
| 7.4% |          178 | `sysdeps/aarch64/memset.S:131` |
| 7.4% |          178 | `sysdeps/aarch64/memset.S:132` |
| 7.4% |          178 | `sysdeps/aarch64/memset.S:133` |
| 7.4% |          178 | `sysdeps/aarch64/memset.S:134` |
| 7.4% |          178 | `sysdeps/aarch64/memset.S:135` |

##### `ZSTDMT_compressStream_generic` (`./lib/compress/zstdmt_compress.c`)

|     % | Instructions | Location                                |
| ----: | -----------: | --------------------------------------- |
| 30.6% |          483 | `./lib/compress/zstdmt_compress.c:1891` |
|  6.4% |          101 | `./lib/compress/zstdmt_compress.c:1495` |
|  4.9% |           77 | `./lib/compress/zstdmt_compress.c:1857` |
|  4.9% |           77 | `./lib/compress/zstdmt_compress.c:1864` |
|  3.5% |           55 | `./lib/compress/zstd_compress.c:6505`   |

##### `ZSTD_buildCTable` (`./lib/compress/zstd_compress_sequences.c`)

|     % | Instructions | Location                                       |
| ----: | -----------: | ---------------------------------------------- |
| 16.8% |          240 | `./lib/compress/zstd_compress_sequences.c:250` |
| 11.7% |          168 | `./lib/compress/zstd_compress_sequences.c:270` |
| 11.7% |          168 | `./lib/compress/zstd_compress_sequences.c:278` |
| 10.1% |          144 | `./lib/compress/zstd_compress_sequences.c:271` |
|  8.4% |          120 | `./lib/compress/zstd_compress_sequences.c:288` |

### Total instructions

Functions with the most instructions recorded within the function and its callees, excluding recursive calls. Means divide by every call, including recursive ones.

#### Categories

Categories accounting for at least 1.0% of self instructions.

##### Ours

|     % | Instructions |   Calls |          Mean | Function                        | Location                                   |
| ----: | -----------: | ------: | ------------: | ------------------------------- | ------------------------------------------ |
| 97.0% |   39,273,650 |      14 | 2,805,260.714 | `ZSTD_compress_frameChunk`      | `./lib/compress/zstd_compress.c`           |
| 50.3% |   20,346,166 |      16 | 1,271,635.375 | `ZSTD_buildSeqStore`            | `./lib/compress/zstd_compress.c`           |
| 50.3% |   20,345,061 | 366,532 |        55.507 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_double_fast.c`        |
| 50.3% |   20,344,346 | 122,236 |       166.435 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h`  |
| 49.7% |   20,103,537 |       2 |  10,051,768.5 | `ZSTD_compressContinue_public`  | `./lib/compress/zstd_compress.c`           |
| 49.7% |   20,103,424 |       1 |    20,103,424 | `ZSTD_compressContinue_public`  | `./lib/compress/zstd_compress_internal.h`  |
| 47.4% |   19,170,352 |       2 |     9,585,176 | `ZSTD_compressEnd_public`       | `./lib/compress/zstd_compress.c`           |
| 47.4% |   19,170,285 |       1 |    19,170,285 | `ZSTD_compressEnd_public`       | `./lib/compress/zstd_compress_internal.h`  |
| 29.9% |   12,119,716 |       8 |   1,514,964.5 | `ZSTD_encodeSequences`          | `./lib/compress/zstd_compress_sequences.c` |
| 29.9% |   12,118,460 |       8 |   1,514,807.5 | `ZSTD_encodeSequences`          | `./lib/common/mem.h`                       |
| 29.9% |   12,117,580 | 122,401 |        98.999 | `ZSTD_encodeSequences`          | `./lib/common/bitstream.h`                 |
| 11.2% |    4,530,883 |       8 |   566,360.375 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c`           |
|  7.0% |    2,824,719 |      32 |    88,272.469 | `HIST_count_parallel_wksp`      | `./lib/compress/hist.c`                    |
|  6.4% |    2,594,477 |       8 |   324,309.625 | `ZSTD_seqToCodes`               | `./lib/compress/zstd_compress.c`           |
|  4.8% |    1,935,918 |      24 |     80,663.25 | `HIST_countFast_wksp`           | `./lib/compress/hist.c`                    |
|  3.7% |    1,507,463 |       3 |   502,487.667 | `ZSTD_XXH64_update`             | `./lib/common/xxhash.h`                    |
|  3.4% |    1,377,109 |      48 |    28,689.771 | `ZSTD_buildCTable`              | `./lib/compress/zstd_compress_sequences.c` |
|  3.4% |    1,370,003 |       8 |   171,250.375 | `ZSTD_seqToCodes`               | `./lib/compress/zstd_compress_internal.h`  |
|  2.2% |      892,897 |      24 |    37,204.042 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c`  |
|  2.2% |      889,921 |       8 |   111,240.125 | `HUF_compress4X_repeat`         | `./lib/compress/huf_compress.c`            |

##### Native

|    % | Instructions | Calls |       Mean | Function                        | Location                                         |
| ---: | -----------: | ----: | ---------: | ------------------------------- | ------------------------------------------------ |
| 0.9% |      363,755 |     — |          — | `(below main)`                  | `sysdeps/aarch64/dl-start.S`                     |
| 0.9% |      363,750 |     2 |    181,875 | `_dl_start`                     | `elf/elf/rtld.c`                                 |
| 0.7% |      283,295 |    49 |  5,781.531 | `_dl_runtime_resolve`           | `sysdeps/aarch64/dl-trampoline.S`                |
| 0.7% |      276,932 |     2 |    138,466 | `_dl_init`                      | `elf/elf/dl-init.c`                              |
| 0.7% |      275,200 |     3 | 91,733.333 | `__libc_start_main@@GLIBC_2.34` | `csu/libc-start.c`                               |
| 0.7% |      275,184 |     1 |    275,184 | `__cxa_atexit`                  | `stdlib/stdlib/cxa_atexit.c`                     |
| 0.7% |      275,181 |     1 |    275,181 | `__internal_atexit`             | `stdlib/stdlib/cxa_atexit.c`                     |
| 0.7% |      274,303 |     1 |    274,303 | `(below main)`                  | `sysdeps/nptl/libc_start_call_main.h`            |
| 0.5% |      182,959 |    38 |  4,814.711 | `__GI_memcpy`                   | `sysdeps/aarch64/memcpy.S`                       |
| 0.2% |       92,177 |   182 |    506.467 | `__GI_memset`                   | `sysdeps/aarch64/memset.S`                       |
| 0.2% |       86,736 |     6 |     14,456 | `_dl_start`                     | `elf/get-dynamic-info.h`                         |
| 0.2% |       86,501 |     2 |   43,250.5 | `_dl_start`                     | `elf/elf/do-rel.h`                               |
| 0.2% |       86,058 |     1 |     86,058 | `_dl_sysdep_start`              | `sysdeps/unix/sysv/linux/dl-sysdep.c`            |
| 0.2% |       85,773 |    25 |   3,430.92 | `__GI___tunables_init`          | `elf/elf/dl-tunables.c`                          |
| 0.2% |       80,938 |     1 |     80,938 | `_dl_sysdep_start`              | `sysdeps/unix/sysv/linux/aarch64/cpu-features.c` |
| 0.2% |       80,837 |    23 |  3,514.652 | `dl_main`                       | `elf/elf/rtld.c`                                 |
| 0.2% |       64,424 |    82 |    785.659 | `malloc`                        | `malloc/malloc/malloc.c`                         |
| 0.1% |       48,428 |   395 |    122.603 | `do_lookup_x`                   | `elf/elf/dl-lookup.c`                            |
| 0.1% |       30,048 |   132 |    227.636 | `_dl_fixup`                     | `elf/elf/dl-runtime.c`                           |
| 0.1% |       22,361 |   327 |     68.382 | `_dl_lookup_symbol_x`           | `elf/elf/dl-lookup.c`                            |

#### Callers

Callers with the largest contribution to each function's total instructions. Inlining can make caller attribution imprecise.

##### `ZSTD_compress_frameChunk` (`./lib/compress/zstd_compress.c`)

|     % | Instructions | Calls | Caller                         | Location                                  |
| ----: | -----------: | ----: | ------------------------------ | ----------------------------------------- |
| 98.1% |   38,519,691 |     2 | `ZSTD_compress_frameChunk`     | `./lib/compress/zstd_compress.c`          |
| 51.2% |   20,103,383 |     1 | `ZSTD_compressContinue_public` | `./lib/compress/zstd_compress.c`          |
| 48.8% |   19,170,267 |     1 | `ZSTD_compressEnd_public`      | `./lib/compress/zstd_compress_internal.h` |
|     — |            — |     8 | `ZSTD_compressBlock_internal`  | `./lib/compress/zstd_compress.c`          |

##### `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`)

|     % | Instructions | Calls | Caller                          | Location                            |
| ----: | -----------: | ----: | ------------------------------- | ----------------------------------- |
| <0.1% |          291 |     8 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_double_fast.c` |
|     — |            — |     8 | `ZSTD_compressBlock_internal`   | `./lib/compress/zstd_compress.c`    |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_double_fast.c`)

|      % | Instructions |   Calls | Caller                          | Location                                  |
| -----: | -----------: | ------: | ------------------------------- | ----------------------------------------- |
| 100.0% |   20,345,061 |       8 | `ZSTD_buildSeqStore`            | `./lib/compress/zstd_compress.c`          |
|      — |            — | 122,214 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h` |
|      — |            — |       9 | `ZSTD_compressBlock_doubleFast` | `./lib/common/mem.h`                      |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_compress_internal.h`)

|      % | Instructions |   Calls | Caller                          | Location                                  |
| -----: | -----------: | ------: | ------------------------------- | ----------------------------------------- |
| 100.0% |   20,344,346 | 122,215 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_double_fast.c`       |
| 100.0% |   20,344,090 |       8 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h` |

##### `ZSTD_compressContinue_public` (`./lib/compress/zstd_compress.c`)

|      % | Instructions | Calls | Caller                         | Location                                  |
| -----: | -----------: | ----: | ------------------------------ | ----------------------------------------- |
| 100.0% |   20,103,393 |     1 | `ZSTD_compressContinue_public` | `./lib/compress/zstd_compress_internal.h` |
|      — |            — |     1 | `ZSTDMT_compressionJob`        | `./lib/compress/zstdmt_compress.c`        |

##### `ZSTD_compressContinue_public` (`./lib/compress/zstd_compress_internal.h`)

|      % | Instructions | Calls | Caller                         | Location                         |
| -----: | -----------: | ----: | ------------------------------ | -------------------------------- |
| 100.0% |   20,103,424 |     1 | `ZSTD_compressContinue_public` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress.c`)

|     % | Instructions | Calls | Caller                           | Location                           |
| ----: | -----------: | ----: | -------------------------------- | ---------------------------------- |
| <0.1% |           97 |     1 | `ZSTD_compress_frameChunk`       | `./lib/compress/zstd_compress.c`   |
|     — |            — |     1 | `__pthread_mutex_unlock_usercnt` | `nptl/nptl/pthread_mutex_unlock.c` |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress_internal.h`)

|      % | Instructions | Calls | Caller                    | Location                         |
| -----: | -----------: | ----: | ------------------------- | -------------------------------- |
| 100.0% |   19,170,285 |     1 | `ZSTD_compressEnd_public` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`)

|  % | Instructions | Calls | Caller                          | Location                         |
| -: | -----------: | ----: | ------------------------------- | -------------------------------- |
|  — |            — |     8 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_encodeSequences` (`./lib/common/mem.h`)

|      % | Instructions | Calls | Caller                 | Location                                   |
| -----: | -----------: | ----: | ---------------------- | ------------------------------------------ |
| 100.0% |   12,118,460 |     8 | `ZSTD_encodeSequences` | `./lib/compress/zstd_compress_sequences.c` |

##### `ZSTD_encodeSequences` (`./lib/common/bitstream.h`)

|      % | Instructions | Calls | Caller                 | Location                   |
| -----: | -----------: | ----: | ---------------------- | -------------------------- |
| 100.0% |   12,117,580 |     8 | `ZSTD_encodeSequences` | `./lib/common/mem.h`       |
| 100.0% |   12,116,788 |     8 | `ZSTD_encodeSequences` | `./lib/common/bitstream.h` |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|  % | Instructions | Calls | Caller                        | Location                         |
| -: | -----------: | ----: | ----------------------------- | -------------------------------- |
|  — |            — |     8 | `ZSTD_compressBlock_internal` | `./lib/compress/zstd_compress.c` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

|     % | Instructions | Calls | Caller                | Location                |
| ----: | -----------: | ----: | --------------------- | ----------------------- |
| 68.5% |    1,935,846 |    24 | `HIST_countFast_wksp` | `./lib/compress/hist.c` |
| 31.5% |      888,873 |     8 | `HIST_count_wksp`     | `./lib/compress/hist.c` |

##### `ZSTD_seqToCodes` (`./lib/compress/zstd_compress.c`)

|      % | Instructions | Calls | Caller                          | Location                         |
| -----: | -----------: | ----: | ------------------------------- | -------------------------------- |
| 100.0% |    2,594,477 |     8 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |

##### `HIST_countFast_wksp` (`./lib/compress/hist.c`)

|      % | Instructions | Calls | Caller                          | Location                                   |
| -----: | -----------: | ----: | ------------------------------- | ------------------------------------------ |
| 100.0% |    1,935,918 |     8 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c`           |
|  66.2% |    1,281,100 |    16 | `ZSTD_buildCTable`              | `./lib/compress/zstd_compress_sequences.c` |

##### `ZSTD_XXH64_update` (`./lib/common/xxhash.h`)

|     % | Instructions | Calls | Caller                     | Location                           |
| ----: | -----------: | ----: | -------------------------- | ---------------------------------- |
| 50.0% |      753,754 |     2 | `ZSTD_compress_frameChunk` | `./lib/compress/zstd_compress.c`   |
| 50.0% |      753,709 |     1 | `ZSTDMT_compressionJob`    | `./lib/compress/zstdmt_compress.c` |

##### `ZSTD_buildCTable` (`./lib/compress/zstd_compress_sequences.c`)

|      % | Instructions | Calls | Caller                     | Location                        |
| -----: | -----------: | ----: | -------------------------- | ------------------------------- |
| 100.0% |    1,377,109 |    24 | `HIST_count_parallel_wksp` | `./lib/compress/hist.c`         |
|      — |            — |    24 | `FSE_buildCTable_wksp`     | `./lib/compress/fse_compress.c` |

##### `ZSTD_seqToCodes` (`./lib/compress/zstd_compress_internal.h`)

|      % | Instructions | Calls | Caller            | Location                         |
| -----: | -----------: | ----: | ----------------- | -------------------------------- |
| 100.0% |    1,370,003 |     8 | `ZSTD_seqToCodes` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

|     % | Instructions | Calls | Caller                  | Location                                  |
| ----: | -----------: | ----: | ----------------------- | ----------------------------------------- |
| 99.7% |      890,217 |     8 | `ZSTD_compressLiterals` | `./lib/compress/zstd_compress_literals.c` |
|     — |            — |     8 | `HUF_compress4X_repeat` | `./lib/compress/huf_compress.c`           |
|     — |            — |     8 | `ZSTD_buildSeqStore`    | `./lib/compress/zstd_compress.c`          |

##### `HUF_compress4X_repeat` (`./lib/compress/huf_compress.c`)

|  % | Instructions | Calls | Caller                  | Location                                  |
| -: | -----------: | ----: | ----------------------- | ----------------------------------------- |
|  — |            — |     8 | `ZSTD_compressLiterals` | `./lib/compress/zstd_compress_literals.c` |

##### `_dl_start` (`elf/elf/rtld.c`)

|      % | Instructions | Calls | Caller         | Location                     |
| -----: | -----------: | ----: | -------------- | ---------------------------- |
| 100.0% |      363,750 |     1 | `(below main)` | `sysdeps/aarch64/dl-start.S` |
|  23.7% |       86,126 |     1 | `_dl_start`    | `elf/elf/do-rel.h`           |

##### `_dl_runtime_resolve` (`sysdeps/aarch64/dl-trampoline.S`)

|     % | Instructions | Calls | Caller                          | Location                           |
| ----: | -----------: | ----: | ------------------------------- | ---------------------------------- |
| 97.4% |      275,888 |     1 | `(below main)`                  | `./programs/zstd`                  |
|  6.0% |       17,021 |     1 | `ZSTDMT_compressStream_generic` | `./lib/compress/zstdmt_compress.c` |
|  3.9% |       11,145 |     1 | `AIO_IOPool_init`               | `./programs/fileio_asyncio.c`      |
|  2.3% |        6,548 |     2 | `POOL_joinJobs`                 | `./lib/common/pool.c`              |
|  2.0% |        5,590 |     1 | `AIO_WritePool_closeFile`       | `./programs/fileio_asyncio.c`      |

##### `_dl_init` (`elf/elf/dl-init.c`)

|      % | Instructions | Calls | Caller      | Location            |
| -----: | -----------: | ----: | ----------- | ------------------- |
| 100.0% |      276,932 |     1 | `_dl_start` | `elf/elf/rtld.c`    |
|   0.3% |          920 |     1 | `call_init` | `elf/elf/dl-init.c` |

##### `__libc_start_main@@GLIBC_2.34` (`csu/libc-start.c`)

|      % | Instructions | Calls | Caller                | Location                          |
| -----: | -----------: | ----: | --------------------- | --------------------------------- |
| 100.0% |      275,200 |     1 | `_dl_runtime_resolve` | `sysdeps/aarch64/dl-trampoline.S` |
|  99.9% |      275,055 |     1 | `__internal_atexit`   | `stdlib/stdlib/cxa_atexit.c`      |

##### `__cxa_atexit` (`stdlib/stdlib/cxa_atexit.c`)

|      % | Instructions | Calls | Caller                          | Location           |
| -----: | -----------: | ----: | ------------------------------- | ------------------ |
| 100.0% |      275,184 |     1 | `__libc_start_main@@GLIBC_2.34` | `csu/libc-start.c` |

##### `__internal_atexit` (`stdlib/stdlib/cxa_atexit.c`)

|      % | Instructions | Calls | Caller         | Location                     |
| -----: | -----------: | ----: | -------------- | ---------------------------- |
| 100.0% |      275,181 |     1 | `__cxa_atexit` | `stdlib/stdlib/cxa_atexit.c` |

##### `(below main)` (`sysdeps/nptl/libc_start_call_main.h`)

|      % | Instructions | Calls | Caller                          | Location           |
| -----: | -----------: | ----: | ------------------------------- | ------------------ |
| 100.0% |      274,303 |     1 | `__libc_start_main@@GLIBC_2.34` | `csu/libc-start.c` |

##### `__GI_memcpy` (`sysdeps/aarch64/memcpy.S`)

|     % | Instructions | Calls | Caller                          | Location                                  |
| ----: | -----------: | ----: | ------------------------------- | ----------------------------------------- |
| 88.1% |      161,268 |    10 | `ZSTDMT_compressStream_generic` | `./lib/compress/zstdmt_compress.c`        |
|  9.0% |       16,390 |     1 | `_dl_runtime_resolve`           | `sysdeps/aarch64/dl-trampoline.S`         |
|  1.1% |        2,096 |     8 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c` |
|  0.7% |        1,310 |     5 | `HUF_compress_internal`         | `./lib/compress/huf_compress.c`           |
|  0.5% |          844 |     2 | `_IO_file_xsputn@@GLIBC_2.17`   | `libio/libio/fileops.c`                   |

##### `__GI_memset` (`sysdeps/aarch64/memset.S`)

|     % | Instructions | Calls | Caller                      | Location                         |
| ----: | -----------: | ----: | --------------------------- | -------------------------------- |
| 66.7% |       61,458 |     1 | `ZSTD_resetCCtx_internal`   | `./lib/compress/zstd_cwksp.h`    |
| 11.9% |       10,976 |   112 | `ZSTD_recordFingerprint_43` | `./lib/compress/zstd_preSplit.c` |
| 11.7% |       10,816 |    32 | `HIST_count_parallel_wksp`  | `./lib/compress/hist.c`          |
|  5.0% |        4,606 |     7 | `ZSTD_splitBlock`           | `./lib/compress/zstd_preSplit.c` |
|  3.6% |        3,328 |    16 | `HUF_buildCTable_wksp`      | `./lib/compress/huf_compress.c`  |

##### `_dl_start` (`elf/get-dynamic-info.h`)

|      % | Instructions | Calls | Caller      | Location                 |
| -----: | -----------: | ----: | ----------- | ------------------------ |
| 100.0% |       86,736 |     1 | `_dl_start` | `elf/elf/rtld.c`         |
|  99.9% |       86,668 |     1 | `_dl_start` | `elf/get-dynamic-info.h` |

##### `_dl_start` (`elf/elf/do-rel.h`)

|      % | Instructions | Calls | Caller      | Location                 |
| -----: | -----------: | ----: | ----------- | ------------------------ |
| 100.0% |       86,501 |     1 | `_dl_start` | `elf/get-dynamic-info.h` |
|  99.6% |       86,141 |     1 | `_dl_start` | `elf/elf/do-rel.h`       |

##### `_dl_sysdep_start` (`sysdeps/unix/sysv/linux/dl-sysdep.c`)

|      % | Instructions | Calls | Caller      | Location         |
| -----: | -----------: | ----: | ----------- | ---------------- |
| 100.0% |       86,058 |     1 | `_dl_start` | `elf/elf/rtld.c` |

##### `__GI___tunables_init` (`elf/elf/dl-tunables.c`)

|      % | Instructions | Calls | Caller                 | Location                              |
| -----: | -----------: | ----: | ---------------------- | ------------------------------------- |
| 100.0% |       85,773 |     1 | `_dl_sysdep_start`     | `sysdeps/unix/sysv/linux/dl-sysdep.c` |
|   5.4% |        4,616 |    12 | `__GI___tunables_init` | `elf/elf/dl-tunables.h`               |

##### `_dl_sysdep_start` (`sysdeps/unix/sysv/linux/aarch64/cpu-features.c`)

|      % | Instructions | Calls | Caller                 | Location                |
| -----: | -----------: | ----: | ---------------------- | ----------------------- |
| 100.0% |       80,938 |     1 | `__GI___tunables_init` | `elf/elf/dl-tunables.c` |

##### `dl_main` (`elf/elf/rtld.c`)

|      % | Instructions | Calls | Caller                | Location                                         |
| -----: | -----------: | ----: | --------------------- | ------------------------------------------------ |
| 100.0% |       80,837 |     1 | `_dl_sysdep_start`    | `sysdeps/unix/sysv/linux/aarch64/cpu-features.c` |
|  99.9% |       80,777 |     1 | `dl_main`             | `elf/elf/rtld.c`                                 |
|      — |            — |     1 | `_dl_init_paths`      | `elf/elf/dl-load.c`                              |
|      — |            — |     1 | `_dl_map_object_deps` | `elf/elf/dl-deps.c`                              |
|      — |            — |     1 | `_dl_new_object`      | `elf/elf/dl-object.c`                            |

##### `malloc` (`malloc/malloc/malloc.c`)

|     % | Instructions | Calls | Caller                        | Location                            |
| ----: | -----------: | ----: | ----------------------------- | ----------------------------------- |
| 17.7% |       11,380 |     1 | `AIO_WritePool_create`        | `./programs/fileio_asyncio.c`       |
| 13.8% |        8,867 |     1 | `AIO_ReadPool_create`         | `./programs/fileio_asyncio.c`       |
|  3.9% |        2,485 |     2 | `_dl_runtime_resolve`         | `sysdeps/aarch64/dl-trampoline.S`   |
|  1.3% |          832 |     2 | `UTIL_allocateFileNamesTable` | `./programs/util.c`                 |
|  0.7% |          474 |     1 | `fcntl`                       | `sysdeps/unix/sysv/linux/fcntl64.c` |

##### `do_lookup_x` (`elf/elf/dl-lookup.c`)

|     % | Instructions | Calls | Caller                | Location              |
| ----: | -----------: | ----: | --------------------- | --------------------- |
| 83.9% |       40,645 |   132 | `do_lookup_x`         | `elf/elf/dl-lookup.c` |
|     — |            — |   132 | `_dl_lookup_symbol_x` | `elf/elf/dl-lookup.c` |
|     — |            — |     2 | `check_match`         | `elf/elf/dl-lookup.c` |

##### `_dl_fixup` (`elf/elf/dl-runtime.c`)

|      % | Instructions | Calls | Caller                | Location                          |
| -----: | -----------: | ----: | --------------------- | --------------------------------- |
| 100.0% |       30,048 |    49 | `_dl_runtime_resolve` | `sysdeps/aarch64/dl-trampoline.S` |
|  54.4% |       16,348 |    30 | `_dl_fixup`           | `elf/elf/dl-runtime.c`            |
|      — |            — |    49 | `_dl_lookup_symbol_x` | `elf/elf/dl-lookup.c`             |

##### `_dl_lookup_symbol_x` (`elf/elf/dl-lookup.c`)

|     % | Instructions | Calls | Caller                 | Location                       |
| ----: | -----------: | ----: | ---------------------- | ------------------------------ |
| 46.4% |       10,370 |    49 | `_dl_fixup`            | `elf/elf/dl-runtime.c`         |
|     — |            — |    60 | `_dl_lookup_symbol_x`  | `elf/elf/dl-lookup.c`          |
|     — |            — |     8 | `do_lookup_x`          | `elf/elf/dl-lookup.c`          |
|     — |            — |     4 | `_dl_relocate_object`  | `sysdeps/aarch64/dl-machine.h` |
|     — |            — |     4 | `lookup_malloc_symbol` | `elf/elf/dl-minimal.c`         |

#### Callees

Callees with the largest contribution to each function's total instructions. Inlining can make callee attribution imprecise.

##### `ZSTD_compress_frameChunk` (`./lib/compress/zstd_compress.c`)

|     % | Instructions | Calls | Callee                         | Location                         |
| ----: | -----------: | ----: | ------------------------------ | -------------------------------- |
| 98.1% |   38,519,691 |     2 | `ZSTD_compress_frameChunk`     | `./lib/compress/zstd_compress.c` |
|  1.9% |      753,754 |     2 | `ZSTD_XXH64_update`            | `./lib/common/xxhash.h`          |
| <0.1% |           97 |     1 | `ZSTD_compressEnd_public`      | `./lib/compress/zstd_compress.c` |
| <0.1% |            6 |     1 | `ZSTD_overflowCorrectIfNeeded` | `./lib/compress/zstd_compress.c` |
|     — |            — |     7 | `ZSTD_splitBlock`              | `./lib/compress/zstd_preSplit.c` |

##### `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`)

|      % | Instructions | Calls | Callee                          | Location                                  |
| -----: | -----------: | ----: | ------------------------------- | ----------------------------------------- |
| 100.0% |   20,345,061 |     8 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_double_fast.c`       |
|  <0.1% |          131 |     8 | `__GI_memcpy`                   | `sysdeps/aarch64/memcpy.S`                |
|      — |            — |     8 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c` |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_double_fast.c`)

|      % | Instructions |   Calls | Callee                          | Location                                  |
| -----: | -----------: | ------: | ------------------------------- | ----------------------------------------- |
| 100.0% |   20,344,346 | 122,215 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h` |
|  <0.1% |          291 |       8 | `ZSTD_buildSeqStore`            | `./lib/compress/zstd_compress.c`          |
|      — |            — |       9 | `ZSTD_compressBlock_doubleFast` | `./lib/common/mem.h`                      |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_compress_internal.h`)

|      % | Instructions |   Calls | Callee                          | Location                                  |
| -----: | -----------: | ------: | ------------------------------- | ----------------------------------------- |
| 100.0% |   20,344,090 |       8 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h` |
|      — |            — | 122,214 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_double_fast.c`       |

##### `ZSTD_compressContinue_public` (`./lib/compress/zstd_compress.c`)

|      % | Instructions | Calls | Callee                            | Location                                  |
| -----: | -----------: | ----: | --------------------------------- | ----------------------------------------- |
| 100.0% |   20,103,424 |     1 | `ZSTD_compressContinue_public`    | `./lib/compress/zstd_compress_internal.h` |
| 100.0% |   20,103,383 |     1 | `ZSTD_compress_frameChunk`        | `./lib/compress/zstd_compress.c`          |
|  <0.1% |           61 |     1 | `ZSTD_writeFrameHeader`           | `./lib/compress/zstd_compress.c`          |
|      — |            — |     1 | `pthread_cond_signal@@GLIBC_2.17` | `nptl/nptl/pthread_cond_signal.c`         |
|      — |            — |     1 | `pthread_mutex_lock@@GLIBC_2.17`  | `nptl/nptl/pthread_mutex_lock.c`          |

##### `ZSTD_compressContinue_public` (`./lib/compress/zstd_compress_internal.h`)

|      % | Instructions | Calls | Callee                         | Location                         |
| -----: | -----------: | ----: | ------------------------------ | -------------------------------- |
| 100.0% |   20,103,393 |     1 | `ZSTD_compressContinue_public` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress.c`)

|      % | Instructions | Calls | Callee                             | Location                                  |
| -----: | -----------: | ----: | ---------------------------------- | ----------------------------------------- |
| 100.0% |   19,170,285 |     1 | `ZSTD_compressEnd_public`          | `./lib/compress/zstd_compress_internal.h` |
|  <0.1% |           67 |     1 | `ZSTD_XXH64_digest`                | `./lib/common/xxhash.h`                   |
|  <0.1% |           14 |     1 | `ZSTD_CCtx_trace`                  | `./lib/compress/zstd_compress.c`          |
|      — |            — |     1 | `pthread_mutex_lock@@GLIBC_2.17`   | `nptl/nptl/pthread_mutex_lock.c`          |
|      — |            — |     1 | `pthread_mutex_unlock@@GLIBC_2.17` | `nptl/nptl/pthread_mutex_unlock.c`        |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress_internal.h`)

|      % | Instructions | Calls | Callee                     | Location                         |
| -----: | -----------: | ----: | -------------------------- | -------------------------------- |
| 100.0% |   19,170,267 |     1 | `ZSTD_compress_frameChunk` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`)

|      % | Instructions | Calls | Callee                        | Location                         |
| -----: | -----------: | ----: | ----------------------------- | -------------------------------- |
| 100.0% |   12,118,460 |     8 | `ZSTD_encodeSequences`        | `./lib/common/mem.h`             |
|      — |            — |     8 | `ZSTD_compressBlock_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_encodeSequences` (`./lib/common/mem.h`)

|      % | Instructions | Calls | Callee                 | Location                   |
| -----: | -----------: | ----: | ---------------------- | -------------------------- |
| 100.0% |   12,117,580 |     8 | `ZSTD_encodeSequences` | `./lib/common/bitstream.h` |

##### `ZSTD_encodeSequences` (`./lib/common/bitstream.h`)

|      % | Instructions | Calls | Callee                 | Location                   |
| -----: | -----------: | ----: | ---------------------- | -------------------------- |
| 100.0% |   12,116,788 |     8 | `ZSTD_encodeSequences` | `./lib/common/bitstream.h` |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|     % | Instructions | Calls | Callee                 | Location                                   |
| ----: | -----------: | ----: | ---------------------- | ------------------------------------------ |
| 57.3% |    2,594,477 |     8 | `ZSTD_seqToCodes`      | `./lib/compress/zstd_compress.c`           |
| 42.7% |    1,935,918 |     8 | `HIST_countFast_wksp`  | `./lib/compress/hist.c`                    |
|     — |            — |     8 | `ZSTD_encodeSequences` | `./lib/compress/zstd_compress_sequences.c` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

|     % | Instructions | Calls | Callee                  | Location                                   |
| ----: | -----------: | ----: | ----------------------- | ------------------------------------------ |
| 48.8% |    1,377,109 |    24 | `ZSTD_buildCTable`      | `./lib/compress/zstd_compress_sequences.c` |
| 15.5% |      438,820 |     7 | `HUF_compress_internal` | `./lib/compress/huf_compress.c`            |
|  5.4% |      153,924 |     1 | `HUF_buildCTable_wksp`  | `./lib/compress/huf_compress.c`            |
|  0.4% |       10,816 |    32 | `__GI_memset`           | `sysdeps/aarch64/memset.S`                 |
|  0.1% |        1,734 |    31 | `__GI_memmove`          | `sysdeps/aarch64/memcpy.S`                 |

##### `ZSTD_seqToCodes` (`./lib/compress/zstd_compress.c`)

|     % | Instructions | Calls | Callee            | Location                                  |
| ----: | -----------: | ----: | ----------------- | ----------------------------------------- |
| 52.8% |    1,370,003 |     8 | `ZSTD_seqToCodes` | `./lib/compress/zstd_compress_internal.h` |

##### `HIST_countFast_wksp` (`./lib/compress/hist.c`)

|      % | Instructions | Calls | Callee                     | Location                |
| -----: | -----------: | ----: | -------------------------- | ----------------------- |
| 100.0% |    1,935,846 |    24 | `HIST_count_parallel_wksp` | `./lib/compress/hist.c` |

##### `ZSTD_buildCTable` (`./lib/compress/zstd_compress_sequences.c`)

|     % | Instructions | Calls | Callee                | Location                        |
| ----: | -----------: | ----: | --------------------- | ------------------------------- |
| 93.0% |    1,281,100 |    16 | `HIST_countFast_wksp` | `./lib/compress/hist.c`         |
|  6.9% |       95,393 |    24 | `FSE_normalizeCount`  | `./lib/compress/fse_compress.c` |
| <0.1% |          624 |    24 | `FSE_optimalTableLog` | `./lib/common/bits.h`           |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

|     % | Instructions | Calls | Callee                        | Location                                  |
| ----: | -----------: | ----: | ----------------------------- | ----------------------------------------- |
| 99.7% |      890,217 |     8 | `ZSTD_compressLiterals`       | `./lib/compress/zstd_compress_literals.c` |
|  0.2% |        2,096 |     8 | `__GI_memcpy`                 | `sysdeps/aarch64/memcpy.S`                |
|     — |            — |     8 | `HUF_compress4X_repeat`       | `./lib/compress/huf_compress.c`           |
|     — |            — |     8 | `ZSTD_compressBlock_internal` | `./lib/compress/zstd_compress.c`          |

##### `HUF_compress4X_repeat` (`./lib/compress/huf_compress.c`)

|      % | Instructions | Calls | Callee                  | Location                                  |
| -----: | -----------: | ----: | ----------------------- | ----------------------------------------- |
| 100.0% |      889,585 |     8 | `HUF_compress_internal` | `./lib/compress/huf_compress.c`           |
|      — |            — |     8 | `ZSTD_compressLiterals` | `./lib/compress/zstd_compress_literals.c` |

##### `(below main)` (`sysdeps/aarch64/dl-start.S`)

|      % | Instructions | Calls | Callee      | Location         |
| -----: | -----------: | ----: | ----------- | ---------------- |
| 100.0% |      363,750 |     1 | `_dl_start` | `elf/elf/rtld.c` |

##### `_dl_start` (`elf/elf/rtld.c`)

|     % | Instructions | Calls | Callee                     | Location                              |
| ----: | -----------: | ----: | -------------------------- | ------------------------------------- |
| 76.1% |      276,932 |     1 | `_dl_init`                 | `elf/elf/dl-init.c`                   |
| 23.8% |       86,736 |     1 | `_dl_start`                | `elf/get-dynamic-info.h`              |
| 23.7% |       86,058 |     1 | `_dl_sysdep_start`         | `sysdeps/unix/sysv/linux/dl-sysdep.c` |
| <0.1% |           24 |     1 | `_dl_setup_hash`           | `elf/elf/dl-setup_hash.c`             |
| <0.1% |           14 |     1 | `__rtld_malloc_init_stubs` | `elf/elf/dl-minimal.c`                |

##### `_dl_runtime_resolve` (`sysdeps/aarch64/dl-trampoline.S`)

|     % | Instructions | Calls | Callee                             | Location                           |
| ----: | -----------: | ----: | ---------------------------------- | ---------------------------------- |
| 97.1% |      275,200 |     1 | `__libc_start_main@@GLIBC_2.34`    | `csu/libc-start.c`                 |
| 10.6% |       30,048 |    49 | `_dl_fixup`                        | `elf/elf/dl-runtime.c`             |
|  5.8% |       16,390 |     1 | `__GI_memcpy`                      | `sysdeps/aarch64/memcpy.S`         |
|  3.7% |       10,484 |     1 | `pthread_mutex_init@@GLIBC_2.17`   | `nptl/nptl/pthread_mutex_init.c`   |
|  1.8% |        5,161 |     1 | `pthread_mutex_unlock@@GLIBC_2.17` | `nptl/nptl/pthread_mutex_unlock.c` |

##### `_dl_init` (`elf/elf/dl-init.c`)

|     % | Instructions | Calls | Callee         | Location            |
| ----: | -----------: | ----: | -------------- | ------------------- |
| 99.6% |      275,909 |     1 | `(below main)` | `./programs/zstd`   |
|  0.7% |        1,909 |     2 | `call_init`    | `elf/elf/dl-init.c` |

##### `__libc_start_main@@GLIBC_2.34` (`csu/libc-start.c`)

|      % | Instructions | Calls | Callee                | Location                              |
| -----: | -----------: | ----: | --------------------- | ------------------------------------- |
| 100.0% |      275,184 |     1 | `__cxa_atexit`        | `stdlib/stdlib/cxa_atexit.c`          |
|  99.7% |      274,303 |     1 | `(below main)`        | `sysdeps/nptl/libc_start_call_main.h` |
|   0.3% |          716 |     1 | `_dl_runtime_resolve` | `sysdeps/aarch64/dl-trampoline.S`     |
|  <0.1% |           11 |     1 | `0x0000000000008890`  | `./programs/zstd`                     |

##### `__cxa_atexit` (`stdlib/stdlib/cxa_atexit.c`)

|      % | Instructions | Calls | Callee              | Location                     |
| -----: | -----------: | ----: | ------------------- | ---------------------------- |
| 100.0% |      275,181 |     1 | `__internal_atexit` | `stdlib/stdlib/cxa_atexit.c` |

##### `__internal_atexit` (`stdlib/stdlib/cxa_atexit.c`)

|      % | Instructions | Calls | Callee                          | Location                               |
| -----: | -----------: | ----: | ------------------------------- | -------------------------------------- |
| 100.0% |      275,055 |     1 | `__libc_start_main@@GLIBC_2.34` | `csu/libc-start.c`                     |
|  <0.1% |           58 |     1 | `__new_exitfn`                  | `stdlib/stdlib/cxa_atexit.c`           |
|  <0.1% |           10 |     1 | `0x000000000010c580`            | `<unknown>`                            |
|  <0.1% |            6 |     1 | `__aarch64_cas4_acq`            | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `(below main)` (`sysdeps/nptl/libc_start_call_main.h`)

|      % | Instructions | Calls | Callee    | Location                   |
| -----: | -----------: | ----: | --------- | -------------------------- |
| 100.0% |      274,240 |     1 | `main`    | `./programs/zstdcli.c`     |
|  <0.1% |           34 |     1 | `_setjmp` | `sysdeps/aarch64/setjmp.S` |

##### `_dl_start` (`elf/get-dynamic-info.h`)

|     % | Instructions | Calls | Callee      | Location                 |
| ----: | -----------: | ----: | ----------- | ------------------------ |
| 99.9% |       86,668 |     1 | `_dl_start` | `elf/get-dynamic-info.h` |
| 99.7% |       86,501 |     1 | `_dl_start` | `elf/elf/do-rel.h`       |

##### `_dl_start` (`elf/elf/do-rel.h`)

|     % | Instructions | Calls | Callee      | Location           |
| ----: | -----------: | ----: | ----------- | ------------------ |
| 99.6% |       86,141 |     1 | `_dl_start` | `elf/elf/do-rel.h` |
| 99.6% |       86,126 |     1 | `_dl_start` | `elf/elf/rtld.c`   |

##### `_dl_sysdep_start` (`sysdeps/unix/sysv/linux/dl-sysdep.c`)

|     % | Instructions | Calls | Callee                       | Location                              |
| ----: | -----------: | ----: | ---------------------------- | ------------------------------------- |
| 99.7% |       85,773 |     1 | `__GI___tunables_init`       | `elf/elf/dl-tunables.c`               |
|  0.3% |          260 |     1 | `_dl_sysdep_parse_arguments` | `sysdeps/unix/sysv/linux/dl-sysdep.c` |

##### `__GI___tunables_init` (`elf/elf/dl-tunables.c`)

|     % | Instructions | Calls | Callee                 | Location                                         |
| ----: | -----------: | ----: | ---------------------- | ------------------------------------------------ |
| 94.4% |       80,938 |     1 | `_dl_sysdep_start`     | `sysdeps/unix/sysv/linux/aarch64/cpu-features.c` |
|  5.4% |        4,623 |    12 | `__GI___tunables_init` | `elf/elf/dl-tunables.h`                          |
|  0.1% |           46 |     2 | `__tunable_get_val`    | `elf/elf/dl-tunables.c`                          |
| <0.1% |           36 |     1 | `_dl_sort_maps_init`   | `elf/elf/dl-sort-maps.c`                         |
| <0.1% |            9 |     1 | `brk`                  | `sysdeps/unix/sysv/linux/brk.c`                  |

##### `_dl_sysdep_start` (`sysdeps/unix/sysv/linux/aarch64/cpu-features.c`)

|     % | Instructions | Calls | Callee                   | Location                   |
| ----: | -----------: | ----: | ------------------------ | -------------------------- |
| 99.9% |       80,837 |     1 | `dl_main`                | `elf/elf/rtld.c`           |
| <0.1% |           34 |     1 | `__GI___tunable_set_val` | `elf/elf/dl-tunables.c`    |
| <0.1% |           15 |     1 | `sbrk`                   | `misc/sbrk.c`              |
| <0.1% |           13 |     1 | `strlen`                 | `sysdeps/aarch64/strlen.S` |

##### `dl_main` (`elf/elf/rtld.c`)

|     % | Instructions | Calls | Callee                           | Location                            |
| ----: | -----------: | ----: | -------------------------------- | ----------------------------------- |
| 99.9% |       80,777 |     1 | `dl_main`                        | `elf/elf/rtld.c`                    |
|  1.5% |        1,212 |     1 | `_dl_call_libc_early_init`       | `elf/elf/dl-call-libc-early-init.c` |
|  0.1% |           90 |     3 | `_dl_next_ld_env_entry`          | `elf/elf/dl-environ.c`              |
| <0.1% |           39 |     1 | `strcmp (ld-linux-aarch64.so.1)` | `sysdeps/aarch64/strcmp.S`          |
| <0.1% |           20 |     1 | `__tls_pre_init_tp`              | `sysdeps/nptl/dl-tls_init_tp.c`     |

##### `malloc` (`malloc/malloc/malloc.c`)

|     % | Instructions | Calls | Callee                       | Location                               |
| ----: | -----------: | ----: | ---------------------------- | -------------------------------------- |
| 95.9% |       61,790 |     1 | `ZSTD_resetCCtx_internal`    | `./lib/compress/zstd_cwksp.h`          |
|  1.6% |        1,059 |     1 | `_dl_runtime_resolve`        | `sysdeps/aarch64/dl-trampoline.S`      |
|  1.0% |          664 |     2 | `_IO_new_file_init_internal` | `libio/libio/fileops.c`                |
|  0.5% |          300 |    50 | `__aarch64_cas4_acq`         | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |           90 |     2 | `_IO_no_init`                | `libio/libio/genops.c`                 |

##### `do_lookup_x` (`elf/elf/dl-lookup.c`)

|     % | Instructions | Calls | Callee                | Location                     |
| ----: | -----------: | ----: | --------------------- | ---------------------------- |
| 83.9% |       40,645 |   132 | `do_lookup_x`         | `elf/elf/dl-lookup.c`        |
|  7.2% |        3,484 |   125 | `do_lookup_x`         | `sysdeps/generic/ldsodefs.h` |
|  0.8% |          368 |   127 | `check_match`         | `elf/elf/dl-lookup.c`        |
|     — |            — |     8 | `_dl_lookup_symbol_x` | `elf/elf/dl-lookup.c`        |

##### `_dl_fixup` (`elf/elf/dl-runtime.c`)

|     % | Instructions | Calls | Callee                | Location               |
| ----: | -----------: | ----: | --------------------- | ---------------------- |
| 54.4% |       16,348 |    30 | `_dl_fixup`           | `elf/elf/dl-runtime.c` |
| 34.5% |       10,370 |    49 | `_dl_lookup_symbol_x` | `elf/elf/dl-lookup.c`  |

##### `_dl_lookup_symbol_x` (`elf/elf/dl-lookup.c`)

|     % | Instructions | Calls | Callee               | Location                                           |
| ----: | -----------: | ----: | -------------------- | -------------------------------------------------- |
|  0.8% |          180 |    30 | `__aarch64_swp4_rel` | `/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1` |
|  0.1% |           20 |     1 | `memset`             | `sysdeps/aarch64/multiarch/memset.c`               |
|  0.1% |           15 |     1 | `memcpy`             | `sysdeps/aarch64/multiarch/memcpy.c`               |
|  0.1% |           15 |     1 | `memmove`            | `sysdeps/aarch64/multiarch/memmove.c`              |
| <0.1% |           10 |     1 | `strlen`             | `sysdeps/aarch64/multiarch/strlen.c`               |
