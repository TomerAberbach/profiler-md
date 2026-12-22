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
| <0.1% |       1 | `ZSTDMT_compressStream_generic`            | `./zstd`            |
| <0.1% |       1 | `ZSTD_toFlushNow`                          | `./zstd`            |
| <0.1% |       1 | `_raw_spin_unlock_irqrestore`              | `[kernel.kallsyms]` |
| <0.1% |       1 | `free_pcppages_bulk`                       | `[kernel.kallsyms]` |
| <0.1% |       1 | `__arch_copy_to_user`                      | `[kernel.kallsyms]` |
| <0.1% |       1 | `ZSTD_reset_matchState`                    | `./zstd`            |
| <0.1% |       1 | `count_memcg_events`                       | `[kernel.kallsyms]` |
| <0.1% |       1 | `HUF_writeCTable_wksp`                     | `./zstd`            |
| <0.1% |       1 | `ZSTD_estimateBlockSize_symbolType.isra.0` | `./zstd`            |
| <0.1% |       1 | `HUF_buildCTable_wksp`                     | `./zstd`            |
| <0.1% |       1 | `ZSTD_setBasePrices`                       | `./zstd`            |
| <0.1% |       1 | `memcpy@plt`                               | `./zstd`            |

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
| <0.1% |       1 | `ZSTDMT_compressStream_generic`            | `./zstd` |
| <0.1% |       1 | `ZSTD_toFlushNow`                          | `./zstd` |
| <0.1% |       1 | `ZSTD_reset_matchState`                    | `./zstd` |
| <0.1% |       1 | `HUF_writeCTable_wksp`                     | `./zstd` |
| <0.1% |       1 | `ZSTD_estimateBlockSize_symbolType.isra.0` | `./zstd` |
| <0.1% |       1 | `HUF_buildCTable_wksp`                     | `./zstd` |
| <0.1% |       1 | `ZSTD_setBasePrices`                       | `./zstd` |
| <0.1% |       1 | `memcpy@plt`                               | `./zstd` |
| <0.1% |       1 | `ZSTD_encodeSequences`                     | `./zstd` |
| <0.1% |       1 | `HIST_count_simple`                        | `./zstd` |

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

##### `ZSTDMT_compressStream_generic` (`./zstd`)

|      % | Samples | Caller                 | Location |
| -----: | ------: | ---------------------- | -------- |
| 100.0% |       1 | `ZSTD_compressStream2` | `./zstd` |

##### `ZSTD_toFlushNow` (`./zstd`)

|      % | Samples | Caller                         | Location |
| -----: | ------: | ------------------------------ | -------- |
| 100.0% |       1 | `FIO_compressFilename_srcFile` | `./zstd` |

##### `_raw_spin_unlock_irqrestore` (`[kernel.kallsyms]`)

|      % | Samples | Caller                 | Location            |
| -----: | ------: | ---------------------- | ------------------- |
| 100.0% |       1 | `folio_batch_move_lru` | `[kernel.kallsyms]` |

##### `free_pcppages_bulk` (`[kernel.kallsyms]`)

|      % | Samples | Caller                           | Location            |
| -----: | ------: | -------------------------------- | ------------------- |
| 100.0% |       1 | `free_frozen_page_commit.isra.0` | `[kernel.kallsyms]` |

##### `__arch_copy_to_user` (`[kernel.kallsyms]`)

|      % | Samples | Caller              | Location            |
| -----: | ------: | ------------------- | ------------------- |
| 100.0% |       1 | `copy_page_to_iter` | `[kernel.kallsyms]` |

##### `ZSTD_reset_matchState` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |       1 | `ZSTD_resetCCtx_internal` | `./zstd` |

##### `count_memcg_events` (`[kernel.kallsyms]`)

|      % | Samples | Caller            | Location            |
| -----: | ------: | ----------------- | ------------------- |
| 100.0% |       1 | `handle_mm_fault` | `[kernel.kallsyms]` |

##### `HUF_writeCTable_wksp` (`./zstd`)

|      % | Samples | Caller                        | Location |
| -----: | ------: | ----------------------------- | -------- |
| 100.0% |       1 | `ZSTD_buildBlockEntropyStats` | `./zstd` |

##### `ZSTD_estimateBlockSize_symbolType.isra.0` (`./zstd`)

|      % | Samples | Caller                                               | Location |
| -----: | ------: | ---------------------------------------------------- | -------- |
| 100.0% |       1 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `HUF_buildCTable_wksp` (`./zstd`)

|      % | Samples | Caller                | Location |
| -----: | ------: | --------------------- | -------- |
| 100.0% |       1 | `HUF_optimalTableLog` | `./zstd` |

##### `ZSTD_setBasePrices` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |       1 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `memcpy@plt` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |       1 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_encodeSequences` (`./zstd`)

|      % | Samples | Caller                                  | Location |
| -----: | ------: | --------------------------------------- | -------- |
| 100.0% |       1 | `ZSTD_entropyCompressSeqStore_internal` | `./zstd` |

##### `HIST_count_simple` (`./zstd`)

|      % | Samples | Caller            | Location |
| -----: | ------: | ----------------- | -------- |
| 100.0% |       1 | `HIST_count_wksp` | `./zstd` |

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
|  0.2% |       4 | `main`                                               | `./zstd`                               |
|  0.2% |       4 | `__libc_start_main`                                  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.2% |       4 | `_start`                                             | `./zstd`                               |
|  0.2% |       4 | `el0t_64_sync_handler`                               | `[kernel.kallsyms]`                    |
|  0.2% |       4 | `el0t_64_sync`                                       | `[kernel.kallsyms]`                    |
|  0.2% |       4 | `ZSTD_buildBlockEntropyStats`                        | `./zstd`                               |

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
|  0.2% |       4 | `main`                                               | `./zstd` |
|  0.2% |       4 | `_start`                                             | `./zstd` |
|  0.2% |       4 | `ZSTD_buildBlockEntropyStats`                        | `./zstd` |
|  0.2% |       4 | `HIST_count_parallel_wksp`                           | `./zstd` |
|  0.1% |       3 | `FIO_compressFilename_srcFile`                       | `./zstd` |
|  0.1% |       3 | `ZSTD_updateStats`                                   | `./zstd` |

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

##### `main` (`./zstd`)

|      % | Samples | Caller              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |       4 | `__libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller   | Location |
| -----: | ------: | -------- | -------- |
| 100.0% |       4 | `_start` | `./zstd` |

##### `el0t_64_sync_handler` (`[kernel.kallsyms]`)

|      % | Samples | Caller         | Location            |
| -----: | ------: | -------------- | ------------------- |
| 100.0% |       4 | `el0t_64_sync` | `[kernel.kallsyms]` |

##### `el0t_64_sync` (`[kernel.kallsyms]`)

|     % | Samples | Caller                          | Location                               |
| ----: | ------: | ------------------------------- | -------------------------------------- |
| 25.0% |       1 | `ZSTDMT_compressStream_generic` | `./zstd`                               |
| 25.0% |       1 | `__munmap`                      | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 25.0% |       1 | `_IO_fread`                     | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 25.0% |       1 | `ZSTD_reset_matchState`         | `./zstd`                               |

##### `ZSTD_buildBlockEntropyStats` (`./zstd`)

|      % | Samples | Caller                                               | Location |
| -----: | ------: | ---------------------------------------------------- | -------- |
| 100.0% |       4 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `HIST_count_parallel_wksp` (`./zstd`)

|     % | Samples | Caller                                     | Location |
| ----: | ------: | ------------------------------------------ | -------- |
| 75.0% |       3 | `ZSTD_buildSequencesStatistics`            | `./zstd` |
| 25.0% |       1 | `ZSTD_estimateBlockSize_symbolType.isra.0` | `./zstd` |

##### `FIO_compressFilename_srcFile` (`./zstd`)

|      % | Samples | Caller                 | Location |
| -----: | ------: | ---------------------- | -------- |
| 100.0% |       3 | `FIO_compressFilename` | `./zstd` |

##### `ZSTD_updateStats` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |       3 | `ZSTD_compressBlock_opt2` | `./zstd` |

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

##### `main` (`./zstd`)

|      % | Samples | Callee                 | Location |
| -----: | ------: | ---------------------- | -------- |
| 100.0% |       4 | `FIO_compressFilename` | `./zstd` |

##### `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee | Location |
| -----: | ------: | ------ | -------- |
| 100.0% |       4 | `main` | `./zstd` |

##### `_start` (`./zstd`)

|      % | Samples | Callee              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |       4 | `__libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `el0t_64_sync_handler` (`[kernel.kallsyms]`)

|     % | Samples | Callee    | Location            |
| ----: | ------: | --------- | ------------------- |
| 50.0% |       2 | `el0_da`  | `[kernel.kallsyms]` |
| 50.0% |       2 | `el0_svc` | `[kernel.kallsyms]` |

##### `el0t_64_sync` (`[kernel.kallsyms]`)

|      % | Samples | Callee                 | Location            |
| -----: | ------: | ---------------------- | ------------------- |
| 100.0% |       4 | `el0t_64_sync_handler` | `[kernel.kallsyms]` |

##### `ZSTD_buildBlockEntropyStats` (`./zstd`)

|     % | Samples | Callee                          | Location |
| ----: | ------: | ------------------------------- | -------- |
| 25.0% |       1 | `HUF_writeCTable_wksp`          | `./zstd` |
| 25.0% |       1 | `ZSTD_buildSequencesStatistics` | `./zstd` |
| 25.0% |       1 | `HUF_optimalTableLog`           | `./zstd` |
| 25.0% |       1 | `HIST_count_wksp`               | `./zstd` |

##### `FIO_compressFilename_srcFile` (`./zstd`)

|     % | Samples | Callee                 | Location |
| ----: | ------: | ---------------------- | -------- |
| 66.7% |       2 | `ZSTD_compressStream2` | `./zstd` |
| 33.3% |       1 | `ZSTD_toFlushNow`      | `./zstd` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 63.9% |   1,295 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 15.5% |     314 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 14.3% |     290 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  2.6% |      52 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  0.7% |      14 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  0.5% |      11 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.4% |       9 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.2% |       5 | `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  0.2% |       5 | `ZSTD_insertBt1` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.1% |       3 | `ZSTD_updateStats` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.1% |       3 | `ZSTD_insertBt1` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.1% |       3 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.1% |       2 | `ZSTD_recordFingerprint_1` (`./zstd`) ← `ZSTD_splitBlock` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.1% |       2 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_buildSequencesStatistics` ← `ZSTD_entropyCompressSeqStore_internal` ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  0.1% |       2 | `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| <0.1% |       1 | `ZSTDMT_compressStream_generic` (`./zstd`) ← `ZSTD_compressStream2` ← `FIO_compressFilename_srcFile` ← `FIO_compressFilename` ← `main` ← `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `_start` (`./zstd`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| <0.1% |       1 | `ZSTD_toFlushNow` (`./zstd`) ← `FIO_compressFilename_srcFile` ← `FIO_compressFilename` ← `main` ← `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `_start` (`./zstd`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| <0.1% |       1 | `_raw_spin_unlock_irqrestore` (`[kernel.kallsyms]`) ← `folio_batch_move_lru` ← `__folio_batch_add_and_move` ← `folio_add_lru` ← `folio_add_lru_vma` ← `__handle_mm_fault` ← `handle_mm_fault` ← `do_page_fault` ← `do_translation_fault` ← `do_mem_abort` ← `el0_da` ← `el0t_64_sync_handler` ← `el0t_64_sync` ← `ZSTDMT_compressStream_generic` (`./zstd`) ← `ZSTD_compressStream2` ← `FIO_compressFilename_srcFile` ← `FIO_compressFilename` ← `main` ← `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `_start` (`./zstd`)                                                                                                                                                                                   |
| <0.1% |       1 | `free_pcppages_bulk` (`[kernel.kallsyms]`) ← `free_frozen_page_commit.isra.0` ← `free_unref_folios` ← `folios_put_refs` ← `free_pages_and_swap_cache` ← `tlb_batch_pages_flush` ← `tlb_finish_mmu` ← `unmap_region` ← `vms_complete_munmap_vmas` ← `do_vmi_align_munmap` ← `do_vmi_munmap` ← `__vm_munmap` ← `__arm64_sys_munmap` ← `invoke_syscall.constprop.0` ← `do_el0_svc` ← `el0_svc` ← `el0t_64_sync_handler` ← `el0t_64_sync` ← `__munmap` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `cfree` ← `ZSTD_freeCCtx` (`./zstd`) ← `ZSTDMT_freeCCtxPool.part.0` ← `ZSTDMT_freeCCtx` ← `ZSTD_freeCCtx` ← `FIO_compressFilename` ← `main` ← `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `_start` (`./zstd`) |
| <0.1% |       1 | `__arch_copy_to_user` (`[kernel.kallsyms]`) ← `copy_page_to_iter` ← `filemap_read` ← `generic_file_read_iter` ← `ext4_file_read_iter` ← `do_iter_readv_writev` ← `vfs_iter_read` ← `backing_file_read_iter` ← `ovl_read_iter` ← `vfs_read` ← `ksys_read` ← `__arm64_sys_read` ← `invoke_syscall.constprop.0` ← `do_el0_svc` ← `el0_svc` ← `el0t_64_sync_handler` ← `el0t_64_sync` ← `_IO_fread` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `AIO_ReadPool_executeReadJob` (`./zstd`) ← `POOL_thread`                                                                                                                                                                                                                            |
