# Sampling profile diff

Collected 1,947 → 2,027 samples (+80 samples, +4.1%) in a 1.97s → 2.04s recording.

| Category | Change | Delta |     % |       Samples |
| -------- | -----: | ----: | ----: | ------------: |
| Ours     |  +4.1% |   +80 | 99.8% | 1,943 → 2,023 |
| Kernel   |   0.0% |     0 |  0.2% |             4 |

Paths starting with `./` or `../` are relative to `/src/zstd/programs/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 1,944 → 2,023 samples (99.8%) POOL_thread at ./zstd
│   ├── 1,942 → 2,022 samples (99.7% → 99.8%) ZSTDMT_compressionJob
│   │   ├── 1,639 → 1,668 samples (84.2% → 82.3%) ZSTD_compressContinue_internal
│   │   │   ├── 1,627 → 1,657 samples (83.6% → 81.7%) ZSTD_buildSeqStore
│   │   │   │   ├── 1,609 → 1,635 samples (82.6% → 80.7%, self 11.5% → 15.5%, self 13.9% → 18.5% globally) ZSTD_compressBlock_opt2
│   │   │   │   │   ├── 1,365 → 1,303 samples (70.1% → 64.3%, self 69.6% → 63.9%, self 83.0% → 78.7% globally) ZSTD_btGetAllMatches_noDict_3
│   │   │   │   │   ├── 20 → 14 samples (1.0% → 0.7%) ZSTD_litLengthPrice.isra.0
│   │   │   │   │   └── 1 → 3 samples (0.1%) ZSTD_updateStats
│   │   │   │   └── 18 → 21 samples (0.9% → 1.0%) ZSTD_compressBlock_btultra2
│   │   │   │       └── 18 → 21 samples (0.9% → 1.0%) ZSTD_compressBlock_opt2
│   │   │   │           └── 9 → 11 samples (0.5%, self 0.4% → 0.5%) ZSTD_btGetAllMatches_noDict_3
│   │   │   │               └── … 1 → 0 samples (0.1% → 0.0%) sched_balance_domains at [kernel.kallsyms]
│   │   │   ├── 8 → 6 samples (0.4% → 0.3%) ZSTD_deriveBlockSplitsHelper
│   │   │   │   ├── 7 → 6 samples (0.4% → 0.3%) ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize
│   │   │   │   │   ├── 5 → 4 samples (0.3% → 0.2%) ZSTD_buildBlockEntropyStats
│   │   │   │   │   │   └── 4 → 1 sample (0.2% → <0.1%) ZSTD_buildSequencesStatistics
│   │   │   │   │   │       ├── 3 → 1 sample (0.2% → <0.1%) HIST_count_parallel_wksp
│   │   │   │   │   │       └── 1 → 0 samples (0.1% → 0.0%) ZSTD_seqToCodes
│   │   │   │   │   ├── 2 → 0 samples (0.1% → 0.0%) ZSTD_estimateBlockSize_symbolType.constprop.0
│   │   │   │   │   └── 0 → 2 samples (0.0% → 0.1%) ZSTD_estimateBlockSize_symbolType.isra.0
│   │   │   │   └── 1 → 0 samples (0.1% → 0.0%) ZSTD_deriveSeqStoreChunk
│   │   │   ├── 4 → 3 samples (0.2% → 0.1%) ZSTD_compressSeqStore_singleBlock
│   │   │   │   └── … 1 → 0 samples (0.1% → 0.0%) HUF_buildCTable_wksp at ./zstd
│   │   │   └── 0 → 2 samples (0.0% → 0.1%) ZSTD_splitBlock
│   │   │       └── 0 → 2 samples (0.0% → 0.1%) ZSTD_recordFingerprint_1
│   │   ├── 301 → 352 samples (15.5% → 17.4%) ZSTD_compressEnd_public
│   │   │   └── 301 → 352 samples (15.5% → 17.4%) ZSTD_compressContinue_internal
│   │   │       └── 300 → 352 samples (15.4% → 17.4%) ZSTD_buildSeqStore
│   │   │           └── 300 → 352 samples (15.4% → 17.4%, self 2.1% → 2.6%) ZSTD_compressBlock_opt2
│   │   │               └── 255 → 297 samples (13.1% → 14.7%, self 12.9% → 14.3%) ZSTD_btGetAllMatches_noDict_3
│   │   │                   └── 3 → 5 samples (0.2%) ZSTD_insertBt1
│   │   └── 1 → 0 samples (0.1% → 0.0%) ZSTD_XXH64_update
│   └── … 2 → 1 sample (0.1% → <0.1%) __arch_copy_to_user at [kernel.kallsyms]
└── 3 → 4 samples (0.2%) _start at ./zstd
    └── 3 → 4 samples (0.2%) __libc_start_main at /usr/lib/aarch64-linux-gnu/libc.so.6
        └── 3 → 4 samples (0.2%) main at ./zstd
            └── 3 → 4 samples (0.2%) FIO_compressFilename
                └── 2 → 3 samples (0.1%) FIO_compressFilename_srcFile
                    └── 2 samples (0.1%) ZSTD_compressStream2
                        └── 2 samples (0.1%) ZSTDMT_compressStream_generic
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |   Samples | Function                                   | Location            |
| -----: | ----: | ------------: | --------: | ------------------------------------------ | ------------------- |
| +38.4% |  +104 | 13.9% → 18.5% | 271 → 375 | `ZSTD_compressBlock_opt2`                  | `./zstd`            |
| +60.0% |    +3 |   0.3% → 0.4% |     5 → 8 | `ZSTD_insertBt1`                           | `./zstd`            |
|    new |    +2 |   0.0% → 0.1% |     0 → 2 | `ZSTD_recordFingerprint_1`                 | `./zstd`            |
| +50.0% |    +1 |          0.1% |     2 → 3 | `ZSTD_updateStats`                         | `./zstd`            |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `ZSTD_toFlushNow`                          | `./zstd`            |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `free_pcppages_bulk`                       | `[kernel.kallsyms]` |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `count_memcg_events`                       | `[kernel.kallsyms]` |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `HUF_writeCTable_wksp`                     | `./zstd`            |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `ZSTD_estimateBlockSize_symbolType.isra.0` | `./zstd`            |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `ZSTD_setBasePrices`                       | `./zstd`            |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `memcpy@plt`                               | `./zstd`            |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `ZSTD_encodeSequences`                     | `./zstd`            |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `HIST_count_simple`                        | `./zstd`            |

##### Ours

| Change | Delta |             % |   Samples | Function                                   | Location |
| -----: | ----: | ------------: | --------: | ------------------------------------------ | -------- |
| +38.4% |  +104 | 13.9% → 18.5% | 271 → 375 | `ZSTD_compressBlock_opt2`                  | `./zstd` |
| +60.0% |    +3 |   0.3% → 0.4% |     5 → 8 | `ZSTD_insertBt1`                           | `./zstd` |
|    new |    +2 |   0.0% → 0.1% |     0 → 2 | `ZSTD_recordFingerprint_1`                 | `./zstd` |
| +50.0% |    +1 |          0.1% |     2 → 3 | `ZSTD_updateStats`                         | `./zstd` |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `ZSTD_toFlushNow`                          | `./zstd` |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `HUF_writeCTable_wksp`                     | `./zstd` |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `ZSTD_estimateBlockSize_symbolType.isra.0` | `./zstd` |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `ZSTD_setBasePrices`                       | `./zstd` |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `memcpy@plt`                               | `./zstd` |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `ZSTD_encodeSequences`                     | `./zstd` |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `HIST_count_simple`                        | `./zstd` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |       Samples | Function                                        | Location            |
| ------: | ----: | ------------: | ------------: | ----------------------------------------------- | ------------------- |
|   -1.2% |   -20 | 83.0% → 78.7% | 1,616 → 1,596 | `ZSTD_btGetAllMatches_noDict_3`                 | `./zstd`            |
|  -28.0% |    -7 |   1.3% → 0.9% |       25 → 18 | `ZSTD_litLengthPrice.isra.0`                    | `./zstd`            |
|  -42.9% |    -3 |   0.4% → 0.2% |         7 → 4 | `HIST_count_parallel_wksp`                      | `./zstd`            |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `ZSTDMT_compressStream_generic`                 | `./zstd`            |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `__arch_copy_to_user`                           | `[kernel.kallsyms]` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_XXH64_update`                             | `./zstd`            |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `sched_balance_domains`                         | `[kernel.kallsyms]` |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `HUF_buildCTable_wksp`                          | `./zstd`            |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_compressSeqStore_singleBlock`             | `./zstd`            |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd`            |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_seqToCodes`                               | `./zstd`            |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_deriveSeqStoreChunk`                      | `./zstd`            |

##### Ours

|  Change | Delta |             % |       Samples | Function                                        | Location |
| ------: | ----: | ------------: | ------------: | ----------------------------------------------- | -------- |
|   -1.2% |   -20 | 83.0% → 78.7% | 1,616 → 1,596 | `ZSTD_btGetAllMatches_noDict_3`                 | `./zstd` |
|  -28.0% |    -7 |   1.3% → 0.9% |       25 → 18 | `ZSTD_litLengthPrice.isra.0`                    | `./zstd` |
|  -42.9% |    -3 |   0.4% → 0.2% |         7 → 4 | `HIST_count_parallel_wksp`                      | `./zstd` |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `ZSTDMT_compressStream_generic`                 | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_XXH64_update`                             | `./zstd` |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `HUF_buildCTable_wksp`                          | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_compressSeqStore_singleBlock`             | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_seqToCodes`                               | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_deriveSeqStoreChunk`                      | `./zstd` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `ZSTD_compressBlock_opt2` (`./zstd`)

| Change | Delta |             % |   Samples | Caller                        | Location |
| -----: | ----: | ------------: | --------: | ----------------------------- | -------- |
| +38.6% |  +102 | 97.4% → 97.6% | 264 → 366 | `ZSTD_buildSeqStore`          | `./zstd` |
| +28.6% |    +2 |   2.6% → 2.4% |     7 → 9 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `ZSTD_insertBt1` (`./zstd`)

| Change | Delta |      % | Samples | Caller                          | Location |
| -----: | ----: | -----: | ------: | ------------------------------- | -------- |
| +60.0% |    +3 | 100.0% |   5 → 8 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `ZSTD_recordFingerprint_1` (`./zstd`)

| Change | Delta |             % | Samples | Caller            | Location |
| -----: | ----: | ------------: | ------: | ----------------- | -------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ZSTD_splitBlock` | `./zstd` |

##### `ZSTD_updateStats` (`./zstd`)

| Change | Delta |      % | Samples | Caller                    | Location |
| -----: | ----: | -----: | ------: | ------------------------- | -------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_toFlushNow` (`./zstd`)

| Change | Delta |             % | Samples | Caller                         | Location |
| -----: | ----: | ------------: | ------: | ------------------------------ | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `FIO_compressFilename_srcFile` | `./zstd` |

##### `free_pcppages_bulk` (`[kernel.kallsyms]`)

| Change | Delta |             % | Samples | Caller                           | Location            |
| -----: | ----: | ------------: | ------: | -------------------------------- | ------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `free_frozen_page_commit.isra.0` | `[kernel.kallsyms]` |

##### `count_memcg_events` (`[kernel.kallsyms]`)

| Change | Delta |             % | Samples | Caller            | Location            |
| -----: | ----: | ------------: | ------: | ----------------- | ------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `handle_mm_fault` | `[kernel.kallsyms]` |

##### `HUF_writeCTable_wksp` (`./zstd`)

| Change | Delta |             % | Samples | Caller                        | Location |
| -----: | ----: | ------------: | ------: | ----------------------------- | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZSTD_buildBlockEntropyStats` | `./zstd` |

##### `ZSTD_estimateBlockSize_symbolType.isra.0` (`./zstd`)

| Change | Delta |             % | Samples | Caller                                               | Location |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------- | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `ZSTD_setBasePrices` (`./zstd`)

| Change | Delta |             % | Samples | Caller                    | Location |
| -----: | ----: | ------------: | ------: | ------------------------- | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `memcpy@plt` (`./zstd`)

| Change | Delta |             % | Samples | Caller               | Location |
| -----: | ----: | ------------: | ------: | -------------------- | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_encodeSequences` (`./zstd`)

| Change | Delta |             % | Samples | Caller                                  | Location |
| -----: | ----: | ------------: | ------: | --------------------------------------- | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZSTD_entropyCompressSeqStore_internal` | `./zstd` |

##### `HIST_count_simple` (`./zstd`)

| Change | Delta |             % | Samples | Caller            | Location |
| -----: | ----: | ------------: | ------: | ----------------- | -------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `HIST_count_wksp` | `./zstd` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

| Change | Delta |      % |       Samples | Caller                    | Location |
| -----: | ----: | -----: | ------------: | ------------------------- | -------- |
|  -1.2% |   -20 | 100.0% | 1,616 → 1,596 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_litLengthPrice.isra.0` (`./zstd`)

| Change | Delta |      % | Samples | Caller                    | Location |
| -----: | ----: | -----: | ------: | ------------------------- | -------- |
| -28.0% |    -7 | 100.0% | 25 → 18 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `HIST_count_parallel_wksp` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                                          | Location |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | -------- |
|  -40.0% |    -2 | 71.4% → 75.0% |   5 → 3 | `ZSTD_buildSequencesStatistics`                 | `./zstd` |
| removed |    -2 |  28.6% → 0.0% |   2 → 0 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `ZSTD_estimateBlockSize_symbolType.isra.0`      | `./zstd` |

##### `ZSTDMT_compressStream_generic` (`./zstd`)

| Change | Delta |      % | Samples | Caller                 | Location |
| -----: | ----: | -----: | ------: | ---------------------- | -------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `ZSTD_compressStream2` | `./zstd` |

##### `__arch_copy_to_user` (`[kernel.kallsyms]`)

| Change | Delta |      % | Samples | Caller              | Location            |
| -----: | ----: | -----: | ------: | ------------------- | ------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `copy_page_to_iter` | `[kernel.kallsyms]` |

##### `ZSTD_XXH64_update` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                  | Location |
| ------: | ----: | ------------: | ------: | ----------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTDMT_compressionJob` | `./zstd` |

##### `sched_balance_domains` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Caller                  | Location            |
| ------: | ----: | ------------: | ------: | ----------------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `sched_balance_softirq` | `[kernel.kallsyms]` |

##### `HUF_buildCTable_wksp` (`./zstd`)

| Change | Delta |      % | Samples | Caller                | Location |
| -----: | ----: | -----: | ------: | --------------------- | -------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `HUF_optimalTableLog` | `./zstd` |

##### `ZSTD_compressSeqStore_singleBlock` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                           | Location |
| ------: | ----: | ------------: | ------: | -------------------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_estimateBlockSize_symbolType.constprop.0` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                                               | Location |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `ZSTD_seqToCodes` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                          | Location |
| ------: | ----: | ------------: | ------: | ------------------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTD_buildSequencesStatistics` | `./zstd` |

##### `ZSTD_deriveSeqStoreChunk` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                         | Location |
| ------: | ----: | ------------: | ------: | ------------------------------ | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTD_deriveBlockSplitsHelper` | `./zstd` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |       Samples | Function                                   | Location            |
| -----: | ----: | ------------: | ------------: | ------------------------------------------ | ------------------- |
|  +4.3% |   +82 | 99.0% → 99.1% | 1,927 → 2,009 | `ZSTD_buildSeqStore`                       | `./zstd`            |
|  +4.2% |   +81 | 99.0% → 99.1% | 1,927 → 2,008 | `ZSTD_compressBlock_opt2`                  | `./zstd`            |
|  +4.1% |   +80 | 99.7% → 99.8% | 1,942 → 2,022 | `ZSTDMT_compressionJob`                    | `./zstd`            |
|  +4.1% |   +80 | 99.6% → 99.7% | 1,940 → 2,020 | `ZSTD_compressContinue_internal`           | `./zstd`            |
|  +4.1% |   +79 |         99.8% | 1,944 → 2,023 | `POOL_thread`                              | `./zstd`            |
| +16.9% |   +51 | 15.5% → 17.4% |     301 → 352 | `ZSTD_compressEnd_public`                  | `./zstd`            |
| +16.7% |    +3 |   0.9% → 1.0% |       18 → 21 | `ZSTD_compressBlock_btultra2`              | `./zstd`            |
| +60.0% |    +3 |   0.3% → 0.4% |         5 → 8 | `ZSTD_insertBt1`                           | `./zstd`            |
|    new |    +3 |   0.0% → 0.1% |         0 → 3 | `ZSTD_entropyCompressSeqStore_internal`    | `./zstd`            |
|    new |    +3 |   0.0% → 0.1% |         0 → 3 | `ZSTD_entropyCompressSeqStore`             | `./zstd`            |
|    new |    +2 |   0.0% → 0.1% |         0 → 2 | `handle_mm_fault`                          | `[kernel.kallsyms]` |
|    new |    +2 |   0.0% → 0.1% |         0 → 2 | `do_page_fault`                            | `[kernel.kallsyms]` |
|    new |    +2 |   0.0% → 0.1% |         0 → 2 | `do_translation_fault`                     | `[kernel.kallsyms]` |
|    new |    +2 |   0.0% → 0.1% |         0 → 2 | `do_mem_abort`                             | `[kernel.kallsyms]` |
|    new |    +2 |   0.0% → 0.1% |         0 → 2 | `el0_da`                                   | `[kernel.kallsyms]` |
|    new |    +2 |   0.0% → 0.1% |         0 → 2 | `ZSTD_recordFingerprint_1`                 | `./zstd`            |
|    new |    +2 |   0.0% → 0.1% |         0 → 2 | `ZSTD_splitBlock`                          | `./zstd`            |
|    new |    +2 |   0.0% → 0.1% |         0 → 2 | `ZSTD_estimateBlockSize_symbolType.isra.0` | `./zstd`            |
| +50.0% |    +1 |          0.1% |         2 → 3 | `FIO_compressFilename_srcFile`             | `./zstd`            |
| +33.3% |    +1 |          0.2% |         3 → 4 | `FIO_compressFilename`                     | `./zstd`            |

##### Ours

|  Change | Delta |             % |       Samples | Function                                   | Location |
| ------: | ----: | ------------: | ------------: | ------------------------------------------ | -------- |
|   +4.3% |   +82 | 99.0% → 99.1% | 1,927 → 2,009 | `ZSTD_buildSeqStore`                       | `./zstd` |
|   +4.2% |   +81 | 99.0% → 99.1% | 1,927 → 2,008 | `ZSTD_compressBlock_opt2`                  | `./zstd` |
|   +4.1% |   +80 | 99.7% → 99.8% | 1,942 → 2,022 | `ZSTDMT_compressionJob`                    | `./zstd` |
|   +4.1% |   +80 | 99.6% → 99.7% | 1,940 → 2,020 | `ZSTD_compressContinue_internal`           | `./zstd` |
|   +4.1% |   +79 |         99.8% | 1,944 → 2,023 | `POOL_thread`                              | `./zstd` |
|  +16.9% |   +51 | 15.5% → 17.4% |     301 → 352 | `ZSTD_compressEnd_public`                  | `./zstd` |
|  +16.7% |    +3 |   0.9% → 1.0% |       18 → 21 | `ZSTD_compressBlock_btultra2`              | `./zstd` |
|  +60.0% |    +3 |   0.3% → 0.4% |         5 → 8 | `ZSTD_insertBt1`                           | `./zstd` |
|     new |    +3 |   0.0% → 0.1% |         0 → 3 | `ZSTD_entropyCompressSeqStore_internal`    | `./zstd` |
|     new |    +3 |   0.0% → 0.1% |         0 → 3 | `ZSTD_entropyCompressSeqStore`             | `./zstd` |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `ZSTD_recordFingerprint_1`                 | `./zstd` |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `ZSTD_splitBlock`                          | `./zstd` |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `ZSTD_estimateBlockSize_symbolType.isra.0` | `./zstd` |
|  +50.0% |    +1 |          0.1% |         2 → 3 | `FIO_compressFilename_srcFile`             | `./zstd` |
|  +33.3% |    +1 |          0.2% |         3 → 4 | `FIO_compressFilename`                     | `./zstd` |
|  +33.3% |    +1 |          0.2% |         3 → 4 | `main`                                     | `./zstd` |
|  +33.3% |    +1 |          0.2% |         3 → 4 | `_start`                                   | `./zstd` |
| +100.0% |    +1 |          0.1% |         1 → 2 | `ZSTD_reset_matchState`                    | `./zstd` |
| +100.0% |    +1 |          0.1% |         1 → 2 | `ZSTD_resetCCtx_internal`                  | `./zstd` |
| +100.0% |    +1 |          0.1% |         1 → 2 | `ZSTD_compressBegin_internal`              | `./zstd` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |       Samples | Function                                             | Location            |
| ------: | ----: | ------------: | ------------: | ---------------------------------------------------- | ------------------- |
|   -1.1% |   -18 | 83.7% → 79.5% | 1,629 → 1,611 | `ZSTD_btGetAllMatches_noDict_3`                      | `./zstd`            |
|  -28.0% |    -7 |   1.3% → 0.9% |       25 → 18 | `ZSTD_litLengthPrice.isra.0`                         | `./zstd`            |
|  -33.3% |    -3 |   0.5% → 0.3% |         9 → 6 | `ZSTD_deriveBlockSplitsHelper`                       | `./zstd`            |
|  -42.9% |    -3 |   0.4% → 0.2% |         7 → 4 | `HIST_count_parallel_wksp`                           | `./zstd`            |
|  -50.0% |    -3 |   0.3% → 0.1% |         6 → 3 | `ZSTD_buildSequencesStatistics`                      | `./zstd`            |
| removed |    -3 |   0.2% → 0.0% |         3 → 0 | `ZSTD_entropyCompressSeqStore_internal.constprop.0`  | `./zstd`            |
| removed |    -3 |   0.2% → 0.0% |         3 → 0 | `ZSTD_estimateBlockSize_symbolType.constprop.0`      | `./zstd`            |
|  -25.0% |    -2 |   0.4% → 0.3% |         8 → 6 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd`            |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `percpu_counter_add_batch`                           | `[kernel.kallsyms]` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `zap_huge_pmd`                                       | `[kernel.kallsyms]` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `unmap_page_range`                                   | `[kernel.kallsyms]` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `unmap_single_vma`                                   | `[kernel.kallsyms]` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `unmap_vmas`                                         | `[kernel.kallsyms]` |
|  -33.3% |    -1 |   0.2% → 0.1% |         3 → 2 | `invoke_syscall.constprop.0`                         | `[kernel.kallsyms]` |
|  -33.3% |    -1 |   0.2% → 0.1% |         3 → 2 | `do_el0_svc`                                         | `[kernel.kallsyms]` |
|  -33.3% |    -1 |   0.2% → 0.1% |         3 → 2 | `el0_svc`                                            | `[kernel.kallsyms]` |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `__arch_copy_to_user`                                | `[kernel.kallsyms]` |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `copy_page_to_iter`                                  | `[kernel.kallsyms]` |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `filemap_read`                                       | `[kernel.kallsyms]` |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `generic_file_read_iter`                             | `[kernel.kallsyms]` |

##### Ours

|  Change | Delta |             % |       Samples | Function                                             | Location |
| ------: | ----: | ------------: | ------------: | ---------------------------------------------------- | -------- |
|   -1.1% |   -18 | 83.7% → 79.5% | 1,629 → 1,611 | `ZSTD_btGetAllMatches_noDict_3`                      | `./zstd` |
|  -28.0% |    -7 |   1.3% → 0.9% |       25 → 18 | `ZSTD_litLengthPrice.isra.0`                         | `./zstd` |
|  -33.3% |    -3 |   0.5% → 0.3% |         9 → 6 | `ZSTD_deriveBlockSplitsHelper`                       | `./zstd` |
|  -42.9% |    -3 |   0.4% → 0.2% |         7 → 4 | `HIST_count_parallel_wksp`                           | `./zstd` |
|  -50.0% |    -3 |   0.3% → 0.1% |         6 → 3 | `ZSTD_buildSequencesStatistics`                      | `./zstd` |
| removed |    -3 |   0.2% → 0.0% |         3 → 0 | `ZSTD_entropyCompressSeqStore_internal.constprop.0`  | `./zstd` |
| removed |    -3 |   0.2% → 0.0% |         3 → 0 | `ZSTD_estimateBlockSize_symbolType.constprop.0`      | `./zstd` |
|  -25.0% |    -2 |   0.4% → 0.3% |         8 → 6 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `AIO_ReadPool_executeReadJob`                        | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_XXH64_update`                                  | `./zstd` |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `HUF_buildCTable_wksp`                               | `./zstd` |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `HUF_optimalTableLog`                                | `./zstd` |
|  -20.0% |    -1 |   0.3% → 0.2% |         5 → 4 | `ZSTD_buildBlockEntropyStats`                        | `./zstd` |
|  -25.0% |    -1 |   0.2% → 0.1% |         4 → 3 | `ZSTD_compressSeqStore_singleBlock`                  | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `HUF_compress_internal`                              | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `HUF_compress4X_repeat`                              | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_compressLiterals`                              | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_seqToCodes`                                    | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_deriveSeqStoreChunk`                           | `./zstd` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTD_buildSeqStore` (`./zstd`)

| Change | Delta |      % |       Samples | Caller                           | Location |
| -----: | ----: | -----: | ------------: | -------------------------------- | -------- |
|  +4.3% |   +82 | 100.0% | 1,927 → 2,009 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

| Change | Delta |             % |       Samples | Caller                        | Location |
| -----: | ----: | ------------: | ------------: | ----------------------------- | -------- |
|  +4.1% |   +78 | 99.1% → 99.0% | 1,909 → 1,987 | `ZSTD_buildSeqStore`          | `./zstd` |
| +16.7% |    +3 |   0.9% → 1.0% |       18 → 21 | `ZSTD_compressBlock_btultra2` | `./zstd` |

##### `ZSTDMT_compressionJob` (`./zstd`)

| Change | Delta |      % |       Samples | Caller        | Location |
| -----: | ----: | -----: | ------------: | ------------- | -------- |
|  +4.1% |   +80 | 100.0% | 1,942 → 2,022 | `POOL_thread` | `./zstd` |

##### `ZSTD_compressContinue_internal` (`./zstd`)

| Change | Delta |             % |       Samples | Caller                    | Location |
| -----: | ----: | ------------: | ------------: | ------------------------- | -------- |
| +16.9% |   +51 | 15.5% → 17.4% |     301 → 352 | `ZSTD_compressEnd_public` | `./zstd` |
|  +1.8% |   +29 | 84.5% → 82.6% | 1,639 → 1,668 | `ZSTDMT_compressionJob`   | `./zstd` |

##### `ZSTD_compressEnd_public` (`./zstd`)

| Change | Delta |      % |   Samples | Caller                  | Location |
| -----: | ----: | -----: | --------: | ----------------------- | -------- |
| +16.9% |   +51 | 100.0% | 301 → 352 | `ZSTDMT_compressionJob` | `./zstd` |

##### `ZSTD_compressBlock_btultra2` (`./zstd`)

| Change | Delta |      % | Samples | Caller               | Location |
| -----: | ----: | -----: | ------: | -------------------- | -------- |
| +16.7% |    +3 | 100.0% | 18 → 21 | `ZSTD_buildSeqStore` | `./zstd` |

##### `ZSTD_insertBt1` (`./zstd`)

| Change | Delta |      % | Samples | Caller                          | Location |
| -----: | ----: | -----: | ------: | ------------------------------- | -------- |
| +60.0% |    +3 | 100.0% |   5 → 8 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |

##### `ZSTD_entropyCompressSeqStore_internal` (`./zstd`)

| Change | Delta |             % | Samples | Caller                         | Location |
| -----: | ----: | ------------: | ------: | ------------------------------ | -------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `ZSTD_entropyCompressSeqStore` | `./zstd` |

##### `ZSTD_entropyCompressSeqStore` (`./zstd`)

| Change | Delta |             % | Samples | Caller                              | Location |
| -----: | ----: | ------------: | ------: | ----------------------------------- | -------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `ZSTD_compressSeqStore_singleBlock` | `./zstd` |

##### `handle_mm_fault` (`[kernel.kallsyms]`)

| Change | Delta |             % | Samples | Caller          | Location            |
| -----: | ----: | ------------: | ------: | --------------- | ------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `do_page_fault` | `[kernel.kallsyms]` |

##### `do_page_fault` (`[kernel.kallsyms]`)

| Change | Delta |             % | Samples | Caller                 | Location            |
| -----: | ----: | ------------: | ------: | ---------------------- | ------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `do_translation_fault` | `[kernel.kallsyms]` |

##### `do_translation_fault` (`[kernel.kallsyms]`)

| Change | Delta |             % | Samples | Caller         | Location            |
| -----: | ----: | ------------: | ------: | -------------- | ------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `do_mem_abort` | `[kernel.kallsyms]` |

##### `do_mem_abort` (`[kernel.kallsyms]`)

| Change | Delta |             % | Samples | Caller   | Location            |
| -----: | ----: | ------------: | ------: | -------- | ------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `el0_da` | `[kernel.kallsyms]` |

##### `el0_da` (`[kernel.kallsyms]`)

| Change | Delta |             % | Samples | Caller                 | Location            |
| -----: | ----: | ------------: | ------: | ---------------------- | ------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `el0t_64_sync_handler` | `[kernel.kallsyms]` |

##### `ZSTD_recordFingerprint_1` (`./zstd`)

| Change | Delta |             % | Samples | Caller            | Location |
| -----: | ----: | ------------: | ------: | ----------------- | -------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ZSTD_splitBlock` | `./zstd` |

##### `ZSTD_splitBlock` (`./zstd`)

| Change | Delta |             % | Samples | Caller                           | Location |
| -----: | ----: | ------------: | ------: | -------------------------------- | -------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_estimateBlockSize_symbolType.isra.0` (`./zstd`)

| Change | Delta |             % | Samples | Caller                                               | Location |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------- | -------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `FIO_compressFilename_srcFile` (`./zstd`)

| Change | Delta |      % | Samples | Caller                 | Location |
| -----: | ----: | -----: | ------: | ---------------------- | -------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `FIO_compressFilename` | `./zstd` |

##### `FIO_compressFilename` (`./zstd`)

| Change | Delta |      % | Samples | Caller | Location |
| -----: | ----: | -----: | ------: | ------ | -------- |
| +33.3% |    +1 | 100.0% |   3 → 4 | `main` | `./zstd` |

##### `main` (`./zstd`)

| Change | Delta |      % | Samples | Caller              | Location                               |
| -----: | ----: | -----: | ------: | ------------------- | -------------------------------------- |
| +33.3% |    +1 | 100.0% |   3 → 4 | `__libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `ZSTD_reset_matchState` (`./zstd`)

|  Change | Delta |      % | Samples | Caller                    | Location |
| ------: | ----: | -----: | ------: | ------------------------- | -------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZSTD_resetCCtx_internal` | `./zstd` |

##### `ZSTD_resetCCtx_internal` (`./zstd`)

|  Change | Delta |      % | Samples | Caller                        | Location |
| ------: | ----: | -----: | ------: | ----------------------------- | -------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZSTD_compressBegin_internal` | `./zstd` |

##### `ZSTD_compressBegin_internal` (`./zstd`)

|  Change | Delta |      % | Samples | Caller                                 | Location |
| ------: | ----: | -----: | ------: | -------------------------------------- | -------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZSTD_compressBegin_advanced_internal` | `./zstd` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

| Change | Delta |      % |       Samples | Caller                    | Location |
| -----: | ----: | -----: | ------------: | ------------------------- | -------- |
|  -1.1% |   -18 | 100.0% | 1,629 → 1,611 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_litLengthPrice.isra.0` (`./zstd`)

| Change | Delta |      % | Samples | Caller                    | Location |
| -----: | ----: | -----: | ------: | ------------------------- | -------- |
| -28.0% |    -7 | 100.0% | 25 → 18 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_deriveBlockSplitsHelper` (`./zstd`)

| Change | Delta |      % | Samples | Caller                           | Location |
| -----: | ----: | -----: | ------: | -------------------------------- | -------- |
| -33.3% |    -3 | 100.0% |   9 → 6 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `HIST_count_parallel_wksp` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                                          | Location |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | -------- |
|  -40.0% |    -2 | 71.4% → 75.0% |   5 → 3 | `ZSTD_buildSequencesStatistics`                 | `./zstd` |
| removed |    -2 |  28.6% → 0.0% |   2 → 0 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `ZSTD_estimateBlockSize_symbolType.isra.0`      | `./zstd` |

##### `ZSTD_buildSequencesStatistics` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                                              | Location |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | -------- |
|  -75.0% |    -3 | 66.7% → 33.3% |   4 → 1 | `ZSTD_buildBlockEntropyStats`                       | `./zstd` |
| removed |    -2 |  33.3% → 0.0% |   2 → 0 | `ZSTD_entropyCompressSeqStore_internal.constprop.0` | `./zstd` |
|     new |    +2 |  0.0% → 66.7% |   0 → 2 | `ZSTD_entropyCompressSeqStore_internal`             | `./zstd` |

##### `ZSTD_entropyCompressSeqStore_internal.constprop.0` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                              | Location |
| ------: | ----: | ------------: | ------: | ----------------------------------- | -------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `ZSTD_compressSeqStore_singleBlock` | `./zstd` |

##### `ZSTD_estimateBlockSize_symbolType.constprop.0` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                                               | Location |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | -------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./zstd`)

| Change | Delta |      % | Samples | Caller                         | Location |
| -----: | ----: | -----: | ------: | ------------------------------ | -------- |
| -25.0% |    -2 | 100.0% |   8 → 6 | `ZSTD_deriveBlockSplitsHelper` | `./zstd` |

##### `percpu_counter_add_batch` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Caller         | Location            |
| ------: | ----: | ------------: | ------: | -------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `zap_huge_pmd` | `[kernel.kallsyms]` |

##### `zap_huge_pmd` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Caller             | Location            |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `unmap_page_range` | `[kernel.kallsyms]` |

##### `unmap_page_range` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Caller             | Location            |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `unmap_single_vma` | `[kernel.kallsyms]` |

##### `unmap_single_vma` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Caller       | Location            |
| ------: | ----: | ------------: | ------: | ------------ | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `unmap_vmas` | `[kernel.kallsyms]` |

##### `unmap_vmas` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Caller         | Location            |
| ------: | ----: | ------------: | ------: | -------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `unmap_region` | `[kernel.kallsyms]` |

##### `invoke_syscall.constprop.0` (`[kernel.kallsyms]`)

| Change | Delta |      % | Samples | Caller       | Location            |
| -----: | ----: | -----: | ------: | ------------ | ------------------- |
| -33.3% |    -1 | 100.0% |   3 → 2 | `do_el0_svc` | `[kernel.kallsyms]` |

##### `do_el0_svc` (`[kernel.kallsyms]`)

| Change | Delta |      % | Samples | Caller    | Location            |
| -----: | ----: | -----: | ------: | --------- | ------------------- |
| -33.3% |    -1 | 100.0% |   3 → 2 | `el0_svc` | `[kernel.kallsyms]` |

##### `el0_svc` (`[kernel.kallsyms]`)

| Change | Delta |      % | Samples | Caller                 | Location            |
| -----: | ----: | -----: | ------: | ---------------------- | ------------------- |
| -33.3% |    -1 | 100.0% |   3 → 2 | `el0t_64_sync_handler` | `[kernel.kallsyms]` |

##### `__arch_copy_to_user` (`[kernel.kallsyms]`)

| Change | Delta |      % | Samples | Caller              | Location            |
| -----: | ----: | -----: | ------: | ------------------- | ------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `copy_page_to_iter` | `[kernel.kallsyms]` |

##### `copy_page_to_iter` (`[kernel.kallsyms]`)

| Change | Delta |      % | Samples | Caller         | Location            |
| -----: | ----: | -----: | ------: | -------------- | ------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `filemap_read` | `[kernel.kallsyms]` |

##### `filemap_read` (`[kernel.kallsyms]`)

| Change | Delta |      % | Samples | Caller                   | Location            |
| -----: | ----: | -----: | ------: | ------------------------ | ------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `generic_file_read_iter` | `[kernel.kallsyms]` |

##### `generic_file_read_iter` (`[kernel.kallsyms]`)

| Change | Delta |      % | Samples | Caller                | Location            |
| -----: | ----: | -----: | ------: | --------------------- | ------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `ext4_file_read_iter` | `[kernel.kallsyms]` |

##### `AIO_ReadPool_executeReadJob` (`./zstd`)

| Change | Delta |      % | Samples | Caller        | Location |
| -----: | ----: | -----: | ------: | ------------- | -------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `POOL_thread` | `./zstd` |

##### `ZSTD_XXH64_update` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                  | Location |
| ------: | ----: | ------------: | ------: | ----------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTDMT_compressionJob` | `./zstd` |

##### `HUF_buildCTable_wksp` (`./zstd`)

| Change | Delta |      % | Samples | Caller                | Location |
| -----: | ----: | -----: | ------: | --------------------- | -------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `HUF_optimalTableLog` | `./zstd` |

##### `HUF_optimalTableLog` (`./zstd`)

|  Change | Delta |            % | Samples | Caller                  | Location |
| ------: | ----: | -----------: | ------: | ----------------------- | -------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `HUF_compress_internal` | `./zstd` |

##### `ZSTD_buildBlockEntropyStats` (`./zstd`)

| Change | Delta |      % | Samples | Caller                                               | Location |
| -----: | ----: | -----: | ------: | ---------------------------------------------------- | -------- |
| -20.0% |    -1 | 100.0% |   5 → 4 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |

##### `ZSTD_compressSeqStore_singleBlock` (`./zstd`)

| Change | Delta |      % | Samples | Caller                           | Location |
| -----: | ----: | -----: | ------: | -------------------------------- | -------- |
| -25.0% |    -1 | 100.0% |   4 → 3 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `HUF_compress_internal` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                  | Location |
| ------: | ----: | ------------: | ------: | ----------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `HUF_compress4X_repeat` | `./zstd` |

##### `HUF_compress4X_repeat` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                  | Location |
| ------: | ----: | ------------: | ------: | ----------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTD_compressLiterals` | `./zstd` |

##### `ZSTD_compressLiterals` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                                              | Location |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTD_entropyCompressSeqStore_internal.constprop.0` | `./zstd` |

##### `ZSTD_seqToCodes` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                          | Location |
| ------: | ----: | ------------: | ------: | ------------------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTD_buildSequencesStatistics` | `./zstd` |

##### `ZSTD_deriveSeqStoreChunk` (`./zstd`)

|  Change | Delta |             % | Samples | Caller                         | Location |
| ------: | ----: | ------------: | ------: | ------------------------------ | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZSTD_deriveBlockSplitsHelper` | `./zstd` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTD_buildSeqStore` (`./zstd`)

| Change | Delta |             % |       Samples | Callee                        | Location |
| -----: | ----: | ------------: | ------------: | ----------------------------- | -------- |
|  +4.1% |   +78 | 99.1% → 98.9% | 1,909 → 1,987 | `ZSTD_compressBlock_opt2`     | `./zstd` |
| +16.7% |    +3 |   0.9% → 1.0% |       18 → 21 | `ZSTD_compressBlock_btultra2` | `./zstd` |
|    new |    +1 |  0.0% → <0.1% |         0 → 1 | `memcpy@plt`                  | `./zstd` |

##### `ZSTD_compressBlock_opt2` (`./zstd`)

| Change | Delta |             % |       Samples | Callee                          | Location |
| -----: | ----: | ------------: | ------------: | ------------------------------- | -------- |
|  -1.1% |   -18 | 84.5% → 80.2% | 1,629 → 1,611 | `ZSTD_btGetAllMatches_noDict_3` | `./zstd` |
| -28.0% |    -7 |   1.3% → 0.9% |       25 → 18 | `ZSTD_litLengthPrice.isra.0`    | `./zstd` |
| +50.0% |    +1 |          0.1% |         2 → 3 | `ZSTD_updateStats`              | `./zstd` |
|    new |    +1 |  0.0% → <0.1% |         0 → 1 | `ZSTD_setBasePrices`            | `./zstd` |

##### `ZSTDMT_compressionJob` (`./zstd`)

|  Change | Delta |             % |       Samples | Callee                                 | Location |
| ------: | ----: | ------------: | ------------: | -------------------------------------- | -------- |
|  +16.9% |   +51 | 15.5% → 17.4% |     301 → 352 | `ZSTD_compressEnd_public`              | `./zstd` |
|   +1.8% |   +29 | 84.4% → 82.5% | 1,639 → 1,668 | `ZSTD_compressContinue_internal`       | `./zstd` |
| +100.0% |    +1 |          0.1% |         1 → 2 | `ZSTD_compressBegin_advanced_internal` | `./zstd` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_XXH64_update`                    | `./zstd` |

##### `ZSTD_compressContinue_internal` (`./zstd`)

| Change | Delta |             % |       Samples | Callee                              | Location |
| -----: | ----: | ------------: | ------------: | ----------------------------------- | -------- |
|  +4.3% |   +82 | 99.3% → 99.5% | 1,927 → 2,009 | `ZSTD_buildSeqStore`                | `./zstd` |
| -33.3% |    -3 |   0.5% → 0.3% |         9 → 6 | `ZSTD_deriveBlockSplitsHelper`      | `./zstd` |
|    new |    +2 |   0.0% → 0.1% |         0 → 2 | `ZSTD_splitBlock`                   | `./zstd` |
| -25.0% |    -1 |   0.2% → 0.1% |         4 → 3 | `ZSTD_compressSeqStore_singleBlock` | `./zstd` |

##### `POOL_thread` (`./zstd`)

| Change | Delta |              % |       Samples | Callee                        | Location |
| -----: | ----: | -------------: | ------------: | ----------------------------- | -------- |
|  +4.1% |   +80 | 99.9% → 100.0% | 1,942 → 2,022 | `ZSTDMT_compressionJob`       | `./zstd` |
| -50.0% |    -1 |   0.1% → <0.1% |         2 → 1 | `AIO_ReadPool_executeReadJob` | `./zstd` |

##### `ZSTD_compressEnd_public` (`./zstd`)

| Change | Delta |      % |   Samples | Callee                           | Location |
| -----: | ----: | -----: | --------: | -------------------------------- | -------- |
| +16.9% |   +51 | 100.0% | 301 → 352 | `ZSTD_compressContinue_internal` | `./zstd` |

##### `ZSTD_compressBlock_btultra2` (`./zstd`)

| Change | Delta |      % | Samples | Callee                    | Location |
| -----: | ----: | -----: | ------: | ------------------------- | -------- |
| +16.7% |    +3 | 100.0% | 18 → 21 | `ZSTD_compressBlock_opt2` | `./zstd` |

##### `ZSTD_entropyCompressSeqStore_internal` (`./zstd`)

| Change | Delta |            % | Samples | Callee                          | Location |
| -----: | ----: | -----------: | ------: | ------------------------------- | -------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `ZSTD_buildSequencesStatistics` | `./zstd` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `ZSTD_encodeSequences`          | `./zstd` |

##### `ZSTD_entropyCompressSeqStore` (`./zstd`)

| Change | Delta |             % | Samples | Callee                                  | Location |
| -----: | ----: | ------------: | ------: | --------------------------------------- | -------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `ZSTD_entropyCompressSeqStore_internal` | `./zstd` |

##### `handle_mm_fault` (`[kernel.kallsyms]`)

| Change | Delta |            % | Samples | Callee               | Location            |
| -----: | ----: | -----------: | ------: | -------------------- | ------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `__handle_mm_fault`  | `[kernel.kallsyms]` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `count_memcg_events` | `[kernel.kallsyms]` |

##### `do_page_fault` (`[kernel.kallsyms]`)

| Change | Delta |             % | Samples | Callee            | Location            |
| -----: | ----: | ------------: | ------: | ----------------- | ------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `handle_mm_fault` | `[kernel.kallsyms]` |

##### `do_translation_fault` (`[kernel.kallsyms]`)

| Change | Delta |             % | Samples | Callee          | Location            |
| -----: | ----: | ------------: | ------: | --------------- | ------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `do_page_fault` | `[kernel.kallsyms]` |

##### `do_mem_abort` (`[kernel.kallsyms]`)

| Change | Delta |             % | Samples | Callee                 | Location            |
| -----: | ----: | ------------: | ------: | ---------------------- | ------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `do_translation_fault` | `[kernel.kallsyms]` |

##### `el0_da` (`[kernel.kallsyms]`)

| Change | Delta |             % | Samples | Callee         | Location            |
| -----: | ----: | ------------: | ------: | -------------- | ------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `do_mem_abort` | `[kernel.kallsyms]` |

##### `ZSTD_splitBlock` (`./zstd`)

| Change | Delta |             % | Samples | Callee                     | Location |
| -----: | ----: | ------------: | ------: | -------------------------- | -------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ZSTD_recordFingerprint_1` | `./zstd` |

##### `ZSTD_estimateBlockSize_symbolType.isra.0` (`./zstd`)

| Change | Delta |            % | Samples | Callee                     | Location |
| -----: | ----: | -----------: | ------: | -------------------------- | -------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `HIST_count_parallel_wksp` | `./zstd` |

##### `FIO_compressFilename_srcFile` (`./zstd`)

| Change | Delta |            % | Samples | Callee            | Location |
| -----: | ----: | -----------: | ------: | ----------------- | -------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `ZSTD_toFlushNow` | `./zstd` |

##### `FIO_compressFilename` (`./zstd`)

| Change | Delta |             % | Samples | Callee                         | Location |
| -----: | ----: | ------------: | ------: | ------------------------------ | -------- |
| +50.0% |    +1 | 66.7% → 75.0% |   2 → 3 | `FIO_compressFilename_srcFile` | `./zstd` |

##### `main` (`./zstd`)

| Change | Delta |      % | Samples | Callee                 | Location |
| -----: | ----: | -----: | ------: | ---------------------- | -------- |
| +33.3% |    +1 | 100.0% |   3 → 4 | `FIO_compressFilename` | `./zstd` |

##### `_start` (`./zstd`)

| Change | Delta |      % | Samples | Callee              | Location                               |
| -----: | ----: | -----: | ------: | ------------------- | -------------------------------------- |
| +33.3% |    +1 | 100.0% |   3 → 4 | `__libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `ZSTD_reset_matchState` (`./zstd`)

| Change | Delta |            % | Samples | Callee         | Location            |
| -----: | ----: | -----------: | ------: | -------------- | ------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `el0t_64_sync` | `[kernel.kallsyms]` |

##### `ZSTD_resetCCtx_internal` (`./zstd`)

|  Change | Delta |      % | Samples | Callee                  | Location |
| ------: | ----: | -----: | ------: | ----------------------- | -------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZSTD_reset_matchState` | `./zstd` |

##### `ZSTD_compressBegin_internal` (`./zstd`)

|  Change | Delta |      % | Samples | Callee                    | Location |
| ------: | ----: | -----: | ------: | ------------------------- | -------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZSTD_resetCCtx_internal` | `./zstd` |

##### `ZSTD_btGetAllMatches_noDict_3` (`./zstd`)

|  Change | Delta |           % | Samples | Callee           | Location            |
| ------: | ----: | ----------: | ------: | ---------------- | ------------------- |
|  +60.0% |    +3 | 0.3% → 0.5% |   5 → 8 | `ZSTD_insertBt1` | `./zstd`            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `el0t_64_irq`    | `[kernel.kallsyms]` |

##### `ZSTD_deriveBlockSplitsHelper` (`./zstd`)

|  Change | Delta |              % | Samples | Callee                                               | Location |
| ------: | ----: | -------------: | ------: | ---------------------------------------------------- | -------- |
|  -25.0% |    -2 | 88.9% → 100.0% |   8 → 6 | `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` | `./zstd` |
| removed |    -1 |   11.1% → 0.0% |   1 → 0 | `ZSTD_deriveSeqStoreChunk`                           | `./zstd` |

##### `ZSTD_buildSequencesStatistics` (`./zstd`)

|  Change | Delta |              % | Samples | Callee                     | Location |
| ------: | ----: | -------------: | ------: | -------------------------- | -------- |
|  -40.0% |    -2 | 83.3% → 100.0% |   5 → 3 | `HIST_count_parallel_wksp` | `./zstd` |
| removed |    -1 |   16.7% → 0.0% |   1 → 0 | `ZSTD_seqToCodes`          | `./zstd` |

##### `ZSTD_entropyCompressSeqStore_internal.constprop.0` (`./zstd`)

|  Change | Delta |            % | Samples | Callee                          | Location |
| ------: | ----: | -----------: | ------: | ------------------------------- | -------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `ZSTD_buildSequencesStatistics` | `./zstd` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `ZSTD_compressLiterals`         | `./zstd` |

##### `ZSTD_estimateBlockSize_symbolType.constprop.0` (`./zstd`)

|  Change | Delta |            % | Samples | Callee                     | Location |
| ------: | ----: | -----------: | ------: | -------------------------- | -------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `HIST_count_parallel_wksp` | `./zstd` |

##### `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` (`./zstd`)

|  Change | Delta |             % | Samples | Callee                                          | Location |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | -------- |
| removed |    -3 |  37.5% → 0.0% |   3 → 0 | `ZSTD_estimateBlockSize_symbolType.constprop.0` | `./zstd` |
|     new |    +2 |  0.0% → 33.3% |   0 → 2 | `ZSTD_estimateBlockSize_symbolType.isra.0`      | `./zstd` |
|  -20.0% |    -1 | 62.5% → 66.7% |   5 → 4 | `ZSTD_buildBlockEntropyStats`                   | `./zstd` |

##### `percpu_counter_add_batch` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Callee                        | Location            |
| ------: | ----: | ------------: | ------: | ----------------------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_raw_spin_unlock_irqrestore` | `[kernel.kallsyms]` |

##### `zap_huge_pmd` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Callee                     | Location            |
| ------: | ----: | ------------: | ------: | -------------------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `percpu_counter_add_batch` | `[kernel.kallsyms]` |

##### `unmap_page_range` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Callee         | Location            |
| ------: | ----: | ------------: | ------: | -------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `zap_huge_pmd` | `[kernel.kallsyms]` |

##### `unmap_single_vma` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Callee             | Location            |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `unmap_page_range` | `[kernel.kallsyms]` |

##### `unmap_vmas` (`[kernel.kallsyms]`)

|  Change | Delta |             % | Samples | Callee             | Location            |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `unmap_single_vma` | `[kernel.kallsyms]` |

##### `invoke_syscall.constprop.0` (`[kernel.kallsyms]`)

| Change | Delta |             % | Samples | Callee             | Location            |
| -----: | ----: | ------------: | ------: | ------------------ | ------------------- |
| -50.0% |    -1 | 66.7% → 50.0% |   2 → 1 | `__arm64_sys_read` | `[kernel.kallsyms]` |

##### `do_el0_svc` (`[kernel.kallsyms]`)

| Change | Delta |      % | Samples | Callee                       | Location            |
| -----: | ----: | -----: | ------: | ---------------------------- | ------------------- |
| -33.3% |    -1 | 100.0% |   3 → 2 | `invoke_syscall.constprop.0` | `[kernel.kallsyms]` |

##### `el0_svc` (`[kernel.kallsyms]`)

| Change | Delta |      % | Samples | Callee       | Location            |
| -----: | ----: | -----: | ------: | ------------ | ------------------- |
| -33.3% |    -1 | 100.0% |   3 → 2 | `do_el0_svc` | `[kernel.kallsyms]` |

##### `copy_page_to_iter` (`[kernel.kallsyms]`)

| Change | Delta |      % | Samples | Callee                | Location            |
| -----: | ----: | -----: | ------: | --------------------- | ------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `__arch_copy_to_user` | `[kernel.kallsyms]` |

##### `filemap_read` (`[kernel.kallsyms]`)

| Change | Delta |      % | Samples | Callee              | Location            |
| -----: | ----: | -----: | ------: | ------------------- | ------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `copy_page_to_iter` | `[kernel.kallsyms]` |

##### `generic_file_read_iter` (`[kernel.kallsyms]`)

| Change | Delta |      % | Samples | Callee         | Location            |
| -----: | ----: | -----: | ------: | -------------- | ------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `filemap_read` | `[kernel.kallsyms]` |

##### `AIO_ReadPool_executeReadJob` (`./zstd`)

| Change | Delta |      % | Samples | Callee      | Location                               |
| -----: | ----: | -----: | ------: | ----------- | -------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `_IO_fread` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `HUF_optimalTableLog` (`./zstd`)

| Change | Delta |      % | Samples | Callee                 | Location |
| -----: | ----: | -----: | ------: | ---------------------- | -------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `HUF_buildCTable_wksp` | `./zstd` |

##### `ZSTD_buildBlockEntropyStats` (`./zstd`)

| Change | Delta |             % | Samples | Callee                          | Location |
| -----: | ----: | ------------: | ------: | ------------------------------- | -------- |
| -75.0% |    -3 | 80.0% → 25.0% |   4 → 1 | `ZSTD_buildSequencesStatistics` | `./zstd` |
|    new |    +1 |  0.0% → 25.0% |   0 → 1 | `HUF_writeCTable_wksp`          | `./zstd` |
|    new |    +1 |  0.0% → 25.0% |   0 → 1 | `HIST_count_wksp`               | `./zstd` |

##### `ZSTD_compressSeqStore_singleBlock` (`./zstd`)

|  Change | Delta |             % | Samples | Callee                                              | Location |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | -------- |
| removed |    -3 |  75.0% → 0.0% |   3 → 0 | `ZSTD_entropyCompressSeqStore_internal.constprop.0` | `./zstd` |
|     new |    +3 | 0.0% → 100.0% |   0 → 3 | `ZSTD_entropyCompressSeqStore`                      | `./zstd` |

##### `HUF_compress_internal` (`./zstd`)

|  Change | Delta |             % | Samples | Callee                | Location |
| ------: | ----: | ------------: | ------: | --------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `HUF_optimalTableLog` | `./zstd` |

##### `HUF_compress4X_repeat` (`./zstd`)

|  Change | Delta |             % | Samples | Callee                  | Location |
| ------: | ----: | ------------: | ------: | ----------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `HUF_compress_internal` | `./zstd` |

##### `ZSTD_compressLiterals` (`./zstd`)

|  Change | Delta |             % | Samples | Callee                  | Location |
| ------: | ----: | ------------: | ------: | ----------------------- | -------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `HUF_compress4X_repeat` | `./zstd` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

|  Change | Delta |             % |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------: | ----: | ------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|  +40.8% |   +91 | 11.5% → 15.5% | 223 → 314 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  +15.1% |   +38 | 12.9% → 14.3% | 252 → 290 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  +26.8% |   +11 |   2.1% → 2.6% |   41 → 52 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  +37.5% |    +3 |   0.4% → 0.5% |    8 → 11 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +28.6% |    +2 |          0.4% |     7 → 9 | `ZSTD_compressBlock_opt2` (`./zstd`) ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| +200.0% |    +2 |          0.1% |     1 → 3 | `ZSTD_updateStats` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  +66.7% |    +2 |          0.2% |     3 → 5 | `ZSTD_insertBt1` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `ZSTD_recordFingerprint_1` (`./zstd`) ← `ZSTD_splitBlock` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_buildSequencesStatistics` ← `ZSTD_entropyCompressSeqStore_internal` ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  +50.0% |    +1 |          0.1% |     2 → 3 | `ZSTD_insertBt1` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `ZSTD_toFlushNow` (`./zstd`) ← `FIO_compressFilename_srcFile` ← `FIO_compressFilename` ← `main` ← `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `_start` (`./zstd`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `_raw_spin_unlock_irqrestore` (`[kernel.kallsyms]`) ← `folio_batch_move_lru` ← `__folio_batch_add_and_move` ← `folio_add_lru` ← `folio_add_lru_vma` ← `__handle_mm_fault` ← `handle_mm_fault` ← `do_page_fault` ← `do_translation_fault` ← `do_mem_abort` ← `el0_da` ← `el0t_64_sync_handler` ← `el0t_64_sync` ← `ZSTDMT_compressStream_generic` (`./zstd`) ← `ZSTD_compressStream2` ← `FIO_compressFilename_srcFile` ← `FIO_compressFilename` ← `main` ← `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `_start` (`./zstd`)                                                                                                                                                                                   |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `free_pcppages_bulk` (`[kernel.kallsyms]`) ← `free_frozen_page_commit.isra.0` ← `free_unref_folios` ← `folios_put_refs` ← `free_pages_and_swap_cache` ← `tlb_batch_pages_flush` ← `tlb_finish_mmu` ← `unmap_region` ← `vms_complete_munmap_vmas` ← `do_vmi_align_munmap` ← `do_vmi_munmap` ← `__vm_munmap` ← `__arm64_sys_munmap` ← `invoke_syscall.constprop.0` ← `do_el0_svc` ← `el0_svc` ← `el0t_64_sync_handler` ← `el0t_64_sync` ← `__munmap` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `cfree` ← `ZSTD_freeCCtx` (`./zstd`) ← `ZSTDMT_freeCCtxPool.part.0` ← `ZSTDMT_freeCCtx` ← `ZSTD_freeCCtx` ← `FIO_compressFilename` ← `main` ← `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `_start` (`./zstd`) |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `count_memcg_events` (`[kernel.kallsyms]`) ← `handle_mm_fault` ← `do_page_fault` ← `do_translation_fault` ← `do_mem_abort` ← `el0_da` ← `el0t_64_sync_handler` ← `el0t_64_sync` ← `ZSTD_reset_matchState` (`./zstd`) ← `ZSTD_resetCCtx_internal` ← `ZSTD_compressBegin_internal` ← `ZSTD_compressBegin_advanced_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                            |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `HUF_writeCTable_wksp` (`./zstd`) ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `ZSTD_estimateBlockSize_symbolType.isra.0` (`./zstd`) ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_estimateBlockSize_symbolType.isra.0` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `HUF_buildCTable_wksp` (`./zstd`) ← `HUF_optimalTableLog` ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `ZSTD_setBasePrices` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

|  Change | Delta |             % |       Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------: | ----: | ------------: | ------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -4.5% |   -61 | 69.6% → 63.9% | 1,356 → 1,295 | `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  -30.0% |    -6 |   1.0% → 0.7% |       20 → 14 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  -28.6% |    -2 |   0.4% → 0.2% |         7 → 5 | `ZSTD_insertAndFindFirstIndexHash3` (`./zstd`) ← `ZSTD_btGetAllMatches_noDict_3` ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  -66.7% |    -2 |  0.2% → <0.1% |         3 → 1 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_buildSequencesStatistics` ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                           |
| removed |    -2 |   0.1% → 0.0% |         2 → 0 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_buildSequencesStatistics` ← `ZSTD_entropyCompressSeqStore_internal.constprop.0` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -2 |   0.1% → 0.0% |         2 → 0 | `HIST_count_parallel_wksp` (`./zstd`) ← `ZSTD_estimateBlockSize_symbolType.constprop.0` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `ZSTDMT_compressStream_generic` (`./zstd`) ← `ZSTD_compressStream2` ← `FIO_compressFilename_srcFile` ← `FIO_compressFilename` ← `main` ← `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `_start` (`./zstd`)                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `_raw_spin_unlock_irqrestore` (`[kernel.kallsyms]`) ← `percpu_counter_add_batch` ← `zap_huge_pmd` ← `unmap_page_range` ← `unmap_single_vma` ← `unmap_vmas` ← `unmap_region` ← `vms_complete_munmap_vmas` ← `do_vmi_align_munmap` ← `do_vmi_munmap` ← `__vm_munmap` ← `__arm64_sys_munmap` ← `invoke_syscall.constprop.0` ← `do_el0_svc` ← `el0_svc` ← `el0t_64_sync_handler` ← `el0t_64_sync` ← `__munmap` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `cfree` ← `ZSTD_freeCCtx` (`./zstd`) ← `ZSTDMT_freeCCtxPool.part.0` ← `ZSTDMT_freeCCtx` ← `ZSTD_freeCCtx` ← `FIO_compressFilename` ← `main` ← `__libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `_start` (`./zstd`) |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `__arch_copy_to_user` (`[kernel.kallsyms]`) ← `copy_page_to_iter` ← `filemap_read` ← `generic_file_read_iter` ← `ext4_file_read_iter` ← `do_iter_readv_writev` ← `vfs_iter_read` ← `backing_file_read_iter` ← `ovl_read_iter` ← `vfs_read` ← `ksys_read` ← `__arm64_sys_read` ← `invoke_syscall.constprop.0` ← `do_el0_svc` ← `el0_svc` ← `el0t_64_sync_handler` ← `el0t_64_sync` ← `_IO_fread` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `AIO_ReadPool_executeReadJob` (`./zstd`) ← `POOL_thread`                                                                                                                                                                                    |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_XXH64_update` (`./zstd`) ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_updateStats` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `sched_balance_domains` (`[kernel.kallsyms]`) ← `sched_balance_softirq` ← `handle_softirqs` ← `__do_softirq` ← `____do_softirq` ← `call_on_irq_stack` ← `do_softirq_own_stack` ← `__irq_exit_rcu` ← `irq_exit_rcu` ← `el0_interrupt` ← `__el0_irq_handler_common` ← `el0t_64_irq_handler` ← `el0t_64_irq` ← `ZSTD_btGetAllMatches_noDict_3` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_compressBlock_btultra2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                 |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `HUF_buildCTable_wksp` (`./zstd`) ← `HUF_optimalTableLog` ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                      |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_compressSeqStore_singleBlock` (`./zstd`) ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `HUF_buildCTable_wksp` (`./zstd`) ← `HUF_optimalTableLog` ← `HUF_compress_internal` ← `HUF_compress4X_repeat` ← `ZSTD_compressLiterals` ← `ZSTD_entropyCompressSeqStore_internal.constprop.0` ← `ZSTD_compressSeqStore_singleBlock` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_seqToCodes` (`./zstd`) ← `ZSTD_buildSequencesStatistics` ← `ZSTD_buildBlockEntropyStats` ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_deriveSeqStoreChunk` (`./zstd`) ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -25.0% |    -1 |   0.2% → 0.1% |         4 → 3 | `ZSTD_litLengthPrice.isra.0` (`./zstd`) ← `ZSTD_compressBlock_opt2` ← `ZSTD_buildSeqStore` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `ZSTD_estimateBlockSize_symbolType.constprop.0` (`./zstd`) ← `ZSTD_buildEntropyStatisticsAndEstimateSubBlockSize` ← `ZSTD_deriveBlockSplitsHelper` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTDMT_compressionJob` ← `POOL_thread`                                                                                                                                                                                                                                                                                                                                                                                                                            |
