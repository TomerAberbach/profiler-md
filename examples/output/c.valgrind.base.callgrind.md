# Instruction profile

Recorded 39,557,650 instructions.

| Category |     % | Instructions |
| -------- | ----: | -----------: |
| Ours     | 98.8% |   39,096,811 |
| Native   |  1.2% |      460,839 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

`—` stands for an unrecorded number of calls or a recursive call's cost, which may be overcounted.

## Hottest functions

### Self instructions

Functions with the most instructions recorded within the function body, excluding callees.

|     % | Instructions |   Calls |        Mean | Function                                          | Location                                  |
| ----: | -----------: | ------: | ----------: | ------------------------------------------------- | ----------------------------------------- |
| 30.6% |   12,117,184 | 122,397 |      98.999 | `ZSTD_encodeSequences`                            | `./lib/common/bitstream.h`                |
| 29.6% |   11,716,441 | 460,678 |      25.433 | `ZSTD_compressBlock_doubleFast`                   | `./lib/compress/zstd_double_fast.c`       |
| 21.0% |    8,326,805 | 122,230 |      68.124 | `ZSTD_compressBlock_doubleFast`                   | `./lib/compress/zstd_compress_internal.h` |
|  5.0% |    1,959,721 |      32 |  61,241.281 | `HIST_count_parallel_wksp`                        | `./lib/compress/hist.c`                   |
|  3.8% |    1,507,463 |       3 | 502,487.667 | `ZSTD_XXH64_update`                               | `./lib/common/xxhash.h`                   |
|  3.5% |    1,370,282 |       8 |  171,285.25 | `ZSTD_seqToCodes`                                 | `./lib/compress/zstd_compress_internal.h` |
|  3.1% |    1,224,426 |       8 |  153,053.25 | `ZSTD_seqToCodes`                                 | `./lib/compress/zstd_compress.c`          |
|  1.1% |      428,664 |      67 |    6,397.97 | `HUF_compress1X_usingCTable_internal.constprop.0` | `./lib/compress/huf_compress.c`           |
|  0.6% |      224,938 |   1,052 |     213.819 | `FSE_buildCTable_wksp`                            | `./lib/compress/fse_compress.c`           |
|  0.5% |      183,023 |      38 |   4,816.395 | `__GI_memcpy`                                     | `sysdeps/aarch64/memcpy.S`                |
|  0.2% |       98,005 |     324 |     302.485 | `HUF_buildCTable_wksp`                            | `./lib/compress/huf_compress.c`           |
|  0.2% |       76,590 |      63 |   1,215.714 | `__GI_memset`                                     | `sysdeps/aarch64/memset.S`                |
|  0.1% |       28,664 |     395 |      72.567 | `do_lookup_x`                                     | `elf/elf/dl-lookup.c`                     |
|  0.1% |       24,175 |     737 |      32.802 | `FSE_writeNCount_generic`                         | `./lib/compress/fse_compress.c`           |
|  0.1% |       22,361 |     327 |      68.382 | `_dl_lookup_symbol_x`                             | `elf/elf/dl-lookup.c`                     |
| <0.1% |       19,193 |       9 |   2,132.556 | `FSE_compress_usingCTable_generic`                | `./lib/compress/fse_compress.c`           |
| <0.1% |       16,343 |      64 |     255.359 | `FSE_normalizeCount`                              | `./lib/compress/fse_compress.c`           |
| <0.1% |       13,490 |      16 |     843.125 | `HUF_writeCTable_wksp`                            | `./lib/compress/huf_compress.c`           |
| <0.1% |       12,385 |     475 |      26.074 | `_int_malloc`                                     | `malloc/malloc/malloc.c`                  |
| <0.1% |       12,356 |       3 |   4,118.667 | `_dl_relocate_object`                             | `sysdeps/generic/ldsodefs.h`              |

#### Categories

Categories accounting for at least 1.0% of self instructions.

##### Ours

|     % | Instructions |   Calls |        Mean | Function                                          | Location                                   |
| ----: | -----------: | ------: | ----------: | ------------------------------------------------- | ------------------------------------------ |
| 30.6% |   12,117,184 | 122,397 |      98.999 | `ZSTD_encodeSequences`                            | `./lib/common/bitstream.h`                 |
| 29.6% |   11,716,441 | 460,678 |      25.433 | `ZSTD_compressBlock_doubleFast`                   | `./lib/compress/zstd_double_fast.c`        |
| 21.0% |    8,326,805 | 122,230 |      68.124 | `ZSTD_compressBlock_doubleFast`                   | `./lib/compress/zstd_compress_internal.h`  |
|  5.0% |    1,959,721 |      32 |  61,241.281 | `HIST_count_parallel_wksp`                        | `./lib/compress/hist.c`                    |
|  3.8% |    1,507,463 |       3 | 502,487.667 | `ZSTD_XXH64_update`                               | `./lib/common/xxhash.h`                    |
|  3.5% |    1,370,282 |       8 |  171,285.25 | `ZSTD_seqToCodes`                                 | `./lib/compress/zstd_compress_internal.h`  |
|  3.1% |    1,224,426 |       8 |  153,053.25 | `ZSTD_seqToCodes`                                 | `./lib/compress/zstd_compress.c`           |
|  1.1% |      428,664 |      67 |    6,397.97 | `HUF_compress1X_usingCTable_internal.constprop.0` | `./lib/compress/huf_compress.c`            |
|  0.6% |      224,938 |   1,052 |     213.819 | `FSE_buildCTable_wksp`                            | `./lib/compress/fse_compress.c`            |
|  0.2% |       98,005 |     324 |     302.485 | `HUF_buildCTable_wksp`                            | `./lib/compress/huf_compress.c`            |
|  0.1% |       24,175 |     737 |      32.802 | `FSE_writeNCount_generic`                         | `./lib/compress/fse_compress.c`            |
| <0.1% |       19,193 |       9 |   2,132.556 | `FSE_compress_usingCTable_generic`                | `./lib/compress/fse_compress.c`            |
| <0.1% |       16,343 |      64 |     255.359 | `FSE_normalizeCount`                              | `./lib/compress/fse_compress.c`            |
| <0.1% |       13,490 |      16 |     843.125 | `HUF_writeCTable_wksp`                            | `./lib/compress/huf_compress.c`            |
| <0.1% |        9,792 |      57 |     171.789 | `HUF_simpleQuickSort`                             | `./lib/compress/huf_compress.c`            |
| <0.1% |        6,866 |       8 |      858.25 | `HIST_count_simple`                               | `./lib/compress/hist.c`                    |
| <0.1% |        5,152 |       8 |         644 | `FSE_buildCTable_wksp`                            | `./lib/common/mem.h`                       |
| <0.1% |        1,557 |      31 |      50.226 | `ZSTDMT_compressStream_generic`                   | `./lib/compress/zstdmt_compress.c`         |
| <0.1% |        1,432 |      48 |      29.833 | `ZSTD_buildCTable`                                | `./lib/compress/zstd_compress_sequences.c` |
| <0.1% |        1,257 |      16 |      78.563 | `ZSTD_buildSeqStore`                              | `./lib/compress/zstd_compress.c`           |

##### Native

|     % | Instructions | Calls |      Mean | Function                          | Location                               |
| ----: | -----------: | ----: | --------: | --------------------------------- | -------------------------------------- |
|  0.5% |      183,023 |    38 | 4,816.395 | `__GI_memcpy`                     | `sysdeps/aarch64/memcpy.S`             |
|  0.2% |       76,590 |    63 | 1,215.714 | `__GI_memset`                     | `sysdeps/aarch64/memset.S`             |
|  0.1% |       28,664 |   395 |    72.567 | `do_lookup_x`                     | `elf/elf/dl-lookup.c`                  |
|  0.1% |       22,361 |   327 |    68.382 | `_dl_lookup_symbol_x`             | `elf/elf/dl-lookup.c`                  |
| <0.1% |       12,385 |   475 |    26.074 | `_int_malloc`                     | `malloc/malloc/malloc.c`               |
| <0.1% |       12,356 |     3 | 4,118.667 | `_dl_relocate_object`             | `sysdeps/generic/ldsodefs.h`           |
| <0.1% |       11,492 |   387 |    29.695 | `strcmp (ld-linux-aarch64.so.1)`  | `sysdeps/aarch64/strcmp.S`             |
| <0.1% |        8,444 |   384 |     21.99 | `__pthread_mutex_unlock_usercnt`  | `nptl/nptl/pthread_mutex_unlock.c`     |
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
| <0.1% |        2,523 |    21 |   120.143 | `_dl_relocate_object`             | `elf/elf/do-rel.h`                     |
| <0.1% |        2,391 |    42 |    56.929 | `calloc`                          | `malloc/malloc/malloc.c`               |

#### Lines

Lines with the largest contribution to each function's self instructions.

##### `ZSTD_encodeSequences` (`./lib/common/bitstream.h`)

|     % | Instructions | Location                       |
| ----: | -----------: | ------------------------------ |
| 18.2% |    2,203,122 | `./lib/common/bitstream.h:172` |
| 13.1% |    1,591,057 | `./lib/common/fse.h:469`       |
| 11.1% |    1,346,327 | `./lib/common/bitstream.h:185` |
|  9.1% |    1,101,501 | `./lib/common/fse.h:467`       |
|  7.1% |      856,723 | `./lib/common/fse.h:465`       |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_double_fast.c`)

|     % | Instructions | Location                                      |
| ----: | -----------: | --------------------------------------------- |
| 11.5% |    1,342,067 | `./lib/compress/zstd_compress_internal.h:819` |
|  9.4% |    1,097,735 | `./lib/compress/zstd_compress_internal.h:804` |
|  6.3% |      733,310 | `./lib/compress/zstd_double_fast.c:298`       |
|  4.2% |      488,664 | `./lib/compress/zstd_double_fast.c:173`       |
|  4.2% |      488,642 | `./lib/common/mem.h:185`                      |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_compress_internal.h`)

|     % | Instructions | Location                                      |
| ----: | -----------: | --------------------------------------------- |
| 13.2% |    1,097,070 | `./lib/compress/zstd_double_fast.c:185`       |
|  5.7% |      471,471 | `./lib/compress/zstd_compress_internal.h:756` |
|  4.9% |      407,808 | `./lib/compress/zstd_double_fast.c:196`       |
|  4.8% |      395,972 | `./lib/compress/zstd_double_fast.c:209`       |
|  4.4% |      367,878 | `./lib/compress/zstd_compress_internal.h:804` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

|     % | Instructions | Location                              |
| ----: | -----------: | ------------------------------------- |
| 99.8% |    1,955,857 | `./lib/compress/hist.c:88`            |
|  0.1% |        1,614 | `./lib/compress/huf_compress.c:816`   |
| <0.1% |          411 | `./lib/compress/huf_compress.c:815`   |
| <0.1% |          347 | `./lib/compress/huf_compress.c:190`   |
| <0.1% |          184 | `./lib/compress/zstd_compress.c:2818` |

##### `ZSTD_XXH64_update` (`./lib/common/xxhash.h`)

|     % | Instructions | Location                     |
| ----: | -----------: | ---------------------------- |
| 34.8% |      524,300 | `./lib/common/xxhash.h:3329` |
| 17.4% |      262,159 | `./lib/common/xxhash.h:3331` |
| 17.4% |      262,144 | `./lib/common/xxhash.h:3330` |
|  8.7% |      131,081 | `./lib/common/xxhash.h:3559` |
|  8.7% |      131,081 | `./lib/common/xxhash.h:3560` |

##### `ZSTD_seqToCodes` (`./lib/compress/zstd_compress_internal.h`)

|     % | Instructions | Location                                      |
| ----: | -----------: | --------------------------------------------- |
| 27.9% |      382,856 | `./lib/compress/zstd_compress.c:2691`         |
| 17.9% |      244,856 | `./lib/compress/zstd_compress_internal.h:545` |
| 17.9% |      244,810 | `./lib/compress/zstd_compress.c:2694`         |
| 17.9% |      244,804 | `./lib/compress/zstd_compress.c:2697`         |
| 11.2% |      153,155 | `./lib/common/bits.h:84`                      |

##### `ZSTD_seqToCodes` (`./lib/compress/zstd_compress.c`)

|     % | Instructions | Location                                      |
| ----: | -----------: | --------------------------------------------- |
| 30.0% |      367,511 | `./lib/compress/zstd_compress.c:2691`         |
| 20.0% |      244,844 | `./lib/compress/zstd_compress_internal.h:528` |
| 20.0% |      244,810 | `./lib/compress/zstd_compress.c:2692`         |
| 20.0% |      244,808 | `./lib/compress/zstd_compress.c:2695`         |
| 10.0% |      122,405 | `./lib/common/bits.h:84`                      |

##### `HUF_compress1X_usingCTable_internal.constprop.0` (`./lib/compress/huf_compress.c`)

|     % | Instructions | Location                            |
| ----: | -----------: | ----------------------------------- |
| 29.6% |      127,056 | `./lib/compress/huf_compress.c:987` |
| 13.3% |       57,219 | `./lib/compress/huf_compress.c:891` |
| 13.3% |       57,187 | `./lib/compress/huf_compress.c:886` |
| 11.9% |       50,847 | `./lib/compress/huf_compress.c:887` |
|  6.0% |       25,538 | `./lib/compress/huf_compress.c:943` |

##### `FSE_buildCTable_wksp` (`./lib/compress/fse_compress.c`)

|     % | Instructions | Location                            |
| ----: | -----------: | ----------------------------------- |
| 36.4% |       81,944 | `./lib/compress/fse_compress.c:172` |
| 14.3% |       32,108 | `./lib/compress/fse_compress.c:160` |
| 13.7% |       30,816 | `./lib/compress/fse_compress.c:170` |
|  9.2% |       20,730 | `./lib/compress/fse_compress.c:163` |
|  8.9% |       19,980 | `./lib/compress/fse_compress.c:162` |

##### `__GI_memcpy` (`sysdeps/aarch64/memcpy.S`)

|     % | Instructions | Location                       |
| ----: | -----------: | ------------------------------ |
| 12.4% |       22,779 | `sysdeps/aarch64/memcpy.S:166` |
| 12.4% |       22,779 | `sysdeps/aarch64/memcpy.S:167` |
| 12.4% |       22,779 | `sysdeps/aarch64/memcpy.S:168` |
| 12.4% |       22,779 | `sysdeps/aarch64/memcpy.S:169` |
| 12.4% |       22,779 | `sysdeps/aarch64/memcpy.S:170` |

##### `HUF_buildCTable_wksp` (`./lib/compress/huf_compress.c`)

|    % | Instructions | Location                            |
| ---: | -----------: | ----------------------------------- |
| 6.3% |        6,178 | `./lib/compress/huf_compress.c:533` |
| 6.2% |        6,112 | `./lib/compress/huf_compress.c:640` |
| 5.4% |        5,336 | `./lib/compress/huf_compress.c:702` |
| 5.4% |        5,305 | `./lib/compress/huf_compress.c:701` |
| 5.2% |        5,135 | `./lib/compress/huf_compress.c:648` |

##### `__GI_memset` (`sysdeps/aarch64/memset.S`)

|     % | Instructions | Location                       |
| ----: | -----------: | ------------------------------ |
| 19.6% |       15,041 | `sysdeps/aarch64/memset.S:131` |
| 19.6% |       15,041 | `sysdeps/aarch64/memset.S:132` |
| 19.6% |       15,041 | `sysdeps/aarch64/memset.S:133` |
| 19.6% |       15,041 | `sysdeps/aarch64/memset.S:134` |
| 19.6% |       15,041 | `sysdeps/aarch64/memset.S:135` |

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
| 10.5% |        2,527 | `./lib/compress/fse_compress.c:302` |
|  8.6% |        2,082 | `./lib/compress/fse_compress.c:260` |
|  8.2% |        1,986 | `./lib/compress/fse_compress.c:293` |
|  8.2% |        1,986 | `./lib/compress/fse_compress.c:296` |
|  8.2% |        1,986 | `./lib/compress/fse_compress.c:299` |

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
| 20.9% |        4,012 | `./lib/common/fse.h:469`       |
| 15.7% |        3,009 | `./lib/common/fse.h:465`       |
| 15.7% |        3,009 | `./lib/common/fse.h:467`       |
| 14.8% |        2,834 | `./lib/common/bitstream.h:172` |
|  9.3% |        1,786 | `./lib/common/bitstream.h:185` |

##### `FSE_normalizeCount` (`./lib/compress/fse_compress.c`)

|     % | Instructions | Location                            |
| ----: | -----------: | ----------------------------------- |
| 25.4% |        4,146 | `./lib/compress/fse_compress.c:487` |
| 12.9% |        2,105 | `./lib/compress/fse_compress.c:486` |
| 12.7% |        2,073 | `./lib/compress/fse_compress.c:488` |
|  7.6% |        1,244 | `./lib/compress/fse_compress.c:489` |
|  6.7% |        1,095 | `./lib/compress/fse_compress.c:498` |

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
| 55.1% |        6,812 | `sysdeps/aarch64/dl-machine.h:301` |
| 41.4% |        5,115 | `elf/elf/do-rel.h:123`             |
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
| 17.0% |        1,665 | `./lib/compress/huf_compress.c:691` |
| 15.5% |        1,514 | `./lib/compress/huf_compress.c:696` |
| 10.9% |        1,072 | `./lib/compress/huf_compress.c:559` |
|  6.0% |          591 | `./lib/compress/huf_compress.c:562` |
|  5.3% |          515 | `./lib/compress/huf_compress.c:655` |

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
| 96.7% |        6,642 | `./lib/compress/hist.c:37`          |
|  1.0% |           72 | `./lib/compress/hist.c:31`          |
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
| 13.0% |          327 | `elf/elf/do-rel.h:83`              |
| 12.2% |          309 | `sysdeps/aarch64/dl-machine.h:340` |
|  8.3% |          210 | `sysdeps/aarch64/dl-machine.h:314` |
|  8.2% |          206 | `sysdeps/aarch64/dl-machine.h:316` |
|  8.2% |          206 | `sysdeps/aarch64/dl-machine.h:339` |

##### `calloc` (`malloc/malloc/malloc.c`)

|    % | Instructions | Location                       |
| ---: | -----------: | ------------------------------ |
| 7.4% |          177 | `sysdeps/aarch64/memset.S:131` |
| 7.4% |          177 | `sysdeps/aarch64/memset.S:132` |
| 7.4% |          177 | `sysdeps/aarch64/memset.S:133` |
| 7.4% |          177 | `sysdeps/aarch64/memset.S:134` |
| 7.4% |          177 | `sysdeps/aarch64/memset.S:135` |

##### `ZSTDMT_compressStream_generic` (`./lib/compress/zstdmt_compress.c`)

|     % | Instructions | Location                                |
| ----: | -----------: | --------------------------------------- |
| 31.1% |          485 | `./lib/compress/zstdmt_compress.c:1850` |
|  6.5% |          101 | `./lib/compress/zstdmt_compress.c:1459` |
|  4.9% |           77 | `./lib/compress/zstdmt_compress.c:1816` |
|  4.9% |           77 | `./lib/compress/zstdmt_compress.c:1823` |
|  3.5% |           55 | `./lib/compress/zstd_compress.c:6372`   |

##### `ZSTD_buildCTable` (`./lib/compress/zstd_compress_sequences.c`)

|     % | Instructions | Location                                       |
| ----: | -----------: | ---------------------------------------------- |
| 16.8% |          240 | `./lib/compress/zstd_compress_sequences.c:250` |
| 11.7% |          168 | `./lib/compress/zstd_compress_sequences.c:270` |
| 11.7% |          168 | `./lib/compress/zstd_compress_sequences.c:278` |
| 10.1% |          144 | `./lib/compress/zstd_compress_sequences.c:271` |
|  8.4% |          120 | `./lib/compress/zstd_compress_sequences.c:288` |

##### `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`)

|     % | Instructions | Location                              |
| ----: | -----------: | ------------------------------------- |
| 12.1% |          152 | `./lib/compress/zstd_compress.c:3123` |
|  9.5% |          120 | `./lib/compress/zstd_compress.c:2916` |
|  5.1% |           64 | `./lib/compress/zstd_compress.c:3114` |
|  4.5% |           56 | `./lib/compress/zstd_compress.c:3203` |
|  3.9% |           49 | `./lib/compress/zstd_compress.c:3235` |

### Total instructions

Functions with the most instructions recorded within the function and its callees, excluding recursive calls. Means divide by every call, including recursive ones.

#### Categories

Categories accounting for at least 1.0% of self instructions.

##### Ours

|     % | Instructions |   Calls |          Mean | Function                        | Location                                   |
| ----: | -----------: | ------: | ------------: | ------------------------------- | ------------------------------------------ |
| 96.9% |   38,347,827 |      16 | 2,396,739.188 | `ZSTD_compress_frameChunk`      | `./lib/compress/zstd_compress.c`           |
| 50.7% |   20,044,985 |      16 | 1,252,811.563 | `ZSTD_buildSeqStore`            | `./lib/compress/zstd_compress.c`           |
| 50.7% |   20,043,888 | 460,678 |         43.51 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_double_fast.c`        |
| 50.7% |   20,043,157 | 122,230 |       163.979 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h`  |
| 49.8% |   19,696,431 |       2 |   9,848,215.5 | `ZSTD_compressContinue_public`  | `./lib/compress/zstd_compress.c`           |
| 49.8% |   19,696,318 |       1 |    19,696,318 | `ZSTD_compressContinue_public`  | `./lib/compress/zstd_compress_internal.h`  |
| 47.2% |   18,651,635 |       2 |   9,325,817.5 | `ZSTD_compressEnd_public`       | `./lib/compress/zstd_compress.c`           |
| 47.2% |   18,651,568 |       1 |    18,651,568 | `ZSTD_compressEnd_public`       | `./lib/compress/zstd_compress_internal.h`  |
| 30.6% |   12,119,320 |       8 |     1,514,915 | `ZSTD_encodeSequences`          | `./lib/compress/zstd_compress_sequences.c` |
| 30.6% |   12,118,064 |       8 |     1,514,758 | `ZSTD_encodeSequences`          | `./lib/common/mem.h`                       |
| 30.6% |   12,117,184 | 122,397 |        98.999 | `ZSTD_encodeSequences`          | `./lib/common/bitstream.h`                 |
| 11.5% |    4,530,626 |       8 |    566,328.25 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c`           |
|  7.2% |    2,829,254 |      32 |    88,414.188 | `HIST_count_parallel_wksp`      | `./lib/compress/hist.c`                    |
|  6.6% |    2,594,708 |       8 |     324,338.5 | `ZSTD_seqToCodes`               | `./lib/compress/zstd_compress.c`           |
|  4.9% |    1,935,430 |      24 |    80,642.917 | `HIST_countFast_wksp`           | `./lib/compress/hist.c`                    |
|  3.8% |    1,507,463 |       3 |   502,487.667 | `ZSTD_XXH64_update`             | `./lib/common/xxhash.h`                    |
|  3.5% |    1,376,670 |      48 |    28,680.625 | `ZSTD_buildCTable`              | `./lib/compress/zstd_compress_sequences.c` |
|  3.5% |    1,370,282 |       8 |    171,285.25 | `ZSTD_seqToCodes`               | `./lib/compress/zstd_compress_internal.h`  |
|  2.3% |      897,920 |      24 |    37,413.333 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c`  |
|  2.3% |      894,944 |       8 |       111,868 | `HUF_compress4X_repeat`         | `./lib/compress/huf_compress.c`            |

##### Native

|    % | Instructions | Calls |       Mean | Function                        | Location                                         |
| ---: | -----------: | ----: | ---------: | ------------------------------- | ------------------------------------------------ |
| 0.9% |      363,941 |     — |          — | `(below main)`                  | `sysdeps/aarch64/dl-start.S`                     |
| 0.9% |      363,936 |     2 |    181,968 | `_dl_start`                     | `elf/elf/rtld.c`                                 |
| 0.7% |      283,536 |    49 |  5,786.449 | `_dl_runtime_resolve`           | `sysdeps/aarch64/dl-trampoline.S`                |
| 0.7% |      277,173 |     2 |  138,586.5 | `_dl_init`                      | `elf/elf/dl-init.c`                              |
| 0.7% |      275,441 |     3 | 91,813.667 | `__libc_start_main@@GLIBC_2.34` | `csu/libc-start.c`                               |
| 0.7% |      275,425 |     1 |    275,425 | `__cxa_atexit`                  | `stdlib/stdlib/cxa_atexit.c`                     |
| 0.7% |      275,422 |     1 |    275,422 | `__internal_atexit`             | `stdlib/stdlib/cxa_atexit.c`                     |
| 0.7% |      274,544 |     1 |    274,544 | `(below main)`                  | `sysdeps/nptl/libc_start_call_main.h`            |
| 0.5% |      183,023 |    38 |  4,816.395 | `__GI_memcpy`                   | `sysdeps/aarch64/memcpy.S`                       |
| 0.2% |       86,681 |     6 | 14,446.833 | `_dl_start`                     | `elf/get-dynamic-info.h`                         |
| 0.2% |       86,446 |     2 |     43,223 | `_dl_start`                     | `elf/elf/do-rel.h`                               |
| 0.2% |       86,003 |     1 |     86,003 | `_dl_sysdep_start`              | `sysdeps/unix/sysv/linux/dl-sysdep.c`            |
| 0.2% |       85,718 |    25 |   3,428.72 | `__GI___tunables_init`          | `elf/elf/dl-tunables.c`                          |
| 0.2% |       80,883 |     1 |     80,883 | `_dl_sysdep_start`              | `sysdeps/unix/sysv/linux/aarch64/cpu-features.c` |
| 0.2% |       80,782 |    23 |  3,512.261 | `dl_main`                       | `elf/elf/rtld.c`                                 |
| 0.2% |       76,590 |    63 |  1,215.714 | `__GI_memset`                   | `sysdeps/aarch64/memset.S`                       |
| 0.2% |       64,415 |    82 |    785.549 | `malloc`                        | `malloc/malloc/malloc.c`                         |
| 0.1% |       48,428 |   395 |    122.603 | `do_lookup_x`                   | `elf/elf/dl-lookup.c`                            |
| 0.1% |       30,048 |   132 |    227.636 | `_dl_fixup`                     | `elf/elf/dl-runtime.c`                           |
| 0.1% |       22,361 |   327 |     68.382 | `_dl_lookup_symbol_x`           | `elf/elf/dl-lookup.c`                            |

#### Callers

Callers with the largest contribution to each function's total instructions. Inlining can make caller attribution imprecise.

##### `ZSTD_compress_frameChunk` (`./lib/compress/zstd_compress.c`)

|     % | Instructions | Calls | Caller                         | Location                                  |
| ----: | -----------: | ----: | ------------------------------ | ----------------------------------------- |
| 98.0% |   37,593,868 |     2 | `ZSTD_compress_frameChunk`     | `./lib/compress/zstd_compress.c`          |
| 51.4% |   19,696,277 |     1 | `ZSTD_compressContinue_public` | `./lib/compress/zstd_compress.c`          |
| 48.6% |   18,651,550 |     1 | `ZSTD_compressEnd_public`      | `./lib/compress/zstd_compress_internal.h` |
|     — |            — |     8 | `ZSTD_compressBlock_internal`  | `./lib/compress/zstd_compress.c`          |

##### `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`)

|     % | Instructions | Calls | Caller                          | Location                            |
| ----: | -----------: | ----: | ------------------------------- | ----------------------------------- |
| <0.1% |          291 |     8 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_double_fast.c` |
|     — |            — |     8 | `ZSTD_compressBlock_internal`   | `./lib/compress/zstd_compress.c`    |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_double_fast.c`)

|      % | Instructions |   Calls | Caller                          | Location                                  |
| -----: | -----------: | ------: | ------------------------------- | ----------------------------------------- |
| 100.0% |   20,043,888 |       8 | `ZSTD_buildSeqStore`            | `./lib/compress/zstd_compress.c`          |
|      — |            — | 122,208 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h` |
|      — |            — |       9 | `ZSTD_compressBlock_doubleFast` | `./lib/common/mem.h`                      |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_compress_internal.h`)

|      % | Instructions |   Calls | Caller                          | Location                                  |
| -----: | -----------: | ------: | ------------------------------- | ----------------------------------------- |
| 100.0% |   20,043,157 | 122,209 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_double_fast.c`       |
| 100.0% |   20,042,901 |       8 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h` |

##### `ZSTD_compressContinue_public` (`./lib/compress/zstd_compress.c`)

|      % | Instructions | Calls | Caller                         | Location                                  |
| -----: | -----------: | ----: | ------------------------------ | ----------------------------------------- |
| 100.0% |   19,696,287 |     1 | `ZSTD_compressContinue_public` | `./lib/compress/zstd_compress_internal.h` |
|      — |            — |     1 | `ZSTDMT_compressionJob`        | `./lib/compress/zstdmt_compress.c`        |

##### `ZSTD_compressContinue_public` (`./lib/compress/zstd_compress_internal.h`)

|      % | Instructions | Calls | Caller                         | Location                         |
| -----: | -----------: | ----: | ------------------------------ | -------------------------------- |
| 100.0% |   19,696,318 |     1 | `ZSTD_compressContinue_public` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress.c`)

|     % | Instructions | Calls | Caller                           | Location                           |
| ----: | -----------: | ----: | -------------------------------- | ---------------------------------- |
| <0.1% |           97 |     1 | `ZSTD_compress_frameChunk`       | `./lib/compress/zstd_compress.c`   |
|     — |            — |     1 | `__pthread_mutex_unlock_usercnt` | `nptl/nptl/pthread_mutex_unlock.c` |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress_internal.h`)

|      % | Instructions | Calls | Caller                    | Location                         |
| -----: | -----------: | ----: | ------------------------- | -------------------------------- |
| 100.0% |   18,651,568 |     1 | `ZSTD_compressEnd_public` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`)

|  % | Instructions | Calls | Caller                          | Location                         |
| -: | -----------: | ----: | ------------------------------- | -------------------------------- |
|  — |            — |     8 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_encodeSequences` (`./lib/common/mem.h`)

|      % | Instructions | Calls | Caller                 | Location                                   |
| -----: | -----------: | ----: | ---------------------- | ------------------------------------------ |
| 100.0% |   12,118,064 |     8 | `ZSTD_encodeSequences` | `./lib/compress/zstd_compress_sequences.c` |

##### `ZSTD_encodeSequences` (`./lib/common/bitstream.h`)

|      % | Instructions | Calls | Caller                 | Location                   |
| -----: | -----------: | ----: | ---------------------- | -------------------------- |
| 100.0% |   12,117,184 |     8 | `ZSTD_encodeSequences` | `./lib/common/mem.h`       |
| 100.0% |   12,116,392 |     8 | `ZSTD_encodeSequences` | `./lib/common/bitstream.h` |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|  % | Instructions | Calls | Caller                        | Location                         |
| -: | -----------: | ----: | ----------------------------- | -------------------------------- |
|  — |            — |     8 | `ZSTD_compressBlock_internal` | `./lib/compress/zstd_compress.c` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

|     % | Instructions | Calls | Caller                | Location                |
| ----: | -----------: | ----: | --------------------- | ----------------------- |
| 68.4% |    1,935,358 |    24 | `HIST_countFast_wksp` | `./lib/compress/hist.c` |
| 31.6% |      893,896 |     8 | `HIST_count_wksp`     | `./lib/compress/hist.c` |

##### `ZSTD_seqToCodes` (`./lib/compress/zstd_compress.c`)

|      % | Instructions | Calls | Caller                          | Location                         |
| -----: | -----------: | ----: | ------------------------------- | -------------------------------- |
| 100.0% |    2,594,708 |     8 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |

##### `HIST_countFast_wksp` (`./lib/compress/hist.c`)

|      % | Instructions | Calls | Caller                          | Location                                   |
| -----: | -----------: | ----: | ------------------------------- | ------------------------------------------ |
| 100.0% |    1,935,430 |     8 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c`           |
|  66.2% |    1,280,691 |    16 | `ZSTD_buildCTable`              | `./lib/compress/zstd_compress_sequences.c` |

##### `ZSTD_XXH64_update` (`./lib/common/xxhash.h`)

|     % | Instructions | Calls | Caller                                 | Location                         |
| ----: | -----------: | ----: | -------------------------------------- | -------------------------------- |
| 50.0% |      753,754 |     2 | `ZSTD_compress_frameChunk`             | `./lib/compress/zstd_compress.c` |
|     — |            — |     1 | `ZSTD_compressBegin_advanced_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildCTable` (`./lib/compress/zstd_compress_sequences.c`)

|      % | Instructions | Calls | Caller                     | Location                        |
| -----: | -----------: | ----: | -------------------------- | ------------------------------- |
| 100.0% |    1,376,670 |    24 | `HIST_count_parallel_wksp` | `./lib/compress/hist.c`         |
|      — |            — |    24 | `FSE_buildCTable_wksp`     | `./lib/compress/fse_compress.c` |

##### `ZSTD_seqToCodes` (`./lib/compress/zstd_compress_internal.h`)

|      % | Instructions | Calls | Caller            | Location                         |
| -----: | -----------: | ----: | ----------------- | -------------------------------- |
| 100.0% |    1,370,282 |     8 | `ZSTD_seqToCodes` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

|     % | Instructions | Calls | Caller                  | Location                                  |
| ----: | -----------: | ----: | ----------------------- | ----------------------------------------- |
| 99.7% |      895,240 |     8 | `ZSTD_compressLiterals` | `./lib/compress/zstd_compress_literals.c` |
|     — |            — |     8 | `HUF_compress4X_repeat` | `./lib/compress/huf_compress.c`           |
|     — |            — |     8 | `ZSTD_buildSeqStore`    | `./lib/compress/zstd_compress.c`          |

##### `HUF_compress4X_repeat` (`./lib/compress/huf_compress.c`)

|  % | Instructions | Calls | Caller                  | Location                                  |
| -: | -----------: | ----: | ----------------------- | ----------------------------------------- |
|  — |            — |     8 | `ZSTD_compressLiterals` | `./lib/compress/zstd_compress_literals.c` |

##### `_dl_start` (`elf/elf/rtld.c`)

|      % | Instructions | Calls | Caller         | Location                     |
| -----: | -----------: | ----: | -------------- | ---------------------------- |
| 100.0% |      363,936 |     1 | `(below main)` | `sysdeps/aarch64/dl-start.S` |
|  23.7% |       86,071 |     1 | `_dl_start`    | `elf/elf/do-rel.h`           |

##### `_dl_runtime_resolve` (`sysdeps/aarch64/dl-trampoline.S`)

|     % | Instructions | Calls | Caller                          | Location                           |
| ----: | -----------: | ----: | ------------------------------- | ---------------------------------- |
| 97.4% |      276,129 |     1 | `(below main)`                  | `./programs/zstd`                  |
|  6.0% |       17,021 |     1 | `ZSTDMT_compressStream_generic` | `./lib/compress/zstdmt_compress.c` |
|  3.9% |       11,145 |     1 | `AIO_IOPool_init`               | `./programs/fileio_asyncio.c`      |
|  2.3% |        6,548 |     2 | `POOL_joinJobs`                 | `./lib/common/pool.c`              |
|  2.0% |        5,590 |     1 | `AIO_WritePool_closeFile`       | `./programs/fileio_asyncio.c`      |

##### `_dl_init` (`elf/elf/dl-init.c`)

|      % | Instructions | Calls | Caller      | Location            |
| -----: | -----------: | ----: | ----------- | ------------------- |
| 100.0% |      277,173 |     1 | `_dl_start` | `elf/elf/rtld.c`    |
|   0.3% |          920 |     1 | `call_init` | `elf/elf/dl-init.c` |

##### `__libc_start_main@@GLIBC_2.34` (`csu/libc-start.c`)

|      % | Instructions | Calls | Caller                | Location                          |
| -----: | -----------: | ----: | --------------------- | --------------------------------- |
| 100.0% |      275,441 |     1 | `_dl_runtime_resolve` | `sysdeps/aarch64/dl-trampoline.S` |
|  99.9% |      275,296 |     1 | `__internal_atexit`   | `stdlib/stdlib/cxa_atexit.c`      |

##### `__cxa_atexit` (`stdlib/stdlib/cxa_atexit.c`)

|      % | Instructions | Calls | Caller                          | Location           |
| -----: | -----------: | ----: | ------------------------------- | ------------------ |
| 100.0% |      275,425 |     1 | `__libc_start_main@@GLIBC_2.34` | `csu/libc-start.c` |

##### `__internal_atexit` (`stdlib/stdlib/cxa_atexit.c`)

|      % | Instructions | Calls | Caller         | Location                     |
| -----: | -----------: | ----: | -------------- | ---------------------------- |
| 100.0% |      275,422 |     1 | `__cxa_atexit` | `stdlib/stdlib/cxa_atexit.c` |

##### `(below main)` (`sysdeps/nptl/libc_start_call_main.h`)

|      % | Instructions | Calls | Caller                          | Location           |
| -----: | -----------: | ----: | ------------------------------- | ------------------ |
| 100.0% |      274,544 |     1 | `__libc_start_main@@GLIBC_2.34` | `csu/libc-start.c` |

##### `__GI_memcpy` (`sysdeps/aarch64/memcpy.S`)

|     % | Instructions | Calls | Caller                          | Location                                  |
| ----: | -----------: | ----: | ------------------------------- | ----------------------------------------- |
| 88.1% |      161,300 |    10 | `ZSTDMT_compressStream_generic` | `./lib/compress/zstdmt_compress.c`        |
|  9.0% |       16,390 |     1 | `_dl_runtime_resolve`           | `sysdeps/aarch64/dl-trampoline.S`         |
|  1.1% |        2,096 |     8 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c` |
|  0.7% |        1,310 |     5 | `HUF_compress_internal`         | `./lib/compress/huf_compress.c`           |
|  0.5% |          844 |     2 | `_IO_file_xsputn@@GLIBC_2.17`   | `libio/libio/fileops.c`                   |

##### `_dl_start` (`elf/get-dynamic-info.h`)

|      % | Instructions | Calls | Caller      | Location                 |
| -----: | -----------: | ----: | ----------- | ------------------------ |
| 100.0% |       86,681 |     1 | `_dl_start` | `elf/elf/rtld.c`         |
|  99.9% |       86,613 |     1 | `_dl_start` | `elf/get-dynamic-info.h` |

##### `_dl_start` (`elf/elf/do-rel.h`)

|      % | Instructions | Calls | Caller      | Location                 |
| -----: | -----------: | ----: | ----------- | ------------------------ |
| 100.0% |       86,446 |     1 | `_dl_start` | `elf/get-dynamic-info.h` |
|  99.6% |       86,086 |     1 | `_dl_start` | `elf/elf/do-rel.h`       |

##### `_dl_sysdep_start` (`sysdeps/unix/sysv/linux/dl-sysdep.c`)

|      % | Instructions | Calls | Caller      | Location         |
| -----: | -----------: | ----: | ----------- | ---------------- |
| 100.0% |       86,003 |     1 | `_dl_start` | `elf/elf/rtld.c` |

##### `__GI___tunables_init` (`elf/elf/dl-tunables.c`)

|      % | Instructions | Calls | Caller                 | Location                              |
| -----: | -----------: | ----: | ---------------------- | ------------------------------------- |
| 100.0% |       85,718 |     1 | `_dl_sysdep_start`     | `sysdeps/unix/sysv/linux/dl-sysdep.c` |
|   5.4% |        4,616 |    12 | `__GI___tunables_init` | `elf/elf/dl-tunables.h`               |

##### `_dl_sysdep_start` (`sysdeps/unix/sysv/linux/aarch64/cpu-features.c`)

|      % | Instructions | Calls | Caller                 | Location                |
| -----: | -----------: | ----: | ---------------------- | ----------------------- |
| 100.0% |       80,883 |     1 | `__GI___tunables_init` | `elf/elf/dl-tunables.c` |

##### `dl_main` (`elf/elf/rtld.c`)

|      % | Instructions | Calls | Caller                | Location                                         |
| -----: | -----------: | ----: | --------------------- | ------------------------------------------------ |
| 100.0% |       80,782 |     1 | `_dl_sysdep_start`    | `sysdeps/unix/sysv/linux/aarch64/cpu-features.c` |
|  99.9% |       80,722 |     1 | `dl_main`             | `elf/elf/rtld.c`                                 |
|      — |            — |     1 | `_dl_init_paths`      | `elf/elf/dl-load.c`                              |
|      — |            — |     1 | `_dl_map_object_deps` | `elf/elf/dl-deps.c`                              |
|      — |            — |     1 | `_dl_new_object`      | `elf/elf/dl-object.c`                            |

##### `__GI_memset` (`sysdeps/aarch64/memset.S`)

|     % | Instructions | Calls | Caller                           | Location                           |
| ----: | -----------: | ----: | -------------------------------- | ---------------------------------- |
| 80.2% |       61,458 |     1 | `ZSTD_resetCCtx_internal`        | `./lib/compress/zstd_cwksp.h`      |
| 14.1% |       10,816 |    32 | `HIST_count_parallel_wksp`       | `./lib/compress/hist.c`            |
|  4.3% |        3,328 |    16 | `HUF_buildCTable_wksp`           | `./lib/compress/huf_compress.c`    |
|  0.6% |          428 |     1 | `_dl_runtime_resolve`            | `sysdeps/aarch64/dl-trampoline.S`  |
|  0.3% |          228 |     1 | `__pthread_mutex_unlock_usercnt` | `nptl/nptl/pthread_mutex_unlock.c` |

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
| 98.0% |   37,593,868 |     2 | `ZSTD_compress_frameChunk`     | `./lib/compress/zstd_compress.c` |
|  2.0% |      753,754 |     2 | `ZSTD_XXH64_update`            | `./lib/common/xxhash.h`          |
| <0.1% |           97 |     1 | `ZSTD_compressEnd_public`      | `./lib/compress/zstd_compress.c` |
| <0.1% |           48 |     8 | `ZSTD_overflowCorrectIfNeeded` | `./lib/compress/zstd_compress.c` |
|     — |            — |     8 | `ZSTD_compressBlock_internal`  | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`)

|      % | Instructions | Calls | Callee                          | Location                                  |
| -----: | -----------: | ----: | ------------------------------- | ----------------------------------------- |
| 100.0% |   20,043,888 |     8 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_double_fast.c`       |
|  <0.1% |          131 |     8 | `__GI_memcpy`                   | `sysdeps/aarch64/memcpy.S`                |
|      — |            — |     8 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c` |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_double_fast.c`)

|      % | Instructions |   Calls | Callee                          | Location                                  |
| -----: | -----------: | ------: | ------------------------------- | ----------------------------------------- |
| 100.0% |   20,043,157 | 122,209 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h` |
|  <0.1% |          291 |       8 | `ZSTD_buildSeqStore`            | `./lib/compress/zstd_compress.c`          |
|      — |            — |       9 | `ZSTD_compressBlock_doubleFast` | `./lib/common/mem.h`                      |

##### `ZSTD_compressBlock_doubleFast` (`./lib/compress/zstd_compress_internal.h`)

|      % | Instructions |   Calls | Callee                          | Location                                  |
| -----: | -----------: | ------: | ------------------------------- | ----------------------------------------- |
| 100.0% |   20,042,901 |       8 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_compress_internal.h` |
|      — |            — | 122,208 | `ZSTD_compressBlock_doubleFast` | `./lib/compress/zstd_double_fast.c`       |

##### `ZSTD_compressContinue_public` (`./lib/compress/zstd_compress.c`)

|      % | Instructions | Calls | Callee                            | Location                                  |
| -----: | -----------: | ----: | --------------------------------- | ----------------------------------------- |
| 100.0% |   19,696,318 |     1 | `ZSTD_compressContinue_public`    | `./lib/compress/zstd_compress_internal.h` |
| 100.0% |   19,696,277 |     1 | `ZSTD_compress_frameChunk`        | `./lib/compress/zstd_compress.c`          |
|  <0.1% |           61 |     1 | `ZSTD_writeFrameHeader`           | `./lib/compress/zstd_compress.c`          |
|      — |            — |     1 | `pthread_cond_signal@@GLIBC_2.17` | `nptl/nptl/pthread_cond_signal.c`         |
|      — |            — |     1 | `pthread_mutex_lock@@GLIBC_2.17`  | `nptl/nptl/pthread_mutex_lock.c`          |

##### `ZSTD_compressContinue_public` (`./lib/compress/zstd_compress_internal.h`)

|      % | Instructions | Calls | Callee                         | Location                         |
| -----: | -----------: | ----: | ------------------------------ | -------------------------------- |
| 100.0% |   19,696,287 |     1 | `ZSTD_compressContinue_public` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress.c`)

|      % | Instructions | Calls | Callee                             | Location                                  |
| -----: | -----------: | ----: | ---------------------------------- | ----------------------------------------- |
| 100.0% |   18,651,568 |     1 | `ZSTD_compressEnd_public`          | `./lib/compress/zstd_compress_internal.h` |
|  <0.1% |           67 |     1 | `ZSTD_XXH64_digest`                | `./lib/common/xxhash.h`                   |
|  <0.1% |           14 |     1 | `ZSTD_CCtx_trace`                  | `./lib/compress/zstd_compress.c`          |
|      — |            — |     1 | `pthread_mutex_lock@@GLIBC_2.17`   | `nptl/nptl/pthread_mutex_lock.c`          |
|      — |            — |     1 | `pthread_mutex_unlock@@GLIBC_2.17` | `nptl/nptl/pthread_mutex_unlock.c`        |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress_internal.h`)

|      % | Instructions | Calls | Callee                     | Location                         |
| -----: | -----------: | ----: | -------------------------- | -------------------------------- |
| 100.0% |   18,651,550 |     1 | `ZSTD_compress_frameChunk` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`)

|      % | Instructions | Calls | Callee                        | Location                         |
| -----: | -----------: | ----: | ----------------------------- | -------------------------------- |
| 100.0% |   12,118,064 |     8 | `ZSTD_encodeSequences`        | `./lib/common/mem.h`             |
|      — |            — |     8 | `ZSTD_compressBlock_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_encodeSequences` (`./lib/common/mem.h`)

|      % | Instructions | Calls | Callee                 | Location                   |
| -----: | -----------: | ----: | ---------------------- | -------------------------- |
| 100.0% |   12,117,184 |     8 | `ZSTD_encodeSequences` | `./lib/common/bitstream.h` |

##### `ZSTD_encodeSequences` (`./lib/common/bitstream.h`)

|      % | Instructions | Calls | Callee                 | Location                   |
| -----: | -----------: | ----: | ---------------------- | -------------------------- |
| 100.0% |   12,116,392 |     8 | `ZSTD_encodeSequences` | `./lib/common/bitstream.h` |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|     % | Instructions | Calls | Callee                 | Location                                   |
| ----: | -----------: | ----: | ---------------------- | ------------------------------------------ |
| 57.3% |    2,594,708 |     8 | `ZSTD_seqToCodes`      | `./lib/compress/zstd_compress.c`           |
| 42.7% |    1,935,430 |     8 | `HIST_countFast_wksp`  | `./lib/compress/hist.c`                    |
|     — |            — |     8 | `ZSTD_encodeSequences` | `./lib/compress/zstd_compress_sequences.c` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

|     % | Instructions | Calls | Callee                  | Location                                   |
| ----: | -----------: | ----: | ----------------------- | ------------------------------------------ |
| 48.7% |    1,376,670 |    24 | `ZSTD_buildCTable`      | `./lib/compress/zstd_compress_sequences.c` |
| 15.6% |      441,661 |     7 | `HUF_compress_internal` | `./lib/compress/huf_compress.c`            |
|  5.4% |      153,989 |     1 | `HUF_buildCTable_wksp`  | `./lib/compress/huf_compress.c`            |
|  0.4% |       10,816 |    32 | `__GI_memset`           | `sysdeps/aarch64/memset.S`                 |
|  0.1% |        1,734 |    31 | `__GI_memmove`          | `sysdeps/aarch64/memcpy.S`                 |

##### `ZSTD_seqToCodes` (`./lib/compress/zstd_compress.c`)

|     % | Instructions | Calls | Callee            | Location                                  |
| ----: | -----------: | ----: | ----------------- | ----------------------------------------- |
| 52.8% |    1,370,282 |     8 | `ZSTD_seqToCodes` | `./lib/compress/zstd_compress_internal.h` |

##### `HIST_countFast_wksp` (`./lib/compress/hist.c`)

|      % | Instructions | Calls | Callee                     | Location                |
| -----: | -----------: | ----: | -------------------------- | ----------------------- |
| 100.0% |    1,935,358 |    24 | `HIST_count_parallel_wksp` | `./lib/compress/hist.c` |

##### `ZSTD_XXH64_update` (`./lib/common/xxhash.h`)

|  % | Instructions | Calls | Callee                  | Location                           |
| -: | -----------: | ----: | ----------------------- | ---------------------------------- |
|  — |            — |     1 | `ZSTDMT_compressionJob` | `./lib/compress/zstdmt_compress.c` |

##### `ZSTD_buildCTable` (`./lib/compress/zstd_compress_sequences.c`)

|     % | Instructions | Calls | Callee                | Location                        |
| ----: | -----------: | ----: | --------------------- | ------------------------------- |
| 93.0% |    1,280,691 |    16 | `HIST_countFast_wksp` | `./lib/compress/hist.c`         |
|  6.9% |       95,363 |    24 | `FSE_normalizeCount`  | `./lib/compress/fse_compress.c` |
| <0.1% |          624 |    24 | `FSE_optimalTableLog` | `./lib/common/bits.h`           |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

|     % | Instructions | Calls | Callee                        | Location                                  |
| ----: | -----------: | ----: | ----------------------------- | ----------------------------------------- |
| 99.7% |      895,240 |     8 | `ZSTD_compressLiterals`       | `./lib/compress/zstd_compress_literals.c` |
|  0.2% |        2,096 |     8 | `__GI_memcpy`                 | `sysdeps/aarch64/memcpy.S`                |
|     — |            — |     8 | `HUF_compress4X_repeat`       | `./lib/compress/huf_compress.c`           |
|     — |            — |     8 | `ZSTD_compressBlock_internal` | `./lib/compress/zstd_compress.c`          |

##### `HUF_compress4X_repeat` (`./lib/compress/huf_compress.c`)

|      % | Instructions | Calls | Callee                  | Location                                  |
| -----: | -----------: | ----: | ----------------------- | ----------------------------------------- |
| 100.0% |      894,608 |     8 | `HUF_compress_internal` | `./lib/compress/huf_compress.c`           |
|      — |            — |     8 | `ZSTD_compressLiterals` | `./lib/compress/zstd_compress_literals.c` |

##### `(below main)` (`sysdeps/aarch64/dl-start.S`)

|      % | Instructions | Calls | Callee      | Location         |
| -----: | -----------: | ----: | ----------- | ---------------- |
| 100.0% |      363,936 |     1 | `_dl_start` | `elf/elf/rtld.c` |

##### `_dl_start` (`elf/elf/rtld.c`)

|     % | Instructions | Calls | Callee                     | Location                              |
| ----: | -----------: | ----: | -------------------------- | ------------------------------------- |
| 76.2% |      277,173 |     1 | `_dl_init`                 | `elf/elf/dl-init.c`                   |
| 23.8% |       86,681 |     1 | `_dl_start`                | `elf/get-dynamic-info.h`              |
| 23.6% |       86,003 |     1 | `_dl_sysdep_start`         | `sysdeps/unix/sysv/linux/dl-sysdep.c` |
| <0.1% |           24 |     1 | `_dl_setup_hash`           | `elf/elf/dl-setup_hash.c`             |
| <0.1% |           14 |     1 | `__rtld_malloc_init_stubs` | `elf/elf/dl-minimal.c`                |

##### `_dl_runtime_resolve` (`sysdeps/aarch64/dl-trampoline.S`)

|     % | Instructions | Calls | Callee                             | Location                           |
| ----: | -----------: | ----: | ---------------------------------- | ---------------------------------- |
| 97.1% |      275,441 |     1 | `__libc_start_main@@GLIBC_2.34`    | `csu/libc-start.c`                 |
| 10.6% |       30,048 |    49 | `_dl_fixup`                        | `elf/elf/dl-runtime.c`             |
|  5.8% |       16,390 |     1 | `__GI_memcpy`                      | `sysdeps/aarch64/memcpy.S`         |
|  3.7% |       10,484 |     1 | `pthread_mutex_init@@GLIBC_2.17`   | `nptl/nptl/pthread_mutex_init.c`   |
|  1.8% |        5,161 |     1 | `pthread_mutex_unlock@@GLIBC_2.17` | `nptl/nptl/pthread_mutex_unlock.c` |

##### `_dl_init` (`elf/elf/dl-init.c`)

|     % | Instructions | Calls | Callee         | Location            |
| ----: | -----------: | ----: | -------------- | ------------------- |
| 99.6% |      276,150 |     1 | `(below main)` | `./programs/zstd`   |
|  0.7% |        1,909 |     2 | `call_init`    | `elf/elf/dl-init.c` |

##### `__libc_start_main@@GLIBC_2.34` (`csu/libc-start.c`)

|      % | Instructions | Calls | Callee                | Location                              |
| -----: | -----------: | ----: | --------------------- | ------------------------------------- |
| 100.0% |      275,425 |     1 | `__cxa_atexit`        | `stdlib/stdlib/cxa_atexit.c`          |
|  99.7% |      274,544 |     1 | `(below main)`        | `sysdeps/nptl/libc_start_call_main.h` |
|   0.3% |          716 |     1 | `_dl_runtime_resolve` | `sysdeps/aarch64/dl-trampoline.S`     |
|  <0.1% |           11 |     1 | `0x0000000000008790`  | `./programs/zstd`                     |

##### `__cxa_atexit` (`stdlib/stdlib/cxa_atexit.c`)

|      % | Instructions | Calls | Callee              | Location                     |
| -----: | -----------: | ----: | ------------------- | ---------------------------- |
| 100.0% |      275,422 |     1 | `__internal_atexit` | `stdlib/stdlib/cxa_atexit.c` |

##### `__internal_atexit` (`stdlib/stdlib/cxa_atexit.c`)

|      % | Instructions | Calls | Callee                          | Location                               |
| -----: | -----------: | ----: | ------------------------------- | -------------------------------------- |
| 100.0% |      275,296 |     1 | `__libc_start_main@@GLIBC_2.34` | `csu/libc-start.c`                     |
|  <0.1% |           58 |     1 | `__new_exitfn`                  | `stdlib/stdlib/cxa_atexit.c`           |
|  <0.1% |           10 |     1 | `0x000000000010c4e8`            | `<unknown>`                            |
|  <0.1% |            6 |     1 | `__aarch64_cas4_acq`            | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `(below main)` (`sysdeps/nptl/libc_start_call_main.h`)

|      % | Instructions | Calls | Callee    | Location                   |
| -----: | -----------: | ----: | --------- | -------------------------- |
| 100.0% |      274,481 |     1 | `main`    | `./programs/zstdcli.c`     |
|  <0.1% |           34 |     1 | `_setjmp` | `sysdeps/aarch64/setjmp.S` |

##### `_dl_start` (`elf/get-dynamic-info.h`)

|     % | Instructions | Calls | Callee      | Location                 |
| ----: | -----------: | ----: | ----------- | ------------------------ |
| 99.9% |       86,613 |     1 | `_dl_start` | `elf/get-dynamic-info.h` |
| 99.7% |       86,446 |     1 | `_dl_start` | `elf/elf/do-rel.h`       |

##### `_dl_start` (`elf/elf/do-rel.h`)

|     % | Instructions | Calls | Callee      | Location           |
| ----: | -----------: | ----: | ----------- | ------------------ |
| 99.6% |       86,086 |     1 | `_dl_start` | `elf/elf/do-rel.h` |
| 99.6% |       86,071 |     1 | `_dl_start` | `elf/elf/rtld.c`   |

##### `_dl_sysdep_start` (`sysdeps/unix/sysv/linux/dl-sysdep.c`)

|     % | Instructions | Calls | Callee                       | Location                              |
| ----: | -----------: | ----: | ---------------------------- | ------------------------------------- |
| 99.7% |       85,718 |     1 | `__GI___tunables_init`       | `elf/elf/dl-tunables.c`               |
|  0.3% |          260 |     1 | `_dl_sysdep_parse_arguments` | `sysdeps/unix/sysv/linux/dl-sysdep.c` |

##### `__GI___tunables_init` (`elf/elf/dl-tunables.c`)

|     % | Instructions | Calls | Callee                 | Location                                         |
| ----: | -----------: | ----: | ---------------------- | ------------------------------------------------ |
| 94.4% |       80,883 |     1 | `_dl_sysdep_start`     | `sysdeps/unix/sysv/linux/aarch64/cpu-features.c` |
|  5.4% |        4,623 |    12 | `__GI___tunables_init` | `elf/elf/dl-tunables.h`                          |
|  0.1% |           46 |     2 | `__tunable_get_val`    | `elf/elf/dl-tunables.c`                          |
| <0.1% |           36 |     1 | `_dl_sort_maps_init`   | `elf/elf/dl-sort-maps.c`                         |
| <0.1% |            9 |     1 | `brk`                  | `sysdeps/unix/sysv/linux/brk.c`                  |

##### `_dl_sysdep_start` (`sysdeps/unix/sysv/linux/aarch64/cpu-features.c`)

|     % | Instructions | Calls | Callee                   | Location                   |
| ----: | -----------: | ----: | ------------------------ | -------------------------- |
| 99.9% |       80,782 |     1 | `dl_main`                | `elf/elf/rtld.c`           |
| <0.1% |           34 |     1 | `__GI___tunable_set_val` | `elf/elf/dl-tunables.c`    |
| <0.1% |           15 |     1 | `sbrk`                   | `misc/sbrk.c`              |
| <0.1% |           13 |     1 | `strlen`                 | `sysdeps/aarch64/strlen.S` |

##### `dl_main` (`elf/elf/rtld.c`)

|     % | Instructions | Calls | Callee                           | Location                            |
| ----: | -----------: | ----: | -------------------------------- | ----------------------------------- |
| 99.9% |       80,722 |     1 | `dl_main`                        | `elf/elf/rtld.c`                    |
|  1.5% |        1,212 |     1 | `_dl_call_libc_early_init`       | `elf/elf/dl-call-libc-early-init.c` |
|  0.1% |           90 |     3 | `_dl_next_ld_env_entry`          | `elf/elf/dl-environ.c`              |
| <0.1% |           39 |     1 | `strcmp (ld-linux-aarch64.so.1)` | `sysdeps/aarch64/strcmp.S`          |
| <0.1% |           20 |     1 | `__tls_pre_init_tp`              | `sysdeps/nptl/dl-tls_init_tp.c`     |

##### `malloc` (`malloc/malloc/malloc.c`)

|     % | Instructions | Calls | Callee                       | Location                               |
| ----: | -----------: | ----: | ---------------------------- | -------------------------------------- |
| 95.9% |       61,786 |     1 | `ZSTD_resetCCtx_internal`    | `./lib/compress/zstd_cwksp.h`          |
|  1.6% |        1,054 |     1 | `_dl_runtime_resolve`        | `sysdeps/aarch64/dl-trampoline.S`      |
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
