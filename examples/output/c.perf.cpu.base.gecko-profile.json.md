# Sampling profile

Collected 1,947 samples in a 1.97s recording.

| Category |     % | Samples |
| -------- | ----: | ------: |
| Ours     | 99.8% |   1,943 |
| Kernel   |  0.2% |       4 |

Paths starting with `./` or `../` are relative to `/src/zstd/programs/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 1,944 samples (99.8%) POOL_thread at ./zstd
│   ├── 1,942 samples (99.7%) ZSTDMT_compressionJob
│   │   ├── 1,639 samples (84.2%) ZSTD_compressContinue_internal
│   │   │   ├── 1,627 samples (83.6%) ZSTD_buildSeqStore
│   │   │   │   ├── 1,609 samples (82.6%, self 11.5%, self 13.9% globally) ZSTD_compressBlock_opt2
│   │   │   │   │   ├── 1,365 samples (70.1%, self 69.6%, self 83.0% globally) ZSTD_btGetAllMatches_noDict_3
│   │   │   │   │   │   └── 7 samples (0.4%) ZSTD_insertAndFindFirstIndexHash3
│   │   │   │   │   └── 20 samples (1.0%) ZSTD_litLengthPrice.isra.0
│   │   │   │   └── 18 samples (0.9%) ZSTD_compressBlock_btultra2
│   │   │   │       └── 18 samples (0.9%) ZSTD_compressBlock_opt2
│   │   │   │           ├── … 1 sample (0.1%) sched_balance_domains at [kernel.kallsyms]
│   │   │   │           └── 1 sample (0.1%) ZSTD_updateStats
│   │   │   ├── 8 samples (0.4%) ZSTD_deriveBlockSplitsHelper
│   │   │   │   ├── 7 samples (0.4%) ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize
│   │   │   │   │   ├── 5 samples (0.3%) ZSTD_buildBlockEntropyStats
│   │   │   │   │   │   ├── 4 samples (0.2%) ZSTD_buildSequencesStatistics
│   │   │   │   │   │   │   ├── 3 samples (0.2%) HIST_count_parallel_wksp
│   │   │   │   │   │   │   └── 1 sample (0.1%) ZSTD_seqToCodes
│   │   │   │   │   │   └── 1 sample (0.1%) HUF_optimalTableLog
│   │   │   │   │   │       └── 1 sample (0.1%) HUF_buildCTable_wksp
│   │   │   │   │   └── 2 samples (0.1%) ZSTD_estimateBlockSize_symbolType.constprop.0
│   │   │   │   └── 1 sample (0.1%) ZSTD_deriveSeqStoreChunk
│   │   │   └── 4 samples (0.2%) ZSTD_compressSeqStore_singleBlock
│   │   ├── 301 samples (15.5%) ZSTD_compressEnd_public
│   │   │   └── 301 samples (15.5%) ZSTD_compressContinue_internal
│   │   │       └── 300 samples (15.4%) ZSTD_buildSeqStore
│   │   │           └── 300 samples (15.4%, self 2.1%) ZSTD_compressBlock_opt2
│   │   │               └── 255 samples (13.1%, self 12.9%) ZSTD_btGetAllMatches_noDict_3
│   │   │                   └── 3 samples (0.2%) ZSTD_insertBt1
│   │   ├── … 1 sample (0.1%) ZSTD_reset_matchState at ./zstd
│   │   └── 1 sample (0.1%) ZSTD_XXH64_update
│   └── … 2 samples (0.1%) __arch_copy_to_user at [kernel.kallsyms]
└── 3 samples (0.2%) _start at ./zstd
    └── 3 samples (0.2%) __libc_start_main at /usr/lib/aarch64-linux-gnu/libc.so.6
        └── 3 samples (0.2%) main at ./zstd
            └── 3 samples (0.2%) FIO_compressFilename
                ├── 2 samples (0.1%) FIO_compressFilename_srcFile
                │   └── 2 samples (0.1%) ZSTD_compressStream2
                │       └── 2 samples (0.1%) ZSTDMT_compressStream_generic
                └── … 1 sample (0.1%) _raw_spin_unlock_irqrestore at [kernel.kallsyms]
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                        | Location            |
| ----: | ------: | ----------------------------------------------- | ------------------- |
| 83.0% |   1,616 | `ZSTD_btGetAllMatches_noDict_3`                 | `./zstd`            |
| 13.9% |     271 | `ZSTD_compressBlock_opt2`                       | `./zstd`            |
|  1.3% |      25 | `ZSTD_litLengthPrice.isra.0`                    | `./zstd`            |
|  0.4% |       7 | `ZSTD_insertAndFindFirstIndexHash3`             | `./zstd`            |
|  0.4% |       7 | `HIST_count_parallel_wksp`                      | `./zstd`            |
|  0.3% |       5 | `ZSTD_insertBt1`                                | `./zstd`            |
|  0.1% |       2 | `ZSTDMT_compressStream_generic`                 | `./zstd`            |
|  0.1% |       2 | `__arch_copy_to_user`                           | `[kernel.kallsyms]` |
|  0.1% |       2 | `ZSTD_updateStats`                              | `./zstd`            |
|  0.1% |       2 | `HUF_buildCTable_wksp`                          | `./zstd`            |
|  0.1% |       1 | `_raw_spin_unlock_irqrestore`                   | `[kernel.kallsyms]` |
|  0.1% |       1 | `ZSTD_reset_matchState`                         | `./zstd`            |
|  0.1% |       1 | `ZSTD_XXH64_update`                             | `./zstd`            |
|  0.1% |       1 | `sched_balance_domains`                         | `[kernel.kallsyms]` |
|  0.1% |       1 | `ZSTD_compressSeqStore_singleBlock`             | `./zstd`            |
|  0.1% |       1 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd`            |
|  0.1% |       1 | `ZSTD_seqToCodes`                               | `./zstd`            |
|  0.1% |       1 | `ZSTD_deriveSeqStoreChunk`                      | `./zstd`            |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                                        | Location |
| ----: | ------: | ----------------------------------------------- | -------- |
| 83.0% |   1,616 | `ZSTD_btGetAllMatches_noDict_3`                 | `./zstd` |
| 13.9% |     271 | `ZSTD_compressBlock_opt2`                       | `./zstd` |
|  1.3% |      25 | `ZSTD_litLengthPrice.isra.0`                    | `./zstd` |
|  0.4% |       7 | `ZSTD_insertAndFindFirstIndexHash3`             | `./zstd` |
|  0.4% |       7 | `HIST_count_parallel_wksp`                      | `./zstd` |
|  0.3% |       5 | `ZSTD_insertBt1`                                | `./zstd` |
|  0.1% |       2 | `ZSTDMT_compressStream_generic`                 | `./zstd` |
|  0.1% |       2 | `ZSTD_updateStats`                              | `./zstd` |
|  0.1% |       2 | `HUF_buildCTable_wksp`                          | `./zstd` |
|  0.1% |       1 | `ZSTD_reset_matchState`                         | `./zstd` |
|  0.1% |       1 | `ZSTD_XXH64_update`                             | `./zstd` |
|  0.1% |       1 | `ZSTD_compressSeqStore_singleBlock`             | `./zstd` |
|  0.1% |       1 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |
|  0.1% |       1 | `ZSTD_seqToCodes`                               | `./zstd` |
|  0.1% |       1 | `ZSTD_deriveSeqStoreChunk`                      | `./zstd` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |   1,616 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

|     % | Samples | Caller                        | Location |
| ----: | ------: | ----------------------------- | -------- |
| 97.4% |     264 | `ZSTD_buildSeqStore`          | `./zstd` |
|  2.6% |       7 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `ZSTD_litLengthPrice.isra.0` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |      25 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`)

|      % | Samples | Caller                          | Location |
| -----: | ------: | ------------------------------- | -------- |
| 100.0% |       7 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `HIST_count_parallel_wksp` (`./zstd`)

|     % | Samples | Caller                                          | Location |
| ----: | ------: | ----------------------------------------------- | -------- |
| 71.4% |       5 | `ZSTD_buildSequencesStatistics`                 | `./zstd` |
| 28.6% |       2 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |

##### `ZSTD_insertBt1` (`./zstd`)

|      % | Samples | Caller                          | Location |
| -----: | ------: | ------------------------------- | -------- |
| 100.0% |       5 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `ZSTDMT_compressStream_generic` (`./zstd`)

|      % | Samples | Caller                 | Location |
| -----: | ------: | ---------------------- | -------- |
| 100.0% |       2 | `ZSTD_compressStream2` | `./zstd` |

##### `__arch_copy_to_user` (`[kernel.kallsyms]`)

|      % | Samples | Caller              | Location            |
| -----: | ------: | ------------------- | ------------------- |
| 100.0% |       2 | `copy_page_to_iter` | `[kernel.kallsyms]` |

##### `ZSTD_updateStats` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |       2 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `HUF_buildCTable_wksp` (`./zstd`)

|      % | Samples | Caller                | Location |
| -----: | ------: | --------------------- | -------- |
| 100.0% |       2 | `HUF_optimalTableLog` | `./zstd` |

##### `_raw_spin_unlock_irqrestore` (`[kernel.kallsyms]`)

|      % | Samples | Caller                     | Location            |
| -----: | ------: | -------------------------- | ------------------- |
| 100.0% |       1 | `percpu_counter_add_batch` | `[kernel.kallsyms]` |

##### `ZSTD_reset_matchState` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |       1 | `ZSTD_resetCCtx_internal` | `./zstd` |

##### `ZSTD_XXH64_update` (`./zstd`)

|      % | Samples | Caller                  | Location |
| -----: | ------: | ----------------------- | -------- |
| 100.0% |       1 | `ZSTDMT_compressionJob` | `./zstd` |

##### `sched_balance_domains` (`[kernel.kallsyms]`)

|      % | Samples | Caller                  | Location            |
| -----: | ------: | ----------------------- | ------------------- |
| 100.0% |       1 | `sched_balance_softirq` | `[kernel.kallsyms]` |

##### `ZSTD_compressSeqStore_singleBlock` (`./zstd`)

|      % | Samples | Caller                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |       1 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_estimateBlockSize_symbolType.constprop.0` (`./zstd`)

|      % | Samples | Caller                                               | Location |
| -----: | ------: | ---------------------------------------------------- | -------- |
| 100.0% |       1 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `ZSTD_seqToCodes` (`./zstd`)

|      % | Samples | Caller                          | Location |
| -----: | ------: | ------------------------------- | -------- |
| 100.0% |       1 | `ZSTD_buildSequencesStatistics` | `./zstd` |

##### `ZSTD_deriveSeqStoreChunk` (`./zstd`)

|      % | Samples | Caller                         | Location |
| -----: | ------: | ------------------------------ | -------- |
| 100.0% |       1 | `ZSTD_deriveBlockSplitsHelper` | `./zstd` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                             | Location                               |
| ----: | ------: | ---------------------------------------------------- | -------------------------------------- |
| 99.8% |   1,944 | `POOL_thread`                                        | `./zstd`                               |
| 99.7% |   1,942 | `ZSTDMT_compressionJob`                              | `./zstd`                               |
| 99.6% |   1,940 | `ZSTD_compressContinue_internal`                     | `./zstd`                               |
| 99.0% |   1,927 | `ZSTD_compressBlock_opt2`                            | `./zstd`                               |
| 99.0% |   1,927 | `ZSTD_buildSeqStore`                                 | `./zstd`                               |
| 83.7% |   1,629 | `ZSTD_btGetAllMatches_noDict_3`                      | `./zstd`                               |
| 15.5% |     301 | `ZSTD_compressEnd_public`                            | `./zstd`                               |
|  1.3% |      25 | `ZSTD_litLengthPrice.isra.0`                         | `./zstd`                               |
|  0.9% |      18 | `ZSTD_compressBlock_btultra2`                        | `./zstd`                               |
|  0.5% |       9 | `ZSTD_deriveBlockSplitsHelper`                       | `./zstd`                               |
|  0.4% |       8 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd`                               |
|  0.4% |       7 | `ZSTD_insertAndFindFirstIndexHash3`                  | `./zstd`                               |
|  0.4% |       7 | `HIST_count_parallel_wksp`                           | `./zstd`                               |
|  0.3% |       6 | `ZSTD_buildSequencesStatistics`                      | `./zstd`                               |
|  0.3% |       5 | `ZSTD_buildBlockEntropyStats`                        | `./zstd`                               |
|  0.3% |       5 | `ZSTD_insertBt1`                                     | `./zstd`                               |
|  0.2% |       4 | `ZSTD_compressSeqStore_singleBlock`                  | `./zstd`                               |
|  0.2% |       3 | `FIO_compressFilename`                               | `./zstd`                               |
|  0.2% |       3 | `main`                                               | `./zstd`                               |
|  0.2% |       3 | `__libc_start_main`                                  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                                             | Location |
| ----: | ------: | ---------------------------------------------------- | -------- |
| 99.8% |   1,944 | `POOL_thread`                                        | `./zstd` |
| 99.7% |   1,942 | `ZSTDMT_compressionJob`                              | `./zstd` |
| 99.6% |   1,940 | `ZSTD_compressContinue_internal`                     | `./zstd` |
| 99.0% |   1,927 | `ZSTD_compressBlock_opt2`                            | `./zstd` |
| 99.0% |   1,927 | `ZSTD_buildSeqStore`                                 | `./zstd` |
| 83.7% |   1,629 | `ZSTD_btGetAllMatches_noDict_3`                      | `./zstd` |
| 15.5% |     301 | `ZSTD_compressEnd_public`                            | `./zstd` |
|  1.3% |      25 | `ZSTD_litLengthPrice.isra.0`                         | `./zstd` |
|  0.9% |      18 | `ZSTD_compressBlock_btultra2`                        | `./zstd` |
|  0.5% |       9 | `ZSTD_deriveBlockSplitsHelper`                       | `./zstd` |
|  0.4% |       8 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |
|  0.4% |       7 | `ZSTD_insertAndFindFirstIndexHash3`                  | `./zstd` |
|  0.4% |       7 | `HIST_count_parallel_wksp`                           | `./zstd` |
|  0.3% |       6 | `ZSTD_buildSequencesStatistics`                      | `./zstd` |
|  0.3% |       5 | `ZSTD_buildBlockEntropyStats`                        | `./zstd` |
|  0.3% |       5 | `ZSTD_insertBt1`                                     | `./zstd` |
|  0.2% |       4 | `ZSTD_compressSeqStore_singleBlock`                  | `./zstd` |
|  0.2% |       3 | `FIO_compressFilename`                               | `./zstd` |
|  0.2% |       3 | `main`                                               | `./zstd` |
|  0.2% |       3 | `_start`                                             | `./zstd` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTDMT_compressionJob` (`./zstd`)

|      % | Samples | Caller        | Location |
| -----: | ------: | ------------- | -------- |
| 100.0% |   1,942 | `POOL_thread` | `./zstd` |

##### `ZSTD_compressContinue_internal` (`./zstd`)

|     % | Samples | Caller                    | Location |
| ----: | ------: | ------------------------- | -------- |
| 84.5% |   1,639 | `ZSTDMT_compressionJob`   | `./zstd` |
| 15.5% |     301 | `ZSTD_compressEnd_public` | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

|     % | Samples | Caller                        | Location |
| ----: | ------: | ----------------------------- | -------- |
| 99.1% |   1,909 | `ZSTD_buildSeqStore`          | `./zstd` |
|  0.9% |      18 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `ZSTD_buildSeqStore` (`./zstd`)

|      % | Samples | Caller                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |   1,927 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |   1,629 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_compressEnd_public` (`./zstd`)

|      % | Samples | Caller                  | Location |
| -----: | ------: | ----------------------- | -------- |
| 100.0% |     301 | `ZSTDMT_compressionJob` | `./zstd` |

##### `ZSTD_litLengthPrice.isra.0` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |      25 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_compressBlock_btultra2` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |      18 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_deriveBlockSplitsHelper` (`./zstd`)

|      % | Samples | Caller                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |       9 | `ZSTD_compressContinue_internal` | `./zstd` |
|  11.1% |       1 | `ZSTD_deriveBlockSplitsHelper`   | `./zstd` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./zstd`)

|      % | Samples | Caller                         | Location |
| -----: | ------: | ------------------------------ | -------- |
| 100.0% |       8 | `ZSTD_deriveBlockSplitsHelper` | `./zstd` |

##### `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`)

|      % | Samples | Caller                          | Location |
| -----: | ------: | ------------------------------- | -------- |
| 100.0% |       7 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `HIST_count_parallel_wksp` (`./zstd`)

|     % | Samples | Caller                                          | Location |
| ----: | ------: | ----------------------------------------------- | -------- |
| 71.4% |       5 | `ZSTD_buildSequencesStatistics`                 | `./zstd` |
| 28.6% |       2 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |

##### `ZSTD_buildSequencesStatistics` (`./zstd`)

|     % | Samples | Caller                                              | Location |
| ----: | ------: | --------------------------------------------------- | -------- |
| 66.7% |       4 | `ZSTD_buildBlockEntropyStats`                       | `./zstd` |
| 33.3% |       2 | `ZSTD_entropyCompressSeqStore_internal.constprop.0` | `./zstd` |

##### `ZSTD_buildBlockEntropyStats` (`./zstd`)

|      % | Samples | Caller                                               | Location |
| -----: | ------: | ---------------------------------------------------- | -------- |
| 100.0% |       5 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `ZSTD_insertBt1` (`./zstd`)

|      % | Samples | Caller                          | Location |
| -----: | ------: | ------------------------------- | -------- |
| 100.0% |       5 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `ZSTD_compressSeqStore_singleBlock` (`./zstd`)

|      % | Samples | Caller                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |       4 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `FIO_compressFilename` (`./zstd`)

|      % | Samples | Caller | Location |
| -----: | ------: | ------ | -------- |
| 100.0% |       3 | `main` | `./zstd` |

##### `main` (`./zstd`)

|      % | Samples | Caller              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |       3 | `__libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller   | Location |
| -----: | ------: | -------- | -------- |
| 100.0% |       3 | `_start` | `./zstd` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `POOL_thread` (`./zstd`)

|     % | Samples | Callee                        | Location |
| ----: | ------: | ----------------------------- | -------- |
| 99.9% |   1,942 | `ZSTDMT_compressionJob`       | `./zstd` |
|  0.1% |       2 | `AIO_ReadPool_executeReadJob` | `./zstd` |

##### `ZSTDMT_compressionJob` (`./zstd`)

|     % | Samples | Callee                                 | Location |
| ----: | ------: | -------------------------------------- | -------- |
| 84.4% |   1,639 | `ZSTD_compressContinue_internal`       | `./zstd` |
| 15.5% |     301 | `ZSTD_compressEnd_public`              | `./zstd` |
|  0.1% |       1 | `ZSTD_compressBegin_advanced_internal` | `./zstd` |
|  0.1% |       1 | `ZSTD_XXH64_update`                    | `./zstd` |

##### `ZSTD_compressContinue_internal` (`./zstd`)

|     % | Samples | Callee                              | Location |
| ----: | ------: | ----------------------------------- | -------- |
| 99.3% |   1,927 | `ZSTD_buildSeqStore`                | `./zstd` |
|  0.5% |       9 | `ZSTD_deriveBlockSplitsHelper`      | `./zstd` |
|  0.2% |       4 | `ZSTD_compressSeqStore_singleBlock` | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

|     % | Samples | Callee                          | Location |
| ----: | ------: | ------------------------------- | -------- |
| 84.5% |   1,629 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |
|  1.3% |      25 | `ZSTD_litLengthPrice.isra.0`    | `./zstd` |
|  0.1% |       2 | `ZSTD_updateStats`              | `./zstd` |

##### `ZSTD_buildSeqStore` (`./zstd`)

|     % | Samples | Callee                        | Location |
| ----: | ------: | ----------------------------- | -------- |
| 99.1% |   1,909 | `ZSTD_compressBlock_opt2`     | `./zstd` |
|  0.9% |      18 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

|    % | Samples | Callee                              | Location            |
| ---: | ------: | ----------------------------------- | ------------------- |
| 0.4% |       7 | `ZSTD_insertAndFindFirstIndexHash3` | `./zstd`            |
| 0.3% |       5 | `ZSTD_insertBt1`                    | `./zstd`            |
| 0.1% |       1 | `el0t_64_irq`                       | `[kernel.kallsyms]` |

##### `ZSTD_compressEnd_public` (`./zstd`)

|      % | Samples | Callee                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |     301 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_compressBlock_btultra2` (`./zstd`)

|      % | Samples | Callee                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |      18 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_deriveBlockSplitsHelper` (`./zstd`)

|     % | Samples | Callee                                               | Location |
| ----: | ------: | ---------------------------------------------------- | -------- |
| 88.9% |       8 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |
| 11.1% |       1 | `ZSTD_deriveBlockSplitsHelper`                       | `./zstd` |
| 11.1% |       1 | `ZSTD_deriveSeqStoreChunk`                           | `./zstd` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./zstd`)

|     % | Samples | Callee                                          | Location |
| ----: | ------: | ----------------------------------------------- | -------- |
| 62.5% |       5 | `ZSTD_buildBlockEntropyStats`                   | `./zstd` |
| 37.5% |       3 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |

##### `ZSTD_buildSequencesStatistics` (`./zstd`)

|     % | Samples | Callee                     | Location |
| ----: | ------: | -------------------------- | -------- |
| 83.3% |       5 | `HIST_count_parallel_wksp` | `./zstd` |
| 16.7% |       1 | `ZSTD_seqToCodes`          | `./zstd` |

##### `ZSTD_buildBlockEntropyStats` (`./zstd`)

|     % | Samples | Callee                          | Location |
| ----: | ------: | ------------------------------- | -------- |
| 80.0% |       4 | `ZSTD_buildSequencesStatistics` | `./zstd` |
| 20.0% |       1 | `HUF_optimalTableLog`           | `./zstd` |

##### `ZSTD_compressSeqStore_singleBlock` (`./zstd`)

|     % | Samples | Callee                                              | Location |
| ----: | ------: | --------------------------------------------------- | -------- |
| 75.0% |       3 | `ZSTD_entropyCompressSeqStore_internal.constprop.0` | `./zstd` |

##### `FIO_compressFilename` (`./zstd`)

|     % | Samples | Callee                         | Location |
| ----: | ------: | ------------------------------ | -------- |
| 66.7% |       2 | `FIO_compressFilename_srcFile` | `./zstd` |
| 33.3% |       1 | `ZSTD_freeCCtx`                | `./zstd` |

##### `main` (`./zstd`)

|      % | Samples | Callee                 | Location |
| -----: | ------: | ---------------------- | -------- |
| 100.0% |       3 | `FIO_compressFilename` | `./zstd` |

##### `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee | Location |
| -----: | ------: | ------ | -------- |
| 100.0% |       3 | `main` | `./zstd` |

##### `_start` (`./zstd`)

|      % | Samples | Callee              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |       3 | `__libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 69.6% |   1,356 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 12.9% |     252 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 11.5% |     223 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  2.1% |      41 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  1.0% |      20 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  0.4% |       8 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.4% |       7 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  0.4% |       7 | `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.2% |       4 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.2% |       3 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_buildSequencesStatistics` ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                           |
|  0.2% |       3 | `ZSTD_insertBt1` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  0.1% |       2 | `ZSTDMT_compressStream_generic` (`./zstd`) ← `ZSTD_compressStream2` ← `FIO_compressFilename_srcFile` ← `FIO_compressFilename` ← `main` ← `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `_start` (`./zstd`)                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.1% |       2 | `__arch_copy_to_user` (`[kernel.kallsyms]`) ← `copy_page_to_iter` ← `filemap_read` ← `generic_file_read_iter` ← `ext4_file_read_iter` ← `do_iter_readv_writev` ← `vfs_iter_read` ← `backing_file_read_iter` ← `ovl_read_iter` ← `vfs_read` ← `ksys_read` ← `__arm64_sys_read` ← `invoke_syscall.constprop.0` ← `do_el0_svc` ← `el0_svc` ← `el0t_64_sync_handler` ← `el0t_64_sync` ← `_IO_fread` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `AIO_ReadPool_executeReadJob` (`./zstd`) ← `POOL_thread`                                                                                                                                                                                    |
|  0.1% |       2 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_buildSequencesStatistics` ← `ZSTD_entropyCompressSeqStore_internal.constprop.0` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.1% |       2 | `ZSTD_insertBt1` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  0.1% |       2 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_estimateBlockSize_symbolType.constprop.0` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  0.1% |       1 | `_raw_spin_unlock_irqrestore` (`[kernel.kallsyms]`) ← `percpu_counter_add_batch` ← `zap_huge_pmd` ← `unmap_page_range` ← `unmap_single_vma` ← `unmap_vmas` ← `unmap_region` ← `vms_complete_munmap_vmas` ← `do_vmi_align_munmap` ← `do_vmi_munmap` ← `__vm_munmap` ← `__arm64_sys_munmap` ← `invoke_syscall.constprop.0` ← `do_el0_svc` ← `el0_svc` ← `el0t_64_sync_handler` ← `el0t_64_sync` ← `__munmap` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `cfree` ← `ZSTD_freeCCtx` (`./zstd`) ← `ZSTDMT_freeCCtxPool.part.0` ← `ZSTDMT_freeCCtx` ← `ZSTD_freeCCtx` ← `FIO_compressFilename` ← `main` ← `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `_start` (`./zstd`) |
|  0.1% |       1 | `ZSTD_reset_matchState` (`./zstd`) ← `ZSTD_resetCCtx_internal` ← `ZSTD_compressBegin_internal` ← `ZSTD_compressBegin_advanced_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.1% |       1 | `ZSTD_XXH64_update` (`./zstd`) ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  0.1% |       1 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
