# Sampling profile

Collected 2,027 samples in a 2.04s recording.

| Category |     % | Samples |
| -------- | ----: | ------: |
| Ours     | 99.8% |   2,023 |
| Kernel   |  0.2% |       4 |

Paths starting with `./` or `../` are relative to `/src/zstd/programs/`.

## Call tree

Call paths to the hottest functions.

```
├── 2,023 samples (99.8%) POOL_thread at ./zstd
│   └── 2,022 samples (99.8%) ZSTDMT_compressionJob
│       ├── 1,668 samples (82.3%) ZSTD_compressContinue_internal
│       │   ├── 1,657 samples (81.7%) ZSTD_buildSeqStore
│       │   │   ├── 1,635 samples (80.7%, self 15.5%, self 18.5% globally) ZSTD_compressBlock_opt2
│       │   │   │   ├── 1,303 samples (64.3%, self 63.9%, self 78.7% globally) ZSTD_btGetAllMatches_noDict_3
│       │   │   │   │   └── 5 samples (0.2%) ZSTD_insertAndFindFirstIndexHash3
│       │   │   │   ├── 14 samples (0.7%) ZSTD_litLengthPrice.isra.0
│       │   │   │   └── 3 samples (0.1%) ZSTD_updateStats
│       │   │   └── 21 samples (1.0%) ZSTD_compressBlock_btultra2
│       │   │       └── 21 samples (1.0%) ZSTD_compressBlock_opt2
│       │   │           └── 11 samples (0.5%) ZSTD_btGetAllMatches_noDict_3
│       │   ├── 6 samples (0.3%) ZSTD_deriveBlockSplitsHelper
│       │   │   └── 6 samples (0.3%) ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize
│       │   │       └── 2 samples (0.1%) ZSTD_estimateBlockSize_symbolType.isra.0
│       │   ├── 3 samples (0.1%) ZSTD_compressSeqStore_singleBlock
│       │   │   └── 3 samples (0.1%) ZSTD_entropyCompressSeqStore
│       │   │       └── 3 samples (0.1%) ZSTD_entropyCompressSeqStore_internal
│       │   │           └── 2 samples (0.1%) ZSTD_buildSequencesStatistics
│       │   │               └── 2 samples (0.1%) HIST_count_parallel_wksp
│       │   └── 2 samples (0.1%) ZSTD_splitBlock
│       │       └── 2 samples (0.1%) ZSTD_recordFingerprint_1
│       ├── 352 samples (17.4%) ZSTD_compressEnd_public
│       │   └── 352 samples (17.4%) ZSTD_compressContinue_internal
│       │       └── 352 samples (17.4%) ZSTD_buildSeqStore
│       │           └── 352 samples (17.4%, self 2.6%) ZSTD_compressBlock_opt2
│       │               └── 297 samples (14.7%, self 14.3%) ZSTD_btGetAllMatches_noDict_3
│       │                   └── 5 samples (0.2%) ZSTD_insertBt1
│       └── 2 samples (0.1%) ZSTD_compressBegin_advanced_internal
│           └── 2 samples (0.1%) ZSTD_compressBegin_internal
│               └── 2 samples (0.1%) ZSTD_resetCCtx_internal
│                   └── 2 samples (0.1%) ZSTD_reset_matchState
└── 4 samples (0.2%) _start at ./zstd
    └── 4 samples (0.2%) __libc_start_main at /usr/lib/aarch64-linux-gnu/libc.so.6
        └── 4 samples (0.2%) main at ./zstd
            └── 4 samples (0.2%) FIO_compressFilename
                └── 3 samples (0.1%) FIO_compressFilename_srcFile
                    └── 2 samples (0.1%) ZSTD_compressStream2
                        └── 2 samples (0.1%) ZSTDMT_compressStream_generic
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                   | Location            |
| ----: | ------: | ------------------------------------------ | ------------------- |
| 78.7% |   1,596 | `ZSTD_btGetAllMatches_noDict_3`            | `./zstd`            |
| 18.5% |     375 | `ZSTD_compressBlock_opt2`                  | `./zstd`            |
|  0.9% |      18 | `ZSTD_litLengthPrice.isra.0`               | `./zstd`            |
|  0.4% |       8 | `ZSTD_insertBt1`                           | `./zstd`            |
|  0.3% |       7 | `ZSTD_insertAndFindFirstIndexHash3`        | `./zstd`            |
|  0.2% |       4 | `HIST_count_parallel_wksp`                 | `./zstd`            |
|  0.1% |       3 | `ZSTD_updateStats`                         | `./zstd`            |
|  0.1% |       2 | `ZSTD_recordFingerprint_1`                 | `./zstd`            |
| <0.1% |       1 | `HIST_count_simple`                        | `./zstd`            |
| <0.1% |       1 | `HUF_buildCTable_wksp`                     | `./zstd`            |
| <0.1% |       1 | `HUF_writeCTable_wksp`                     | `./zstd`            |
| <0.1% |       1 | `ZSTDMT_compressStream_generic`            | `./zstd`            |
| <0.1% |       1 | `ZSTD_encodeSequences`                     | `./zstd`            |
| <0.1% |       1 | `ZSTD_estimateBlockSize_symbolType.isra.0` | `./zstd`            |
| <0.1% |       1 | `ZSTD_reset_matchState`                    | `./zstd`            |
| <0.1% |       1 | `ZSTD_setBasePrices`                       | `./zstd`            |
| <0.1% |       1 | `ZSTD_toFlushNow`                          | `./zstd`            |
| <0.1% |       1 | `__arch_copy_to_user`                      | `[kernel.kallsyms]` |
| <0.1% |       1 | `_raw_spin_unlock_irqrestore`              | `[kernel.kallsyms]` |
| <0.1% |       1 | `count_memcg_events`                       | `[kernel.kallsyms]` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                                   | Location |
| ----: | ------: | ------------------------------------------ | -------- |
| 78.7% |   1,596 | `ZSTD_btGetAllMatches_noDict_3`            | `./zstd` |
| 18.5% |     375 | `ZSTD_compressBlock_opt2`                  | `./zstd` |
|  0.9% |      18 | `ZSTD_litLengthPrice.isra.0`               | `./zstd` |
|  0.4% |       8 | `ZSTD_insertBt1`                           | `./zstd` |
|  0.3% |       7 | `ZSTD_insertAndFindFirstIndexHash3`        | `./zstd` |
|  0.2% |       4 | `HIST_count_parallel_wksp`                 | `./zstd` |
|  0.1% |       3 | `ZSTD_updateStats`                         | `./zstd` |
|  0.1% |       2 | `ZSTD_recordFingerprint_1`                 | `./zstd` |
| <0.1% |       1 | `HIST_count_simple`                        | `./zstd` |
| <0.1% |       1 | `HUF_buildCTable_wksp`                     | `./zstd` |
| <0.1% |       1 | `HUF_writeCTable_wksp`                     | `./zstd` |
| <0.1% |       1 | `ZSTDMT_compressStream_generic`            | `./zstd` |
| <0.1% |       1 | `ZSTD_encodeSequences`                     | `./zstd` |
| <0.1% |       1 | `ZSTD_estimateBlockSize_symbolType.isra.0` | `./zstd` |
| <0.1% |       1 | `ZSTD_reset_matchState`                    | `./zstd` |
| <0.1% |       1 | `ZSTD_setBasePrices`                       | `./zstd` |
| <0.1% |       1 | `ZSTD_toFlushNow`                          | `./zstd` |
| <0.1% |       1 | `memcpy@plt`                               | `./zstd` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |   1,596 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

|     % | Samples | Caller                        | Location |
| ----: | ------: | ----------------------------- | -------- |
| 97.6% |     366 | `ZSTD_buildSeqStore`          | `./zstd` |
|  2.4% |       9 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `ZSTD_litLengthPrice.isra.0` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |      18 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_insertBt1` (`./zstd`)

|      % | Samples | Caller                          | Location |
| -----: | ------: | ------------------------------- | -------- |
| 100.0% |       8 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`)

|      % | Samples | Caller                          | Location |
| -----: | ------: | ------------------------------- | -------- |
| 100.0% |       7 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `HIST_count_parallel_wksp` (`./zstd`)

|     % | Samples | Caller                                     | Location |
| ----: | ------: | ------------------------------------------ | -------- |
| 75.0% |       3 | `ZSTD_buildSequencesStatistics`            | `./zstd` |
| 25.0% |       1 | `ZSTD_estimateBlockSize_symbolType.isra.0` | `./zstd` |

##### `ZSTD_updateStats` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |       3 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_recordFingerprint_1` (`./zstd`)

|      % | Samples | Caller            | Location |
| -----: | ------: | ----------------- | -------- |
| 100.0% |       2 | `ZSTD_splitBlock` | `./zstd` |

##### `HIST_count_simple` (`./zstd`)

|      % | Samples | Caller            | Location |
| -----: | ------: | ----------------- | -------- |
| 100.0% |       1 | `HIST_count_wksp` | `./zstd` |

##### `HUF_buildCTable_wksp` (`./zstd`)

|      % | Samples | Caller                | Location |
| -----: | ------: | --------------------- | -------- |
| 100.0% |       1 | `HUF_optimalTableLog` | `./zstd` |

##### `HUF_writeCTable_wksp` (`./zstd`)

|      % | Samples | Caller                        | Location |
| -----: | ------: | ----------------------------- | -------- |
| 100.0% |       1 | `ZSTD_buildBlockEntropyStats` | `./zstd` |

##### `ZSTDMT_compressStream_generic` (`./zstd`)

|      % | Samples | Caller                 | Location |
| -----: | ------: | ---------------------- | -------- |
| 100.0% |       1 | `ZSTD_compressStream2` | `./zstd` |

##### `ZSTD_encodeSequences` (`./zstd`)

|      % | Samples | Caller                                  | Location |
| -----: | ------: | --------------------------------------- | -------- |
| 100.0% |       1 | `ZSTD_entropyCompressSeqStore_internal` | `./zstd` |

##### `ZSTD_estimateBlockSize_symbolType.isra.0` (`./zstd`)

|      % | Samples | Caller                                               | Location |
| -----: | ------: | ---------------------------------------------------- | -------- |
| 100.0% |       1 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `ZSTD_reset_matchState` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |       1 | `ZSTD_resetCCtx_internal` | `./zstd` |

##### `ZSTD_setBasePrices` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |       1 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_toFlushNow` (`./zstd`)

|      % | Samples | Caller                         | Location |
| -----: | ------: | ------------------------------ | -------- |
| 100.0% |       1 | `FIO_compressFilename_srcFile` | `./zstd` |

##### `__arch_copy_to_user` (`[kernel.kallsyms]`)

|      % | Samples | Caller              | Location            |
| -----: | ------: | ------------------- | ------------------- |
| 100.0% |       1 | `copy_page_to_iter` | `[kernel.kallsyms]` |

##### `_raw_spin_unlock_irqrestore` (`[kernel.kallsyms]`)

|      % | Samples | Caller                 | Location            |
| -----: | ------: | ---------------------- | ------------------- |
| 100.0% |       1 | `folio_batch_move_lru` | `[kernel.kallsyms]` |

##### `count_memcg_events` (`[kernel.kallsyms]`)

|      % | Samples | Caller            | Location            |
| -----: | ------: | ----------------- | ------------------- |
| 100.0% |       1 | `handle_mm_fault` | `[kernel.kallsyms]` |

##### `memcpy@plt` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |       1 | `ZSTD_buildSeqStore` | `./zstd` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                             | Location                               |
| ----: | ------: | ---------------------------------------------------- | -------------------------------------- |
| 99.8% |   2,023 | `POOL_thread`                                        | `./zstd`                               |
| 99.8% |   2,022 | `ZSTDMT_compressionJob`                              | `./zstd`                               |
| 99.7% |   2,020 | `ZSTD_compressContinue_internal`                     | `./zstd`                               |
| 99.1% |   2,009 | `ZSTD_buildSeqStore`                                 | `./zstd`                               |
| 99.1% |   2,008 | `ZSTD_compressBlock_opt2`                            | `./zstd`                               |
| 79.5% |   1,611 | `ZSTD_btGetAllMatches_noDict_3`                      | `./zstd`                               |
| 17.4% |     352 | `ZSTD_compressEnd_public`                            | `./zstd`                               |
|  1.0% |      21 | `ZSTD_compressBlock_btultra2`                        | `./zstd`                               |
|  0.9% |      18 | `ZSTD_litLengthPrice.isra.0`                         | `./zstd`                               |
|  0.4% |       8 | `ZSTD_insertBt1`                                     | `./zstd`                               |
|  0.3% |       7 | `ZSTD_insertAndFindFirstIndexHash3`                  | `./zstd`                               |
|  0.3% |       6 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd`                               |
|  0.3% |       6 | `ZSTD_deriveBlockSplitsHelper`                       | `./zstd`                               |
|  0.2% |       4 | `FIO_compressFilename`                               | `./zstd`                               |
|  0.2% |       4 | `HIST_count_parallel_wksp`                           | `./zstd`                               |
|  0.2% |       4 | `ZSTD_buildBlockEntropyStats`                        | `./zstd`                               |
|  0.2% |       4 | `__libc_start_main`                                  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.2% |       4 | `_start`                                             | `./zstd`                               |
|  0.2% |       4 | `el0t_64_sync`                                       | `[kernel.kallsyms]`                    |
|  0.2% |       4 | `el0t_64_sync_handler`                               | `[kernel.kallsyms]`                    |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                                             | Location |
| ----: | ------: | ---------------------------------------------------- | -------- |
| 99.8% |   2,023 | `POOL_thread`                                        | `./zstd` |
| 99.8% |   2,022 | `ZSTDMT_compressionJob`                              | `./zstd` |
| 99.7% |   2,020 | `ZSTD_compressContinue_internal`                     | `./zstd` |
| 99.1% |   2,009 | `ZSTD_buildSeqStore`                                 | `./zstd` |
| 99.1% |   2,008 | `ZSTD_compressBlock_opt2`                            | `./zstd` |
| 79.5% |   1,611 | `ZSTD_btGetAllMatches_noDict_3`                      | `./zstd` |
| 17.4% |     352 | `ZSTD_compressEnd_public`                            | `./zstd` |
|  1.0% |      21 | `ZSTD_compressBlock_btultra2`                        | `./zstd` |
|  0.9% |      18 | `ZSTD_litLengthPrice.isra.0`                         | `./zstd` |
|  0.4% |       8 | `ZSTD_insertBt1`                                     | `./zstd` |
|  0.3% |       7 | `ZSTD_insertAndFindFirstIndexHash3`                  | `./zstd` |
|  0.3% |       6 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |
|  0.3% |       6 | `ZSTD_deriveBlockSplitsHelper`                       | `./zstd` |
|  0.2% |       4 | `FIO_compressFilename`                               | `./zstd` |
|  0.2% |       4 | `HIST_count_parallel_wksp`                           | `./zstd` |
|  0.2% |       4 | `ZSTD_buildBlockEntropyStats`                        | `./zstd` |
|  0.2% |       4 | `_start`                                             | `./zstd` |
|  0.2% |       4 | `main`                                               | `./zstd` |
|  0.1% |       3 | `FIO_compressFilename_srcFile`                       | `./zstd` |
|  0.1% |       3 | `ZSTD_buildSequencesStatistics`                      | `./zstd` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTDMT_compressionJob` (`./zstd`)

|      % | Samples | Caller        | Location |
| -----: | ------: | ------------- | -------- |
| 100.0% |   2,022 | `POOL_thread` | `./zstd` |

##### `ZSTD_compressContinue_internal` (`./zstd`)

|     % | Samples | Caller                    | Location |
| ----: | ------: | ------------------------- | -------- |
| 82.6% |   1,668 | `ZSTDMT_compressionJob`   | `./zstd` |
| 17.4% |     352 | `ZSTD_compressEnd_public` | `./zstd` |

##### `ZSTD_buildSeqStore` (`./zstd`)

|      % | Samples | Caller                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |   2,009 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

|     % | Samples | Caller                        | Location |
| ----: | ------: | ----------------------------- | -------- |
| 99.0% |   1,987 | `ZSTD_buildSeqStore`          | `./zstd` |
|  1.0% |      21 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |   1,611 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_compressEnd_public` (`./zstd`)

|      % | Samples | Caller                  | Location |
| -----: | ------: | ----------------------- | -------- |
| 100.0% |     352 | `ZSTDMT_compressionJob` | `./zstd` |

##### `ZSTD_compressBlock_btultra2` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |      21 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_litLengthPrice.isra.0` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |      18 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_insertBt1` (`./zstd`)

|      % | Samples | Caller                          | Location |
| -----: | ------: | ------------------------------- | -------- |
| 100.0% |       8 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`)

|      % | Samples | Caller                          | Location |
| -----: | ------: | ------------------------------- | -------- |
| 100.0% |       7 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./zstd`)

|      % | Samples | Caller                         | Location |
| -----: | ------: | ------------------------------ | -------- |
| 100.0% |       6 | `ZSTD_deriveBlockSplitsHelper` | `./zstd` |

##### `ZSTD_deriveBlockSplitsHelper` (`./zstd`)

|      % | Samples | Caller                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |       6 | `ZSTD_compressContinue_internal` | `./zstd` |
|  16.7% |       1 | `ZSTD_deriveBlockSplitsHelper`   | `./zstd` |

##### `FIO_compressFilename` (`./zstd`)

|      % | Samples | Caller | Location |
| -----: | ------: | ------ | -------- |
| 100.0% |       4 | `main` | `./zstd` |

##### `HIST_count_parallel_wksp` (`./zstd`)

|     % | Samples | Caller                                     | Location |
| ----: | ------: | ------------------------------------------ | -------- |
| 75.0% |       3 | `ZSTD_buildSequencesStatistics`            | `./zstd` |
| 25.0% |       1 | `ZSTD_estimateBlockSize_symbolType.isra.0` | `./zstd` |

##### `ZSTD_buildBlockEntropyStats` (`./zstd`)

|      % | Samples | Caller                                               | Location |
| -----: | ------: | ---------------------------------------------------- | -------- |
| 100.0% |       4 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller   | Location |
| -----: | ------: | -------- | -------- |
| 100.0% |       4 | `_start` | `./zstd` |

##### `el0t_64_sync` (`[kernel.kallsyms]`)

|     % | Samples | Caller                          | Location                               |
| ----: | ------: | ------------------------------- | -------------------------------------- |
| 25.0% |       1 | `ZSTDMT_compressStream_generic` | `./zstd`                               |
| 25.0% |       1 | `ZSTD_reset_matchState`         | `./zstd`                               |
| 25.0% |       1 | `_IO_fread`                     | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 25.0% |       1 | `__munmap`                      | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `el0t_64_sync_handler` (`[kernel.kallsyms]`)

|      % | Samples | Caller         | Location            |
| -----: | ------: | -------------- | ------------------- |
| 100.0% |       4 | `el0t_64_sync` | `[kernel.kallsyms]` |

##### `main` (`./zstd`)

|      % | Samples | Caller              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |       4 | `__libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `FIO_compressFilename_srcFile` (`./zstd`)

|      % | Samples | Caller                 | Location |
| -----: | ------: | ---------------------- | -------- |
| 100.0% |       3 | `FIO_compressFilename` | `./zstd` |

##### `ZSTD_buildSequencesStatistics` (`./zstd`)

|     % | Samples | Caller                                  | Location |
| ----: | ------: | --------------------------------------- | -------- |
| 66.7% |       2 | `ZSTD_entropyCompressSeqStore_internal` | `./zstd` |
| 33.3% |       1 | `ZSTD_buildBlockEntropyStats`           | `./zstd` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `POOL_thread` (`./zstd`)

|      % | Samples | Callee                        | Location |
| -----: | ------: | ----------------------------- | -------- |
| 100.0% |   2,022 | `ZSTDMT_compressionJob`       | `./zstd` |
|  <0.1% |       1 | `AIO_ReadPool_executeReadJob` | `./zstd` |

##### `ZSTDMT_compressionJob` (`./zstd`)

|     % | Samples | Callee                                 | Location |
| ----: | ------: | -------------------------------------- | -------- |
| 82.5% |   1,668 | `ZSTD_compressContinue_internal`       | `./zstd` |
| 17.4% |     352 | `ZSTD_compressEnd_public`              | `./zstd` |
|  0.1% |       2 | `ZSTD_compressBegin_advanced_internal` | `./zstd` |

##### `ZSTD_compressContinue_internal` (`./zstd`)

|     % | Samples | Callee                              | Location |
| ----: | ------: | ----------------------------------- | -------- |
| 99.5% |   2,009 | `ZSTD_buildSeqStore`                | `./zstd` |
|  0.3% |       6 | `ZSTD_deriveBlockSplitsHelper`      | `./zstd` |
|  0.1% |       3 | `ZSTD_compressSeqStore_singleBlock` | `./zstd` |
|  0.1% |       2 | `ZSTD_splitBlock`                   | `./zstd` |

##### `ZSTD_buildSeqStore` (`./zstd`)

|     % | Samples | Callee                        | Location |
| ----: | ------: | ----------------------------- | -------- |
| 98.9% |   1,987 | `ZSTD_compressBlock_opt2`     | `./zstd` |
|  1.0% |      21 | `ZSTD_compressBlock_btultra2` | `./zstd` |
| <0.1% |       1 | `memcpy@plt`                  | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

|     % | Samples | Callee                          | Location |
| ----: | ------: | ------------------------------- | -------- |
| 80.2% |   1,611 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |
|  0.9% |      18 | `ZSTD_litLengthPrice.isra.0`    | `./zstd` |
|  0.1% |       3 | `ZSTD_updateStats`              | `./zstd` |
| <0.1% |       1 | `ZSTD_setBasePrices`            | `./zstd` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

|    % | Samples | Callee                              | Location |
| ---: | ------: | ----------------------------------- | -------- |
| 0.5% |       8 | `ZSTD_insertBt1`                    | `./zstd` |
| 0.4% |       7 | `ZSTD_insertAndFindFirstIndexHash3` | `./zstd` |

##### `ZSTD_compressEnd_public` (`./zstd`)

|      % | Samples | Callee                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |     352 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_compressBlock_btultra2` (`./zstd`)

|      % | Samples | Callee                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |      21 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./zstd`)

|     % | Samples | Callee                                     | Location |
| ----: | ------: | ------------------------------------------ | -------- |
| 66.7% |       4 | `ZSTD_buildBlockEntropyStats`              | `./zstd` |
| 33.3% |       2 | `ZSTD_estimateBlockSize_symbolType.isra.0` | `./zstd` |

##### `ZSTD_deriveBlockSplitsHelper` (`./zstd`)

|      % | Samples | Callee                                               | Location |
| -----: | ------: | ---------------------------------------------------- | -------- |
| 100.0% |       6 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |
|  16.7% |       1 | `ZSTD_deriveBlockSplitsHelper`                       | `./zstd` |

##### `FIO_compressFilename` (`./zstd`)

|     % | Samples | Callee                         | Location |
| ----: | ------: | ------------------------------ | -------- |
| 75.0% |       3 | `FIO_compressFilename_srcFile` | `./zstd` |
| 25.0% |       1 | `ZSTD_freeCCtx`                | `./zstd` |

##### `ZSTD_buildBlockEntropyStats` (`./zstd`)

|     % | Samples | Callee                          | Location |
| ----: | ------: | ------------------------------- | -------- |
| 25.0% |       1 | `HIST_count_wksp`               | `./zstd` |
| 25.0% |       1 | `HUF_optimalTableLog`           | `./zstd` |
| 25.0% |       1 | `HUF_writeCTable_wksp`          | `./zstd` |
| 25.0% |       1 | `ZSTD_buildSequencesStatistics` | `./zstd` |

##### `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee | Location |
| -----: | ------: | ------ | -------- |
| 100.0% |       4 | `main` | `./zstd` |

##### `_start` (`./zstd`)

|      % | Samples | Callee              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |       4 | `__libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `el0t_64_sync` (`[kernel.kallsyms]`)

|      % | Samples | Callee                 | Location            |
| -----: | ------: | ---------------------- | ------------------- |
| 100.0% |       4 | `el0t_64_sync_handler` | `[kernel.kallsyms]` |

##### `el0t_64_sync_handler` (`[kernel.kallsyms]`)

|     % | Samples | Callee    | Location            |
| ----: | ------: | --------- | ------------------- |
| 50.0% |       2 | `el0_da`  | `[kernel.kallsyms]` |
| 50.0% |       2 | `el0_svc` | `[kernel.kallsyms]` |

##### `main` (`./zstd`)

|      % | Samples | Callee                 | Location |
| -----: | ------: | ---------------------- | -------- |
| 100.0% |       4 | `FIO_compressFilename` | `./zstd` |

##### `FIO_compressFilename_srcFile` (`./zstd`)

|     % | Samples | Callee                 | Location |
| ----: | ------: | ---------------------- | -------- |
| 66.7% |       2 | `ZSTD_compressStream2` | `./zstd` |
| 33.3% |       1 | `ZSTD_toFlushNow`      | `./zstd` |

##### `ZSTD_buildSequencesStatistics` (`./zstd`)

|      % | Samples | Callee                     | Location |
| -----: | ------: | -------------------------- | -------- |
| 100.0% |       3 | `HIST_count_parallel_wksp` | `./zstd` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `ZSTDMT_compressionJob` (`./zstd`) ← `POOL_thread`

|     % | Samples | Call stack                                                                                                                                                                                                                         |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 63.9% |   1,295 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                   |
| 15.5% |     314 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                     |
| 14.3% |     290 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                                       |
|  2.6% |      52 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                                                                         |
|  0.7% |      14 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                      |
|  0.5% |      11 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                   |
|  0.4% |       9 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                     |
|  0.2% |       5 | `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                             |
|  0.2% |       5 | `ZSTD_insertBt1` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                    |
|  0.1% |       3 | `ZSTD_insertBt1` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                |
|  0.1% |       3 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                                          |
|  0.1% |       3 | `ZSTD_updateStats` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                |
|  0.1% |       2 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_buildSequencesStatistics` ← `ZSTD_entropyCompressSeqStore_internal` ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal`        |
|  0.1% |       2 | `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                 |
|  0.1% |       2 | `ZSTD_recordFingerprint_1` (`./zstd`) ← `ZSTD_splitBlock` ← `ZSTD_compressContinue_internal`                                                                                                                                       |
| <0.1% |       1 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_buildSequencesStatistics` ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` |
| <0.1% |       1 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_estimateBlockSize_symbolType.isra.0` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                      |
| <0.1% |       1 | `HIST_count_simple` (`./zstd`) ← `HIST_count_wksp` ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                      |
| <0.1% |       1 | `HUF_buildCTable_wksp` (`./zstd`) ← `HUF_optimalTableLog` ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`               |
| <0.1% |       1 | `HUF_writeCTable_wksp` (`./zstd`) ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`      |
