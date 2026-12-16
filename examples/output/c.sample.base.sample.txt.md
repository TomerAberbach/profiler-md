# Wall clock sample profile

Collected 9,024 samples.

| Category |     % | Wall clock samples |
| -------- | ----: | -----------------: |
| Idle     | 75.0% |              6,765 |
| Ours     | 25.0% |              2,256 |
| Native   | <0.1% |                  3 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 6,768 samples (75.0%) thread_start at /usr/lib/system/libsystem_pthread.dylib
│   └── 6,768 samples (75.0%) _pthread_start
│       └── 6,768 samples (75.0%) POOL_thread at ./lib/common/pool.c
│           ├── 4,511 samples (50.0%) _pthread_cond_wait at /usr/lib/system/libsystem_pthread.dylib
│           │   └── 4,510 samples (50.0%, self 75.0% globally) __psynch_cvwait at /usr/lib/system/libsystem_kernel.dylib
│           └── 2,256 samples (25.0%) ZSTDMT_compressionJob at ./lib/compress/zstdmt_compress.c
│               └── 2,256 samples (25.0%) ZSTD_compressContinue_internal at ./lib/compress/zstd_compress.c
│                   ├── 2,242 samples (24.8%) ZSTD_buildSeqStore
│                   │   └── 2,242 samples (24.8%) ZSTD_compressBlock_btultra2 at ./lib/compress/zstd_opt.c
│                   │       └── 2,239 samples (24.8%, self 4.1%) ZSTD_compressBlock_opt2
│                   │           └── 1,872 samples (20.7%, self 20.6%) ZSTD_btGetAllMatches_noDict_3
│                   │               └── … 11 samples (0.1%) ZSTD_insertBt1 at ./lib/compress/zstd_opt.c
│                   └── 6 samples (0.1%) ZSTD_deriveBlockSplitsHelper
│                       └── 6 samples (0.1%) ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize
└── 2,256 samples (25.0%) start at /usr/lib/dyld
    └── 2,256 samples (25.0%) main at ./programs/zstdcli.c
        └── 2,256 samples (25.0%) FIO_compressFilename at ./programs/fileio.c
            └── 2,256 samples (25.0%) FIO_compressFilename_srcFile
                └── 2,256 samples (25.0%) ZSTD_compressStream2 at ./lib/compress/zstd_compress.c
                    └── 2,256 samples (25.0%) ZSTDMT_compressStream_generic at ./lib/compress/zstdmt_compress.c
                        └── 2,256 samples (25.0%) _pthread_cond_wait at /usr/lib/system/libsystem_pthread.dylib
                            └── 2,255 samples (25.0%) __psynch_cvwait at /usr/lib/system/libsystem_kernel.dylib
```

## Hottest functions

### Self wall clock samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Wall clock samples | Function                                             | Location                                   |
| ----: | -----------------: | ---------------------------------------------------- | ------------------------------------------ |
| 75.0% |              6,765 | `__psynch_cvwait`                                    | `/usr/lib/system/libsystem_kernel.dylib`   |
| 20.6% |              1,863 | `ZSTD_btGetAllMatches_noDict_3`                      | `./lib/compress/zstd_opt.c`                |
|  4.1% |                367 | `ZSTD_compressBlock_opt2`                            | `./lib/compress/zstd_opt.c`                |
|  0.1% |                 11 | `ZSTD_insertBt1`                                     | `./lib/compress/zstd_opt.c`                |
|  0.1% |                  5 | `ZSTD_encodeSequences`                               | `./lib/compress/zstd_compress_sequences.c` |
| <0.1% |                  4 | `ZSTD_buildSequencesStatistics`                      | `./lib/compress/zstd_compress.c`           |
| <0.1% |                  2 | `_pthread_cond_wait`                                 | `/usr/lib/system/libsystem_pthread.dylib`  |
| <0.1% |                  2 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c`           |
| <0.1% |                  1 | `_platform_memmove`                                  | `/usr/lib/system/libsystem_platform.dylib` |
| <0.1% |                  1 | `ZSTD_optLdm_processMatchCandidate`                  | `./lib/compress/zstd_opt.c`                |
| <0.1% |                  1 | `FSE_writeNCount_generic`                            | `./lib/compress/fse_compress.c`            |
| <0.1% |                  1 | `HUF_buildCTable_wksp`                               | `./lib/compress/huf_compress.c`            |
| <0.1% |                  1 | `HIST_count_wksp`                                    | `./lib/compress/hist.c`                    |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Idle

|     % | Wall clock samples | Function          | Location                                 |
| ----: | -----------------: | ----------------- | ---------------------------------------- |
| 75.0% |              6,765 | `__psynch_cvwait` | `/usr/lib/system/libsystem_kernel.dylib` |

##### Ours

|     % | Wall clock samples | Function                                             | Location                                   |
| ----: | -----------------: | ---------------------------------------------------- | ------------------------------------------ |
| 20.6% |              1,863 | `ZSTD_btGetAllMatches_noDict_3`                      | `./lib/compress/zstd_opt.c`                |
|  4.1% |                367 | `ZSTD_compressBlock_opt2`                            | `./lib/compress/zstd_opt.c`                |
|  0.1% |                 11 | `ZSTD_insertBt1`                                     | `./lib/compress/zstd_opt.c`                |
|  0.1% |                  5 | `ZSTD_encodeSequences`                               | `./lib/compress/zstd_compress_sequences.c` |
| <0.1% |                  4 | `ZSTD_buildSequencesStatistics`                      | `./lib/compress/zstd_compress.c`           |
| <0.1% |                  2 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c`           |
| <0.1% |                  1 | `ZSTD_optLdm_processMatchCandidate`                  | `./lib/compress/zstd_opt.c`                |
| <0.1% |                  1 | `FSE_writeNCount_generic`                            | `./lib/compress/fse_compress.c`            |
| <0.1% |                  1 | `HUF_buildCTable_wksp`                               | `./lib/compress/huf_compress.c`            |
| <0.1% |                  1 | `HIST_count_wksp`                                    | `./lib/compress/hist.c`                    |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Location                        |
| -----: | -----------------: | ------------------------------- |
| 100.0% |              1,863 | `./lib/compress/zstd_opt.c:876` |

##### `ZSTD_compressBlock_opt2` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Location                         |
| -----: | -----------------: | -------------------------------- |
| 100.0% |                367 | `./lib/compress/zstd_opt.c:1455` |

##### `ZSTD_insertBt1` (`./lib/compress/zstd_opt.c`)

|     % | Wall clock samples | Location                        |
| ----: | -----------------: | ------------------------------- |
| 54.5% |                  6 | `./lib/compress/zstd_opt.c:552` |
| 27.3% |                  3 | `./lib/compress/zstd_opt.c:518` |
|  9.1% |                  1 | `./lib/compress/zstd_opt.c:538` |
|  9.1% |                  1 | `./lib/compress/zstd_opt.c:545` |

##### `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`)

|      % | Wall clock samples | Location                                       |
| -----: | -----------------: | ---------------------------------------------- |
| 100.0% |                  5 | `./lib/compress/zstd_compress_sequences.c:437` |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Location                              |
| -----: | -----------------: | ------------------------------------- |
| 100.0% |                  4 | `./lib/compress/zstd_compress.c:2771` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Location                              |
| -----: | -----------------: | ------------------------------------- |
| 100.0% |                  2 | `./lib/compress/zstd_compress.c:3894` |

##### `ZSTD_optLdm_processMatchCandidate` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Location                         |
| -----: | -----------------: | -------------------------------- |
| 100.0% |                  1 | `./lib/compress/zstd_opt.c:1044` |

##### `HUF_buildCTable_wksp` (`./lib/compress/huf_compress.c`)

|      % | Wall clock samples | Location                            |
| -----: | -----------------: | ----------------------------------- |
| 100.0% |                  1 | `./lib/compress/huf_compress.c:782` |

##### `HIST_count_wksp` (`./lib/compress/hist.c`)

|      % | Wall clock samples | Location                    |
| -----: | -----------------: | --------------------------- |
| 100.0% |                  1 | `./lib/compress/hist.c:163` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_cvwait` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller               | Location                                  |
| -----: | -----------------: | -------------------- | ----------------------------------------- |
| 100.0% |              6,765 | `_pthread_cond_wait` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`)

|     % | Wall clock samples | Caller                        | Location                    |
| ----: | -----------------: | ----------------------------- | --------------------------- |
| 99.9% |              1,861 | `ZSTD_compressBlock_opt2`     | `./lib/compress/zstd_opt.c` |
|  0.1% |                  2 | `ZSTD_compressBlock_btultra2` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_compressBlock_opt2` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Caller                        | Location                    |
| -----: | -----------------: | ----------------------------- | --------------------------- |
| 100.0% |                367 | `ZSTD_compressBlock_btultra2` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_insertBt1` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Caller                          | Location                    |
| -----: | -----------------: | ------------------------------- | --------------------------- |
| 100.0% |                 11 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`)

|     % | Wall clock samples | Caller                              | Location                         |
| ----: | -----------------: | ----------------------------------- | -------------------------------- |
| 80.0% |                  4 | `ZSTD_compressSeqStore_singleBlock` | `./lib/compress/zstd_compress.c` |
| 20.0% |                  1 | `0x3`                               | `<unknown>`                      |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|     % | Wall clock samples | Caller                         | Location                         |
| ----: | -----------------: | ------------------------------ | -------------------------------- |
| 75.0% |                  3 | `ZSTD_entropyCompressSeqStore` | `./lib/compress/zstd_compress.c` |
| 25.0% |                  1 | `ZSTD_buildBlockEntropyStats`  | `./lib/compress/zstd_compress.c` |

##### `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`)

|     % | Wall clock samples | Caller                          | Location                           |
| ----: | -----------------: | ------------------------------- | ---------------------------------- |
| 50.0% |                  1 | `ZSTDMT_compressStream_generic` | `./lib/compress/zstdmt_compress.c` |
| 50.0% |                  1 | `POOL_thread`                   | `./lib/common/pool.c`              |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                                               | Location                         |
| -----: | -----------------: | ---------------------------------------------------- | -------------------------------- |
| 100.0% |                  2 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c` |

##### `_platform_memmove` (`/usr/lib/system/libsystem_platform.dylib`)

|      % | Wall clock samples | Caller       | Location                            |
| -----: | -----------------: | ------------ | ----------------------------------- |
| 100.0% |                  1 | `__sfvwrite` | `/usr/lib/system/libsystem_c.dylib` |

##### `ZSTD_optLdm_processMatchCandidate` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Caller                        | Location                    |
| -----: | -----------------: | ----------------------------- | --------------------------- |
| 100.0% |                  1 | `ZSTD_compressBlock_btultra2` | `./lib/compress/zstd_opt.c` |

##### `FSE_writeNCount_generic` (`./lib/compress/fse_compress.c`)

|      % | Wall clock samples | Caller                    | Location                                   |
| -----: | -----------------: | ------------------------- | ------------------------------------------ |
| 100.0% |                  1 | `ZSTD_selectEncodingType` | `./lib/compress/zstd_compress_sequences.c` |

##### `HUF_buildCTable_wksp` (`./lib/compress/huf_compress.c`)

|      % | Wall clock samples | Caller                | Location                        |
| -----: | -----------------: | --------------------- | ------------------------------- |
| 100.0% |                  1 | `HUF_optimalTableLog` | `./lib/compress/huf_compress.c` |

##### `HIST_count_wksp` (`./lib/compress/hist.c`)

|      % | Wall clock samples | Caller                        | Location                         |
| -----: | -----------------: | ----------------------------- | -------------------------------- |
| 100.0% |                  1 | `ZSTD_buildBlockEntropyStats` | `./lib/compress/zstd_compress.c` |

### Total wall clock samples

Functions with the most samples collected within the function and its callees.

|     % | Wall clock samples | Function                                             | Location                                  |
| ----: | -----------------: | ---------------------------------------------------- | ----------------------------------------- |
| 75.0% |              6,768 | `POOL_thread`                                        | `./lib/common/pool.c`                     |
| 75.0% |              6,768 | `_pthread_start`                                     | `/usr/lib/system/libsystem_pthread.dylib` |
| 75.0% |              6,768 | `thread_start`                                       | `/usr/lib/system/libsystem_pthread.dylib` |
| 75.0% |              6,767 | `_pthread_cond_wait`                                 | `/usr/lib/system/libsystem_pthread.dylib` |
| 75.0% |              6,765 | `__psynch_cvwait`                                    | `/usr/lib/system/libsystem_kernel.dylib`  |
| 25.0% |              2,256 | `ZSTDMT_compressStream_generic`                      | `./lib/compress/zstdmt_compress.c`        |
| 25.0% |              2,256 | `ZSTD_compressStream2`                               | `./lib/compress/zstd_compress.c`          |
| 25.0% |              2,256 | `FIO_compressFilename_srcFile`                       | `./programs/fileio.c`                     |
| 25.0% |              2,256 | `FIO_compressFilename`                               | `./programs/fileio.c`                     |
| 25.0% |              2,256 | `main`                                               | `./programs/zstdcli.c`                    |
| 25.0% |              2,256 | `start`                                              | `/usr/lib/dyld`                           |
| 25.0% |              2,256 | `ZSTD_compressContinue_internal`                     | `./lib/compress/zstd_compress.c`          |
| 25.0% |              2,256 | `ZSTDMT_compressionJob`                              | `./lib/compress/zstdmt_compress.c`        |
| 24.8% |              2,242 | `ZSTD_compressBlock_btultra2`                        | `./lib/compress/zstd_opt.c`               |
| 24.8% |              2,242 | `ZSTD_buildSeqStore`                                 | `./lib/compress/zstd_compress.c`          |
| 24.8% |              2,239 | `ZSTD_compressBlock_opt2`                            | `./lib/compress/zstd_opt.c`               |
| 20.8% |              1,874 | `ZSTD_btGetAllMatches_noDict_3`                      | `./lib/compress/zstd_opt.c`               |
|  0.1% |                 11 | `ZSTD_insertBt1`                                     | `./lib/compress/zstd_opt.c`               |
|  0.1% |                  8 | `ZSTD_compressSeqStore_singleBlock`                  | `./lib/compress/zstd_compress.c`          |
|  0.1% |                  6 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c`          |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Idle

|     % | Wall clock samples | Function          | Location                                 |
| ----: | -----------------: | ----------------- | ---------------------------------------- |
| 75.0% |              6,765 | `__psynch_cvwait` | `/usr/lib/system/libsystem_kernel.dylib` |

##### Ours

|     % | Wall clock samples | Function                                             | Location                                   |
| ----: | -----------------: | ---------------------------------------------------- | ------------------------------------------ |
| 75.0% |              6,768 | `POOL_thread`                                        | `./lib/common/pool.c`                      |
| 25.0% |              2,256 | `ZSTDMT_compressStream_generic`                      | `./lib/compress/zstdmt_compress.c`         |
| 25.0% |              2,256 | `ZSTD_compressStream2`                               | `./lib/compress/zstd_compress.c`           |
| 25.0% |              2,256 | `FIO_compressFilename_srcFile`                       | `./programs/fileio.c`                      |
| 25.0% |              2,256 | `FIO_compressFilename`                               | `./programs/fileio.c`                      |
| 25.0% |              2,256 | `main`                                               | `./programs/zstdcli.c`                     |
| 25.0% |              2,256 | `ZSTD_compressContinue_internal`                     | `./lib/compress/zstd_compress.c`           |
| 25.0% |              2,256 | `ZSTDMT_compressionJob`                              | `./lib/compress/zstdmt_compress.c`         |
| 24.8% |              2,242 | `ZSTD_compressBlock_btultra2`                        | `./lib/compress/zstd_opt.c`                |
| 24.8% |              2,242 | `ZSTD_buildSeqStore`                                 | `./lib/compress/zstd_compress.c`           |
| 24.8% |              2,239 | `ZSTD_compressBlock_opt2`                            | `./lib/compress/zstd_opt.c`                |
| 20.8% |              1,874 | `ZSTD_btGetAllMatches_noDict_3`                      | `./lib/compress/zstd_opt.c`                |
|  0.1% |                 11 | `ZSTD_insertBt1`                                     | `./lib/compress/zstd_opt.c`                |
|  0.1% |                  8 | `ZSTD_compressSeqStore_singleBlock`                  | `./lib/compress/zstd_compress.c`           |
|  0.1% |                  6 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c`           |
|  0.1% |                  6 | `ZSTD_deriveBlockSplitsHelper`                       | `./lib/compress/zstd_compress.c`           |
|  0.1% |                  5 | `ZSTD_encodeSequences`                               | `./lib/compress/zstd_compress_sequences.c` |
|  0.1% |                  5 | `ZSTD_buildSequencesStatistics`                      | `./lib/compress/zstd_compress.c`           |
| <0.1% |                  4 | `ZSTD_buildBlockEntropyStats`                        | `./lib/compress/zstd_compress.c`           |
| <0.1% |                  3 | `ZSTD_entropyCompressSeqStore`                       | `./lib/compress/zstd_compress.c`           |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `POOL_thread` (`./lib/common/pool.c`)

|      % | Wall clock samples | Caller           | Location                                  |
| -----: | -----------------: | ---------------- | ----------------------------------------- |
| 100.0% |              6,768 | `_pthread_start` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`)

|      % | Wall clock samples | Caller         | Location                                  |
| -----: | -----------------: | -------------- | ----------------------------------------- |
| 100.0% |              6,768 | `thread_start` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`)

|     % | Wall clock samples | Caller                          | Location                           |
| ----: | -----------------: | ------------------------------- | ---------------------------------- |
| 66.7% |              4,511 | `POOL_thread`                   | `./lib/common/pool.c`              |
| 33.3% |              2,256 | `ZSTDMT_compressStream_generic` | `./lib/compress/zstdmt_compress.c` |

##### `__psynch_cvwait` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller               | Location                                  |
| -----: | -----------------: | -------------------- | ----------------------------------------- |
| 100.0% |              6,765 | `_pthread_cond_wait` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `ZSTDMT_compressStream_generic` (`./lib/compress/zstdmt_compress.c`)

|      % | Wall clock samples | Caller                 | Location                         |
| -----: | -----------------: | ---------------------- | -------------------------------- |
| 100.0% |              2,256 | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                         | Location              |
| -----: | -----------------: | ------------------------------ | --------------------- |
| 100.0% |              2,256 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % | Wall clock samples | Caller                 | Location              |
| -----: | -----------------: | ---------------------- | --------------------- |
| 100.0% |              2,256 | `FIO_compressFilename` | `./programs/fileio.c` |

##### `FIO_compressFilename` (`./programs/fileio.c`)

|      % | Wall clock samples | Caller | Location               |
| -----: | -----------------: | ------ | ---------------------- |
| 100.0% |              2,256 | `main` | `./programs/zstdcli.c` |

##### `main` (`./programs/zstdcli.c`)

|      % | Wall clock samples | Caller  | Location        |
| -----: | -----------------: | ------- | --------------- |
| 100.0% |              2,256 | `start` | `/usr/lib/dyld` |

##### `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                  | Location                           |
| -----: | -----------------: | ----------------------- | ---------------------------------- |
| 100.0% |              2,256 | `ZSTDMT_compressionJob` | `./lib/compress/zstdmt_compress.c` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

|      % | Wall clock samples | Caller        | Location              |
| -----: | -----------------: | ------------- | --------------------- |
| 100.0% |              2,256 | `POOL_thread` | `./lib/common/pool.c` |

##### `ZSTD_compressBlock_btultra2` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Caller               | Location                         |
| -----: | -----------------: | -------------------- | -------------------------------- |
| 100.0% |              2,242 | `ZSTD_buildSeqStore` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                           | Location                         |
| -----: | -----------------: | -------------------------------- | -------------------------------- |
| 100.0% |              2,242 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressBlock_opt2` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Caller                        | Location                    |
| -----: | -----------------: | ----------------------------- | --------------------------- |
| 100.0% |              2,239 | `ZSTD_compressBlock_btultra2` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`)

|     % | Wall clock samples | Caller                          | Location                    |
| ----: | -----------------: | ------------------------------- | --------------------------- |
| 99.9% |              1,872 | `ZSTD_compressBlock_opt2`       | `./lib/compress/zstd_opt.c` |
|  0.6% |                 11 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c` |
|  0.1% |                  2 | `ZSTD_compressBlock_btultra2`   | `./lib/compress/zstd_opt.c` |

##### `ZSTD_insertBt1` (`./lib/compress/zstd_opt.c`)

|      % | Wall clock samples | Caller                          | Location                    |
| -----: | -----------------: | ------------------------------- | --------------------------- |
| 100.0% |                 11 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_compressSeqStore_singleBlock` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                           | Location                         |
| -----: | -----------------: | -------------------------------- | -------------------------------- |
| 100.0% |                  8 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                                               | Location                         |
| -----: | -----------------: | ---------------------------------------------------- | -------------------------------- |
| 100.0% |                  6 | `ZSTD_deriveBlockSplitsHelper`                       | `./lib/compress/zstd_compress.c` |
|  33.3% |                  2 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_deriveBlockSplitsHelper` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                           | Location                         |
| -----: | -----------------: | -------------------------------- | -------------------------------- |
| 100.0% |                  6 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`)

|     % | Wall clock samples | Caller                              | Location                         |
| ----: | -----------------: | ----------------------------------- | -------------------------------- |
| 80.0% |                  4 | `ZSTD_compressSeqStore_singleBlock` | `./lib/compress/zstd_compress.c` |
| 20.0% |                  1 | `0x3`                               | `<unknown>`                      |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|     % | Wall clock samples | Caller                         | Location                         |
| ----: | -----------------: | ------------------------------ | -------------------------------- |
| 60.0% |                  3 | `ZSTD_entropyCompressSeqStore` | `./lib/compress/zstd_compress.c` |
| 40.0% |                  2 | `ZSTD_buildBlockEntropyStats`  | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildBlockEntropyStats` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                                               | Location                         |
| -----: | -----------------: | ---------------------------------------------------- | -------------------------------- |
| 100.0% |                  4 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_entropyCompressSeqStore` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Caller                              | Location                         |
| -----: | -----------------: | ----------------------------------- | -------------------------------- |
| 100.0% |                  3 | `ZSTD_compressSeqStore_singleBlock` | `./lib/compress/zstd_compress.c` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `POOL_thread` (`./lib/common/pool.c`)

|     % | Wall clock samples | Callee                          | Location                                  |
| ----: | -----------------: | ------------------------------- | ----------------------------------------- |
| 66.7% |              4,511 | `_pthread_cond_wait`            | `/usr/lib/system/libsystem_pthread.dylib` |
| 33.3% |              2,256 | `ZSTDMT_compressionJob`         | `./lib/compress/zstdmt_compress.c`        |
| <0.1% |                  1 | `AIO_WritePool_executeWriteJob` | `./programs/fileio_asyncio.c`             |

##### `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`)

|      % | Wall clock samples | Callee        | Location              |
| -----: | -----------------: | ------------- | --------------------- |
| 100.0% |              6,768 | `POOL_thread` | `./lib/common/pool.c` |

##### `thread_start` (`/usr/lib/system/libsystem_pthread.dylib`)

|      % | Wall clock samples | Callee           | Location                                  |
| -----: | -----------------: | ---------------- | ----------------------------------------- |
| 100.0% |              6,768 | `_pthread_start` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`)

|      % | Wall clock samples | Callee            | Location                                 |
| -----: | -----------------: | ----------------- | ---------------------------------------- |
| 100.0% |              6,765 | `__psynch_cvwait` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `ZSTDMT_compressStream_generic` (`./lib/compress/zstdmt_compress.c`)

|      % | Wall clock samples | Callee               | Location                                  |
| -----: | -----------------: | -------------------- | ----------------------------------------- |
| 100.0% |              2,256 | `_pthread_cond_wait` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Callee                          | Location                           |
| -----: | -----------------: | ------------------------------- | ---------------------------------- |
| 100.0% |              2,256 | `ZSTDMT_compressStream_generic` | `./lib/compress/zstdmt_compress.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % | Wall clock samples | Callee                 | Location                         |
| -----: | -----------------: | ---------------------- | -------------------------------- |
| 100.0% |              2,256 | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `FIO_compressFilename` (`./programs/fileio.c`)

|      % | Wall clock samples | Callee                         | Location              |
| -----: | -----------------: | ------------------------------ | --------------------- |
| 100.0% |              2,256 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `main` (`./programs/zstdcli.c`)

|      % | Wall clock samples | Callee                 | Location              |
| -----: | -----------------: | ---------------------- | --------------------- |
| 100.0% |              2,256 | `FIO_compressFilename` | `./programs/fileio.c` |

##### `start` (`/usr/lib/dyld`)

|      % | Wall clock samples | Callee | Location               |
| -----: | -----------------: | ------ | ---------------------- |
| 100.0% |              2,256 | `main` | `./programs/zstdcli.c` |

##### `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`)

|     % | Wall clock samples | Callee                              | Location                         |
| ----: | -----------------: | ----------------------------------- | -------------------------------- |
| 99.4% |              2,242 | `ZSTD_buildSeqStore`                | `./lib/compress/zstd_compress.c` |
|  0.4% |                  8 | `ZSTD_compressSeqStore_singleBlock` | `./lib/compress/zstd_compress.c` |
|  0.3% |                  6 | `ZSTD_deriveBlockSplitsHelper`      | `./lib/compress/zstd_compress.c` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

|      % | Wall clock samples | Callee                           | Location                         |
| -----: | -----------------: | -------------------------------- | -------------------------------- |
| 100.0% |              2,256 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressBlock_btultra2` (`./lib/compress/zstd_opt.c`)

|     % | Wall clock samples | Callee                              | Location                    |
| ----: | -----------------: | ----------------------------------- | --------------------------- |
| 99.9% |              2,239 | `ZSTD_compressBlock_opt2`           | `./lib/compress/zstd_opt.c` |
|  0.1% |                  2 | `ZSTD_btGetAllMatches_noDict_3`     | `./lib/compress/zstd_opt.c` |
| <0.1% |                  1 | `ZSTD_optLdm_processMatchCandidate` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Callee                        | Location                    |
| -----: | -----------------: | ----------------------------- | --------------------------- |
| 100.0% |              2,242 | `ZSTD_compressBlock_btultra2` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_compressBlock_opt2` (`./lib/compress/zstd_opt.c`)

|     % | Wall clock samples | Callee                          | Location                    |
| ----: | -----------------: | ------------------------------- | --------------------------- |
| 83.6% |              1,872 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`)

|    % | Wall clock samples | Callee                          | Location                    |
| ---: | -----------------: | ------------------------------- | --------------------------- |
| 0.6% |                 11 | `ZSTD_insertBt1`                | `./lib/compress/zstd_opt.c` |
| 0.6% |                 11 | `ZSTD_btGetAllMatches_noDict_3` | `./lib/compress/zstd_opt.c` |

##### `ZSTD_compressSeqStore_singleBlock` (`./lib/compress/zstd_compress.c`)

|     % | Wall clock samples | Callee                         | Location                                   |
| ----: | -----------------: | ------------------------------ | ------------------------------------------ |
| 50.0% |                  4 | `ZSTD_encodeSequences`         | `./lib/compress/zstd_compress_sequences.c` |
| 37.5% |                  3 | `ZSTD_entropyCompressSeqStore` | `./lib/compress/zstd_compress.c`           |
| 12.5% |                  1 | `0x3`                          | `<unknown>`                                |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./lib/compress/zstd_compress.c`)

|     % | Wall clock samples | Callee                                               | Location                         |
| ----: | -----------------: | ---------------------------------------------------- | -------------------------------- |
| 66.7% |                  4 | `ZSTD_buildBlockEntropyStats`                        | `./lib/compress/zstd_compress.c` |
| 33.3% |                  2 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_deriveBlockSplitsHelper` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Callee                                               | Location                         |
| -----: | -----------------: | ---------------------------------------------------- | -------------------------------- |
| 100.0% |                  6 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)

|     % | Wall clock samples | Callee                    | Location                                   |
| ----: | -----------------: | ------------------------- | ------------------------------------------ |
| 20.0% |                  1 | `ZSTD_selectEncodingType` | `./lib/compress/zstd_compress_sequences.c` |

##### `ZSTD_buildBlockEntropyStats` (`./lib/compress/zstd_compress.c`)

|     % | Wall clock samples | Callee                          | Location                         |
| ----: | -----------------: | ------------------------------- | -------------------------------- |
| 50.0% |                  2 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |
| 25.0% |                  1 | `HUF_optimalTableLog`           | `./lib/compress/huf_compress.c`  |
| 25.0% |                  1 | `HIST_count_wksp`               | `./lib/compress/hist.c`          |

##### `ZSTD_entropyCompressSeqStore` (`./lib/compress/zstd_compress.c`)

|      % | Wall clock samples | Callee                          | Location                         |
| -----: | -----------------: | ------------------------------- | -------------------------------- |
| 100.0% |                  3 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Wall clock samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----: | -----------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 50.0% |              4,510 | `__psynch_cvwait` (`/usr/lib/system/libsystem_kernel.dylib`) ← `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                     |
| 25.0% |              2,255 | `__psynch_cvwait` (`/usr/lib/system/libsystem_kernel.dylib`) ← `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`) ← `ZSTDMT_compressStream_generic` (`./lib/compress/zstdmt_compress.c`) ← `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`) ← `FIO_compressFilename_srcFile` (`./programs/fileio.c`) ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`) ← `start` (`/usr/lib/dyld`)                                                                                                                                          |
| 20.6% |              1,861 | `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                               |
|  4.1% |                367 | `ZSTD_compressBlock_opt2` (`./lib/compress/zstd_opt.c`) ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                 |
|  0.1% |                 11 | `ZSTD_insertBt1` (`./lib/compress/zstd_opt.c`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                          |
| <0.1% |                  4 | `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`) ← `ZSTD_compressSeqStore_singleBlock` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                      |
| <0.1% |                  3 | `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                         |
| <0.1% |                  2 | `ZSTD_btGetAllMatches_noDict_3` (`./lib/compress/zstd_opt.c`) ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                           |
| <0.1% |                  2 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                   |
| <0.1% |                  1 | `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`) ← `ZSTDMT_compressStream_generic` (`./lib/compress/zstdmt_compress.c`) ← `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`) ← `FIO_compressFilename_srcFile` (`./programs/fileio.c`) ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`) ← `start` (`/usr/lib/dyld`)                                                                                                                                                                                                         |
| <0.1% |                  1 | `_pthread_cond_wait` (`/usr/lib/system/libsystem_pthread.dylib`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                    |
| <0.1% |                  1 | `_platform_memmove` (`/usr/lib/system/libsystem_platform.dylib`) ← `__sfvwrite` (`/usr/lib/system/libsystem_c.dylib`) ← `fwrite` ← `AIO_WritePool_executeWriteJob` (`./programs/fileio_asyncio.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                  |
| <0.1% |                  1 | `ZSTD_optLdm_processMatchCandidate` (`./lib/compress/zstd_opt.c`) ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                       |
| <0.1% |                  1 | `ZSTD_encodeSequences` (`./lib/compress/zstd_compress_sequences.c`) ← `0x3` ← `ZSTD_compressSeqStore_singleBlock` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                              |
| <0.1% |                  1 | `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                        |
| <0.1% |                  1 | `FSE_writeNCount_generic` (`./lib/compress/fse_compress.c`) ← `ZSTD_selectEncodingType` (`./lib/compress/zstd_compress_sequences.c`) ← `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start` |
| <0.1% |                  1 | `HUF_buildCTable_wksp` (`./lib/compress/huf_compress.c`) ← `HUF_optimalTableLog` ← `ZSTD_buildBlockEntropyStats` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                       |
| <0.1% |                  1 | `HIST_count_wksp` (`./lib/compress/hist.c`) ← `ZSTD_buildBlockEntropyStats` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `_pthread_start` (`/usr/lib/system/libsystem_pthread.dylib`) ← `thread_start`                                                                                                                            |
