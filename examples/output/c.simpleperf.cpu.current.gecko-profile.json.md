# Sampling profile

Collected 1,677 samples in a 1.68s recording.

| Category |     % | Samples |
| -------- | ----: | ------: |
| Ours     | 99.9% |   1,675 |
| Native   |  0.1% |       1 |
| Kernel   |  0.1% |       1 |

Paths starting with `./` or `../` are relative to `/src/zstd/programs/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 1,677 samples (100.0%) libc.so.6[+eb95a] at /usr/lib/aarch64-linux-gnu/libc.so.6
    └── 1,677 samples (100.0%) libc.so.6[+81a4e]
        └── 1,677 samples (100.0%) POOL_thread at ./zstd
            └── 1,677 samples (100.0%) ZSTDMT_compressionJob
                ├── 1,399 samples (83.4%) ZSTD_compressContinue_internal
                │   ├── 1,387 samples (82.7%) ZSTD_buildSeqStore
                │   │   ├── 1,341 samples (80.0%, self 15.1%, self 17.6% globally) ZSTD_compressBlock_opt2
                │   │   │   ├── 1,084 samples (64.6%, self 64.5%, self 79.1% globally) ZSTD_btGetAllMatches_noDict_3
                │   │   │   └── 4 samples (0.2%) ZSTD_insertAndFindFirstIndexHash3
                │   │   ├── 19 samples (1.1%) ZSTD_compressBlock_btultra2
                │   │   │   └── 18 samples (1.1%) ZSTD_compressBlock_opt2
                │   │   │       └── 13 samples (0.8%) ZSTD_btGetAllMatches_noDict_3
                │   │   ├── 16 samples (1.0%) ZSTD_litLengthPrice.isra.0
                │   │   ├── 7 samples (0.4%) ZSTD_rawLiteralsCost.constprop.0
                │   │   ├── 3 samples (0.2%) ZSTD_optLdm_processMatchCandidate
                │   │   └── 1 sample (0.1%) ZSTD_updateStats
                │   ├── … 8 samples (0.5%) ZSTD_buildBlockEntropyStats at ./zstd
                │   │   ├── 3 samples (0.2%) ZSTD_buildSequencesStatistics
                │   │   │   ├── 2 samples (0.1%) HIST_count_parallel_wksp
                │   │   │   └── 1 sample (0.1%) ZSTD_buildCTable
                │   │   │       └── 1 sample (0.1%) FSE_buildCTable_wksp
                │   │   ├── 3 samples (0.2%) HUF_optimalTableLog
                │   │   │   ├── 2 samples (0.1%) HUF_writeCTable_wksp
                │   │   │   │   ├── 1 sample (0.1%) FSE_writeNCount_generic
                │   │   │   │   └── 1 sample (0.1%) HIST_count_simple
                │   │   │   └── 1 sample (0.1%) HUF_buildCTable_wksp
                │   │   └── 1 sample (0.1%) ZSTD_seqToCodes
                │   ├── 2 samples (0.1%) ZSTD_splitBlock
                │   │   └── 2 samples (0.1%) ZSTD_recordFingerprint_1
                │   └── … 1 sample (0.1%) ZSTD_encodeSequences at ./zstd
                ├── 276 samples (16.5%) ZSTD_compressEnd_public
                │   └── 276 samples (16.5%) ZSTD_compressContinue_internal
                │       └── 276 samples (16.5%) ZSTD_buildSeqStore
                │           └── 273 samples (16.3%, self 2.2%) ZSTD_compressBlock_opt2
                │               └── 235 samples (14.0%, self 13.8%) ZSTD_btGetAllMatches_noDict_3
                │                   └── 3 samples (0.2%) ZSTD_insertBt1
                └── … 2 samples (0.1%) ZSTD_resetCCtx_internal at ./zstd
                    ├── 1 sample (0.1%) libc.so.6[+9e090] at /usr/lib/aarch64-linux-gnu/libc.so.6
                    └── … 1 sample (0.1%) mod_node_page_state at [kernel.kallsyms]
                        └── 1 sample (0.1%) mod_node_state
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                            | Location                               |
| ----: | ------: | ----------------------------------- | -------------------------------------- |
| 79.1% |   1,327 | `ZSTD_btGetAllMatches_noDict_3`     | `./zstd`                               |
| 17.6% |     295 | `ZSTD_compressBlock_opt2`           | `./zstd`                               |
|  1.1% |      19 | `ZSTD_litLengthPrice.isra.0`        | `./zstd`                               |
|  0.4% |       7 | `ZSTD_rawLiteralsCost.constprop.0`  | `./zstd`                               |
|  0.3% |       5 | `ZSTD_insertAndFindFirstIndexHash3` | `./zstd`                               |
|  0.3% |       5 | `ZSTD_insertBt1`                    | `./zstd`                               |
|  0.2% |       4 | `ZSTD_optLdm_processMatchCandidate` | `./zstd`                               |
|  0.2% |       3 | `HIST_count_parallel_wksp`          | `./zstd`                               |
|  0.1% |       2 | `ZSTD_recordFingerprint_1`          | `./zstd`                               |
|  0.1% |       2 | `HUF_buildCTable_wksp`              | `./zstd`                               |
|  0.1% |       1 | `libc.so.6[+9e090]`                 | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       1 | `mod_node_state`                    | `[kernel.kallsyms]`                    |
|  0.1% |       1 | `ZSTD_updateStats`                  | `./zstd`                               |
|  0.1% |       1 | `FSE_writeNCount_generic`           | `./zstd`                               |
|  0.1% |       1 | `HIST_count_simple`                 | `./zstd`                               |
|  0.1% |       1 | `FSE_buildCTable_wksp`              | `./zstd`                               |
|  0.1% |       1 | `ZSTD_encodeSequences`              | `./zstd`                               |
|  0.1% |       1 | `ZSTD_seqToCodes`                   | `./zstd`                               |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                            | Location |
| ----: | ------: | ----------------------------------- | -------- |
| 79.1% |   1,327 | `ZSTD_btGetAllMatches_noDict_3`     | `./zstd` |
| 17.6% |     295 | `ZSTD_compressBlock_opt2`           | `./zstd` |
|  1.1% |      19 | `ZSTD_litLengthPrice.isra.0`        | `./zstd` |
|  0.4% |       7 | `ZSTD_rawLiteralsCost.constprop.0`  | `./zstd` |
|  0.3% |       5 | `ZSTD_insertAndFindFirstIndexHash3` | `./zstd` |
|  0.3% |       5 | `ZSTD_insertBt1`                    | `./zstd` |
|  0.2% |       4 | `ZSTD_optLdm_processMatchCandidate` | `./zstd` |
|  0.2% |       3 | `HIST_count_parallel_wksp`          | `./zstd` |
|  0.1% |       2 | `ZSTD_recordFingerprint_1`          | `./zstd` |
|  0.1% |       2 | `HUF_buildCTable_wksp`              | `./zstd` |
|  0.1% |       1 | `ZSTD_updateStats`                  | `./zstd` |
|  0.1% |       1 | `FSE_writeNCount_generic`           | `./zstd` |
|  0.1% |       1 | `HIST_count_simple`                 | `./zstd` |
|  0.1% |       1 | `FSE_buildCTable_wksp`              | `./zstd` |
|  0.1% |       1 | `ZSTD_encodeSequences`              | `./zstd` |
|  0.1% |       1 | `ZSTD_seqToCodes`                   | `./zstd` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |   1,327 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

|     % | Samples | Caller                        | Location |
| ----: | ------: | ----------------------------- | -------- |
| 98.3% |     290 | `ZSTD_buildSeqStore`          | `./zstd` |
|  1.7% |       5 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `ZSTD_litLengthPrice.isra.0` (`./zstd`)

|     % | Samples | Caller                        | Location |
| ----: | ------: | ----------------------------- | -------- |
| 94.7% |      18 | `ZSTD_buildSeqStore`          | `./zstd` |
|  5.3% |       1 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `ZSTD_rawLiteralsCost.constprop.0` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |       7 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |       5 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_insertBt1` (`./zstd`)

|      % | Samples | Caller                          | Location |
| -----: | ------: | ------------------------------- | -------- |
| 100.0% |       5 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `ZSTD_optLdm_processMatchCandidate` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |       4 | `ZSTD_buildSeqStore` | `./zstd` |

##### `HIST_count_parallel_wksp` (`./zstd`)

|     % | Samples | Caller                                          | Location |
| ----: | ------: | ----------------------------------------------- | -------- |
| 66.7% |       2 | `ZSTD_buildSequencesStatistics`                 | `./zstd` |
| 33.3% |       1 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |

##### `ZSTD_recordFingerprint_1` (`./zstd`)

|      % | Samples | Caller            | Location |
| -----: | ------: | ----------------- | -------- |
| 100.0% |       2 | `ZSTD_splitBlock` | `./zstd` |

##### `HUF_buildCTable_wksp` (`./zstd`)

|     % | Samples | Caller                        | Location |
| ----: | ------: | ----------------------------- | -------- |
| 50.0% |       1 | `HUF_optimalTableLog`         | `./zstd` |
| 50.0% |       1 | `ZSTD_buildBlockEntropyStats` | `./zstd` |

##### `libc.so.6[+9e090]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |       1 | `ZSTD_resetCCtx_internal` | `./zstd` |

##### `mod_node_state` (`[kernel.kallsyms]`)

|      % | Samples | Caller                | Location            |
| -----: | ------: | --------------------- | ------------------- |
| 100.0% |       1 | `mod_node_page_state` | `[kernel.kallsyms]` |

##### `ZSTD_updateStats` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |       1 | `ZSTD_buildSeqStore` | `./zstd` |

##### `FSE_writeNCount_generic` (`./zstd`)

|      % | Samples | Caller                 | Location |
| -----: | ------: | ---------------------- | -------- |
| 100.0% |       1 | `HUF_writeCTable_wksp` | `./zstd` |

##### `HIST_count_simple` (`./zstd`)

|      % | Samples | Caller                 | Location |
| -----: | ------: | ---------------------- | -------- |
| 100.0% |       1 | `HUF_writeCTable_wksp` | `./zstd` |

##### `FSE_buildCTable_wksp` (`./zstd`)

|      % | Samples | Caller             | Location |
| -----: | ------: | ------------------ | -------- |
| 100.0% |       1 | `ZSTD_buildCTable` | `./zstd` |

##### `ZSTD_encodeSequences` (`./zstd`)

|      % | Samples | Caller                                  | Location |
| -----: | ------: | --------------------------------------- | -------- |
| 100.0% |       1 | `ZSTD_entropyCompressSeqStore_internal` | `./zstd` |

##### `ZSTD_seqToCodes` (`./zstd`)

|      % | Samples | Caller                        | Location |
| -----: | ------: | ----------------------------- | -------- |
| 100.0% |       1 | `ZSTD_buildBlockEntropyStats` | `./zstd` |

### Total samples

Functions with the most samples collected within the function and its callees.

|      % | Samples | Function                                             | Location                               |
| -----: | ------: | ---------------------------------------------------- | -------------------------------------- |
| 100.0% |   1,677 | `ZSTDMT_compressionJob`                              | `./zstd`                               |
| 100.0% |   1,677 | `POOL_thread`                                        | `./zstd`                               |
| 100.0% |   1,677 | `libc.so.6[+81a4e]`                                  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 100.0% |   1,677 | `libc.so.6[+eb95a]`                                  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  99.9% |   1,675 | `ZSTD_compressContinue_internal`                     | `./zstd`                               |
|  99.2% |   1,663 | `ZSTD_buildSeqStore`                                 | `./zstd`                               |
|  97.3% |   1,632 | `ZSTD_compressBlock_opt2`                            | `./zstd`                               |
|  79.4% |   1,332 | `ZSTD_btGetAllMatches_noDict_3`                      | `./zstd`                               |
|  16.5% |     276 | `ZSTD_compressEnd_public`                            | `./zstd`                               |
|   1.1% |      19 | `ZSTD_compressBlock_btultra2`                        | `./zstd`                               |
|   1.1% |      19 | `ZSTD_litLengthPrice.isra.0`                         | `./zstd`                               |
|   0.5% |       9 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd`                               |
|   0.5% |       9 | `ZSTD_deriveBlockSplitsHelper`                       | `./zstd`                               |
|   0.5% |       8 | `ZSTD_buildBlockEntropyStats`                        | `./zstd`                               |
|   0.4% |       7 | `ZSTD_rawLiteralsCost.constprop.0`                   | `./zstd`                               |
|   0.3% |       5 | `ZSTD_insertAndFindFirstIndexHash3`                  | `./zstd`                               |
|   0.3% |       5 | `ZSTD_insertBt1`                                     | `./zstd`                               |
|   0.2% |       4 | `ZSTD_optLdm_processMatchCandidate`                  | `./zstd`                               |
|   0.2% |       3 | `HUF_optimalTableLog`                                | `./zstd`                               |
|   0.2% |       3 | `HIST_count_parallel_wksp`                           | `./zstd`                               |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|      % | Samples | Function                                             | Location |
| -----: | ------: | ---------------------------------------------------- | -------- |
| 100.0% |   1,677 | `ZSTDMT_compressionJob`                              | `./zstd` |
| 100.0% |   1,677 | `POOL_thread`                                        | `./zstd` |
|  99.9% |   1,675 | `ZSTD_compressContinue_internal`                     | `./zstd` |
|  99.2% |   1,663 | `ZSTD_buildSeqStore`                                 | `./zstd` |
|  97.3% |   1,632 | `ZSTD_compressBlock_opt2`                            | `./zstd` |
|  79.4% |   1,332 | `ZSTD_btGetAllMatches_noDict_3`                      | `./zstd` |
|  16.5% |     276 | `ZSTD_compressEnd_public`                            | `./zstd` |
|   1.1% |      19 | `ZSTD_compressBlock_btultra2`                        | `./zstd` |
|   1.1% |      19 | `ZSTD_litLengthPrice.isra.0`                         | `./zstd` |
|   0.5% |       9 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |
|   0.5% |       9 | `ZSTD_deriveBlockSplitsHelper`                       | `./zstd` |
|   0.5% |       8 | `ZSTD_buildBlockEntropyStats`                        | `./zstd` |
|   0.4% |       7 | `ZSTD_rawLiteralsCost.constprop.0`                   | `./zstd` |
|   0.3% |       5 | `ZSTD_insertAndFindFirstIndexHash3`                  | `./zstd` |
|   0.3% |       5 | `ZSTD_insertBt1`                                     | `./zstd` |
|   0.2% |       4 | `ZSTD_optLdm_processMatchCandidate`                  | `./zstd` |
|   0.2% |       3 | `HUF_optimalTableLog`                                | `./zstd` |
|   0.2% |       3 | `HIST_count_parallel_wksp`                           | `./zstd` |
|   0.2% |       3 | `ZSTD_buildSequencesStatistics`                      | `./zstd` |
|   0.1% |       2 | `ZSTD_resetCCtx_internal`                            | `./zstd` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTDMT_compressionJob` (`./zstd`)

|      % | Samples | Caller        | Location |
| -----: | ------: | ------------- | -------- |
| 100.0% |   1,677 | `POOL_thread` | `./zstd` |

##### `POOL_thread` (`./zstd`)

|      % | Samples | Caller              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |   1,677 | `libc.so.6[+81a4e]` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `libc.so.6[+81a4e]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |   1,677 | `libc.so.6[+eb95a]` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `ZSTD_compressContinue_internal` (`./zstd`)

|     % | Samples | Caller                    | Location |
| ----: | ------: | ------------------------- | -------- |
| 83.5% |   1,399 | `ZSTDMT_compressionJob`   | `./zstd` |
| 16.5% |     276 | `ZSTD_compressEnd_public` | `./zstd` |

##### `ZSTD_buildSeqStore` (`./zstd`)

|      % | Samples | Caller                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |   1,663 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

|     % | Samples | Caller                        | Location |
| ----: | ------: | ----------------------------- | -------- |
| 98.9% |   1,614 | `ZSTD_buildSeqStore`          | `./zstd` |
|  1.1% |      18 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |   1,332 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_compressEnd_public` (`./zstd`)

|      % | Samples | Caller                  | Location |
| -----: | ------: | ----------------------- | -------- |
| 100.0% |     276 | `ZSTDMT_compressionJob` | `./zstd` |

##### `ZSTD_compressBlock_btultra2` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |      19 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_litLengthPrice.isra.0` (`./zstd`)

|     % | Samples | Caller                        | Location |
| ----: | ------: | ----------------------------- | -------- |
| 94.7% |      18 | `ZSTD_buildSeqStore`          | `./zstd` |
|  5.3% |       1 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./zstd`)

|      % | Samples | Caller                         | Location |
| -----: | ------: | ------------------------------ | -------- |
| 100.0% |       9 | `ZSTD_deriveBlockSplitsHelper` | `./zstd` |

##### `ZSTD_deriveBlockSplitsHelper` (`./zstd`)

|      % | Samples | Caller                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |       9 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_buildBlockEntropyStats` (`./zstd`)

|      % | Samples | Caller                                               | Location |
| -----: | ------: | ---------------------------------------------------- | -------- |
| 100.0% |       8 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `ZSTD_rawLiteralsCost.constprop.0` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |       7 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`)

|      % | Samples | Caller                    | Location |
| -----: | ------: | ------------------------- | -------- |
| 100.0% |       5 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_insertBt1` (`./zstd`)

|      % | Samples | Caller                          | Location |
| -----: | ------: | ------------------------------- | -------- |
| 100.0% |       5 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `ZSTD_optLdm_processMatchCandidate` (`./zstd`)

|      % | Samples | Caller               | Location |
| -----: | ------: | -------------------- | -------- |
| 100.0% |       4 | `ZSTD_buildSeqStore` | `./zstd` |

##### `HUF_optimalTableLog` (`./zstd`)

|      % | Samples | Caller                        | Location |
| -----: | ------: | ----------------------------- | -------- |
| 100.0% |       3 | `ZSTD_buildBlockEntropyStats` | `./zstd` |

##### `HIST_count_parallel_wksp` (`./zstd`)

|     % | Samples | Caller                                          | Location |
| ----: | ------: | ----------------------------------------------- | -------- |
| 66.7% |       2 | `ZSTD_buildSequencesStatistics`                 | `./zstd` |
| 33.3% |       1 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |

##### `ZSTD_buildSequencesStatistics` (`./zstd`)

|      % | Samples | Caller                        | Location |
| -----: | ------: | ----------------------------- | -------- |
| 100.0% |       3 | `ZSTD_buildBlockEntropyStats` | `./zstd` |

##### `ZSTD_resetCCtx_internal` (`./zstd`)

|      % | Samples | Caller                        | Location |
| -----: | ------: | ----------------------------- | -------- |
| 100.0% |       2 | `ZSTD_compressBegin_internal` | `./zstd` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTDMT_compressionJob` (`./zstd`)

|     % | Samples | Callee                                 | Location |
| ----: | ------: | -------------------------------------- | -------- |
| 83.4% |   1,399 | `ZSTD_compressContinue_internal`       | `./zstd` |
| 16.5% |     276 | `ZSTD_compressEnd_public`              | `./zstd` |
|  0.1% |       2 | `ZSTD_compressBegin_advanced_internal` | `./zstd` |

##### `POOL_thread` (`./zstd`)

|      % | Samples | Callee                  | Location |
| -----: | ------: | ----------------------- | -------- |
| 100.0% |   1,677 | `ZSTDMT_compressionJob` | `./zstd` |

##### `libc.so.6[+81a4e]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee        | Location |
| -----: | ------: | ------------- | -------- |
| 100.0% |   1,677 | `POOL_thread` | `./zstd` |

##### `libc.so.6[+eb95a]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee              | Location                               |
| -----: | ------: | ------------------- | -------------------------------------- |
| 100.0% |   1,677 | `libc.so.6[+81a4e]` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `ZSTD_compressContinue_internal` (`./zstd`)

|     % | Samples | Callee                              | Location |
| ----: | ------: | ----------------------------------- | -------- |
| 99.3% |   1,663 | `ZSTD_buildSeqStore`                | `./zstd` |
|  0.5% |       9 | `ZSTD_deriveBlockSplitsHelper`      | `./zstd` |
|  0.1% |       2 | `ZSTD_splitBlock`                   | `./zstd` |
|  0.1% |       1 | `ZSTD_compressSeqStore_singleBlock` | `./zstd` |

##### `ZSTD_buildSeqStore` (`./zstd`)

|     % | Samples | Callee                              | Location |
| ----: | ------: | ----------------------------------- | -------- |
| 97.1% |   1,614 | `ZSTD_compressBlock_opt2`           | `./zstd` |
|  1.1% |      19 | `ZSTD_compressBlock_btultra2`       | `./zstd` |
|  1.1% |      18 | `ZSTD_litLengthPrice.isra.0`        | `./zstd` |
|  0.4% |       7 | `ZSTD_rawLiteralsCost.constprop.0`  | `./zstd` |
|  0.2% |       4 | `ZSTD_optLdm_processMatchCandidate` | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

|     % | Samples | Callee                              | Location |
| ----: | ------: | ----------------------------------- | -------- |
| 81.6% |   1,332 | `ZSTD_btGetAllMatches_noDict_3`     | `./zstd` |
|  0.3% |       5 | `ZSTD_insertAndFindFirstIndexHash3` | `./zstd` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

|    % | Samples | Callee           | Location |
| ---: | ------: | ---------------- | -------- |
| 0.4% |       5 | `ZSTD_insertBt1` | `./zstd` |

##### `ZSTD_compressEnd_public` (`./zstd`)

|      % | Samples | Callee                           | Location |
| -----: | ------: | -------------------------------- | -------- |
| 100.0% |     276 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_compressBlock_btultra2` (`./zstd`)

|     % | Samples | Callee                       | Location |
| ----: | ------: | ---------------------------- | -------- |
| 94.7% |      18 | `ZSTD_compressBlock_opt2`    | `./zstd` |
|  5.3% |       1 | `ZSTD_litLengthPrice.isra.0` | `./zstd` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./zstd`)

|     % | Samples | Callee                                          | Location |
| ----: | ------: | ----------------------------------------------- | -------- |
| 88.9% |       8 | `ZSTD_buildBlockEntropyStats`                   | `./zstd` |
| 11.1% |       1 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |

##### `ZSTD_deriveBlockSplitsHelper` (`./zstd`)

|      % | Samples | Callee                                               | Location |
| -----: | ------: | ---------------------------------------------------- | -------- |
| 100.0% |       9 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `ZSTD_buildBlockEntropyStats` (`./zstd`)

|     % | Samples | Callee                          | Location |
| ----: | ------: | ------------------------------- | -------- |
| 37.5% |       3 | `HUF_optimalTableLog`           | `./zstd` |
| 37.5% |       3 | `ZSTD_buildSequencesStatistics` | `./zstd` |
| 12.5% |       1 | `ZSTD_seqToCodes`               | `./zstd` |
| 12.5% |       1 | `HUF_buildCTable_wksp`          | `./zstd` |

##### `HUF_optimalTableLog` (`./zstd`)

|     % | Samples | Callee                 | Location |
| ----: | ------: | ---------------------- | -------- |
| 66.7% |       2 | `HUF_writeCTable_wksp` | `./zstd` |
| 33.3% |       1 | `HUF_buildCTable_wksp` | `./zstd` |

##### `ZSTD_buildSequencesStatistics` (`./zstd`)

|     % | Samples | Callee                     | Location |
| ----: | ------: | -------------------------- | -------- |
| 66.7% |       2 | `HIST_count_parallel_wksp` | `./zstd` |
| 33.3% |       1 | `ZSTD_buildCTable`         | `./zstd` |

##### `ZSTD_resetCCtx_internal` (`./zstd`)

|     % | Samples | Callee              | Location                               |
| ----: | ------: | ------------------- | -------------------------------------- |
| 50.0% |       1 | `libc.so.6[+9e090]` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 50.0% |       1 | `libc.so.6[+9e092]` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `ZSTDMT_compressionJob` (`./zstd`) ← `POOL_thread` ← `libc.so.6[+81a4e]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `libc.so.6[+eb95a]`

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 64.5% |   1,082 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                    |
| 15.1% |     253 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                                                      |
| 13.8% |     232 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                                                                                                                                                                                                                                                                                        |
|  2.2% |      37 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                                                                                                                                                                                                                                                                                                                          |
|  1.0% |      16 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                                                   |
|  0.8% |      13 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                    |
|  0.4% |       7 | `ZSTD_rawLiteralsCost.constprop.0` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                                             |
|  0.3% |       5 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                      |
|  0.2% |       4 | `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                |
|  0.2% |       3 | `ZSTD_optLdm_processMatchCandidate` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                                            |
|  0.2% |       3 | `ZSTD_insertBt1` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                                                                                                                                                                                                                                                                     |
|  0.1% |       2 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_buildSequencesStatistics` ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                  |
|  0.1% |       2 | `ZSTD_recordFingerprint_1` (`./zstd`) ← `ZSTD_splitBlock` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                                                        |
|  0.1% |       2 | `ZSTD_insertBt1` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                 |
|  0.1% |       2 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                                                                                                                                                                                                                                                                                                                       |
|  0.1% |       1 | `libc.so.6[+9e090]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `ZSTD_resetCCtx_internal` (`./zstd`) ← `ZSTD_compressBegin_internal` ← `ZSTD_compressBegin_advanced_internal`                                                                                                                                                                                                                                                                                                        |
|  0.1% |       1 | `mod_node_state` (`[kernel.kallsyms]`) ← `mod_node_page_state` ← `lruvec_stat_mod_folio` ← `__folio_mod_stat` ← `folio_add_new_anon_rmap` ← `__handle_mm_fault` ← `handle_mm_fault` ← `do_page_fault` ← `do_translation_fault` ← `do_mem_abort` ← `el0_da` ← `el0t_64_sync_handler` ← `el0t_64_sync` ← `libc.so.6[+9e092]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `ZSTD_resetCCtx_internal` (`./zstd`) ← `ZSTD_compressBegin_internal` ← `ZSTD_compressBegin_advanced_internal` |
|  0.1% |       1 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                   |
|  0.1% |       1 | `ZSTD_updateStats` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.1% |       1 | `FSE_writeNCount_generic` (`./zstd`) ← `HUF_writeCTable_wksp` ← `HUF_optimalTableLog` ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                    |
