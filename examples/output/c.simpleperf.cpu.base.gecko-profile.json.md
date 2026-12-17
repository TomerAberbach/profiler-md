# Sampling profile

Collected 1,493 samples in a 1.49s recording.

| Category |     % | Samples |
| -------- | ----: | ------: |
| Ours     | 99.9% |   1,492 |
| Kernel   |  0.1% |       1 |

Paths starting with `./` or `../` are relative to `/src/zstd/programs/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 1,493 samples (100.0%) libc.so.6[+eb95a] at /usr/lib/aarch64-linux-gnu/libc.so.6
    └── 1,493 samples (100.0%) libc.so.6[+81a4e]
        └── 1,493 samples (100.0%) POOL_thread at ./zstd
            └── 1,493 samples (100.0%) ZSTDMT_compressionJob
                ├── 1,206 samples (80.8%) ZSTD_compressContinue_internal
                │   ├── 1,192 samples (79.8%) ZSTD_buildSeqStore
                │   │   ├── 1,147 samples (76.8%, self 16.3%, self 19.1% globally) ZSTD_compressBlock_opt2
                │   │   │   ├── 901 samples (60.3%, self 60.0%, self 77.2% globally) ZSTD_btGetAllMatches_noDict_3
                │   │   │   │   └── 5 samples (0.3%) ZSTD_insertBt1
                │   │   │   └── 2 samples (0.1%) ZSTD_insertAndFindFirstIndexHash3
                │   │   ├── 18 samples (1.2%) ZSTD_litLengthPrice.isra.0
                │   │   ├── 17 samples (1.1%) ZSTD_compressBlock_btultra2
                │   │   │   └── 17 samples (1.1%) ZSTD_compressBlock_opt2
                │   │   │       └── 12 samples (0.8%) ZSTD_btGetAllMatches_noDict_3
                │   │   ├── 6 samples (0.4%) ZSTD_rawLiteralsCost.constprop.0
                │   │   └── 4 samples (0.3%) ZSTD_optLdm_processMatchCandidate
                │   ├── 8 samples (0.5%) ZSTD_deriveBlockSplitsHelper
                │   │   └── 8 samples (0.5%) ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize
                │   │       ├── 4 samples (0.3%) ZSTD_estimateBlockSize_symbolType.constprop.0
                │   │       │   └── 1 sample (0.1%) HIST_countFast_wksp
                │   │       │       └── 1 sample (0.1%) HIST_count_simple
                │   │       └── 4 samples (0.3%) ZSTD_buildBlockEntropyStats
                │   │           ├── 3 samples (0.2%) ZSTD_buildSequencesStatistics
                │   │           │   └── 3 samples (0.2%) HIST_count_parallel_wksp
                │   │           └── 1 sample (0.1%) HUF_optimalTableLog
                │   │               └── 1 sample (0.1%) HUF_buildCTable_wksp
                │   ├── 5 samples (0.3%) ZSTD_compressSeqStore_singleBlock
                │   │   └── 5 samples (0.3%) ZSTD_entropyCompressSeqStore_internal.constprop.0
                │   │       ├── 4 samples (0.3%) ZSTD_encodeSequences
                │   │       └── 1 sample (0.1%) ZSTD_buildSequencesStatistics
                │   │           └── 1 sample (0.1%) ZSTD_buildCTable
                │   │               └── 1 sample (0.1%) FSE_buildCTable_wksp
                │   └── 1 sample (0.1%) ZSTD_deriveSeqStoreChunk
                ├── 285 samples (19.1%) ZSTD_compressEnd_public
                │   └── 285 samples (19.1%) ZSTD_compressContinue_internal
                │       └── 285 samples (19.1%) ZSTD_buildSeqStore
                │           └── 282 samples (18.9%, self 2.4%) ZSTD_compressBlock_opt2
                │               └── 245 samples (16.4%, self 16.3%) ZSTD_btGetAllMatches_noDict_3
                ├── … 1 sample (0.1%) clear_page at [kernel.kallsyms]
                └── 1 sample (0.1%) ZSTD_XXH64_update
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                        | Location            |
| ----: | ------: | ----------------------------------------------- | ------------------- |
| 77.2% |   1,152 | `ZSTD_btGetAllMatches_noDict_3`                 | `./zstd`            |
| 19.1% |     285 | `ZSTD_compressBlock_opt2`                       | `./zstd`            |
|  1.4% |      21 | `ZSTD_litLengthPrice.isra.0`                    | `./zstd`            |
|  0.4% |       6 | `ZSTD_rawLiteralsCost.constprop.0`              | `./zstd`            |
|  0.4% |       6 | `ZSTD_insertBt1`                                | `./zstd`            |
|  0.3% |       5 | `HIST_count_parallel_wksp`                      | `./zstd`            |
|  0.3% |       4 | `ZSTD_optLdm_processMatchCandidate`             | `./zstd`            |
|  0.3% |       4 | `ZSTD_encodeSequences`                          | `./zstd`            |
|  0.2% |       3 | `ZSTD_insertAndFindFirstIndexHash3`             | `./zstd`            |
|  0.1% |       1 | `clear_page`                                    | `[kernel.kallsyms]` |
|  0.1% |       1 | `ZSTD_XXH64_update`                             | `./zstd`            |
|  0.1% |       1 | `HIST_count_simple`                             | `./zstd`            |
|  0.1% |       1 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd`            |
|  0.1% |       1 | `ZSTD_deriveSeqStoreChunk`                      | `./zstd`            |
|  0.1% |       1 | `FSE_buildCTable_wksp`                          | `./zstd`            |
|  0.1% |       1 | `HUF_buildCTable_wksp`                          | `./zstd`            |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                                        | Location |
| ----: | ------: | ----------------------------------------------- | -------- |
| 77.2% |   1,152 | `ZSTD_btGetAllMatches_noDict_3`                 | `./zstd` |
| 19.1% |     285 | `ZSTD_compressBlock_opt2`                       | `./zstd` |
|  1.4% |      21 | `ZSTD_litLengthPrice.isra.0`                    | `./zstd` |
|  0.4% |       6 | `ZSTD_rawLiteralsCost.constprop.0`              | `./zstd` |
|  0.4% |       6 | `ZSTD_insertBt1`                                | `./zstd` |
|  0.3% |       5 | `HIST_count_parallel_wksp`                      | `./zstd` |
|  0.3% |       4 | `ZSTD_optLdm_processMatchCandidate`             | `./zstd` |
|  0.3% |       4 | `ZSTD_encodeSequences`                          | `./zstd` |
|  0.2% |       3 | `ZSTD_insertAndFindFirstIndexHash3`             | `./zstd` |
|  0.1% |       1 | `ZSTD_XXH64_update`                             | `./zstd` |
|  0.1% |       1 | `HIST_count_simple`                             | `./zstd` |
|  0.1% |       1 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |
|  0.1% |       1 | `ZSTD_deriveSeqStoreChunk`                      | `./zstd` |
|  0.1% |       1 | `FSE_buildCTable_wksp`                          | `./zstd` |
|  0.1% |       1 | `HUF_buildCTable_wksp`                          | `./zstd` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |   1,152 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

|     % | Samples | Caller                        | Location |
| ----: | ------: | ----------------------------- | -------- |
| 98.2% |     280 | `ZSTD_buildSeqStore`          | `./zstd` |
|  1.8% |       5 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `ZSTD_litLengthPrice.isra.0` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |      21 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_rawLiteralsCost.constprop.0` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |       6 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_insertBt1` (`./zstd`)

|      % | Samples | Caller                          | Location |
| -----: | ------: | ------------------------------- | -------- |
| 100.0% |       6 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `HIST_count_parallel_wksp` (`./zstd`)

|     % | Samples | Caller                                          | Location |
| ----: | ------: | ----------------------------------------------- | -------- |
| 60.0% |       3 | `ZSTD_buildSequencesStatistics`                 | `./zstd` |
| 40.0% |       2 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |

##### `ZSTD_optLdm_processMatchCandidate` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |       4 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_encodeSequences` (`./zstd`)

|      % | Samples | Caller                                              | Location |
| -----: | ------: | --------------------------------------------------- | -------- |
| 100.0% |       4 | `ZSTD_entropyCompressSeqStore_internal.constprop.0` | `./zstd` |

##### `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |       3 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `clear_page` (`[kernel.kallsyms]`)

|      % | Samples | Caller                     | Location            |
| -----: | ------: | -------------------------- | ------------------- |
| 100.0% |       1 | `vma_alloc_anon_folio_pmd` | `[kernel.kallsyms]` |

##### `ZSTD_XXH64_update` (`./zstd`)

|      % | Samples | Caller                  | Location |
| -----: | ------: | ----------------------- | -------- |
| 100.0% |       1 | `ZSTDMT_compressionJob` | `./zstd` |

##### `HIST_count_simple` (`./zstd`)

|      % | Samples | Caller                | Location |
| -----: | ------: | --------------------- | -------- |
| 100.0% |       1 | `HIST_countFast_wksp` | `./zstd` |

##### `ZSTD_estimateBlockSize_symbolType.constprop.0` (`./zstd`)

|      % | Samples | Caller                                               | Location |
| -----: | ------: | ---------------------------------------------------- | -------- |
| 100.0% |       1 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `ZSTD_deriveSeqStoreChunk` (`./zstd`)

|      % | Samples | Caller                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |       1 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `FSE_buildCTable_wksp` (`./zstd`)

|      % | Samples | Caller             | Location |
| -----: | ------: | ------------------ | -------- |
| 100.0% |       1 | `ZSTD_buildCTable` | `./zstd` |

##### `HUF_buildCTable_wksp` (`./zstd`)

|      % | Samples | Caller                | Location |
| -----: | ------: | --------------------- | -------- |
| 100.0% |       1 | `HUF_optimalTableLog` | `./zstd` |

### Total samples

Functions with the most samples collected within the function and its callees.

|      % | Samples | Function                                             | Location                               |
| -----: | ------: | ---------------------------------------------------- | -------------------------------------- |
| 100.0% |   1,493 | `ZSTDMT_compressionJob`                              | `./zstd`                               |
| 100.0% |   1,493 | `POOL_thread`                                        | `./zstd`                               |
| 100.0% |   1,493 | `libc.so.6[+81a4e]`                                  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 100.0% |   1,493 | `libc.so.6[+eb95a]`                                  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  99.9% |   1,491 | `ZSTD_compressContinue_internal`                     | `./zstd`                               |
|  98.9% |   1,477 | `ZSTD_buildSeqStore`                                 | `./zstd`                               |
|  96.9% |   1,446 | `ZSTD_compressBlock_opt2`                            | `./zstd`                               |
|  77.6% |   1,158 | `ZSTD_btGetAllMatches_noDict_3`                      | `./zstd`                               |
|  19.1% |     285 | `ZSTD_compressEnd_public`                            | `./zstd`                               |
|   1.4% |      21 | `ZSTD_litLengthPrice.isra.0`                         | `./zstd`                               |
|   1.1% |      17 | `ZSTD_compressBlock_btultra2`                        | `./zstd`                               |
|   0.5% |       8 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd`                               |
|   0.5% |       8 | `ZSTD_deriveBlockSplitsHelper`                       | `./zstd`                               |
|   0.4% |       6 | `ZSTD_rawLiteralsCost.constprop.0`                   | `./zstd`                               |
|   0.4% |       6 | `ZSTD_insertBt1`                                     | `./zstd`                               |
|   0.3% |       5 | `ZSTD_entropyCompressSeqStore_internal.constprop.0`  | `./zstd`                               |
|   0.3% |       5 | `ZSTD_compressSeqStore_singleBlock`                  | `./zstd`                               |
|   0.3% |       5 | `HIST_count_parallel_wksp`                           | `./zstd`                               |
|   0.3% |       4 | `ZSTD_estimateBlockSize_symbolType.constprop.0`      | `./zstd`                               |
|   0.3% |       4 | `ZSTD_optLdm_processMatchCandidate`                  | `./zstd`                               |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|      % | Samples | Function                                             | Location |
| -----: | ------: | ---------------------------------------------------- | -------- |
| 100.0% |   1,493 | `ZSTDMT_compressionJob`                              | `./zstd` |
| 100.0% |   1,493 | `POOL_thread`                                        | `./zstd` |
|  99.9% |   1,491 | `ZSTD_compressContinue_internal`                     | `./zstd` |
|  98.9% |   1,477 | `ZSTD_buildSeqStore`                                 | `./zstd` |
|  96.9% |   1,446 | `ZSTD_compressBlock_opt2`                            | `./zstd` |
|  77.6% |   1,158 | `ZSTD_btGetAllMatches_noDict_3`                      | `./zstd` |
|  19.1% |     285 | `ZSTD_compressEnd_public`                            | `./zstd` |
|   1.4% |      21 | `ZSTD_litLengthPrice.isra.0`                         | `./zstd` |
|   1.1% |      17 | `ZSTD_compressBlock_btultra2`                        | `./zstd` |
|   0.5% |       8 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |
|   0.5% |       8 | `ZSTD_deriveBlockSplitsHelper`                       | `./zstd` |
|   0.4% |       6 | `ZSTD_rawLiteralsCost.constprop.0`                   | `./zstd` |
|   0.4% |       6 | `ZSTD_insertBt1`                                     | `./zstd` |
|   0.3% |       5 | `ZSTD_entropyCompressSeqStore_internal.constprop.0`  | `./zstd` |
|   0.3% |       5 | `ZSTD_compressSeqStore_singleBlock`                  | `./zstd` |
|   0.3% |       5 | `HIST_count_parallel_wksp`                           | `./zstd` |
|   0.3% |       4 | `ZSTD_estimateBlockSize_symbolType.constprop.0`      | `./zstd` |
|   0.3% |       4 | `ZSTD_optLdm_processMatchCandidate`                  | `./zstd` |
|   0.3% |       4 | `ZSTD_encodeSequences`                               | `./zstd` |
|   0.3% |       4 | `ZSTD_buildSequencesStatistics`                      | `./zstd` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTDMT_compressionJob` (`./zstd`)

|      % | Samples | Caller        | Location |
| -----: | ------: | ------------- | -------- |
| 100.0% |   1,493 | `POOL_thread` | `./zstd` |

##### `POOL_thread` (`./zstd`)

|      % | Samples | Caller              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |   1,493 | `libc.so.6[+81a4e]` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `libc.so.6[+81a4e]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |   1,493 | `libc.so.6[+eb95a]` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `ZSTD_compressContinue_internal` (`./zstd`)

|     % | Samples | Caller                    | Location |
| ----: | ------: | ------------------------- | -------- |
| 80.9% |   1,206 | `ZSTDMT_compressionJob`   | `./zstd` |
| 19.1% |     285 | `ZSTD_compressEnd_public` | `./zstd` |

##### `ZSTD_buildSeqStore` (`./zstd`)

|      % | Samples | Caller                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |   1,477 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

|     % | Samples | Caller                        | Location |
| ----: | ------: | ----------------------------- | -------- |
| 98.8% |   1,429 | `ZSTD_buildSeqStore`          | `./zstd` |
|  1.2% |      17 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |   1,158 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_compressEnd_public` (`./zstd`)

|      % | Samples | Caller                  | Location |
| -----: | ------: | ----------------------- | -------- |
| 100.0% |     285 | `ZSTDMT_compressionJob` | `./zstd` |

##### `ZSTD_litLengthPrice.isra.0` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |      21 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_compressBlock_btultra2` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |      17 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./zstd`)

|      % | Samples | Caller                         | Location |
| -----: | ------: | ------------------------------ | -------- |
| 100.0% |       8 | `ZSTD_deriveBlockSplitsHelper` | `./zstd` |

##### `ZSTD_deriveBlockSplitsHelper` (`./zstd`)

|      % | Samples | Caller                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |       8 | `ZSTD_compressContinue_internal` | `./zstd` |
|  12.5% |       1 | `ZSTD_deriveBlockSplitsHelper`   | `./zstd` |

##### `ZSTD_rawLiteralsCost.constprop.0` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |       6 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_insertBt1` (`./zstd`)

|      % | Samples | Caller                          | Location |
| -----: | ------: | ------------------------------- | -------- |
| 100.0% |       6 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `ZSTD_entropyCompressSeqStore_internal.constprop.0` (`./zstd`)

|      % | Samples | Caller                              | Location |
| -----: | ------: | ----------------------------------- | -------- |
| 100.0% |       5 | `ZSTD_compressSeqStore_singleBlock` | `./zstd` |

##### `ZSTD_compressSeqStore_singleBlock` (`./zstd`)

|      % | Samples | Caller                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |       5 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `HIST_count_parallel_wksp` (`./zstd`)

|     % | Samples | Caller                                          | Location |
| ----: | ------: | ----------------------------------------------- | -------- |
| 60.0% |       3 | `ZSTD_buildSequencesStatistics`                 | `./zstd` |
| 40.0% |       2 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |

##### `ZSTD_estimateBlockSize_symbolType.constprop.0` (`./zstd`)

|      % | Samples | Caller                                               | Location |
| -----: | ------: | ---------------------------------------------------- | -------- |
| 100.0% |       4 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `ZSTD_optLdm_processMatchCandidate` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |       4 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_encodeSequences` (`./zstd`)

|      % | Samples | Caller                                              | Location |
| -----: | ------: | --------------------------------------------------- | -------- |
| 100.0% |       4 | `ZSTD_entropyCompressSeqStore_internal.constprop.0` | `./zstd` |

##### `ZSTD_buildSequencesStatistics` (`./zstd`)

|     % | Samples | Caller                                              | Location |
| ----: | ------: | --------------------------------------------------- | -------- |
| 75.0% |       3 | `ZSTD_buildBlockEntropyStats`                       | `./zstd` |
| 25.0% |       1 | `ZSTD_entropyCompressSeqStore_internal.constprop.0` | `./zstd` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTDMT_compressionJob` (`./zstd`)

|     % | Samples | Callee                                 | Location |
| ----: | ------: | -------------------------------------- | -------- |
| 80.8% |   1,206 | `ZSTD_compressContinue_internal`       | `./zstd` |
| 19.1% |     285 | `ZSTD_compressEnd_public`              | `./zstd` |
|  0.1% |       1 | `ZSTD_compressBegin_advanced_internal` | `./zstd` |
|  0.1% |       1 | `ZSTD_XXH64_update`                    | `./zstd` |

##### `POOL_thread` (`./zstd`)

|      % | Samples | Callee                  | Location |
| -----: | ------: | ----------------------- | -------- |
| 100.0% |   1,493 | `ZSTDMT_compressionJob` | `./zstd` |

##### `libc.so.6[+81a4e]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee        | Location |
| -----: | ------: | ------------- | -------- |
| 100.0% |   1,493 | `POOL_thread` | `./zstd` |

##### `libc.so.6[+eb95a]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |   1,493 | `libc.so.6[+81a4e]` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `ZSTD_compressContinue_internal` (`./zstd`)

|     % | Samples | Callee                              | Location |
| ----: | ------: | ----------------------------------- | -------- |
| 99.1% |   1,477 | `ZSTD_buildSeqStore`                | `./zstd` |
|  0.5% |       8 | `ZSTD_deriveBlockSplitsHelper`      | `./zstd` |
|  0.3% |       5 | `ZSTD_compressSeqStore_singleBlock` | `./zstd` |
|  0.1% |       1 | `ZSTD_deriveSeqStoreChunk`          | `./zstd` |

##### `ZSTD_buildSeqStore` (`./zstd`)

|     % | Samples | Callee                              | Location |
| ----: | ------: | ----------------------------------- | -------- |
| 96.8% |   1,429 | `ZSTD_compressBlock_opt2`           | `./zstd` |
|  1.4% |      21 | `ZSTD_litLengthPrice.isra.0`        | `./zstd` |
|  1.2% |      17 | `ZSTD_compressBlock_btultra2`       | `./zstd` |
|  0.4% |       6 | `ZSTD_rawLiteralsCost.constprop.0`  | `./zstd` |
|  0.3% |       4 | `ZSTD_optLdm_processMatchCandidate` | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

|     % | Samples | Callee                              | Location |
| ----: | ------: | ----------------------------------- | -------- |
| 80.1% |   1,158 | `ZSTD_btGetAllMatches_noDict_3`     | `./zstd` |
|  0.2% |       3 | `ZSTD_insertAndFindFirstIndexHash3` | `./zstd` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

|    % | Samples | Callee           | Location |
| ---: | ------: | ---------------- | -------- |
| 0.5% |       6 | `ZSTD_insertBt1` | `./zstd` |

##### `ZSTD_compressEnd_public` (`./zstd`)

|      % | Samples | Callee                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |     285 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_compressBlock_btultra2` (`./zstd`)

|      % | Samples | Callee                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |      17 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./zstd`)

|     % | Samples | Callee                                          | Location |
| ----: | ------: | ----------------------------------------------- | -------- |
| 50.0% |       4 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |
| 50.0% |       4 | `ZSTD_buildBlockEntropyStats`                   | `./zstd` |

##### `ZSTD_deriveBlockSplitsHelper` (`./zstd`)

|      % | Samples | Callee                                               | Location |
| -----: | ------: | ---------------------------------------------------- | -------- |
| 100.0% |       8 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |
|  12.5% |       1 | `ZSTD_deriveBlockSplitsHelper`                       | `./zstd` |

##### `ZSTD_entropyCompressSeqStore_internal.constprop.0` (`./zstd`)

|     % | Samples | Callee                          | Location |
| ----: | ------: | ------------------------------- | -------- |
| 80.0% |       4 | `ZSTD_encodeSequences`          | `./zstd` |
| 20.0% |       1 | `ZSTD_buildSequencesStatistics` | `./zstd` |

##### `ZSTD_compressSeqStore_singleBlock` (`./zstd`)

|      % | Samples | Callee                                              | Location |
| -----: | ------: | --------------------------------------------------- | -------- |
| 100.0% |       5 | `ZSTD_entropyCompressSeqStore_internal.constprop.0` | `./zstd` |

##### `ZSTD_estimateBlockSize_symbolType.constprop.0` (`./zstd`)

|     % | Samples | Callee                     | Location |
| ----: | ------: | -------------------------- | -------- |
| 50.0% |       2 | `HIST_count_parallel_wksp` | `./zstd` |
| 25.0% |       1 | `HIST_countFast_wksp`      | `./zstd` |

##### `ZSTD_buildSequencesStatistics` (`./zstd`)

|     % | Samples | Callee                     | Location |
| ----: | ------: | -------------------------- | -------- |
| 75.0% |       3 | `HIST_count_parallel_wksp` | `./zstd` |
| 25.0% |       1 | `ZSTD_buildCTable`         | `./zstd` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `ZSTDMT_compressionJob` (`./zstd`) ← `POOL_thread` ← `libc.so.6[+81a4e]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `libc.so.6[+eb95a]`

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 60.0% |     896 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                         |
| 16.3% |     244 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                           |
| 16.3% |     244 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                                                                                                                                                                                                                                             |
|  2.4% |      36 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                                                                                                                                                                                                                                                                               |
|  1.2% |      18 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                        |
|  0.8% |      12 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                         |
|  0.4% |       6 | `ZSTD_rawLiteralsCost.constprop.0` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                  |
|  0.3% |       5 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                           |
|  0.3% |       5 | `ZSTD_insertBt1` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                      |
|  0.3% |       4 | `ZSTD_optLdm_processMatchCandidate` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                 |
|  0.3% |       4 | `ZSTD_encodeSequences` (`./zstd`) ← `ZSTD_entropyCompressSeqStore_internal.constprop.0` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                         |
|  0.2% |       3 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_buildSequencesStatistics` ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                       |
|  0.2% |       3 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                                                                                                                                                                                                                                                                            |
|  0.1% |       2 | `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                     |
|  0.1% |       2 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_estimateBlockSize_symbolType.constprop.0` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                       |
|  0.1% |       1 | `clear_page` (`[kernel.kallsyms]`) ← `vma_alloc_anon_folio_pmd` ← `do_huge_pmd_anonymous_page` ← `__handle_mm_fault` ← `handle_mm_fault` ← `do_page_fault` ← `do_translation_fault` ← `do_mem_abort` ← `el0_da` ← `el0t_64_sync_handler` ← `el0t_64_sync` ← `libc.so.6[+9e092]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `ZSTD_resetCCtx_internal` (`./zstd`) ← `ZSTD_compressBegin_internal` ← `ZSTD_compressBegin_advanced_internal` |
|  0.1% |       1 | `ZSTD_XXH64_update` (`./zstd`)                                                                                                                                                                                                                                                                                                                                                                                                           |
|  0.1% |       1 | `HIST_count_simple` (`./zstd`) ← `HIST_countFast_wksp` ← `ZSTD_estimateBlockSize_symbolType.constprop.0` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                                                                                                   |
|  0.1% |       1 | `ZSTD_deriveSeqStoreChunk` (`./zstd`) ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                                 |
|  0.1% |       1 | `ZSTD_estimateBlockSize_symbolType.constprop.0` (`./zstd`) ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                    |
