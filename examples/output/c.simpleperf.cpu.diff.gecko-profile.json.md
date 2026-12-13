# Sampling profile diff

Collected 1,493 → 1,677 samples (+184 samples, +12.3%) in a 1.49s → 1.68s recording.

| Category | Change | Delta |           % |       Samples |
| -------- | -----: | ----: | ----------: | ------------: |
| Ours     | +12.3% |  +183 |       99.9% | 1,492 → 1,675 |
| Kernel   |   0.0% |     0 |        0.1% |             1 |
| Native   |    new |    +1 | 0.0% → 0.1% |         0 → 1 |

Paths starting with `./` or `../` are relative to `/src/zstd/programs/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 1,493 → 1,677 samples (100.0%) libc.so.6[+eb95a] at /usr/lib/aarch64-linux-gnu/libc.so.6
    └── 1,493 → 1,677 samples (100.0%) libc.so.6[+81a4e]
        └── 1,493 → 1,677 samples (100.0%) POOL_thread at ./zstd
            └── 1,493 → 1,677 samples (100.0%) ZSTDMT_compressionJob
                ├── 1,206 → 1,399 samples (80.8% → 83.4%) ZSTD_compressContinue_internal
                │   ├── 1,192 → 1,387 samples (79.8% → 82.7%) ZSTD_buildSeqStore
                │   │   ├── 1,147 → 1,341 samples (76.8% → 80.0%, self 16.3% → 15.1%, self 19.1% → 17.6% globally) ZSTD_compressBlock_opt2
                │   │   │   ├── 901 → 1,084 samples (60.3% → 64.6%, self 60.0% → 64.5%, self 77.2% → 79.1% globally) ZSTD_btGetAllMatches_noDict_3
                │   │   │   │   └── 5 → 2 samples (0.3% → 0.1%) ZSTD_insertBt1
                │   │   │   └── 2 → 4 samples (0.1% → 0.2%) ZSTD_insertAndFindFirstIndexHash3
                │   │   ├── 17 → 19 samples (1.1%) ZSTD_compressBlock_btultra2
                │   │   │   └── 17 → 18 samples (1.1%) ZSTD_compressBlock_opt2
                │   │   │       └── 12 → 13 samples (0.8%) ZSTD_btGetAllMatches_noDict_3
                │   │   ├── 18 → 16 samples (1.2% → 1.0%) ZSTD_litLengthPrice.isra.0
                │   │   ├── 6 → 7 samples (0.4%) ZSTD_rawLiteralsCost.constprop.0
                │   │   └── 0 → 1 sample (0.0% → 0.1%) ZSTD_updateStats
                │   ├── 8 → 9 samples (0.5%) ZSTD_deriveBlockSplitsHelper
                │   │   └── 8 → 9 samples (0.5%) ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize
                │   │       ├── 4 → 8 samples (0.3% → 0.5%) ZSTD_buildBlockEntropyStats
                │   │       │   ├── 3 samples (0.2%) ZSTD_buildSequencesStatistics
                │   │       │   │   └── 3 → 2 samples (0.2% → 0.1%) HIST_count_parallel_wksp
                │   │       │   ├── 0 → 1 sample (0.0% → 0.1%) HUF_buildCTable_wksp
                │   │       │   ├── … 0 → 1 sample (0.0% → 0.1%) FSE_writeNCount_generic at ./zstd
                │   │       │   └── 0 → 1 sample (0.0% → 0.1%) ZSTD_seqToCodes
                │   │       └── 4 → 1 sample (0.3% → 0.1%) ZSTD_estimateBlockSize_symbolType.constprop.0
                │   ├── … 4 → 0 samples (0.3% → 0.0%) ZSTD_encodeSequences at ./zstd
                │   ├── 0 → 2 samples (0.0% → 0.1%) ZSTD_splitBlock
                │   │   └── 0 → 2 samples (0.0% → 0.1%) ZSTD_recordFingerprint_1
                │   └── 1 → 0 samples (0.1% → 0.0%) ZSTD_deriveSeqStoreChunk
                ├── 285 → 276 samples (19.1% → 16.5%) ZSTD_compressEnd_public
                │   └── 285 → 276 samples (19.1% → 16.5%) ZSTD_compressContinue_internal
                │       └── 285 → 276 samples (19.1% → 16.5%) ZSTD_buildSeqStore
                │           └── 282 → 273 samples (18.9% → 16.3%, self 2.4% → 2.2%) ZSTD_compressBlock_opt2
                │               └── 245 → 235 samples (16.4% → 14.0%, self 16.3% → 13.8%) ZSTD_btGetAllMatches_noDict_3
                ├── … 1 → 2 samples (0.1%) ZSTD_resetCCtx_internal at ./zstd
                │   ├── … 1 sample (0.1%) __handle_mm_fault at [kernel.kallsyms]
                │   │   ├── … 1 → 0 samples (0.1% → 0.0%) clear_page at [kernel.kallsyms]
                │   │   └── … 0 → 1 sample (0.0% → 0.1%) mod_node_state at [kernel.kallsyms]
                │   └── 0 → 1 sample (0.0% → 0.1%) libc.so.6[+9e090] at /usr/lib/aarch64-linux-gnu/libc.so.6
                └── 1 → 0 samples (0.1% → 0.0%) ZSTD_XXH64_update
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |       Samples | Function                            | Location                               |
| ------: | ----: | ------------: | ------------: | ----------------------------------- | -------------------------------------- |
|  +15.2% |  +175 | 77.2% → 79.1% | 1,152 → 1,327 | `ZSTD_btGetAllMatches_noDict_3`     | `./zstd`                               |
|   +3.5% |   +10 | 19.1% → 17.6% |     285 → 295 | `ZSTD_compressBlock_opt2`           | `./zstd`                               |
|  +66.7% |    +2 |   0.2% → 0.3% |         3 → 5 | `ZSTD_insertAndFindFirstIndexHash3` | `./zstd`                               |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `ZSTD_recordFingerprint_1`          | `./zstd`                               |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `FSE_writeNCount_generic`           | `./zstd`                               |
| +100.0% |    +1 |          0.1% |         1 → 2 | `HUF_buildCTable_wksp`              | `./zstd`                               |
|  +16.7% |    +1 |          0.4% |         6 → 7 | `ZSTD_rawLiteralsCost.constprop.0`  | `./zstd`                               |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `ZSTD_seqToCodes`                   | `./zstd`                               |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `ZSTD_updateStats`                  | `./zstd`                               |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `libc.so.6[+9e090]`                 | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `mod_node_state`                    | `[kernel.kallsyms]`                    |

##### Ours

|  Change | Delta |             % |       Samples | Function                            | Location |
| ------: | ----: | ------------: | ------------: | ----------------------------------- | -------- |
|  +15.2% |  +175 | 77.2% → 79.1% | 1,152 → 1,327 | `ZSTD_btGetAllMatches_noDict_3`     | `./zstd` |
|   +3.5% |   +10 | 19.1% → 17.6% |     285 → 295 | `ZSTD_compressBlock_opt2`           | `./zstd` |
|  +66.7% |    +2 |   0.2% → 0.3% |         3 → 5 | `ZSTD_insertAndFindFirstIndexHash3` | `./zstd` |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `ZSTD_recordFingerprint_1`          | `./zstd` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `FSE_writeNCount_generic`           | `./zstd` |
| +100.0% |    +1 |          0.1% |         1 → 2 | `HUF_buildCTable_wksp`              | `./zstd` |
|  +16.7% |    +1 |          0.4% |         6 → 7 | `ZSTD_rawLiteralsCost.constprop.0`  | `./zstd` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `ZSTD_seqToCodes`                   | `./zstd` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `ZSTD_updateStats`                  | `./zstd` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                        | Location            |
| ------: | ----: | ----------: | ------: | ----------------------------------------------- | ------------------- |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `ZSTD_encodeSequences`                          | `./zstd`            |
|  -40.0% |    -2 | 0.3% → 0.2% |   5 → 3 | `HIST_count_parallel_wksp`                      | `./zstd`            |
|   -9.5% |    -2 | 1.4% → 1.1% | 21 → 19 | `ZSTD_litLengthPrice.isra.0`                    | `./zstd`            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ZSTD_XXH64_update`                             | `./zstd`            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ZSTD_deriveSeqStoreChunk`                      | `./zstd`            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd`            |
|  -16.7% |    -1 | 0.4% → 0.3% |   6 → 5 | `ZSTD_insertBt1`                                | `./zstd`            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `clear_page`                                    | `[kernel.kallsyms]` |

##### Ours

|  Change | Delta |           % | Samples | Function                                        | Location |
| ------: | ----: | ----------: | ------: | ----------------------------------------------- | -------- |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `ZSTD_encodeSequences`                          | `./zstd` |
|  -40.0% |    -2 | 0.3% → 0.2% |   5 → 3 | `HIST_count_parallel_wksp`                      | `./zstd` |
|   -9.5% |    -2 | 1.4% → 1.1% | 21 → 19 | `ZSTD_litLengthPrice.isra.0`                    | `./zstd` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ZSTD_XXH64_update`                             | `./zstd` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ZSTD_deriveSeqStoreChunk`                      | `./zstd` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |
|  -16.7% |    -1 | 0.4% → 0.3% |   6 → 5 | `ZSTD_insertBt1`                                | `./zstd` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

| Change | Delta |      % |       Samples | Caller                    | Location |
| -----: | ----: | -----: | ------------: | ------------------------- | -------- |
| +15.2% |  +175 | 100.0% | 1,152 → 1,327 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

| Change | Delta |             % |   Samples | Caller               | Location |
| -----: | ----: | ------------: | --------: | -------------------- | -------- |
|  +3.6% |   +10 | 98.2% → 98.3% | 280 → 290 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`)

| Change | Delta |      % | Samples | Caller                    | Location |
| -----: | ----: | -----: | ------: | ------------------------- | -------- |
| +66.7% |    +2 | 100.0% |   3 → 5 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_recordFingerprint_1` (`./zstd`)

| Change | Delta |             % | Samples | Caller            | Location |
| -----: | ----: | ------------: | ------: | ----------------- | -------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ZSTD_splitBlock` | `./zstd` |

##### `FSE_writeNCount_generic` (`./zstd`)

| Change | Delta |             % | Samples | Caller                 | Location |
| -----: | ----: | ------------: | ------: | ---------------------- | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `HUF_writeCTable_wksp` | `./zstd` |

##### `HUF_buildCTable_wksp` (`./zstd`)

| Change | Delta |            % | Samples | Caller                        | Location |
| -----: | ----: | -----------: | ------: | ----------------------------- | -------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ZSTD_buildBlockEntropyStats` | `./zstd` |

##### `ZSTD_rawLiteralsCost.constprop.0` (`./zstd`)

| Change | Delta |      % | Samples | Caller               | Location |
| -----: | ----: | -----: | ------: | -------------------- | -------- |
| +16.7% |    +1 | 100.0% |   6 → 7 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_seqToCodes` (`./zstd`)

| Change | Delta |             % | Samples | Caller                        | Location |
| -----: | ----: | ------------: | ------: | ----------------------------- | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZSTD_buildBlockEntropyStats` | `./zstd` |

##### `ZSTD_updateStats` (`./zstd`)

| Change | Delta |             % | Samples | Caller               | Location |
| -----: | ----: | ------------: | ------: | -------------------- | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZSTD_buildSeqStore` | `./zstd` |

##### `libc.so.6[+9e090]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |             % | Samples | Caller                    | Location |
| -----: | ----: | ------------: | ------: | ------------------------- | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZSTD_resetCCtx_internal` | `./zstd` |

##### `mod_node_state` (`[kernel.kallsyms]`)

| Change | Delta |             % | Samples | Caller                | Location            |
| -----: | ----: | ------------: | ------: | --------------------- | ------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `mod_node_page_state` | `[kernel.kallsyms]` |

##### `ZSTD_encodeSequences` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                                              | Location |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | -------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ZSTD_entropyCompressSeqStore_internal.constprop.0` | `./zstd` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZSTD_entropyCompressSeqStore_internal`             | `./zstd` |

##### `HIST_count_parallel_wksp` (`./zstd`)

| Change | Delta |             % | Samples | Caller                                          | Location |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | -------- |
| -33.3% |    -1 | 60.0% → 66.7% |   3 → 2 | `ZSTD_buildSequencesStatistics`                 | `./zstd` |
| -50.0% |    -1 | 40.0% → 33.3% |   2 → 1 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |

##### `ZSTD_litLengthPrice.isra.0` (`./zstd`)

| Change | Delta |              % | Samples | Caller                        | Location |
| -----: | ----: | -------------: | ------: | ----------------------------- | -------- |
| -14.3% |    -3 | 100.0% → 94.7% | 21 → 18 | `ZSTD_buildSeqStore`          | `./zstd` |
|    new |    +1 |    0.0% → 5.3% |   0 → 1 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `ZSTD_XXH64_update` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                  | Location |
| ------: | ----: | ------------: | ------: | ----------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTDMT_compressionJob` | `./zstd` |

##### `ZSTD_deriveSeqStoreChunk` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                           | Location |
| ------: | ----: | ------------: | ------: | -------------------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_estimateBlockSize_symbolType.constprop.0` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                                               | Location |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `ZSTD_insertBt1` (`./zstd`)

| Change | Delta |      % | Samples | Caller                          | Location |
| -----: | ----: | -----: | ------: | ------------------------------- | -------- |
| -16.7% |    -1 | 100.0% |   6 → 5 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `clear_page` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Caller                     | Location            |
| ------: | ----: | ------------: | ------: | -------------------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `vma_alloc_anon_folio_pmd` | `[kernel.kallsyms]` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |       Samples | Function                                             | Location                               |
| ------: | ----: | ------------: | ------------: | ---------------------------------------------------- | -------------------------------------- |
|  +12.6% |  +186 | 98.9% → 99.2% | 1,477 → 1,663 | `ZSTD_buildSeqStore`                                 | `./zstd`                               |
|  +12.9% |  +186 | 96.9% → 97.3% | 1,446 → 1,632 | `ZSTD_compressBlock_opt2`                            | `./zstd`                               |
|  +12.3% |  +184 |        100.0% | 1,493 → 1,677 | `POOL_thread`                                        | `./zstd`                               |
|  +12.3% |  +184 |        100.0% | 1,493 → 1,677 | `ZSTDMT_compressionJob`                              | `./zstd`                               |
|  +12.3% |  +184 |         99.9% | 1,491 → 1,675 | `ZSTD_compressContinue_internal`                     | `./zstd`                               |
|  +12.3% |  +184 |        100.0% | 1,493 → 1,677 | `libc.so.6[+81a4e]`                                  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  +12.3% |  +184 |        100.0% | 1,493 → 1,677 | `libc.so.6[+eb95a]`                                  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  +15.0% |  +174 | 77.6% → 79.4% | 1,158 → 1,332 | `ZSTD_btGetAllMatches_noDict_3`                      | `./zstd`                               |
| +100.0% |    +4 |   0.3% → 0.5% |         4 → 8 | `ZSTD_buildBlockEntropyStats`                        | `./zstd`                               |
| +200.0% |    +2 |   0.1% → 0.2% |         1 → 3 | `HUF_optimalTableLog`                                | `./zstd`                               |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `HUF_writeCTable_wksp`                               | `./zstd`                               |
|  +11.8% |    +2 |          1.1% |       17 → 19 | `ZSTD_compressBlock_btultra2`                        | `./zstd`                               |
|  +66.7% |    +2 |   0.2% → 0.3% |         3 → 5 | `ZSTD_insertAndFindFirstIndexHash3`                  | `./zstd`                               |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `ZSTD_recordFingerprint_1`                           | `./zstd`                               |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `ZSTD_splitBlock`                                    | `./zstd`                               |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `FSE_writeNCount_generic`                            | `./zstd`                               |
| +100.0% |    +1 |          0.1% |         1 → 2 | `HUF_buildCTable_wksp`                               | `./zstd`                               |
|  +12.5% |    +1 |          0.5% |         8 → 9 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd`                               |
| +100.0% |    +1 |          0.1% |         1 → 2 | `ZSTD_compressBegin_advanced_internal`               | `./zstd`                               |
| +100.0% |    +1 |          0.1% |         1 → 2 | `ZSTD_compressBegin_internal`                        | `./zstd`                               |

##### Ours

|  Change | Delta |             % |       Samples | Function                                             | Location |
| ------: | ----: | ------------: | ------------: | ---------------------------------------------------- | -------- |
|  +12.6% |  +186 | 98.9% → 99.2% | 1,477 → 1,663 | `ZSTD_buildSeqStore`                                 | `./zstd` |
|  +12.9% |  +186 | 96.9% → 97.3% | 1,446 → 1,632 | `ZSTD_compressBlock_opt2`                            | `./zstd` |
|  +12.3% |  +184 |        100.0% | 1,493 → 1,677 | `POOL_thread`                                        | `./zstd` |
|  +12.3% |  +184 |        100.0% | 1,493 → 1,677 | `ZSTDMT_compressionJob`                              | `./zstd` |
|  +12.3% |  +184 |         99.9% | 1,491 → 1,675 | `ZSTD_compressContinue_internal`                     | `./zstd` |
|  +15.0% |  +174 | 77.6% → 79.4% | 1,158 → 1,332 | `ZSTD_btGetAllMatches_noDict_3`                      | `./zstd` |
| +100.0% |    +4 |   0.3% → 0.5% |         4 → 8 | `ZSTD_buildBlockEntropyStats`                        | `./zstd` |
| +200.0% |    +2 |   0.1% → 0.2% |         1 → 3 | `HUF_optimalTableLog`                                | `./zstd` |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `HUF_writeCTable_wksp`                               | `./zstd` |
|  +11.8% |    +2 |          1.1% |       17 → 19 | `ZSTD_compressBlock_btultra2`                        | `./zstd` |
|  +66.7% |    +2 |   0.2% → 0.3% |         3 → 5 | `ZSTD_insertAndFindFirstIndexHash3`                  | `./zstd` |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `ZSTD_recordFingerprint_1`                           | `./zstd` |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `ZSTD_splitBlock`                                    | `./zstd` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `FSE_writeNCount_generic`                            | `./zstd` |
| +100.0% |    +1 |          0.1% |         1 → 2 | `HUF_buildCTable_wksp`                               | `./zstd` |
|  +12.5% |    +1 |          0.5% |         8 → 9 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |
| +100.0% |    +1 |          0.1% |         1 → 2 | `ZSTD_compressBegin_advanced_internal`               | `./zstd` |
| +100.0% |    +1 |          0.1% |         1 → 2 | `ZSTD_compressBegin_internal`                        | `./zstd` |
|  +12.5% |    +1 |          0.5% |         8 → 9 | `ZSTD_deriveBlockSplitsHelper`                       | `./zstd` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `ZSTD_entropyCompressSeqStore`                       | `./zstd` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function                                            | Location            |
| ------: | ----: | ------------: | --------: | --------------------------------------------------- | ------------------- |
|   -3.2% |    -9 | 19.1% → 16.5% | 285 → 276 | `ZSTD_compressEnd_public`                           | `./zstd`            |
| removed |    -5 |   0.3% → 0.0% |     5 → 0 | `ZSTD_entropyCompressSeqStore_internal.constprop.0` | `./zstd`            |
|  -80.0% |    -4 |   0.3% → 0.1% |     5 → 1 | `ZSTD_compressSeqStore_singleBlock`                 | `./zstd`            |
|  -75.0% |    -3 |   0.3% → 0.1% |     4 → 1 | `ZSTD_encodeSequences`                              | `./zstd`            |
|  -75.0% |    -3 |   0.3% → 0.1% |     4 → 1 | `ZSTD_estimateBlockSize_symbolType.constprop.0`     | `./zstd`            |
|  -40.0% |    -2 |   0.3% → 0.2% |     5 → 3 | `HIST_count_parallel_wksp`                          | `./zstd`            |
|   -9.5% |    -2 |   1.4% → 1.1% |   21 → 19 | `ZSTD_litLengthPrice.isra.0`                        | `./zstd`            |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `HIST_countFast_wksp`                               | `./zstd`            |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ZSTD_XXH64_update`                                 | `./zstd`            |
|  -25.0% |    -1 |   0.3% → 0.2% |     4 → 3 | `ZSTD_buildSequencesStatistics`                     | `./zstd`            |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ZSTD_deriveSeqStoreChunk`                          | `./zstd`            |
|  -16.7% |    -1 |   0.4% → 0.3% |     6 → 5 | `ZSTD_insertBt1`                                    | `./zstd`            |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `clear_page`                                        | `[kernel.kallsyms]` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `do_huge_pmd_anonymous_page`                        | `[kernel.kallsyms]` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `vma_alloc_anon_folio_pmd`                          | `[kernel.kallsyms]` |

##### Ours

|  Change | Delta |             % |   Samples | Function                                            | Location |
| ------: | ----: | ------------: | --------: | --------------------------------------------------- | -------- |
|   -3.2% |    -9 | 19.1% → 16.5% | 285 → 276 | `ZSTD_compressEnd_public`                           | `./zstd` |
| removed |    -5 |   0.3% → 0.0% |     5 → 0 | `ZSTD_entropyCompressSeqStore_internal.constprop.0` | `./zstd` |
|  -80.0% |    -4 |   0.3% → 0.1% |     5 → 1 | `ZSTD_compressSeqStore_singleBlock`                 | `./zstd` |
|  -75.0% |    -3 |   0.3% → 0.1% |     4 → 1 | `ZSTD_encodeSequences`                              | `./zstd` |
|  -75.0% |    -3 |   0.3% → 0.1% |     4 → 1 | `ZSTD_estimateBlockSize_symbolType.constprop.0`     | `./zstd` |
|  -40.0% |    -2 |   0.3% → 0.2% |     5 → 3 | `HIST_count_parallel_wksp`                          | `./zstd` |
|   -9.5% |    -2 |   1.4% → 1.1% |   21 → 19 | `ZSTD_litLengthPrice.isra.0`                        | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `HIST_countFast_wksp`                               | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ZSTD_XXH64_update`                                 | `./zstd` |
|  -25.0% |    -1 |   0.3% → 0.2% |     4 → 3 | `ZSTD_buildSequencesStatistics`                     | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ZSTD_deriveSeqStoreChunk`                          | `./zstd` |
|  -16.7% |    -1 |   0.4% → 0.3% |     6 → 5 | `ZSTD_insertBt1`                                    | `./zstd` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTD_buildSeqStore` (`./zstd`)

| Change | Delta |      % |       Samples | Caller                           | Location |
| -----: | ----: | -----: | ------------: | -------------------------------- | -------- |
| +12.6% |  +186 | 100.0% | 1,477 → 1,663 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

| Change | Delta |             % |       Samples | Caller                        | Location |
| -----: | ----: | ------------: | ------------: | ----------------------------- | -------- |
| +12.9% |  +185 | 98.8% → 98.9% | 1,429 → 1,614 | `ZSTD_buildSeqStore`          | `./zstd` |
|  +5.9% |    +1 |   1.2% → 1.1% |       17 → 18 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `POOL_thread` (`./zstd`)

| Change | Delta |      % |       Samples | Caller              | Location                               |
| -----: | ----: | -----: | ------------: | ------------------- | -------------------------------------- |
| +12.3% |  +184 | 100.0% | 1,493 → 1,677 | `libc.so.6[+81a4e]` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `ZSTDMT_compressionJob` (`./zstd`)

| Change | Delta |      % |       Samples | Caller        | Location |
| -----: | ----: | -----: | ------------: | ------------- | -------- |
| +12.3% |  +184 | 100.0% | 1,493 → 1,677 | `POOL_thread` | `./zstd` |

##### `ZSTD_compressContinue_internal` (`./zstd`)

| Change | Delta |             % |       Samples | Caller                    | Location |
| -----: | ----: | ------------: | ------------: | ------------------------- | -------- |
| +16.0% |  +193 | 80.9% → 83.5% | 1,206 → 1,399 | `ZSTDMT_compressionJob`   | `./zstd` |
|  -3.2% |    -9 | 19.1% → 16.5% |     285 → 276 | `ZSTD_compressEnd_public` | `./zstd` |

##### `libc.so.6[+81a4e]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |      % |       Samples | Caller              | Location                               |
| -----: | ----: | -----: | ------------: | ------------------- | -------------------------------------- |
| +12.3% |  +184 | 100.0% | 1,493 → 1,677 | `libc.so.6[+eb95a]` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

| Change | Delta |      % |       Samples | Caller                    | Location |
| -----: | ----: | -----: | ------------: | ------------------------- | -------- |
| +15.0% |  +174 | 100.0% | 1,158 → 1,332 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_buildBlockEntropyStats` (`./zstd`)

|  Change | Delta |      % | Samples | Caller                                               | Location |
| ------: | ----: | -----: | ------: | ---------------------------------------------------- | -------- |
| +100.0% |    +4 | 100.0% |   4 → 8 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `HUF_optimalTableLog` (`./zstd`)

|  Change | Delta |      % | Samples | Caller                        | Location |
| ------: | ----: | -----: | ------: | ----------------------------- | -------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `ZSTD_buildBlockEntropyStats` | `./zstd` |

##### `HUF_writeCTable_wksp` (`./zstd`)

| Change | Delta |             % | Samples | Caller                | Location |
| -----: | ----: | ------------: | ------: | --------------------- | -------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `HUF_optimalTableLog` | `./zstd` |

##### `ZSTD_compressBlock_btultra2` (`./zstd`)

| Change | Delta |      % | Samples | Caller               | Location |
| -----: | ----: | -----: | ------: | -------------------- | -------- |
| +11.8% |    +2 | 100.0% | 17 → 19 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`)

| Change | Delta |      % | Samples | Caller                    | Location |
| -----: | ----: | -----: | ------: | ------------------------- | -------- |
| +66.7% |    +2 | 100.0% |   3 → 5 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_recordFingerprint_1` (`./zstd`)

| Change | Delta |             % | Samples | Caller            | Location |
| -----: | ----: | ------------: | ------: | ----------------- | -------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ZSTD_splitBlock` | `./zstd` |

##### `ZSTD_splitBlock` (`./zstd`)

| Change | Delta |             % | Samples | Caller                           | Location |
| -----: | ----: | ------------: | ------: | -------------------------------- | -------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `FSE_writeNCount_generic` (`./zstd`)

| Change | Delta |             % | Samples | Caller                 | Location |
| -----: | ----: | ------------: | ------: | ---------------------- | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `HUF_writeCTable_wksp` | `./zstd` |

##### `HUF_buildCTable_wksp` (`./zstd`)

| Change | Delta |            % | Samples | Caller                        | Location |
| -----: | ----: | -----------: | ------: | ----------------------------- | -------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ZSTD_buildBlockEntropyStats` | `./zstd` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./zstd`)

| Change | Delta |      % | Samples | Caller                         | Location |
| -----: | ----: | -----: | ------: | ------------------------------ | -------- |
| +12.5% |    +1 | 100.0% |   8 → 9 | `ZSTD_deriveBlockSplitsHelper` | `./zstd` |

##### `ZSTD_compressBegin_advanced_internal` (`./zstd`)

|  Change | Delta |      % | Samples | Caller                  | Location |
| ------: | ----: | -----: | ------: | ----------------------- | -------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZSTDMT_compressionJob` | `./zstd` |

##### `ZSTD_compressBegin_internal` (`./zstd`)

|  Change | Delta |      % | Samples | Caller                                 | Location |
| ------: | ----: | -----: | ------: | -------------------------------------- | -------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZSTD_compressBegin_advanced_internal` | `./zstd` |

##### `ZSTD_deriveBlockSplitsHelper` (`./zstd`)

|  Change | Delta |            % | Samples | Caller                           | Location |
| ------: | ----: | -----------: | ------: | -------------------------------- | -------- |
|  +12.5% |    +1 |       100.0% |   8 → 9 | `ZSTD_compressContinue_internal` | `./zstd` |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `ZSTD_deriveBlockSplitsHelper`   | `./zstd` |

##### `ZSTD_entropyCompressSeqStore` (`./zstd`)

| Change | Delta |             % | Samples | Caller                              | Location |
| -----: | ----: | ------------: | ------: | ----------------------------------- | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZSTD_compressSeqStore_singleBlock` | `./zstd` |

##### `ZSTD_compressEnd_public` (`./zstd`)

| Change | Delta |      % |   Samples | Caller                  | Location |
| -----: | ----: | -----: | --------: | ----------------------- | -------- |
|  -3.2% |    -9 | 100.0% | 285 → 276 | `ZSTDMT_compressionJob` | `./zstd` |

##### `ZSTD_entropyCompressSeqStore_internal.constprop.0` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                              | Location |
| ------: | ----: | ------------: | ------: | ----------------------------------- | -------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `ZSTD_compressSeqStore_singleBlock` | `./zstd` |

##### `ZSTD_compressSeqStore_singleBlock` (`./zstd`)

| Change | Delta |      % | Samples | Caller                           | Location |
| -----: | ----: | -----: | ------: | -------------------------------- | -------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_encodeSequences` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                                              | Location |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | -------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ZSTD_entropyCompressSeqStore_internal.constprop.0` | `./zstd` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZSTD_entropyCompressSeqStore_internal`             | `./zstd` |

##### `ZSTD_estimateBlockSize_symbolType.constprop.0` (`./zstd`)

| Change | Delta |      % | Samples | Caller                                               | Location |
| -----: | ----: | -----: | ------: | ---------------------------------------------------- | -------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `HIST_count_parallel_wksp` (`./zstd`)

| Change | Delta |             % | Samples | Caller                                          | Location |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | -------- |
| -33.3% |    -1 | 60.0% → 66.7% |   3 → 2 | `ZSTD_buildSequencesStatistics`                 | `./zstd` |
| -50.0% |    -1 | 40.0% → 33.3% |   2 → 1 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |

##### `ZSTD_litLengthPrice.isra.0` (`./zstd`)

| Change | Delta |              % | Samples | Caller                        | Location |
| -----: | ----: | -------------: | ------: | ----------------------------- | -------- |
| -14.3% |    -3 | 100.0% → 94.7% | 21 → 18 | `ZSTD_buildSeqStore`          | `./zstd` |
|    new |    +1 |    0.0% → 5.3% |   0 → 1 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `HIST_countFast_wksp` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                                          | Location |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |

##### `ZSTD_XXH64_update` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                  | Location |
| ------: | ----: | ------------: | ------: | ----------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTDMT_compressionJob` | `./zstd` |

##### `ZSTD_buildSequencesStatistics` (`./zstd`)

|  Change | Delta |            % | Samples | Caller                                              | Location |
| ------: | ----: | -----------: | ------: | --------------------------------------------------- | -------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `ZSTD_entropyCompressSeqStore_internal.constprop.0` | `./zstd` |

##### `ZSTD_deriveSeqStoreChunk` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                           | Location |
| ------: | ----: | ------------: | ------: | -------------------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_insertBt1` (`./zstd`)

| Change | Delta |      % | Samples | Caller                          | Location |
| -----: | ----: | -----: | ------: | ------------------------------- | -------- |
| -16.7% |    -1 | 100.0% |   6 → 5 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `clear_page` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Caller                     | Location            |
| ------: | ----: | ------------: | ------: | -------------------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `vma_alloc_anon_folio_pmd` | `[kernel.kallsyms]` |

##### `do_huge_pmd_anonymous_page` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Caller              | Location            |
| ------: | ----: | ------------: | ------: | ------------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__handle_mm_fault` | `[kernel.kallsyms]` |

##### `vma_alloc_anon_folio_pmd` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Caller                       | Location            |
| ------: | ----: | ------------: | ------: | ---------------------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `do_huge_pmd_anonymous_page` | `[kernel.kallsyms]` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTD_buildSeqStore` (`./zstd`)

| Change | Delta |             % |       Samples | Callee                             | Location |
| -----: | ----: | ------------: | ------------: | ---------------------------------- | -------- |
| +12.9% |  +185 | 96.8% → 97.1% | 1,429 → 1,614 | `ZSTD_compressBlock_opt2`          | `./zstd` |
| -14.3% |    -3 |   1.4% → 1.1% |       21 → 18 | `ZSTD_litLengthPrice.isra.0`       | `./zstd` |
| +11.8% |    +2 |   1.2% → 1.1% |       17 → 19 | `ZSTD_compressBlock_btultra2`      | `./zstd` |
| +16.7% |    +1 |          0.4% |         6 → 7 | `ZSTD_rawLiteralsCost.constprop.0` | `./zstd` |
|    new |    +1 |   0.0% → 0.1% |         0 → 1 | `ZSTD_updateStats`                 | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

| Change | Delta |             % |       Samples | Callee                              | Location |
| -----: | ----: | ------------: | ------------: | ----------------------------------- | -------- |
| +15.0% |  +174 | 80.1% → 81.6% | 1,158 → 1,332 | `ZSTD_btGetAllMatches_noDict_3`     | `./zstd` |
| +66.7% |    +2 |   0.2% → 0.3% |         3 → 5 | `ZSTD_insertAndFindFirstIndexHash3` | `./zstd` |

##### `POOL_thread` (`./zstd`)

| Change | Delta |      % |       Samples | Callee                  | Location |
| -----: | ----: | -----: | ------------: | ----------------------- | -------- |
| +12.3% |  +184 | 100.0% | 1,493 → 1,677 | `ZSTDMT_compressionJob` | `./zstd` |

##### `ZSTDMT_compressionJob` (`./zstd`)

|  Change | Delta |             % |       Samples | Callee                                 | Location |
| ------: | ----: | ------------: | ------------: | -------------------------------------- | -------- |
|  +16.0% |  +193 | 80.8% → 83.4% | 1,206 → 1,399 | `ZSTD_compressContinue_internal`       | `./zstd` |
|   -3.2% |    -9 | 19.1% → 16.5% |     285 → 276 | `ZSTD_compressEnd_public`              | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_XXH64_update`                    | `./zstd` |
| +100.0% |    +1 |          0.1% |         1 → 2 | `ZSTD_compressBegin_advanced_internal` | `./zstd` |

##### `ZSTD_compressContinue_internal` (`./zstd`)

|  Change | Delta |             % |       Samples | Callee                              | Location |
| ------: | ----: | ------------: | ------------: | ----------------------------------- | -------- |
|  +12.6% |  +186 | 99.1% → 99.3% | 1,477 → 1,663 | `ZSTD_buildSeqStore`                | `./zstd` |
|  -80.0% |    -4 |   0.3% → 0.1% |         5 → 1 | `ZSTD_compressSeqStore_singleBlock` | `./zstd` |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `ZSTD_splitBlock`                   | `./zstd` |
|  +12.5% |    +1 |          0.5% |         8 → 9 | `ZSTD_deriveBlockSplitsHelper`      | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_deriveSeqStoreChunk`          | `./zstd` |

##### `libc.so.6[+81a4e]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |      % |       Samples | Callee        | Location |
| -----: | ----: | -----: | ------------: | ------------- | -------- |
| +12.3% |  +184 | 100.0% | 1,493 → 1,677 | `POOL_thread` | `./zstd` |

##### `libc.so.6[+eb95a]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

| Change | Delta |      % |       Samples | Callee              | Location                               |
| -----: | ----: | -----: | ------------: | ------------------- | -------------------------------------- |
| +12.3% |  +184 | 100.0% | 1,493 → 1,677 | `libc.so.6[+81a4e]` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

| Change | Delta |           % | Samples | Callee           | Location |
| -----: | ----: | ----------: | ------: | ---------------- | -------- |
| -16.7% |    -1 | 0.5% → 0.4% |   6 → 5 | `ZSTD_insertBt1` | `./zstd` |

##### `ZSTD_buildBlockEntropyStats` (`./zstd`)

|  Change | Delta |             % | Samples | Callee                 | Location |
| ------: | ----: | ------------: | ------: | ---------------------- | -------- |
| +200.0% |    +2 | 25.0% → 37.5% |   1 → 3 | `HUF_optimalTableLog`  | `./zstd` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `HUF_buildCTable_wksp` | `./zstd` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `ZSTD_seqToCodes`      | `./zstd` |

##### `HUF_optimalTableLog` (`./zstd`)

| Change | Delta |            % | Samples | Callee                 | Location |
| -----: | ----: | -----------: | ------: | ---------------------- | -------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `HUF_writeCTable_wksp` | `./zstd` |

##### `HUF_writeCTable_wksp` (`./zstd`)

| Change | Delta |            % | Samples | Callee                    | Location |
| -----: | ----: | -----------: | ------: | ------------------------- | -------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `FSE_writeNCount_generic` | `./zstd` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `HIST_count_simple`       | `./zstd` |

##### `ZSTD_compressBlock_btultra2` (`./zstd`)

| Change | Delta |              % | Samples | Callee                       | Location |
| -----: | ----: | -------------: | ------: | ---------------------------- | -------- |
|  +5.9% |    +1 | 100.0% → 94.7% | 17 → 18 | `ZSTD_compressBlock_opt2`    | `./zstd` |
|    new |    +1 |    0.0% → 5.3% |   0 → 1 | `ZSTD_litLengthPrice.isra.0` | `./zstd` |

##### `ZSTD_splitBlock` (`./zstd`)

| Change | Delta |             % | Samples | Callee                     | Location |
| -----: | ----: | ------------: | ------: | -------------------------- | -------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ZSTD_recordFingerprint_1` | `./zstd` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./zstd`)

|  Change | Delta |             % | Samples | Callee                                          | Location |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | -------- |
| +100.0% |    +4 | 50.0% → 88.9% |   4 → 8 | `ZSTD_buildBlockEntropyStats`                   | `./zstd` |
|  -75.0% |    -3 | 50.0% → 11.1% |   4 → 1 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |

##### `ZSTD_compressBegin_advanced_internal` (`./zstd`)

|  Change | Delta |      % | Samples | Callee                        | Location |
| ------: | ----: | -----: | ------: | ----------------------------- | -------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZSTD_compressBegin_internal` | `./zstd` |

##### `ZSTD_compressBegin_internal` (`./zstd`)

|  Change | Delta |      % | Samples | Callee                    | Location |
| ------: | ----: | -----: | ------: | ------------------------- | -------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZSTD_resetCCtx_internal` | `./zstd` |

##### `ZSTD_deriveBlockSplitsHelper` (`./zstd`)

|  Change | Delta |            % | Samples | Callee                                               | Location |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------- | -------- |
|  +12.5% |    +1 |       100.0% |   8 → 9 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `ZSTD_deriveBlockSplitsHelper`                       | `./zstd` |

##### `ZSTD_entropyCompressSeqStore` (`./zstd`)

| Change | Delta |             % | Samples | Callee                                  | Location |
| -----: | ----: | ------------: | ------: | --------------------------------------- | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZSTD_entropyCompressSeqStore_internal` | `./zstd` |

##### `ZSTD_compressEnd_public` (`./zstd`)

| Change | Delta |      % |   Samples | Callee                           | Location |
| -----: | ----: | -----: | --------: | -------------------------------- | -------- |
|  -3.2% |    -9 | 100.0% | 285 → 276 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_entropyCompressSeqStore_internal.constprop.0` (`./zstd`)

|  Change | Delta |            % | Samples | Callee                          | Location |
| ------: | ----: | -----------: | ------: | ------------------------------- | -------- |
| removed |    -4 | 80.0% → 0.0% |   4 → 0 | `ZSTD_encodeSequences`          | `./zstd` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `ZSTD_buildSequencesStatistics` | `./zstd` |

##### `ZSTD_compressSeqStore_singleBlock` (`./zstd`)

|  Change | Delta |             % | Samples | Callee                                              | Location |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | -------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `ZSTD_entropyCompressSeqStore_internal.constprop.0` | `./zstd` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZSTD_entropyCompressSeqStore`                      | `./zstd` |

##### `ZSTD_estimateBlockSize_symbolType.constprop.0` (`./zstd`)

|  Change | Delta |              % | Samples | Callee                     | Location |
| ------: | ----: | -------------: | ------: | -------------------------- | -------- |
| removed |    -1 |   25.0% → 0.0% |   1 → 0 | `HIST_countFast_wksp`      | `./zstd` |
|  -50.0% |    -1 | 50.0% → 100.0% |   2 → 1 | `HIST_count_parallel_wksp` | `./zstd` |

##### `HIST_countFast_wksp` (`./zstd`)

|  Change | Delta |             % | Samples | Callee              | Location |
| ------: | ----: | ------------: | ------: | ------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `HIST_count_simple` | `./zstd` |

##### `ZSTD_buildSequencesStatistics` (`./zstd`)

| Change | Delta |             % | Samples | Callee                     | Location |
| -----: | ----: | ------------: | ------: | -------------------------- | -------- |
| -33.3% |    -1 | 75.0% → 66.7% |   3 → 2 | `HIST_count_parallel_wksp` | `./zstd` |

##### `do_huge_pmd_anonymous_page` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Callee                     | Location            |
| ------: | ----: | ------------: | ------: | -------------------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `vma_alloc_anon_folio_pmd` | `[kernel.kallsyms]` |

##### `vma_alloc_anon_folio_pmd` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Callee       | Location            |
| ------: | ----: | ------------: | ------: | ------------ | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `clear_page` | `[kernel.kallsyms]` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `ZSTDMT_compressionJob` (`./zstd`) ← `POOL_thread` ← `libc.so.6[+81a4e]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `libc.so.6[+eb95a]`

|  Change | Delta |             % |     Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------: | ----: | ------------: | ----------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +20.8% |  +186 | 60.0% → 64.5% | 896 → 1,082 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                    |
|   +3.7% |    +9 | 16.3% → 15.1% |   244 → 253 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                                                      |
| +100.0% |    +2 |   0.1% → 0.2% |       2 → 4 | `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                |
| +200.0% |    +2 |   0.1% → 0.2% |       1 → 3 | `ZSTD_insertBt1` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                                                                                                                                                                                                                                                                     |
|     new |    +2 |   0.0% → 0.1% |       0 → 2 | `ZSTD_recordFingerprint_1` (`./zstd`) ← `ZSTD_splitBlock` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                                                        |
|     new |    +1 |   0.0% → 0.1% |       0 → 1 | `FSE_buildCTable_wksp` (`./zstd`) ← `ZSTD_buildCTable` ← `ZSTD_buildSequencesStatistics` ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                 |
|     new |    +1 |   0.0% → 0.1% |       0 → 1 | `FSE_writeNCount_generic` (`./zstd`) ← `HUF_writeCTable_wksp` ← `HUF_optimalTableLog` ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                    |
|     new |    +1 |   0.0% → 0.1% |       0 → 1 | `HIST_count_simple` (`./zstd`) ← `HUF_writeCTable_wksp` ← `HUF_optimalTableLog` ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                          |
|     new |    +1 |   0.0% → 0.1% |       0 → 1 | `HUF_buildCTable_wksp` (`./zstd`) ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                        |
|   +8.3% |    +1 |          0.8% |     12 → 13 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                    |
|   +2.8% |    +1 |   2.4% → 2.2% |     36 → 37 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                                                                                                                                                                                                                                                                                                                          |
|     new |    +1 |   0.0% → 0.1% |       0 → 1 | `ZSTD_encodeSequences` (`./zstd`) ← `ZSTD_entropyCompressSeqStore_internal` ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                               |
|     new |    +1 |   0.0% → 0.1% |       0 → 1 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                   |
|     new |    +1 |   0.0% → 0.1% |       0 → 1 | `ZSTD_optLdm_processMatchCandidate` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                                                                                                                                                                                                                                                                                                                |
|  +16.7% |    +1 |          0.4% |       6 → 7 | `ZSTD_rawLiteralsCost.constprop.0` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                                             |
|     new |    +1 |   0.0% → 0.1% |       0 → 1 | `ZSTD_seqToCodes` (`./zstd`) ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                             |
|     new |    +1 |   0.0% → 0.1% |       0 → 1 | `ZSTD_updateStats` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                                                             |
|     new |    +1 |   0.0% → 0.1% |       0 → 1 | `libc.so.6[+9e090]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `ZSTD_resetCCtx_internal` (`./zstd`) ← `ZSTD_compressBegin_internal` ← `ZSTD_compressBegin_advanced_internal`                                                                                                                                                                                                                                                                                                        |
|     new |    +1 |   0.0% → 0.1% |       0 → 1 | `mod_node_state` (`[kernel.kallsyms]`) ← `mod_node_page_state` ← `lruvec_stat_mod_folio` ← `__folio_mod_stat` ← `folio_add_new_anon_rmap` ← `__handle_mm_fault` ← `handle_mm_fault` ← `do_page_fault` ← `do_translation_fault` ← `do_mem_abort` ← `el0_da` ← `el0t_64_sync_handler` ← `el0t_64_sync` ← `libc.so.6[+9e092]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `ZSTD_resetCCtx_internal` (`./zstd`) ← `ZSTD_compressBegin_internal` ← `ZSTD_compressBegin_advanced_internal` |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `ZSTDMT_compressionJob` (`./zstd`) ← `POOL_thread` ← `libc.so.6[+81a4e]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `libc.so.6[+eb95a]`

|  Change | Delta |             % |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------: | ----: | ------------: | --------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -4.9% |   -12 | 16.3% → 13.8% | 244 → 232 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                                                                                                                                                                                                                                             |
| removed |    -4 |   0.3% → 0.0% |     4 → 0 | `ZSTD_encodeSequences` (`./zstd`) ← `ZSTD_entropyCompressSeqStore_internal.constprop.0` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                         |
|  -60.0% |    -3 |   0.3% → 0.1% |     5 → 2 | `ZSTD_insertBt1` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                      |
|  -11.1% |    -2 |   1.2% → 1.0% |   18 → 16 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                        |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `FSE_buildCTable_wksp` (`./zstd`) ← `ZSTD_buildCTable` ← `ZSTD_buildSequencesStatistics` ← `ZSTD_entropyCompressSeqStore_internal.constprop.0` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                  |
|  -33.3% |    -1 |   0.2% → 0.1% |     3 → 2 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_buildSequencesStatistics` ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                       |
|  -50.0% |    -1 |          0.1% |     2 → 1 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_estimateBlockSize_symbolType.constprop.0` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                       |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `HIST_count_simple` (`./zstd`) ← `HIST_countFast_wksp` ← `ZSTD_estimateBlockSize_symbolType.constprop.0` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                                                                                                   |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ZSTD_XXH64_update` (`./zstd`)                                                                                                                                                                                                                                                                                                                                                                                                           |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ZSTD_deriveSeqStoreChunk` (`./zstd`) ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                                                 |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ZSTD_estimateBlockSize_symbolType.constprop.0` (`./zstd`) ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                    |
|  -33.3% |    -1 |   0.2% → 0.1% |     3 → 2 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public`                                                                                                                                                                                                                                                                                                            |
|  -25.0% |    -1 |   0.3% → 0.2% |     4 → 3 | `ZSTD_optLdm_processMatchCandidate` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal`                                                                                                                                                                                                                                                                                                                                 |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `clear_page` (`[kernel.kallsyms]`) ← `vma_alloc_anon_folio_pmd` ← `do_huge_pmd_anonymous_page` ← `__handle_mm_fault` ← `handle_mm_fault` ← `do_page_fault` ← `do_translation_fault` ← `do_mem_abort` ← `el0_da` ← `el0t_64_sync_handler` ← `el0t_64_sync` ← `libc.so.6[+9e092]` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `ZSTD_resetCCtx_internal` (`./zstd`) ← `ZSTD_compressBegin_internal` ← `ZSTD_compressBegin_advanced_internal` |
