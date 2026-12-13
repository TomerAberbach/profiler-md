# Wall clock sample profile

Collected 9,104 samples.

| Category |     % | Wall clock samples |
| -------- | ----: | -----------------: |
| Idle     | 75.0% |              6,828 |
| Ours     | 25.0% |              2,275 |
| Native   | <0.1% |                  1 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

## Call tree

Call paths to the hottest functions.

```
├── 6,828 samples (75.0%) thread_start at /usr/lib/system/libsystem_pthread.dylib
│   └── 6,828 samples (75.0%) _pthread_start
│       └── 6,828 samples (75.0%) POOL_thread at ./lib/common/pool.c
│           ├── 4,552 samples (50.0%) _pthread_cond_wait at /usr/lib/system/libsystem_pthread.dylib
│           │   └── 4,552 samples (50.0%, self 75.0% globally) __psynch_cvwait at /usr/lib/system/libsystem_kernel.dylib
│           └── 2,276 samples (25.0%) ZSTDMT_compressionJob at ./lib/compress/zstdmt_compress.c
│               └── 2,276 samples (25.0%) ZSTD_compressContinue_internal at ./lib/compress/zstd_compress.c
│                   └── 2,267 samples (24.9%) ZSTD_buildSeqStore
│                       └── 2,267 samples (24.9%) ZSTD_compressBlock_btultra2 at ./lib/compress/zstd_opt.c
│                           └── 2,265 samples (24.9%, self 3.6%) ZSTD_compressBlock_opt2
│                               └── 1,940 samples (21.3%, self 21.3%) ZSTD_btGetAllMatches_noDict_3
└── 2,276 samples (25.0%) start at /usr/lib/dyld
    └── 2,276 samples (25.0%) main at ./programs/zstdcli.c
        └── 2,276 samples (25.0%) FIO_compressFilename at ./programs/fileio.c
            └── 2,276 samples (25.0%) FIO_compressFilename_srcFile
                └── 2,276 samples (25.0%) ZSTD_compressStream2 at ./lib/compress/zstd_compress.c
                    └── 2,276 samples (25.0%) ZSTDMT_compressStream_generic at ./lib/compress/zstdmt_compress.c
                        └── 2,276 samples (25.0%) _pthread_cond_wait at /usr/lib/system/libsystem_pthread.dylib
                            └── 2,276 samples (25.0%) __psynch_cvwait at /usr/lib/system/libsystem_kernel.dylib
```

## Hottest functions

### Self wall clock samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Wall clock samples | Function                            | Location                                   |
| ----: | -----------------: | ----------------------------------- | ------------------------------------------ |
| 75.0% |              6,828 | `__psynch_cvwait`                   | `/usr/lib/system/libsystem_kernel.dylib`   |
| 21.3% |              1,939 | `ZSTD_btGetAllMatches_noDict_3`     | `./lib/compress/zstd_opt.c`                |
|  3.6% |                324 | `ZSTD_compressBlock_opt2`           | `./lib/compress/zstd_opt.c`                |
| <0.1% |                  3 | `ZSTD_insertBt1`                    | `./lib/compress/zstd_opt.c`                |
| <0.1% |                  2 | `HIST_count_parallel_wksp`          | `./lib/compress/hist.c`                    |
| <0.1% |                  2 | `HUF_buildCTable_wksp`              | `./lib/compress/huf_compress.c`            |
| <0.1% |                  1 | `FSE_normalizeCount`                | `./lib/compress/fse_compress.c`            |
| <0.1% |                  1 | `ZSTD_buildSequencesStatistics`     | `./lib/compress/zstd_compress.c`           |
| <0.1% |                  1 | `ZSTD_encodeSequences`              | `./lib/compress/zstd_compress_sequences.c` |
| <0.1% |                  1 | `ZSTD_optLdm_processMatchCandidate` | `./lib/compress/zstd_opt.c`                |
| <0.1% |                  1 | `ZSTD_splitBlock`                   | `./lib/compress/zstd_preSplit.c`           |
| <0.1% |                  1 | `_platform_memset`                  | `/usr/lib/system/libsystem_platform.dylib` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Idle

|     % | Wall clock samples | Function          | Location                                 |
| ----: | -----------------: | ----------------- | ---------------------------------------- |
| 75.0% |              6,828 | `__psynch_cvwait` | `/usr/lib/system/libsystem_kernel.dylib` |

##### Ours

|     % | Wall clock samples | Function                            | Location                                   |
| ----: | -----------------: | ----------------------------------- | ------------------------------------------ |
| 21.3% |              1,939 | `ZSTD_btGetAllMatches_noDict_3`     | `./lib/compress/zstd_opt.c`                |
|  3.6% |                324 | `ZSTD_compressBlock_opt2`           | `./lib/compress/zstd_opt.c`                |
| <0.1% |                  3 | `ZSTD_insertBt1`                    | `./lib/compress/zstd_opt.c`                |
| <0.1% |                  2 | `HIST_count_parallel_wksp`          | `./lib/compress/hist.c`                    |
| <0.1% |                  2 | `HUF_buildCTable_wksp`              | `./lib/compress/huf_compress.c`            |
| <0.1% |                  1 | `FSE_normalizeCount`                | `./lib/compress/fse_compress.c`            |
| <0.1% |                  1 | `ZSTD_buildSequencesStatistics`     | `./lib/compress/zstd_compress.c`           |
| <0.1% |                  1 | `ZSTD_encodeSequences`              | `./lib/compress/zstd_compress_sequences.c` |
| <0.1% |                  1 | `ZSTD_optLdm_processMatchCandidate` | `./lib/compress/zstd_opt.c`                |
| <0.1% |                  1 | `ZSTD_splitBlock`                   | `./lib/compress/zstd_preSplit.c`           |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Location                        |
| -----: | -----------------: | ------------------------------- |
| 100.0% |              1,939 | `./lib/compress/zstd_opt.c:876` |

##### `ZSTD_compressBlock_opt2` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Location                         |
| -----: | -----------------: | -------------------------------- |
| 100.0% |                324 | `./lib/compress/zstd_opt.c:1459` |

##### `ZSTD_insertBt1` (`./lib/compress/zstd_opt.c`)

|     % | Wall clock samples | Location                        |
| ----: | -----------------: | ------------------------------- |
| 33.3% |                  1 | `./lib/compress/zstd_opt.c:491` |
| 33.3% |                  1 | `./lib/compress/zstd_opt.c:518` |
| 33.3% |                  1 | `./lib/compress/zstd_opt.c:545` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

|     % | Wall clock samples | Location                    |
| ----: | -----------------: | --------------------------- |
| 50.0% |                  1 | `./lib/compress/hist.c:111` |
| 50.0% |                  1 | `./lib/compress/hist.c:117` |

##### `HUF_buildCTable_wksp` (`./lib/compress/huf_compress.c`)

|     % | Wall clock samples | Location                            |
| ----: | -----------------: | ----------------------------------- |
| 50.0% |                  1 | `./lib/compress/huf_compress.c:778` |
| 50.0% |                  1 | `./lib/compress/huf_compress.c:788` |

##### `FSE_normalizeCount` (`./lib/compress/fse_compress.c`)

|      % | Wall clock samples | Location                            |
| -----: | -----------------: | ----------------------------------- |
| 100.0% |                  1 | `./lib/compress/fse_compress.c:473` |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Location                              |
| -----: | -----------------: | ------------------------------------- |
| 100.0% |                  1 | `./lib/compress/zstd_compress.c:2783` |

##### `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`)

|      % | Wall clock samples | Location                                       |
| -----: | -----------------: | ---------------------------------------------- |
| 100.0% |                  1 | `./lib/compress/zstd_compress_sequences.c:437` |

##### `ZSTD_optLdm_processMatchCandidate` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Location                         |
| -----: | -----------------: | -------------------------------- |
| 100.0% |                  1 | `./lib/compress/zstd_opt.c:1046` |

##### `ZSTD_splitBlock` (`./lib/compress/zstd_preSplit.c`)

|      % | Wall clock samples | Location                             |
| -----: | -----------------: | ------------------------------------ |
| 100.0% |                  1 | `./lib/compress/zstd_preSplit.c:237` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_cvwait` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller               | Location                                  |
| -----: | -----------------: | -------------------- | ----------------------------------------- |
| 100.0% |              6,828 | `_pthread_cond_wait` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`)

|     % | Wall clock samples | Caller                        | Location                    |
| ----: | -----------------: | ----------------------------- | --------------------------- |
| 99.9% |              1,937 | `ZSTD_compressBlock_opt2`     | `./lib/compress/zstd_opt.c` |
|  0.1% |                  2 | `ZSTD_compressBlock_btultra2` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_compressBlock_opt2` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Caller                        | Location                    |
| -----: | -----------------: | ----------------------------- | --------------------------- |
| 100.0% |                324 | `ZSTD_compressBlock_btultra2` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_insertBt1` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Caller                          | Location                    |
| -----: | -----------------: | ------------------------------- | --------------------------- |
| 100.0% |                  3 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

|      % | Wall clock samples | Caller                          | Location                         |
| -----: | -----------------: | ------------------------------- | -------------------------------- |
| 100.0% |                  2 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |

##### `HUF_buildCTable_wksp` (`./lib/compress/huf_compress.c`)

|      % | Wall clock samples | Caller                | Location                        |
| -----: | -----------------: | --------------------- | ------------------------------- |
| 100.0% |                  2 | `HUF_optimalTableLog` | `./lib/compress/huf_compress.c` |

##### `FSE_normalizeCount` (`./lib/compress/fse_compress.c`)

|      % | Wall clock samples | Caller                 | Location                        |
| -----: | -----------------: | ---------------------- | ------------------------------- |
| 100.0% |                  1 | `HUF_writeCTable_wksp` | `./lib/compress/huf_compress.c` |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                                  | Location                         |
| -----: | -----------------: | --------------------------------------- | -------------------------------- |
| 100.0% |                  1 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`)

|      % | Wall clock samples | Caller                              | Location                         |
| -----: | -----------------: | ----------------------------------- | -------------------------------- |
| 100.0% |                  1 | `ZSTD_compressSeqStore_singleBlock` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_optLdm_processMatchCandidate` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Caller                    | Location                    |
| -----: | -----------------: | ------------------------- | --------------------------- |
| 100.0% |                  1 | `ZSTD_compressBlock_opt2` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_splitBlock` (`./lib/compress/zstd_preSplit.c`)

|      % | Wall clock samples | Caller                           | Location                         |
| -----: | -----------------: | -------------------------------- | -------------------------------- |
| 100.0% |                  1 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `_platform_memset` (`/usr/lib/system/libsystem_platform.dylib`)

|      % | Wall clock samples | Caller                     | Location                         |
| -----: | -----------------: | -------------------------- | -------------------------------- |
| 100.0% |                  1 | `ZSTD_recordFingerprint_1` | `./lib/compress/zstd_preSplit.c` |

### Total wall clock samples

Functions with the most samples collected within the function and its callees.

|     % | Wall clock samples | Function                            | Location                                  |
| ----: | -----------------: | ----------------------------------- | ----------------------------------------- |
| 75.0% |              6,828 | `POOL_thread`                       | `./lib/common/pool.c`                     |
| 75.0% |              6,828 | `__psynch_cvwait`                   | `/usr/lib/system/libsystem_kernel.dylib`  |
| 75.0% |              6,828 | `_pthread_cond_wait`                | `/usr/lib/system/libsystem_pthread.dylib` |
| 75.0% |              6,828 | `_pthread_start`                    | `/usr/lib/system/libsystem_pthread.dylib` |
| 75.0% |              6,828 | `thread_start`                      | `/usr/lib/system/libsystem_pthread.dylib` |
| 25.0% |              2,276 | `FIO_compressFilename`              | `./programs/fileio.c`                     |
| 25.0% |              2,276 | `FIO_compressFilename_srcFile`      | `./programs/fileio.c`                     |
| 25.0% |              2,276 | `ZSTDMT_compressStream_generic`     | `./lib/compress/zstdmt_compress.c`        |
| 25.0% |              2,276 | `ZSTDMT_compressionJob`             | `./lib/compress/zstdmt_compress.c`        |
| 25.0% |              2,276 | `ZSTD_compressContinue_internal`    | `./lib/compress/zstd_compress.c`          |
| 25.0% |              2,276 | `ZSTD_compressStream2`              | `./lib/compress/zstd_compress.c`          |
| 25.0% |              2,276 | `main`                              | `./programs/zstdcli.c`                    |
| 25.0% |              2,276 | `start`                             | `/usr/lib/dyld`                           |
| 24.9% |              2,267 | `ZSTD_buildSeqStore`                | `./lib/compress/zstd_compress.c`          |
| 24.9% |              2,267 | `ZSTD_compressBlock_btultra2`       | `./lib/compress/zstd_opt.c`               |
| 24.9% |              2,265 | `ZSTD_compressBlock_opt2`           | `./lib/compress/zstd_opt.c`               |
| 21.3% |              1,942 | `ZSTD_btGetAllMatches_noDict_3`     | `./lib/compress/zstd_opt.c`               |
| <0.1% |                  4 | `ZSTD_compressSeqStore_singleBlock` | `./lib/compress/zstd_compress.c`          |
| <0.1% |                  3 | `HUF_optimalTableLog`               | `./lib/compress/huf_compress.c`           |
| <0.1% |                  3 | `ZSTD_buildBlockEntropyStats`       | `./lib/compress/zstd_compress.c`          |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Idle

|     % | Wall clock samples | Function          | Location                                 |
| ----: | -----------------: | ----------------- | ---------------------------------------- |
| 75.0% |              6,828 | `__psynch_cvwait` | `/usr/lib/system/libsystem_kernel.dylib` |

##### Ours

|     % | Wall clock samples | Function                                             | Location                           |
| ----: | -----------------: | ---------------------------------------------------- | ---------------------------------- |
| 75.0% |              6,828 | `POOL_thread`                                        | `./lib/common/pool.c`              |
| 25.0% |              2,276 | `FIO_compressFilename`                               | `./programs/fileio.c`              |
| 25.0% |              2,276 | `FIO_compressFilename_srcFile`                       | `./programs/fileio.c`              |
| 25.0% |              2,276 | `ZSTDMT_compressStream_generic`                      | `./lib/compress/zstdmt_compress.c` |
| 25.0% |              2,276 | `ZSTDMT_compressionJob`                              | `./lib/compress/zstdmt_compress.c` |
| 25.0% |              2,276 | `ZSTD_compressContinue_internal`                     | `./lib/compress/zstd_compress.c`   |
| 25.0% |              2,276 | `ZSTD_compressStream2`                               | `./lib/compress/zstd_compress.c`   |
| 25.0% |              2,276 | `main`                                               | `./programs/zstdcli.c`             |
| 24.9% |              2,267 | `ZSTD_buildSeqStore`                                 | `./lib/compress/zstd_compress.c`   |
| 24.9% |              2,267 | `ZSTD_compressBlock_btultra2`                        | `./lib/compress/zstd_opt.c`        |
| 24.9% |              2,265 | `ZSTD_compressBlock_opt2`                            | `./lib/compress/zstd_opt.c`        |
| 21.3% |              1,942 | `ZSTD_btGetAllMatches_noDict_3`                      | `./lib/compress/zstd_opt.c`        |
| <0.1% |                  4 | `ZSTD_compressSeqStore_singleBlock`                  | `./lib/compress/zstd_compress.c`   |
| <0.1% |                  3 | `HUF_optimalTableLog`                                | `./lib/compress/huf_compress.c`    |
| <0.1% |                  3 | `ZSTD_buildBlockEntropyStats`                        | `./lib/compress/zstd_compress.c`   |
| <0.1% |                  3 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c`   |
| <0.1% |                  3 | `ZSTD_buildSequencesStatistics`                      | `./lib/compress/zstd_compress.c`   |
| <0.1% |                  3 | `ZSTD_deriveBlockSplitsHelper`                       | `./lib/compress/zstd_compress.c`   |
| <0.1% |                  3 | `ZSTD_entropyCompressSeqStore_internal`              | `./lib/compress/zstd_compress.c`   |
| <0.1% |                  3 | `ZSTD_insertBt1`                                     | `./lib/compress/zstd_opt.c`        |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `POOL_thread` (`./lib/common/pool.c`)

|      % | Wall clock samples | Caller           | Location                                  |
| -----: | -----------------: | ---------------- | ----------------------------------------- |
| 100.0% |              6,828 | `_pthread_start` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `__psynch_cvwait` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller               | Location                                  |
| -----: | -----------------: | -------------------- | ----------------------------------------- |
| 100.0% |              6,828 | `_pthread_cond_wait` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`)

|     % | Wall clock samples | Caller                          | Location                           |
| ----: | -----------------: | ------------------------------- | ---------------------------------- |
| 66.7% |              4,552 | `POOL_thread`                   | `./lib/common/pool.c`              |
| 33.3% |              2,276 | `ZSTDMT_compressStream_generic` | `./lib/compress/zstdmt_compress.c` |

##### `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`)

|      % | Wall clock samples | Caller         | Location                                  |
| -----: | -----------------: | -------------- | ----------------------------------------- |
| 100.0% |              6,828 | `thread_start` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `FIO_compressFilename` (`./programs/fileio.c`)

|      % | Wall clock samples | Caller | Location               |
| -----: | -----------------: | ------ | ---------------------- |
| 100.0% |              2,276 | `main` | `./programs/zstdcli.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % | Wall clock samples | Caller                 | Location              |
| -----: | -----------------: | ---------------------- | --------------------- |
| 100.0% |              2,276 | `FIO_compressFilename` | `./programs/fileio.c` |

##### `ZSTDMT_compressStream_generic` (`./lib/compress/zstdmt_compress.c`)

|      % | Wall clock samples | Caller                 | Location                         |
| -----: | -----------------: | ---------------------- | -------------------------------- |
| 100.0% |              2,276 | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

|      % | Wall clock samples | Caller        | Location              |
| -----: | -----------------: | ------------- | --------------------- |
| 100.0% |              2,276 | `POOL_thread` | `./lib/common/pool.c` |

##### `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                  | Location                           |
| -----: | -----------------: | ----------------------- | ---------------------------------- |
| 100.0% |              2,276 | `ZSTDMT_compressionJob` | `./lib/compress/zstdmt_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                         | Location              |
| -----: | -----------------: | ------------------------------ | --------------------- |
| 100.0% |              2,276 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `main` (`./programs/zstdcli.c`)

|      % | Wall clock samples | Caller  | Location        |
| -----: | -----------------: | ------- | --------------- |
| 100.0% |              2,276 | `start` | `/usr/lib/dyld` |

##### `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                           | Location                         |
| -----: | -----------------: | -------------------------------- | -------------------------------- |
| 100.0% |              2,267 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressBlock_btultra2` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Caller               | Location                         |
| -----: | -----------------: | -------------------- | -------------------------------- |
| 100.0% |              2,267 | `ZSTD_buildSeqStore` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressBlock_opt2` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Caller                        | Location                    |
| -----: | -----------------: | ----------------------------- | --------------------------- |
| 100.0% |              2,265 | `ZSTD_compressBlock_btultra2` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`)

|     % | Wall clock samples | Caller                          | Location                    |
| ----: | -----------------: | ------------------------------- | --------------------------- |
| 99.9% |              1,940 | `ZSTD_compressBlock_opt2`       | `./lib/compress/zstd_opt.c` |
|  0.2% |                  3 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c` |
|  0.1% |                  2 | `ZSTD_compressBlock_btultra2`   | `./lib/compress/zstd_opt.c` |

##### `ZSTD_compressSeqStore_singleBlock` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                           | Location                         |
| -----: | -----------------: | -------------------------------- | -------------------------------- |
| 100.0% |                  4 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `HUF_optimalTableLog` (`./lib/compress/huf_compress.c`)

|     % | Wall clock samples | Caller                        | Location                         |
| ----: | -----------------: | ----------------------------- | -------------------------------- |
| 66.7% |                  2 | `ZSTD_buildBlockEntropyStats` | `./lib/compress/zstd_compress.c` |
| 33.3% |                  1 | `HUF_compress_internal`       | `./lib/compress/huf_compress.c`  |

##### `ZSTD_buildBlockEntropyStats` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                                               | Location                         |
| -----: | -----------------: | ---------------------------------------------------- | -------------------------------- |
| 100.0% |                  3 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                         | Location                         |
| -----: | -----------------: | ------------------------------ | -------------------------------- |
| 100.0% |                  3 | `ZSTD_deriveBlockSplitsHelper` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|     % | Wall clock samples | Caller                                  | Location                         |
| ----: | -----------------: | --------------------------------------- | -------------------------------- |
| 66.7% |                  2 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c` |
| 33.3% |                  1 | `ZSTD_buildBlockEntropyStats`           | `./lib/compress/zstd_compress.c` |

##### `ZSTD_deriveBlockSplitsHelper` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                           | Location                         |
| -----: | -----------------: | -------------------------------- | -------------------------------- |
| 100.0% |                  3 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                              | Location                         |
| -----: | -----------------: | ----------------------------------- | -------------------------------- |
| 100.0% |                  3 | `ZSTD_compressSeqStore_singleBlock` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_insertBt1` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Caller                          | Location                    |
| -----: | -----------------: | ------------------------------- | --------------------------- |
| 100.0% |                  3 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `POOL_thread` (`./lib/common/pool.c`)

|     % | Wall clock samples | Callee                  | Location                                  |
| ----: | -----------------: | ----------------------- | ----------------------------------------- |
| 66.7% |              4,552 | `_pthread_cond_wait`    | `/usr/lib/system/libsystem_pthread.dylib` |
| 33.3% |              2,276 | `ZSTDMT_compressionJob` | `./lib/compress/zstdmt_compress.c`        |

##### `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`)

|      % | Wall clock samples | Callee            | Location                                 |
| -----: | -----------------: | ----------------- | ---------------------------------------- |
| 100.0% |              6,828 | `__psynch_cvwait` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`)

|      % | Wall clock samples | Callee        | Location              |
| -----: | -----------------: | ------------- | --------------------- |
| 100.0% |              6,828 | `POOL_thread` | `./lib/common/pool.c` |

##### `thread_start` (`/usr/lib/system/libsystem_pthread.dylib`)

|      % | Wall clock samples | Callee           | Location                                  |
| -----: | -----------------: | ---------------- | ----------------------------------------- |
| 100.0% |              6,828 | `_pthread_start` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `FIO_compressFilename` (`./programs/fileio.c`)

|      % | Wall clock samples | Callee                         | Location              |
| -----: | -----------------: | ------------------------------ | --------------------- |
| 100.0% |              2,276 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % | Wall clock samples | Callee                 | Location                         |
| -----: | -----------------: | ---------------------- | -------------------------------- |
| 100.0% |              2,276 | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTDMT_compressStream_generic` (`./lib/compress/zstdmt_compress.c`)

|      % | Wall clock samples | Callee               | Location                                  |
| -----: | -----------------: | -------------------- | ----------------------------------------- |
| 100.0% |              2,276 | `_pthread_cond_wait` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

|      % | Wall clock samples | Callee                           | Location                         |
| -----: | -----------------: | -------------------------------- | -------------------------------- |
| 100.0% |              2,276 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`)

|     % | Wall clock samples | Callee                              | Location                         |
| ----: | -----------------: | ----------------------------------- | -------------------------------- |
| 99.6% |              2,267 | `ZSTD_buildSeqStore`                | `./lib/compress/zstd_compress.c` |
|  0.2% |                  4 | `ZSTD_compressSeqStore_singleBlock` | `./lib/compress/zstd_compress.c` |
|  0.1% |                  3 | `ZSTD_deriveBlockSplitsHelper`      | `./lib/compress/zstd_compress.c` |
|  0.1% |                  2 | `ZSTD_splitBlock`                   | `./lib/compress/zstd_preSplit.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Callee                          | Location                           |
| -----: | -----------------: | ------------------------------- | ---------------------------------- |
| 100.0% |              2,276 | `ZSTDMT_compressStream_generic` | `./lib/compress/zstdmt_compress.c` |

##### `main` (`./programs/zstdcli.c`)

|      % | Wall clock samples | Callee                 | Location              |
| -----: | -----------------: | ---------------------- | --------------------- |
| 100.0% |              2,276 | `FIO_compressFilename` | `./programs/fileio.c` |

##### `start` (`/usr/lib/dyld`)

|      % | Wall clock samples | Callee | Location               |
| -----: | -----------------: | ------ | ---------------------- |
| 100.0% |              2,276 | `main` | `./programs/zstdcli.c` |

##### `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Callee                        | Location                    |
| -----: | -----------------: | ----------------------------- | --------------------------- |
| 100.0% |              2,267 | `ZSTD_compressBlock_btultra2` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_compressBlock_btultra2` (`./lib/compress/zstd_opt.c`)

|     % | Wall clock samples | Callee                          | Location                    |
| ----: | -----------------: | ------------------------------- | --------------------------- |
| 99.9% |              2,265 | `ZSTD_compressBlock_opt2`       | `./lib/compress/zstd_opt.c` |
|  0.1% |                  2 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_compressBlock_opt2` (`./lib/compress/zstd_opt.c`)

|     % | Wall clock samples | Callee                              | Location                    |
| ----: | -----------------: | ----------------------------------- | --------------------------- |
| 85.7% |              1,940 | `ZSTD_btGetAllMatches_noDict_3`     | `./lib/compress/zstd_opt.c` |
| <0.1% |                  1 | `ZSTD_optLdm_processMatchCandidate` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`)

|    % | Wall clock samples | Callee                          | Location                    |
| ---: | -----------------: | ------------------------------- | --------------------------- |
| 0.2% |                  3 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c` |
| 0.2% |                  3 | `ZSTD_insertBt1`                | `./lib/compress/zstd_opt.c` |

##### `ZSTD_compressSeqStore_singleBlock` (`./lib/compress/zstd_compress.c`)

|     % | Wall clock samples | Callee                                  | Location                                   |
| ----: | -----------------: | --------------------------------------- | ------------------------------------------ |
| 75.0% |                  3 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c`           |
| 25.0% |                  1 | `ZSTD_encodeSequences`                  | `./lib/compress/zstd_compress_sequences.c` |

##### `HUF_optimalTableLog` (`./lib/compress/huf_compress.c`)

|     % | Wall clock samples | Callee                 | Location                        |
| ----: | -----------------: | ---------------------- | ------------------------------- |
| 66.7% |                  2 | `HUF_buildCTable_wksp` | `./lib/compress/huf_compress.c` |
| 33.3% |                  1 | `HUF_writeCTable_wksp` | `./lib/compress/huf_compress.c` |

##### `ZSTD_buildBlockEntropyStats` (`./lib/compress/zstd_compress.c`)

|     % | Wall clock samples | Callee                          | Location                         |
| ----: | -----------------: | ------------------------------- | -------------------------------- |
| 66.7% |                  2 | `HUF_optimalTableLog`           | `./lib/compress/huf_compress.c`  |
| 33.3% |                  1 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Callee                        | Location                         |
| -----: | -----------------: | ----------------------------- | -------------------------------- |
| 100.0% |                  3 | `ZSTD_buildBlockEntropyStats` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|     % | Wall clock samples | Callee                     | Location                |
| ----: | -----------------: | -------------------------- | ----------------------- |
| 66.7% |                  2 | `HIST_count_parallel_wksp` | `./lib/compress/hist.c` |

##### `ZSTD_deriveBlockSplitsHelper` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Callee                                               | Location                         |
| -----: | -----------------: | ---------------------------------------------------- | -------------------------------- |
| 100.0% |                  3 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`)

|     % | Wall clock samples | Callee                          | Location                                  |
| ----: | -----------------: | ------------------------------- | ----------------------------------------- |
| 66.7% |                  2 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c`          |
| 33.3% |                  1 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Wall clock samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 50.0% |              4,552 | `__psynch_cvwait` (`/usr/lib/system/libsystem_kernel.dylib`) ← `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                 |
| 25.0% |              2,276 | `__psynch_cvwait` (`/usr/lib/system/libsystem_kernel.dylib`) ← `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`) ← `ZSTDMT_compressStream_generic` (`./lib/compress/zstdmt_compress.c`) ← `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`) ← `FIO_compressFilename_srcFile` (`./programs/fileio.c`) ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`) ← `start` (`/usr/lib/dyld`)                                                                                                                                      |
| 21.3% |              1,937 | `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                           |
|  3.6% |                324 | `ZSTD_compressBlock_opt2` (`./lib/compress/zstd_opt.c`) ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                             |
| <0.1% |                  3 | `ZSTD_insertBt1` (`./lib/compress/zstd_opt.c`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                      |
| <0.1% |                  2 | `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`) ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                       |
| <0.1% |                  1 | `FSE_normalizeCount` (`./lib/compress/fse_compress.c`) ← `HUF_writeCTable_wksp` (`./lib/compress/huf_compress.c`) ← `HUF_optimalTableLog` ← `ZSTD_buildBlockEntropyStats` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                          |
| <0.1% |                  1 | `HIST_count_parallel_wksp` (`./lib/compress/hist.c`) ← `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                             |
| <0.1% |                  1 | `HIST_count_parallel_wksp` (`./lib/compress/hist.c`) ← `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore_internal` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                     |
| <0.1% |                  1 | `HUF_buildCTable_wksp` (`./lib/compress/huf_compress.c`) ← `HUF_optimalTableLog` ← `HUF_compress_internal` ← `HUF_compress4X_repeat` ← `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`) ← `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start` |
| <0.1% |                  1 | `HUF_buildCTable_wksp` (`./lib/compress/huf_compress.c`) ← `HUF_optimalTableLog` ← `ZSTD_buildBlockEntropyStats` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                   |
| <0.1% |                  1 | `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore_internal` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                            |
| <0.1% |                  1 | `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`) ← `ZSTD_compressSeqStore_singleBlock` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                  |
| <0.1% |                  1 | `ZSTD_optLdm_processMatchCandidate` (`./lib/compress/zstd_opt.c`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                       |
| <0.1% |                  1 | `ZSTD_splitBlock` (`./lib/compress/zstd_preSplit.c`) ← `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                       |
| <0.1% |                  1 | `_platform_memset` (`/usr/lib/system/libsystem_platform.dylib`) ← `ZSTD_recordFingerprint_1` (`./lib/compress/zstd_preSplit.c`) ← `ZSTD_splitBlock` ← `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                        |
