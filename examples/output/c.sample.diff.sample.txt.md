# Wall clock sample profile diff

Collected 9,024 → 9,104 samples (+80 samples, +0.9%).

| Category | Change | Delta |     % | Wall clock samples |
| -------- | -----: | ----: | ----: | -----------------: |
| Idle     |  +0.9% |   +63 | 75.0% |      6,765 → 6,828 |
| Ours     |  +0.8% |   +19 | 25.0% |      2,256 → 2,275 |
| Native   | -66.7% |    -2 | <0.1% |              3 → 1 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 6,768 → 6,828 samples (75.0%) thread_start at /usr/lib/system/libsystem_pthread.dylib
│   └── 6,768 → 6,828 samples (75.0%) _pthread_start
│       └── 6,768 → 6,828 samples (75.0%) POOL_thread at ./lib/common/pool.c
│           ├── 4,511 → 4,552 samples (50.0%) _pthread_cond_wait at /usr/lib/system/libsystem_pthread.dylib
│           │   └── 4,510 → 4,552 samples (50.0%, self 75.0% globally) __psynch_cvwait at /usr/lib/system/libsystem_kernel.dylib
│           └── 2,256 → 2,276 samples (25.0%) ZSTDMT_compressionJob at ./lib/compress/zstdmt_compress.c
│               └── 2,256 → 2,276 samples (25.0%) ZSTD_compressContinue_internal at ./lib/compress/zstd_compress.c
│                   ├── 2,242 → 2,267 samples (24.8% → 24.9%) ZSTD_buildSeqStore
│                   │   └── 2,242 → 2,267 samples (24.8% → 24.9%) ZSTD_compressBlock_btultra2 at ./lib/compress/zstd_opt.c
│                   │       └── 2,239 → 2,265 samples (24.8% → 24.9%, self 4.1% → 3.6%) ZSTD_compressBlock_opt2
│                   │           └── 1,872 → 1,940 samples (20.7% → 21.3%, self 20.6% → 21.3%) ZSTD_btGetAllMatches_noDict_3
│                   │               └── … 11 → 3 samples (0.1% → <0.1%) ZSTD_insertBt1 at ./lib/compress/zstd_opt.c
│                   └── 6 → 3 samples (0.1% → <0.1%) ZSTD_deriveBlockSplitsHelper
│                       └── 6 → 3 samples (0.1% → <0.1%) ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize
└── 2,256 → 2,276 samples (25.0%) start at /usr/lib/dyld
    └── 2,256 → 2,276 samples (25.0%) main at ./programs/zstdcli.c
        └── 2,256 → 2,276 samples (25.0%) FIO_compressFilename at ./programs/fileio.c
            └── 2,256 → 2,276 samples (25.0%) FIO_compressFilename_srcFile
                └── 2,256 → 2,276 samples (25.0%) ZSTD_compressStream2 at ./lib/compress/zstd_compress.c
                    └── 2,256 → 2,276 samples (25.0%) ZSTDMT_compressStream_generic at ./lib/compress/zstdmt_compress.c
                        └── 2,256 → 2,276 samples (25.0%) _pthread_cond_wait at /usr/lib/system/libsystem_pthread.dylib
                            └── 2,255 → 2,276 samples (25.0%) __psynch_cvwait at /usr/lib/system/libsystem_kernel.dylib
```

## Hottest functions

### Self wall clock samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % | Wall clock samples | Function                        | Location                                   |
| ------: | ----: | ------------: | -----------------: | ------------------------------- | ------------------------------------------ |
|   +4.1% |   +76 | 20.6% → 21.3% |      1,863 → 1,939 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c`                |
|   +0.9% |   +63 |         75.0% |      6,765 → 6,828 | `__psynch_cvwait`               | `/usr/lib/system/libsystem_kernel.dylib`   |
|     new |    +2 |  0.0% → <0.1% |              0 → 2 | `HIST_count_parallel_wksp`      | `./lib/compress/hist.c`                    |
| +100.0% |    +1 |         <0.1% |              1 → 2 | `HUF_buildCTable_wksp`          | `./lib/compress/huf_compress.c`            |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `FSE_normalizeCount`            | `./lib/compress/fse_compress.c`            |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `_platform_memset`              | `/usr/lib/system/libsystem_platform.dylib` |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `ZSTD_splitBlock`               | `./lib/compress/zstd_preSplit.c`           |

##### Idle

| Change | Delta |     % | Wall clock samples | Function          | Location                                 |
| -----: | ----: | ----: | -----------------: | ----------------- | ---------------------------------------- |
|  +0.9% |   +63 | 75.0% |      6,765 → 6,828 | `__psynch_cvwait` | `/usr/lib/system/libsystem_kernel.dylib` |

##### Ours

|  Change | Delta |             % | Wall clock samples | Function                        | Location                         |
| ------: | ----: | ------------: | -----------------: | ------------------------------- | -------------------------------- |
|   +4.1% |   +76 | 20.6% → 21.3% |      1,863 → 1,939 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c`      |
|     new |    +2 |  0.0% → <0.1% |              0 → 2 | `HIST_count_parallel_wksp`      | `./lib/compress/hist.c`          |
| +100.0% |    +1 |         <0.1% |              1 → 2 | `HUF_buildCTable_wksp`          | `./lib/compress/huf_compress.c`  |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `FSE_normalizeCount`            | `./lib/compress/fse_compress.c`  |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `ZSTD_splitBlock`               | `./lib/compress/zstd_preSplit.c` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % | Wall clock samples | Function                                             | Location                                   |
| ------: | ----: | -----------: | -----------------: | ---------------------------------------------------- | ------------------------------------------ |
|  -11.7% |   -43 |  4.1% → 3.6% |          367 → 324 | `ZSTD_compressBlock_opt2`                            | `./lib/compress/zstd_opt.c`                |
|  -72.7% |    -8 | 0.1% → <0.1% |             11 → 3 | `ZSTD_insertBt1`                                     | `./lib/compress/zstd_opt.c`                |
|  -80.0% |    -4 | 0.1% → <0.1% |              5 → 1 | `ZSTD_encodeSequences`                               | `./lib/compress/zstd_compress_sequences.c` |
|  -75.0% |    -3 |        <0.1% |              4 → 1 | `ZSTD_buildSequencesStatistics`                      | `./lib/compress/zstd_compress.c`           |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `_pthread_cond_wait`                                 | `/usr/lib/system/libsystem_pthread.dylib`  |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c`           |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `_platform_memmove`                                  | `/usr/lib/system/libsystem_platform.dylib` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `FSE_writeNCount_generic`                            | `./lib/compress/fse_compress.c`            |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `HIST_count_wksp`                                    | `./lib/compress/hist.c`                    |

##### Ours

|  Change | Delta |            % | Wall clock samples | Function                                             | Location                                   |
| ------: | ----: | -----------: | -----------------: | ---------------------------------------------------- | ------------------------------------------ |
|  -11.7% |   -43 |  4.1% → 3.6% |          367 → 324 | `ZSTD_compressBlock_opt2`                            | `./lib/compress/zstd_opt.c`                |
|  -72.7% |    -8 | 0.1% → <0.1% |             11 → 3 | `ZSTD_insertBt1`                                     | `./lib/compress/zstd_opt.c`                |
|  -80.0% |    -4 | 0.1% → <0.1% |              5 → 1 | `ZSTD_encodeSequences`                               | `./lib/compress/zstd_compress_sequences.c` |
|  -75.0% |    -3 |        <0.1% |              4 → 1 | `ZSTD_buildSequencesStatistics`                      | `./lib/compress/zstd_compress.c`           |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c`           |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `FSE_writeNCount_generic`                            | `./lib/compress/fse_compress.c`            |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `HIST_count_wksp`                                    | `./lib/compress/hist.c`                    |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`)

| Change | Delta |      % | Wall clock samples | Location                        |
| -----: | ----: | -----: | -----------------: | ------------------------------- |
|  +4.1% |   +76 | 100.0% |      1,863 → 1,939 | `./lib/compress/zstd_opt.c:876` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

| Change | Delta |            % | Wall clock samples | Location                    |
| -----: | ----: | -----------: | -----------------: | --------------------------- |
|    new |    +1 | 0.0% → 50.0% |              0 → 1 | `./lib/compress/hist.c:111` |
|    new |    +1 | 0.0% → 50.0% |              0 → 1 | `./lib/compress/hist.c:117` |

##### `HUF_buildCTable_wksp` (`./lib/compress/huf_compress.c`)

|  Change | Delta |             % | Wall clock samples | Location                            |
| ------: | ----: | ------------: | -----------------: | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `./lib/compress/huf_compress.c:782` |
|     new |    +1 |  0.0% → 50.0% |              0 → 1 | `./lib/compress/huf_compress.c:778` |
|     new |    +1 |  0.0% → 50.0% |              0 → 1 | `./lib/compress/huf_compress.c:788` |

##### `FSE_normalizeCount` (`./lib/compress/fse_compress.c`)

| Change | Delta |             % | Wall clock samples | Location                            |
| -----: | ----: | ------------: | -----------------: | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `./lib/compress/fse_compress.c:473` |

##### `ZSTD_splitBlock` (`./lib/compress/zstd_preSplit.c`)

| Change | Delta |             % | Wall clock samples | Location                             |
| -----: | ----: | ------------: | -----------------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `./lib/compress/zstd_preSplit.c:237` |

##### `ZSTD_compressBlock_opt2` (`./lib/compress/zstd_opt.c`)

|  Change | Delta |             % | Wall clock samples | Location                         |
| ------: | ----: | ------------: | -----------------: | -------------------------------- |
| removed |  -367 | 100.0% → 0.0% |            367 → 0 | `./lib/compress/zstd_opt.c:1455` |
|     new |  +324 | 0.0% → 100.0% |            0 → 324 | `./lib/compress/zstd_opt.c:1459` |

##### `ZSTD_insertBt1` (`./lib/compress/zstd_opt.c`)

|  Change | Delta |             % | Wall clock samples | Location                        |
| ------: | ----: | ------------: | -----------------: | ------------------------------- |
| removed |    -6 |  54.5% → 0.0% |              6 → 0 | `./lib/compress/zstd_opt.c:552` |
|  -66.7% |    -2 | 27.3% → 33.3% |              3 → 1 | `./lib/compress/zstd_opt.c:518` |
| removed |    -1 |   9.1% → 0.0% |              1 → 0 | `./lib/compress/zstd_opt.c:538` |
|     new |    +1 |  0.0% → 33.3% |              0 → 1 | `./lib/compress/zstd_opt.c:491` |

##### `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`)

| Change | Delta |      % | Wall clock samples | Location                                       |
| -----: | ----: | -----: | -----------------: | ---------------------------------------------- |
| -80.0% |    -4 | 100.0% |              5 → 1 | `./lib/compress/zstd_compress_sequences.c:437` |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |             % | Wall clock samples | Location                              |
| ------: | ----: | ------------: | -----------------: | ------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |              4 → 0 | `./lib/compress/zstd_compress.c:2771` |
|     new |    +1 | 0.0% → 100.0% |              0 → 1 | `./lib/compress/zstd_compress.c:2783` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |             % | Wall clock samples | Location                              |
| ------: | ----: | ------------: | -----------------: | ------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `./lib/compress/zstd_compress.c:3894` |

##### `HIST_count_wksp` (`./lib/compress/hist.c`)

|  Change | Delta |             % | Wall clock samples | Location                    |
| ------: | ----: | ------------: | -----------------: | --------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `./lib/compress/hist.c:163` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`)

| Change | Delta |     % | Wall clock samples | Caller                    | Location                    |
| -----: | ----: | ----: | -----------------: | ------------------------- | --------------------------- |
|  +4.1% |   +76 | 99.9% |      1,861 → 1,937 | `ZSTD_compressBlock_opt2` | `./lib/compress/zstd_opt.c` |

##### `__psynch_cvwait` (`/usr/lib/system/libsystem_kernel.dylib`)

| Change | Delta |      % | Wall clock samples | Caller               | Location                                  |
| -----: | ----: | -----: | -----------------: | -------------------- | ----------------------------------------- |
|  +0.9% |   +63 | 100.0% |      6,765 → 6,828 | `_pthread_cond_wait` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

| Change | Delta |             % | Wall clock samples | Caller                          | Location                         |
| -----: | ----: | ------------: | -----------------: | ------------------------------- | -------------------------------- |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |

##### `HUF_buildCTable_wksp` (`./lib/compress/huf_compress.c`)

|  Change | Delta |      % | Wall clock samples | Caller                | Location                        |
| ------: | ----: | -----: | -----------------: | --------------------- | ------------------------------- |
| +100.0% |    +1 | 100.0% |              1 → 2 | `HUF_optimalTableLog` | `./lib/compress/huf_compress.c` |

##### `FSE_normalizeCount` (`./lib/compress/fse_compress.c`)

| Change | Delta |             % | Wall clock samples | Caller                 | Location                        |
| -----: | ----: | ------------: | -----------------: | ---------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `HUF_writeCTable_wksp` | `./lib/compress/huf_compress.c` |

##### `_platform_memset` (`/usr/lib/system/libsystem_platform.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                     | Location                         |
| -----: | ----: | ------------: | -----------------: | -------------------------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `ZSTD_recordFingerprint_1` | `./lib/compress/zstd_preSplit.c` |

##### `ZSTD_splitBlock` (`./lib/compress/zstd_preSplit.c`)

| Change | Delta |             % | Wall clock samples | Caller                           | Location                         |
| -----: | ----: | ------------: | -----------------: | -------------------------------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressBlock_opt2` (`./lib/compress/zstd_opt.c`)

| Change | Delta |      % | Wall clock samples | Caller                        | Location                    |
| -----: | ----: | -----: | -----------------: | ----------------------------- | --------------------------- |
| -11.7% |   -43 | 100.0% |          367 → 324 | `ZSTD_compressBlock_btultra2` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_insertBt1` (`./lib/compress/zstd_opt.c`)

| Change | Delta |      % | Wall clock samples | Caller                          | Location                    |
| -----: | ----: | -----: | -----------------: | ------------------------------- | --------------------------- |
| -72.7% |    -8 | 100.0% |             11 → 3 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`)

|  Change | Delta |              % | Wall clock samples | Caller                              | Location                         |
| ------: | ----: | -------------: | -----------------: | ----------------------------------- | -------------------------------- |
|  -75.0% |    -3 | 80.0% → 100.0% |              4 → 1 | `ZSTD_compressSeqStore_singleBlock` | `./lib/compress/zstd_compress.c` |
| removed |    -1 |   20.0% → 0.0% |              1 → 0 | `0x3`                               | `<unknown>`                      |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |             % | Wall clock samples | Caller                                  | Location                         |
| ------: | ----: | ------------: | -----------------: | --------------------------------------- | -------------------------------- |
| removed |    -3 |  75.0% → 0.0% |              3 → 0 | `ZSTD_entropyCompressSeqStore`          | `./lib/compress/zstd_compress.c` |
| removed |    -1 |  25.0% → 0.0% |              1 → 0 | `ZSTD_buildBlockEntropyStats`           | `./lib/compress/zstd_compress.c` |
|     new |    +1 | 0.0% → 100.0% |              0 → 1 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c` |

##### `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                          | Location                           |
| ------: | ----: | -----------: | -----------------: | ------------------------------- | ---------------------------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `ZSTDMT_compressStream_generic` | `./lib/compress/zstdmt_compress.c` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `POOL_thread`                   | `./lib/common/pool.c`              |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |             % | Wall clock samples | Caller                                               | Location                         |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------- | -------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c` |

##### `_platform_memmove` (`/usr/lib/system/libsystem_platform.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller       | Location                            |
| ------: | ----: | ------------: | -----------------: | ------------ | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `__sfvwrite` | `/usr/lib/system/libsystem_c.dylib` |

##### `FSE_writeNCount_generic` (`./lib/compress/fse_compress.c`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location                                   |
| ------: | ----: | ------------: | -----------------: | ------------------------- | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `ZSTD_selectEncodingType` | `./lib/compress/zstd_compress_sequences.c` |

##### `HIST_count_wksp` (`./lib/compress/hist.c`)

|  Change | Delta |             % | Wall clock samples | Caller                        | Location                         |
| ------: | ----: | ------------: | -----------------: | ----------------------------- | -------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `ZSTD_buildBlockEntropyStats` | `./lib/compress/zstd_compress.c` |

### Total wall clock samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % | Wall clock samples | Function                                | Location                                  |
| ------: | ----: | ------------: | -----------------: | --------------------------------------- | ----------------------------------------- |
|   +3.6% |   +68 | 20.8% → 21.3% |      1,874 → 1,942 | `ZSTD_btGetAllMatches_noDict_3`         | `./lib/compress/zstd_opt.c`               |
|   +0.9% |   +63 |         75.0% |      6,765 → 6,828 | `__psynch_cvwait`                       | `/usr/lib/system/libsystem_kernel.dylib`  |
|   +0.9% |   +61 |         75.0% |      6,767 → 6,828 | `_pthread_cond_wait`                    | `/usr/lib/system/libsystem_pthread.dylib` |
|   +0.9% |   +60 |         75.0% |      6,768 → 6,828 | `POOL_thread`                           | `./lib/common/pool.c`                     |
|   +0.9% |   +60 |         75.0% |      6,768 → 6,828 | `_pthread_start`                        | `/usr/lib/system/libsystem_pthread.dylib` |
|   +0.9% |   +60 |         75.0% |      6,768 → 6,828 | `thread_start`                          | `/usr/lib/system/libsystem_pthread.dylib` |
|   +1.2% |   +26 | 24.8% → 24.9% |      2,239 → 2,265 | `ZSTD_compressBlock_opt2`               | `./lib/compress/zstd_opt.c`               |
|   +1.1% |   +25 | 24.8% → 24.9% |      2,242 → 2,267 | `ZSTD_compressBlock_btultra2`           | `./lib/compress/zstd_opt.c`               |
|   +1.1% |   +25 | 24.8% → 24.9% |      2,242 → 2,267 | `ZSTD_buildSeqStore`                    | `./lib/compress/zstd_compress.c`          |
|   +0.9% |   +20 |         25.0% |      2,256 → 2,276 | `ZSTDMT_compressStream_generic`         | `./lib/compress/zstdmt_compress.c`        |
|   +0.9% |   +20 |         25.0% |      2,256 → 2,276 | `ZSTD_compressStream2`                  | `./lib/compress/zstd_compress.c`          |
|   +0.9% |   +20 |         25.0% |      2,256 → 2,276 | `FIO_compressFilename_srcFile`          | `./programs/fileio.c`                     |
|   +0.9% |   +20 |         25.0% |      2,256 → 2,276 | `FIO_compressFilename`                  | `./programs/fileio.c`                     |
|   +0.9% |   +20 |         25.0% |      2,256 → 2,276 | `main`                                  | `./programs/zstdcli.c`                    |
|   +0.9% |   +20 |         25.0% |      2,256 → 2,276 | `start`                                 | `/usr/lib/dyld`                           |
|   +0.9% |   +20 |         25.0% |      2,256 → 2,276 | `ZSTD_compressContinue_internal`        | `./lib/compress/zstd_compress.c`          |
|   +0.9% |   +20 |         25.0% |      2,256 → 2,276 | `ZSTDMT_compressionJob`                 | `./lib/compress/zstdmt_compress.c`        |
|     new |    +3 |  0.0% → <0.1% |              0 → 3 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c`          |
| +200.0% |    +2 |         <0.1% |              1 → 3 | `HUF_optimalTableLog`                   | `./lib/compress/huf_compress.c`           |
|     new |    +2 |  0.0% → <0.1% |              0 → 2 | `HIST_count_parallel_wksp`              | `./lib/compress/hist.c`                   |

##### Idle

| Change | Delta |     % | Wall clock samples | Function          | Location                                 |
| -----: | ----: | ----: | -----------------: | ----------------- | ---------------------------------------- |
|  +0.9% |   +63 | 75.0% |      6,765 → 6,828 | `__psynch_cvwait` | `/usr/lib/system/libsystem_kernel.dylib` |

##### Ours

|  Change | Delta |             % | Wall clock samples | Function                                | Location                                  |
| ------: | ----: | ------------: | -----------------: | --------------------------------------- | ----------------------------------------- |
|   +3.6% |   +68 | 20.8% → 21.3% |      1,874 → 1,942 | `ZSTD_btGetAllMatches_noDict_3`         | `./lib/compress/zstd_opt.c`               |
|   +0.9% |   +60 |         75.0% |      6,768 → 6,828 | `POOL_thread`                           | `./lib/common/pool.c`                     |
|   +1.2% |   +26 | 24.8% → 24.9% |      2,239 → 2,265 | `ZSTD_compressBlock_opt2`               | `./lib/compress/zstd_opt.c`               |
|   +1.1% |   +25 | 24.8% → 24.9% |      2,242 → 2,267 | `ZSTD_compressBlock_btultra2`           | `./lib/compress/zstd_opt.c`               |
|   +1.1% |   +25 | 24.8% → 24.9% |      2,242 → 2,267 | `ZSTD_buildSeqStore`                    | `./lib/compress/zstd_compress.c`          |
|   +0.9% |   +20 |         25.0% |      2,256 → 2,276 | `ZSTDMT_compressStream_generic`         | `./lib/compress/zstdmt_compress.c`        |
|   +0.9% |   +20 |         25.0% |      2,256 → 2,276 | `ZSTD_compressStream2`                  | `./lib/compress/zstd_compress.c`          |
|   +0.9% |   +20 |         25.0% |      2,256 → 2,276 | `FIO_compressFilename_srcFile`          | `./programs/fileio.c`                     |
|   +0.9% |   +20 |         25.0% |      2,256 → 2,276 | `FIO_compressFilename`                  | `./programs/fileio.c`                     |
|   +0.9% |   +20 |         25.0% |      2,256 → 2,276 | `main`                                  | `./programs/zstdcli.c`                    |
|   +0.9% |   +20 |         25.0% |      2,256 → 2,276 | `ZSTD_compressContinue_internal`        | `./lib/compress/zstd_compress.c`          |
|   +0.9% |   +20 |         25.0% |      2,256 → 2,276 | `ZSTDMT_compressionJob`                 | `./lib/compress/zstdmt_compress.c`        |
|     new |    +3 |  0.0% → <0.1% |              0 → 3 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c`          |
| +200.0% |    +2 |         <0.1% |              1 → 3 | `HUF_optimalTableLog`                   | `./lib/compress/huf_compress.c`           |
|     new |    +2 |  0.0% → <0.1% |              0 → 2 | `HIST_count_parallel_wksp`              | `./lib/compress/hist.c`                   |
|     new |    +2 |  0.0% → <0.1% |              0 → 2 | `ZSTD_splitBlock`                       | `./lib/compress/zstd_preSplit.c`          |
| +100.0% |    +1 |         <0.1% |              1 → 2 | `HUF_buildCTable_wksp`                  | `./lib/compress/huf_compress.c`           |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `HUF_compress_internal`                 | `./lib/compress/huf_compress.c`           |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `HUF_compress4X_repeat`                 | `./lib/compress/huf_compress.c`           |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `ZSTD_compressLiterals`                 | `./lib/compress/zstd_compress_literals.c` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % | Wall clock samples | Function                                             | Location                                   |
| ------: | ----: | -----------: | -----------------: | ---------------------------------------------------- | ------------------------------------------ |
|  -72.7% |    -8 | 0.1% → <0.1% |             11 → 3 | `ZSTD_insertBt1`                                     | `./lib/compress/zstd_opt.c`                |
|  -80.0% |    -4 | 0.1% → <0.1% |              5 → 1 | `ZSTD_encodeSequences`                               | `./lib/compress/zstd_compress_sequences.c` |
|  -50.0% |    -4 | 0.1% → <0.1% |              8 → 4 | `ZSTD_compressSeqStore_singleBlock`                  | `./lib/compress/zstd_compress.c`           |
| removed |    -3 | <0.1% → 0.0% |              3 → 0 | `ZSTD_entropyCompressSeqStore`                       | `./lib/compress/zstd_compress.c`           |
|  -50.0% |    -3 | 0.1% → <0.1% |              6 → 3 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c`           |
|  -50.0% |    -3 | 0.1% → <0.1% |              6 → 3 | `ZSTD_deriveBlockSplitsHelper`                       | `./lib/compress/zstd_compress.c`           |
|  -40.0% |    -2 | 0.1% → <0.1% |              5 → 3 | `ZSTD_buildSequencesStatistics`                      | `./lib/compress/zstd_compress.c`           |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `_platform_memmove`                                  | `/usr/lib/system/libsystem_platform.dylib` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `__sfvwrite`                                         | `/usr/lib/system/libsystem_c.dylib`        |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `fwrite`                                             | `/usr/lib/system/libsystem_c.dylib`        |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `AIO_WritePool_executeWriteJob`                      | `./programs/fileio_asyncio.c`              |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `0x3`                                                | `<unknown>`                                |
|  -25.0% |    -1 |        <0.1% |              4 → 3 | `ZSTD_buildBlockEntropyStats`                        | `./lib/compress/zstd_compress.c`           |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `FSE_writeNCount_generic`                            | `./lib/compress/fse_compress.c`            |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `ZSTD_selectEncodingType`                            | `./lib/compress/zstd_compress_sequences.c` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `HIST_count_wksp`                                    | `./lib/compress/hist.c`                    |

##### Ours

|  Change | Delta |            % | Wall clock samples | Function                                             | Location                                   |
| ------: | ----: | -----------: | -----------------: | ---------------------------------------------------- | ------------------------------------------ |
|  -72.7% |    -8 | 0.1% → <0.1% |             11 → 3 | `ZSTD_insertBt1`                                     | `./lib/compress/zstd_opt.c`                |
|  -80.0% |    -4 | 0.1% → <0.1% |              5 → 1 | `ZSTD_encodeSequences`                               | `./lib/compress/zstd_compress_sequences.c` |
|  -50.0% |    -4 | 0.1% → <0.1% |              8 → 4 | `ZSTD_compressSeqStore_singleBlock`                  | `./lib/compress/zstd_compress.c`           |
| removed |    -3 | <0.1% → 0.0% |              3 → 0 | `ZSTD_entropyCompressSeqStore`                       | `./lib/compress/zstd_compress.c`           |
|  -50.0% |    -3 | 0.1% → <0.1% |              6 → 3 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c`           |
|  -50.0% |    -3 | 0.1% → <0.1% |              6 → 3 | `ZSTD_deriveBlockSplitsHelper`                       | `./lib/compress/zstd_compress.c`           |
|  -40.0% |    -2 | 0.1% → <0.1% |              5 → 3 | `ZSTD_buildSequencesStatistics`                      | `./lib/compress/zstd_compress.c`           |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `AIO_WritePool_executeWriteJob`                      | `./programs/fileio_asyncio.c`              |
|  -25.0% |    -1 |        <0.1% |              4 → 3 | `ZSTD_buildBlockEntropyStats`                        | `./lib/compress/zstd_compress.c`           |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `FSE_writeNCount_generic`                            | `./lib/compress/fse_compress.c`            |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `ZSTD_selectEncodingType`                            | `./lib/compress/zstd_compress_sequences.c` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `HIST_count_wksp`                                    | `./lib/compress/hist.c`                    |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`)

| Change | Delta |           % | Wall clock samples | Caller                          | Location                    |
| -----: | ----: | ----------: | -----------------: | ------------------------------- | --------------------------- |
|  +3.6% |   +68 |       99.9% |      1,872 → 1,940 | `ZSTD_compressBlock_opt2`       | `./lib/compress/zstd_opt.c` |
| -72.7% |    -8 | 0.6% → 0.2% |             11 → 3 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c` |

##### `__psynch_cvwait` (`/usr/lib/system/libsystem_kernel.dylib`)

| Change | Delta |      % | Wall clock samples | Caller               | Location                                  |
| -----: | ----: | -----: | -----------------: | -------------------- | ----------------------------------------- |
|  +0.9% |   +63 | 100.0% |      6,765 → 6,828 | `_pthread_cond_wait` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`)

| Change | Delta |     % | Wall clock samples | Caller                          | Location                           |
| -----: | ----: | ----: | -----------------: | ------------------------------- | ---------------------------------- |
|  +0.9% |   +41 | 66.7% |      4,511 → 4,552 | `POOL_thread`                   | `./lib/common/pool.c`              |
|  +0.9% |   +20 | 33.3% |      2,256 → 2,276 | `ZSTDMT_compressStream_generic` | `./lib/compress/zstdmt_compress.c` |

##### `POOL_thread` (`./lib/common/pool.c`)

| Change | Delta |      % | Wall clock samples | Caller           | Location                                  |
| -----: | ----: | -----: | -----------------: | ---------------- | ----------------------------------------- |
|  +0.9% |   +60 | 100.0% |      6,768 → 6,828 | `_pthread_start` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`)

| Change | Delta |      % | Wall clock samples | Caller         | Location                                  |
| -----: | ----: | -----: | -----------------: | -------------- | ----------------------------------------- |
|  +0.9% |   +60 | 100.0% |      6,768 → 6,828 | `thread_start` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `ZSTD_compressBlock_opt2` (`./lib/compress/zstd_opt.c`)

| Change | Delta |      % | Wall clock samples | Caller                        | Location                    |
| -----: | ----: | -----: | -----------------: | ----------------------------- | --------------------------- |
|  +1.2% |   +26 | 100.0% |      2,239 → 2,265 | `ZSTD_compressBlock_btultra2` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_compressBlock_btultra2` (`./lib/compress/zstd_opt.c`)

| Change | Delta |      % | Wall clock samples | Caller               | Location                         |
| -----: | ----: | -----: | -----------------: | -------------------- | -------------------------------- |
|  +1.1% |   +25 | 100.0% |      2,242 → 2,267 | `ZSTD_buildSeqStore` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % | Wall clock samples | Caller                           | Location                         |
| -----: | ----: | -----: | -----------------: | -------------------------------- | -------------------------------- |
|  +1.1% |   +25 | 100.0% |      2,242 → 2,267 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTDMT_compressStream_generic` (`./lib/compress/zstdmt_compress.c`)

| Change | Delta |      % | Wall clock samples | Caller                 | Location                         |
| -----: | ----: | -----: | -----------------: | ---------------------- | -------------------------------- |
|  +0.9% |   +20 | 100.0% |      2,256 → 2,276 | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % | Wall clock samples | Caller                         | Location              |
| -----: | ----: | -----: | -----------------: | ------------------------------ | --------------------- |
|  +0.9% |   +20 | 100.0% |      2,256 → 2,276 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

| Change | Delta |      % | Wall clock samples | Caller                 | Location              |
| -----: | ----: | -----: | -----------------: | ---------------------- | --------------------- |
|  +0.9% |   +20 | 100.0% |      2,256 → 2,276 | `FIO_compressFilename` | `./programs/fileio.c` |

##### `FIO_compressFilename` (`./programs/fileio.c`)

| Change | Delta |      % | Wall clock samples | Caller | Location               |
| -----: | ----: | -----: | -----------------: | ------ | ---------------------- |
|  +0.9% |   +20 | 100.0% |      2,256 → 2,276 | `main` | `./programs/zstdcli.c` |

##### `main` (`./programs/zstdcli.c`)

| Change | Delta |      % | Wall clock samples | Caller  | Location        |
| -----: | ----: | -----: | -----------------: | ------- | --------------- |
|  +0.9% |   +20 | 100.0% |      2,256 → 2,276 | `start` | `/usr/lib/dyld` |

##### `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % | Wall clock samples | Caller                  | Location                           |
| -----: | ----: | -----: | -----------------: | ----------------------- | ---------------------------------- |
|  +0.9% |   +20 | 100.0% |      2,256 → 2,276 | `ZSTDMT_compressionJob` | `./lib/compress/zstdmt_compress.c` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

| Change | Delta |      % | Wall clock samples | Caller        | Location              |
| -----: | ----: | -----: | -----------------: | ------------- | --------------------- |
|  +0.9% |   +20 | 100.0% |      2,256 → 2,276 | `POOL_thread` | `./lib/common/pool.c` |

##### `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`)

| Change | Delta |             % | Wall clock samples | Caller                              | Location                         |
| -----: | ----: | ------------: | -----------------: | ----------------------------------- | -------------------------------- |
|    new |    +3 | 0.0% → 100.0% |              0 → 3 | `ZSTD_compressSeqStore_singleBlock` | `./lib/compress/zstd_compress.c` |

##### `HUF_optimalTableLog` (`./lib/compress/huf_compress.c`)

|  Change | Delta |              % | Wall clock samples | Caller                        | Location                         |
| ------: | ----: | -------------: | -----------------: | ----------------------------- | -------------------------------- |
| +100.0% |    +1 | 100.0% → 66.7% |              1 → 2 | `ZSTD_buildBlockEntropyStats` | `./lib/compress/zstd_compress.c` |
|     new |    +1 |   0.0% → 33.3% |              0 → 1 | `HUF_compress_internal`       | `./lib/compress/huf_compress.c`  |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

| Change | Delta |             % | Wall clock samples | Caller                          | Location                         |
| -----: | ----: | ------------: | -----------------: | ------------------------------- | -------------------------------- |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_splitBlock` (`./lib/compress/zstd_preSplit.c`)

| Change | Delta |             % | Wall clock samples | Caller                           | Location                         |
| -----: | ----: | ------------: | -----------------: | -------------------------------- | -------------------------------- |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `HUF_buildCTable_wksp` (`./lib/compress/huf_compress.c`)

|  Change | Delta |      % | Wall clock samples | Caller                | Location                        |
| ------: | ----: | -----: | -----------------: | --------------------- | ------------------------------- |
| +100.0% |    +1 | 100.0% |              1 → 2 | `HUF_optimalTableLog` | `./lib/compress/huf_compress.c` |

##### `HUF_compress_internal` (`./lib/compress/huf_compress.c`)

| Change | Delta |             % | Wall clock samples | Caller                  | Location                        |
| -----: | ----: | ------------: | -----------------: | ----------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `HUF_compress4X_repeat` | `./lib/compress/huf_compress.c` |

##### `HUF_compress4X_repeat` (`./lib/compress/huf_compress.c`)

| Change | Delta |             % | Wall clock samples | Caller                  | Location                                  |
| -----: | ----: | ------------: | -----------------: | ----------------------- | ----------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `ZSTD_compressLiterals` | `./lib/compress/zstd_compress_literals.c` |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

| Change | Delta |             % | Wall clock samples | Caller                                  | Location                         |
| -----: | ----: | ------------: | -----------------: | --------------------------------------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_insertBt1` (`./lib/compress/zstd_opt.c`)

| Change | Delta |      % | Wall clock samples | Caller                          | Location                    |
| -----: | ----: | -----: | -----------------: | ------------------------------- | --------------------------- |
| -72.7% |    -8 | 100.0% |             11 → 3 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`)

|  Change | Delta |              % | Wall clock samples | Caller                              | Location                         |
| ------: | ----: | -------------: | -----------------: | ----------------------------------- | -------------------------------- |
|  -75.0% |    -3 | 80.0% → 100.0% |              4 → 1 | `ZSTD_compressSeqStore_singleBlock` | `./lib/compress/zstd_compress.c` |
| removed |    -1 |   20.0% → 0.0% |              1 → 0 | `0x3`                               | `<unknown>`                      |

##### `ZSTD_compressSeqStore_singleBlock` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % | Wall clock samples | Caller                           | Location                         |
| -----: | ----: | -----: | -----------------: | -------------------------------- | -------------------------------- |
| -50.0% |    -4 | 100.0% |              8 → 4 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_entropyCompressSeqStore` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |             % | Wall clock samples | Caller                              | Location                         |
| ------: | ----: | ------------: | -----------------: | ----------------------------------- | -------------------------------- |
| removed |    -3 | 100.0% → 0.0% |              3 → 0 | `ZSTD_compressSeqStore_singleBlock` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |            % | Wall clock samples | Caller                                               | Location                         |
| ------: | ----: | -----------: | -----------------: | ---------------------------------------------------- | -------------------------------- |
|  -50.0% |    -3 |       100.0% |              6 → 3 | `ZSTD_deriveBlockSplitsHelper`                       | `./lib/compress/zstd_compress.c` |
| removed |    -2 | 33.3% → 0.0% |              2 → 0 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_deriveBlockSplitsHelper` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % | Wall clock samples | Caller                           | Location                         |
| -----: | ----: | -----: | -----------------: | -------------------------------- | -------------------------------- |
| -50.0% |    -3 | 100.0% |              6 → 3 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |             % | Wall clock samples | Caller                                  | Location                         |
| ------: | ----: | ------------: | -----------------: | --------------------------------------- | -------------------------------- |
| removed |    -3 |  60.0% → 0.0% |              3 → 0 | `ZSTD_entropyCompressSeqStore`          | `./lib/compress/zstd_compress.c` |
|     new |    +2 |  0.0% → 66.7% |              0 → 2 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c` |
|  -50.0% |    -1 | 40.0% → 33.3% |              2 → 1 | `ZSTD_buildBlockEntropyStats`           | `./lib/compress/zstd_compress.c` |

##### `_platform_memmove` (`/usr/lib/system/libsystem_platform.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller       | Location                            |
| ------: | ----: | ------------: | -----------------: | ------------ | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `__sfvwrite` | `/usr/lib/system/libsystem_c.dylib` |

##### `__sfvwrite` (`/usr/lib/system/libsystem_c.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller   | Location                            |
| ------: | ----: | ------------: | -----------------: | -------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `fwrite` | `/usr/lib/system/libsystem_c.dylib` |

##### `fwrite` (`/usr/lib/system/libsystem_c.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                          | Location                      |
| ------: | ----: | ------------: | -----------------: | ------------------------------- | ----------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `AIO_WritePool_executeWriteJob` | `./programs/fileio_asyncio.c` |

##### `AIO_WritePool_executeWriteJob` (`./programs/fileio_asyncio.c`)

|  Change | Delta |             % | Wall clock samples | Caller        | Location              |
| ------: | ----: | ------------: | -----------------: | ------------- | --------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `POOL_thread` | `./lib/common/pool.c` |

##### `0x3` (`<unknown>`)

|  Change | Delta |             % | Wall clock samples | Caller                              | Location                         |
| ------: | ----: | ------------: | -----------------: | ----------------------------------- | -------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `ZSTD_compressSeqStore_singleBlock` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildBlockEntropyStats` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % | Wall clock samples | Caller                                               | Location                         |
| -----: | ----: | -----: | -----------------: | ---------------------------------------------------- | -------------------------------- |
| -25.0% |    -1 | 100.0% |              4 → 3 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c` |

##### `FSE_writeNCount_generic` (`./lib/compress/fse_compress.c`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location                                   |
| ------: | ----: | ------------: | -----------------: | ------------------------- | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `ZSTD_selectEncodingType` | `./lib/compress/zstd_compress_sequences.c` |

##### `ZSTD_selectEncodingType` (`./lib/compress/zstd_compress_sequences.c`)

|  Change | Delta |             % | Wall clock samples | Caller                          | Location                         |
| ------: | ----: | ------------: | -----------------: | ------------------------------- | -------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |

##### `HIST_count_wksp` (`./lib/compress/hist.c`)

|  Change | Delta |             % | Wall clock samples | Caller                        | Location                         |
| ------: | ----: | ------------: | -----------------: | ----------------------------- | -------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `ZSTD_buildBlockEntropyStats` | `./lib/compress/zstd_compress.c` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`)

| Change | Delta |           % | Wall clock samples | Callee                          | Location                    |
| -----: | ----: | ----------: | -----------------: | ------------------------------- | --------------------------- |
| -72.7% |    -8 | 0.6% → 0.2% |             11 → 3 | `ZSTD_insertBt1`                | `./lib/compress/zstd_opt.c` |
| -72.7% |    -8 | 0.6% → 0.2% |             11 → 3 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c` |

##### `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`)

| Change | Delta |      % | Wall clock samples | Callee            | Location                                 |
| -----: | ----: | -----: | -----------------: | ----------------- | ---------------------------------------- |
|  +0.9% |   +63 | 100.0% |      6,765 → 6,828 | `__psynch_cvwait` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `POOL_thread` (`./lib/common/pool.c`)

|  Change | Delta |            % | Wall clock samples | Callee                          | Location                                  |
| ------: | ----: | -----------: | -----------------: | ------------------------------- | ----------------------------------------- |
|   +0.9% |   +41 |        66.7% |      4,511 → 4,552 | `_pthread_cond_wait`            | `/usr/lib/system/libsystem_pthread.dylib` |
|   +0.9% |   +20 |        33.3% |      2,256 → 2,276 | `ZSTDMT_compressionJob`         | `./lib/compress/zstdmt_compress.c`        |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `AIO_WritePool_executeWriteJob` | `./programs/fileio_asyncio.c`             |

##### `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`)

| Change | Delta |      % | Wall clock samples | Callee        | Location              |
| -----: | ----: | -----: | -----------------: | ------------- | --------------------- |
|  +0.9% |   +60 | 100.0% |      6,768 → 6,828 | `POOL_thread` | `./lib/common/pool.c` |

##### `thread_start` (`/usr/lib/system/libsystem_pthread.dylib`)

| Change | Delta |      % | Wall clock samples | Callee           | Location                                  |
| -----: | ----: | -----: | -----------------: | ---------------- | ----------------------------------------- |
|  +0.9% |   +60 | 100.0% |      6,768 → 6,828 | `_pthread_start` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `ZSTD_compressBlock_opt2` (`./lib/compress/zstd_opt.c`)

| Change | Delta |             % | Wall clock samples | Callee                              | Location                    |
| -----: | ----: | ------------: | -----------------: | ----------------------------------- | --------------------------- |
|  +3.6% |   +68 | 83.6% → 85.7% |      1,872 → 1,940 | `ZSTD_btGetAllMatches_noDict_3`     | `./lib/compress/zstd_opt.c` |
|    new |    +1 |  0.0% → <0.1% |              0 → 1 | `ZSTD_optLdm_processMatchCandidate` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_compressBlock_btultra2` (`./lib/compress/zstd_opt.c`)

|  Change | Delta |            % | Wall clock samples | Callee                              | Location                    |
| ------: | ----: | -----------: | -----------------: | ----------------------------------- | --------------------------- |
|   +1.2% |   +26 |        99.9% |      2,239 → 2,265 | `ZSTD_compressBlock_opt2`           | `./lib/compress/zstd_opt.c` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `ZSTD_optLdm_processMatchCandidate` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % | Wall clock samples | Callee                        | Location                    |
| -----: | ----: | -----: | -----------------: | ----------------------------- | --------------------------- |
|  +1.1% |   +25 | 100.0% |      2,242 → 2,267 | `ZSTD_compressBlock_btultra2` | `./lib/compress/zstd_opt.c` |

##### `ZSTDMT_compressStream_generic` (`./lib/compress/zstdmt_compress.c`)

| Change | Delta |      % | Wall clock samples | Callee               | Location                                  |
| -----: | ----: | -----: | -----------------: | -------------------- | ----------------------------------------- |
|  +0.9% |   +20 | 100.0% |      2,256 → 2,276 | `_pthread_cond_wait` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % | Wall clock samples | Callee                          | Location                           |
| -----: | ----: | -----: | -----------------: | ------------------------------- | ---------------------------------- |
|  +0.9% |   +20 | 100.0% |      2,256 → 2,276 | `ZSTDMT_compressStream_generic` | `./lib/compress/zstdmt_compress.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

| Change | Delta |      % | Wall clock samples | Callee                 | Location                         |
| -----: | ----: | -----: | -----------------: | ---------------------- | -------------------------------- |
|  +0.9% |   +20 | 100.0% |      2,256 → 2,276 | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `FIO_compressFilename` (`./programs/fileio.c`)

| Change | Delta |      % | Wall clock samples | Callee                         | Location              |
| -----: | ----: | -----: | -----------------: | ------------------------------ | --------------------- |
|  +0.9% |   +20 | 100.0% |      2,256 → 2,276 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `main` (`./programs/zstdcli.c`)

| Change | Delta |      % | Wall clock samples | Callee                 | Location              |
| -----: | ----: | -----: | -----------------: | ---------------------- | --------------------- |
|  +0.9% |   +20 | 100.0% |      2,256 → 2,276 | `FIO_compressFilename` | `./programs/fileio.c` |

##### `start` (`/usr/lib/dyld`)

| Change | Delta |      % | Wall clock samples | Callee | Location               |
| -----: | ----: | -----: | -----------------: | ------ | ---------------------- |
|  +0.9% |   +20 | 100.0% |      2,256 → 2,276 | `main` | `./programs/zstdcli.c` |

##### `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`)

| Change | Delta |             % | Wall clock samples | Callee                              | Location                         |
| -----: | ----: | ------------: | -----------------: | ----------------------------------- | -------------------------------- |
|  +1.1% |   +25 | 99.4% → 99.6% |      2,242 → 2,267 | `ZSTD_buildSeqStore`                | `./lib/compress/zstd_compress.c` |
| -50.0% |    -4 |   0.4% → 0.2% |              8 → 4 | `ZSTD_compressSeqStore_singleBlock` | `./lib/compress/zstd_compress.c` |
| -50.0% |    -3 |   0.3% → 0.1% |              6 → 3 | `ZSTD_deriveBlockSplitsHelper`      | `./lib/compress/zstd_compress.c` |
|    new |    +2 |   0.0% → 0.1% |              0 → 2 | `ZSTD_splitBlock`                   | `./lib/compress/zstd_preSplit.c` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

| Change | Delta |      % | Wall clock samples | Callee                           | Location                         |
| -----: | ----: | -----: | -----------------: | -------------------------------- | -------------------------------- |
|  +0.9% |   +20 | 100.0% |      2,256 → 2,276 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`)

| Change | Delta |            % | Wall clock samples | Callee                          | Location                                  |
| -----: | ----: | -----------: | -----------------: | ------------------------------- | ----------------------------------------- |
|    new |    +2 | 0.0% → 66.7% |              0 → 2 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c`          |
|    new |    +1 | 0.0% → 33.3% |              0 → 1 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c` |

##### `HUF_optimalTableLog` (`./lib/compress/huf_compress.c`)

|  Change | Delta |              % | Wall clock samples | Callee                 | Location                        |
| ------: | ----: | -------------: | -----------------: | ---------------------- | ------------------------------- |
| +100.0% |    +1 | 100.0% → 66.7% |              1 → 2 | `HUF_buildCTable_wksp` | `./lib/compress/huf_compress.c` |
|     new |    +1 |   0.0% → 33.3% |              0 → 1 | `HUF_writeCTable_wksp` | `./lib/compress/huf_compress.c` |

##### `ZSTD_splitBlock` (`./lib/compress/zstd_preSplit.c`)

| Change | Delta |            % | Wall clock samples | Callee                     | Location                         |
| -----: | ----: | -----------: | -----------------: | -------------------------- | -------------------------------- |
|    new |    +1 | 0.0% → 50.0% |              0 → 1 | `ZSTD_recordFingerprint_1` | `./lib/compress/zstd_preSplit.c` |

##### `HUF_compress_internal` (`./lib/compress/huf_compress.c`)

| Change | Delta |             % | Wall clock samples | Callee                | Location                        |
| -----: | ----: | ------------: | -----------------: | --------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `HUF_optimalTableLog` | `./lib/compress/huf_compress.c` |

##### `HUF_compress4X_repeat` (`./lib/compress/huf_compress.c`)

| Change | Delta |             % | Wall clock samples | Callee                  | Location                        |
| -----: | ----: | ------------: | -----------------: | ----------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `HUF_compress_internal` | `./lib/compress/huf_compress.c` |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

| Change | Delta |             % | Wall clock samples | Callee                  | Location                        |
| -----: | ----: | ------------: | -----------------: | ----------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `HUF_compress4X_repeat` | `./lib/compress/huf_compress.c` |

##### `ZSTD_compressSeqStore_singleBlock` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |             % | Wall clock samples | Callee                                  | Location                                   |
| ------: | ----: | ------------: | -----------------: | --------------------------------------- | ------------------------------------------ |
|  -75.0% |    -3 | 50.0% → 25.0% |              4 → 1 | `ZSTD_encodeSequences`                  | `./lib/compress/zstd_compress_sequences.c` |
| removed |    -3 |  37.5% → 0.0% |              3 → 0 | `ZSTD_entropyCompressSeqStore`          | `./lib/compress/zstd_compress.c`           |
|     new |    +3 |  0.0% → 75.0% |              0 → 3 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c`           |
| removed |    -1 |  12.5% → 0.0% |              1 → 0 | `0x3`                                   | `<unknown>`                                |

##### `ZSTD_entropyCompressSeqStore` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |             % | Wall clock samples | Callee                          | Location                         |
| ------: | ----: | ------------: | -----------------: | ------------------------------- | -------------------------------- |
| removed |    -3 | 100.0% → 0.0% |              3 → 0 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |              % | Wall clock samples | Callee                                               | Location                         |
| ------: | ----: | -------------: | -----------------: | ---------------------------------------------------- | -------------------------------- |
| removed |    -2 |   33.3% → 0.0% |              2 → 0 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c` |
|  -25.0% |    -1 | 66.7% → 100.0% |              4 → 3 | `ZSTD_buildBlockEntropyStats`                        | `./lib/compress/zstd_compress.c` |

##### `ZSTD_deriveBlockSplitsHelper` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % | Wall clock samples | Callee                                               | Location                         |
| -----: | ----: | -----: | -----------------: | ---------------------------------------------------- | -------------------------------- |
| -50.0% |    -3 | 100.0% |              6 → 3 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |            % | Wall clock samples | Callee                     | Location                                   |
| ------: | ----: | -----------: | -----------------: | -------------------------- | ------------------------------------------ |
|     new |    +2 | 0.0% → 66.7% |              0 → 2 | `HIST_count_parallel_wksp` | `./lib/compress/hist.c`                    |
| removed |    -1 | 20.0% → 0.0% |              1 → 0 | `ZSTD_selectEncodingType`  | `./lib/compress/zstd_compress_sequences.c` |

##### `__sfvwrite` (`/usr/lib/system/libsystem_c.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee              | Location                                   |
| ------: | ----: | ------------: | -----------------: | ------------------- | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `_platform_memmove` | `/usr/lib/system/libsystem_platform.dylib` |

##### `fwrite` (`/usr/lib/system/libsystem_c.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee       | Location                            |
| ------: | ----: | ------------: | -----------------: | ------------ | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `__sfvwrite` | `/usr/lib/system/libsystem_c.dylib` |

##### `AIO_WritePool_executeWriteJob` (`./programs/fileio_asyncio.c`)

|  Change | Delta |             % | Wall clock samples | Callee   | Location                            |
| ------: | ----: | ------------: | -----------------: | -------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `fwrite` | `/usr/lib/system/libsystem_c.dylib` |

##### `0x3` (`<unknown>`)

|  Change | Delta |             % | Wall clock samples | Callee                 | Location                                   |
| ------: | ----: | ------------: | -----------------: | ---------------------- | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `ZSTD_encodeSequences` | `./lib/compress/zstd_compress_sequences.c` |

##### `ZSTD_buildBlockEntropyStats` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |             % | Wall clock samples | Callee                          | Location                         |
| ------: | ----: | ------------: | -----------------: | ------------------------------- | -------------------------------- |
|  -50.0% |    -1 | 50.0% → 33.3% |              2 → 1 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |
| +100.0% |    +1 | 25.0% → 66.7% |              1 → 2 | `HUF_optimalTableLog`           | `./lib/compress/huf_compress.c`  |
| removed |    -1 |  25.0% → 0.0% |              1 → 0 | `HIST_count_wksp`               | `./lib/compress/hist.c`          |

##### `ZSTD_selectEncodingType` (`./lib/compress/zstd_compress_sequences.c`)

|  Change | Delta |             % | Wall clock samples | Callee                    | Location                        |
| ------: | ----: | ------------: | -----------------: | ------------------------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `FSE_writeNCount_generic` | `./lib/compress/fse_compress.c` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

| Change | Delta |             % | Wall clock samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +4.1% |   +76 | 20.6% → 21.3% |      1,861 → 1,937 | `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                           |
|  +0.9% |   +42 |         50.0% |      4,510 → 4,552 | `__psynch_cvwait` (`/usr/lib/system/libsystem_kernel.dylib`) ← `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                 |
|  +0.9% |   +21 |         25.0% |      2,255 → 2,276 | `__psynch_cvwait` (`/usr/lib/system/libsystem_kernel.dylib`) ← `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`) ← `ZSTDMT_compressStream_generic` (`./lib/compress/zstdmt_compress.c`) ← `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`) ← `FIO_compressFilename_srcFile` (`./programs/fileio.c`) ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`) ← `start` (`/usr/lib/dyld`)                                                                                                                                      |
|    new |    +1 |  0.0% → <0.1% |              0 → 1 | `ZSTD_optLdm_processMatchCandidate` (`./lib/compress/zstd_opt.c`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                       |
|    new |    +1 |  0.0% → <0.1% |              0 → 1 | `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore_internal` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                            |
|    new |    +1 |  0.0% → <0.1% |              0 → 1 | `HIST_count_parallel_wksp` (`./lib/compress/hist.c`) ← `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore_internal` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                     |
|    new |    +1 |  0.0% → <0.1% |              0 → 1 | `HUF_buildCTable_wksp` (`./lib/compress/huf_compress.c`) ← `HUF_optimalTableLog` ← `HUF_compress_internal` ← `HUF_compress4X_repeat` ← `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`) ← `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start` |
|    new |    +1 |  0.0% → <0.1% |              0 → 1 | `FSE_normalizeCount` (`./lib/compress/fse_compress.c`) ← `HUF_writeCTable_wksp` (`./lib/compress/huf_compress.c`) ← `HUF_optimalTableLog` ← `ZSTD_buildBlockEntropyStats` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                          |
|    new |    +1 |  0.0% → <0.1% |              0 → 1 | `HIST_count_parallel_wksp` (`./lib/compress/hist.c`) ← `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                             |
|    new |    +1 |  0.0% → <0.1% |              0 → 1 | `_platform_memset` (`/usr/lib/system/libsystem_platform.dylib`) ← `ZSTD_recordFingerprint_1` (`./lib/compress/zstd_preSplit.c`) ← `ZSTD_splitBlock` ← `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                        |
|    new |    +1 |  0.0% → <0.1% |              0 → 1 | `ZSTD_splitBlock` (`./lib/compress/zstd_preSplit.c`) ← `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                       |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

|  Change | Delta |            % | Wall clock samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------: | ----: | -----------: | -----------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -11.7% |   -43 |  4.1% → 3.6% |          367 → 324 | `ZSTD_compressBlock_opt2` (`./lib/compress/zstd_opt.c`) ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                 |
|  -72.7% |    -8 | 0.1% → <0.1% |             11 → 3 | `ZSTD_insertBt1` (`./lib/compress/zstd_opt.c`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                          |
|  -75.0% |    -3 |        <0.1% |              4 → 1 | `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`) ← `ZSTD_compressSeqStore_singleBlock` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                      |
| removed |    -3 | <0.1% → 0.0% |              3 → 0 | `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                         |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                   |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`) ← `ZSTDMT_compressStream_generic` (`./lib/compress/zstdmt_compress.c`) ← `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`) ← `FIO_compressFilename_srcFile` (`./programs/fileio.c`) ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`) ← `start` (`/usr/lib/dyld`)                                                                                                                                                                                                         |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                    |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `_platform_memmove` (`/usr/lib/system/libsystem_platform.dylib`) ← `__sfvwrite` (`/usr/lib/system/libsystem_c.dylib`) ← `fwrite` ← `AIO_WritePool_executeWriteJob` (`./programs/fileio_asyncio.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                  |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `ZSTD_optLdm_processMatchCandidate` (`./lib/compress/zstd_opt.c`) ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                       |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`) ← `0x3` ← `ZSTD_compressSeqStore_singleBlock` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                              |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                        |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `FSE_writeNCount_generic` (`./lib/compress/fse_compress.c`) ← `ZSTD_selectEncodingType` (`./lib/compress/zstd_compress_sequences.c`) ← `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `HIST_count_wksp` (`./lib/compress/hist.c`) ← `ZSTD_buildBlockEntropyStats` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                            |
