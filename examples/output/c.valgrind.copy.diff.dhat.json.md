# Copied memory profile diff

Copied 118 KiB → 252 KiB (+133.735 KiB, +113.3%) over 207 → 415 copies (584 B → 621 B per copy).

| Category |  Change |       Delta |             % |                Size |    Copies |
| -------- | ------: | ----------: | ------------: | ------------------: | --------: |
| Ours     | +100.0% | +88.716 KiB | 75.2% → 70.5% |  88.7 KiB → 177 KiB | 176 → 352 |
| Native   | +153.5% | +45.018 KiB | 24.8% → 29.5% | 29.3 KiB → 74.3 KiB |   31 → 63 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 118 KiB → 252 KiB (100.0%) main at ./programs/zstdcli.c
    └── 118 KiB → 252 KiB (100.0%) FIO_compressMultipleFilenames at ./programs/fileio.c
        ├── 117 KiB → 250 KiB (99.2%) FIO_compressFilename_srcFile
        │   └── 117 KiB → 250 KiB (99.2%) FIO_compressFilename_dstFile
        │       └── 117 KiB → 250 KiB (99.2%) FIO_compressFilename_internal
        │           └── 117 KiB → 250 KiB (99.2%) FIO_compressZstdFrame
        │               ├── 88 KiB → 176 KiB (74.6% → 69.9%) ZSTD_compressStream2 at ./lib/compress/zstd_compress.c
        │               │   └── 88 KiB → 176 KiB (74.6% → 69.9%) ZSTD_compressStream_generic
        │               │       └── 88 KiB → 176 KiB (74.6% → 69.9%) ZSTD_compressEnd_public
        │               │           └── 88 KiB → 176 KiB (74.6% → 69.9%) ZSTD_compressContinue_internal
        │               │               └── 88 KiB → 176 KiB (74.6% → 69.9%) ZSTD_compress_frameChunk
        │               │                   └── 88 KiB → 176 KiB (74.6% → 69.9%) ZSTD_compressBlock_internal
        │               │                       ├── 87.9 KiB → 176 KiB (74.5% → 69.9%) ZSTD_entropyCompressSeqStore
        │               │                       │   ├── 87.9 KiB → 0 B (74.5% → 0.0%) ZSTD_entropyCompressSeqStore_internal
        │               │                       │   │   ├── 80.4 KiB → 0 B (68.1% → 0.0%, self 27.3% → 0.0%, self 27.3% → 25.6% globally) ZSTD_compressLiterals at ./lib/compress/zstd_compress_literals.c
        │               │                       │   │   │   └── 48.1 KiB → 0 B (40.8% → 0.0%) HUF_compress4X_repeat at ./lib/compress/huf_compress.c
        │               │                       │   │   │       └── 48.1 KiB → 0 B (40.8% → 0.0%, self 27.2% → 0.0%, self 27.2% → 25.5% globally) HUF_compress_internal
        │               │                       │   │   │           └── 16 KiB → 0 B (13.6% → 0.0%, self 20.0% → 18.7% globally) HIST_count_parallel_wksp at ./lib/compress/hist.c
        │               │                       │   │   └── 7.56 KiB → 0 B (6.4% → 0.0%) ZSTD_buildSequencesStatistics
        │               │                       │   │       └── 7.56 KiB → 0 B (6.4% → 0.0%) HIST_count_parallel_wksp at ./lib/compress/hist.c
        │               │                       │   └── 0 B → 176 KiB (0.0% → 69.9%) ZSTD_entropyCompressSeqStore_wExtLitBuffer
        │               │                       │       └── 0 B → 176 KiB (0.0% → 69.9%) ZSTD_entropyCompressSeqStore_internal at ./lib/compress/zstd_compress.c
        │               │                       │           ├── 0 B → 161 KiB (0.0% → 63.9%, self 0.0% → 25.6%) ZSTD_compressLiterals at ./lib/compress/zstd_compress_literals.c
        │               │                       │           │   └── 0 B → 96.3 KiB (0.0% → 38.2%) HUF_compress4X_repeat at ./lib/compress/huf_compress.c
        │               │                       │           │       └── 0 B → 96.3 KiB (0.0% → 38.2%, self 0.0% → 25.5%) HUF_compress_internal
        │               │                       │           │           └── 0 B → 32 KiB (0.0% → 12.7%) HIST_count_parallel_wksp at ./lib/compress/hist.c
        │               │                       │           └── 0 B → 15.1 KiB (0.0% → 6.0%) ZSTD_buildSequencesStatistics
        │               │                       │               └── 0 B → 15.1 KiB (0.0% → 6.0%) HIST_count_parallel_wksp at ./lib/compress/hist.c
        │               │                       └── 78 B → 172 B (0.1%) ZSTD_buildSeqStore
        │               │                           └── 78 B → 172 B (0.1%) ZSTD_storeLastLiterals
        │               └── … 29.1 KiB → 73.7 KiB (24.6% → 29.3%) AIO_fwriteSparse at ./programs/fileio_asyncio.c
        │                   └── 29.1 KiB → 73.7 KiB (24.6% → 29.3%) fwrite at libio/libio/iofwrite.c
        │                       └── 29.1 KiB → 73.7 KiB (24.6% → 29.3%) _IO_file_xsputn@@GLIBC_2.17 at libio/libio/fileops.c
        │                           └── 29.1 KiB → 73.7 KiB (24.6% → 29.3%) _IO_new_file_xsputn
        │                               └── 29.1 KiB → 73.7 KiB (24.6% → 29.3%) _IO_default_xsputn at libio/libio/genops.c
        ├── 704 B → 1.38 KiB (0.6% → 0.5%) FIO_determineCompressedName
        │   └── 304 B → 608 B (0.3% → 0.2%) FIO_createFilename_fromOutDir
        └── 256 B → 640 B (0.2%) FIO_checkFilenameCollisions
            └── 256 B → 640 B (0.2%) qsort_r at stdlib/stdlib/msort.c
                └── 256 B → 640 B (0.2%) msort_with_tmp
```

## Hottest functions

### Self size

#### Regressions

Functions with the largest increase in bytes copied within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |       Delta |             % |                Size |   Copies | Function                        | Location                                  |
| ------: | ----------: | ------------: | ------------------: | -------: | ------------------------------- | ----------------------------------------- |
| +153.5% | +44.643 KiB | 24.6% → 29.3% | 29.1 KiB → 73.7 KiB |  16 → 32 | `_IO_default_xsputn`            | `libio/libio/genops.c`                    |
| +100.0% |  +32.25 KiB | 27.3% → 25.6% | 32.3 KiB → 64.5 KiB |  16 → 32 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c` |
| +100.0% | +32.125 KiB | 27.2% → 25.5% | 32.1 KiB → 64.3 KiB |  16 → 32 | `HUF_compress_internal`         | `./lib/compress/huf_compress.c`           |
| +100.0% | +23.562 KiB | 20.0% → 18.7% | 23.6 KiB → 47.1 KiB | 64 → 128 | `HIST_count_parallel_wksp`      | `./lib/compress/hist.c`                   |
| +100.0% |      +400 B |          0.3% |       400 B → 800 B |  32 → 64 | `FIO_determineCompressedName`   | `./programs/fileio.c`                     |
| +150.0% |      +384 B |          0.2% |       256 B → 640 B |  15 → 31 | `msort_with_tmp`                | `stdlib/stdlib/msort.c`                   |
| +100.0% |      +304 B |   0.3% → 0.2% |       304 B → 608 B |  32 → 64 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`                     |
| +120.5% |       +94 B |          0.1% |        78 B → 172 B |  16 → 32 | `ZSTD_storeLastLiterals`        | `./lib/compress/zstd_compress.c`          |

##### Ours

|  Change |       Delta |             % |                Size |   Copies | Function                        | Location                                  |
| ------: | ----------: | ------------: | ------------------: | -------: | ------------------------------- | ----------------------------------------- |
| +100.0% |  +32.25 KiB | 27.3% → 25.6% | 32.3 KiB → 64.5 KiB |  16 → 32 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c` |
| +100.0% | +32.125 KiB | 27.2% → 25.5% | 32.1 KiB → 64.3 KiB |  16 → 32 | `HUF_compress_internal`         | `./lib/compress/huf_compress.c`           |
| +100.0% | +23.562 KiB | 20.0% → 18.7% | 23.6 KiB → 47.1 KiB | 64 → 128 | `HIST_count_parallel_wksp`      | `./lib/compress/hist.c`                   |
| +100.0% |      +400 B |          0.3% |       400 B → 800 B |  32 → 64 | `FIO_determineCompressedName`   | `./programs/fileio.c`                     |
| +100.0% |      +304 B |   0.3% → 0.2% |       304 B → 608 B |  32 → 64 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`                     |
| +120.5% |       +94 B |          0.1% |        78 B → 172 B |  16 → 32 | `ZSTD_storeLastLiterals`        | `./lib/compress/zstd_compress.c`          |

##### Native

|  Change |       Delta |             % |                Size |  Copies | Function             | Location                |
| ------: | ----------: | ------------: | ------------------: | ------: | -------------------- | ----------------------- |
| +153.5% | +44.643 KiB | 24.6% → 29.3% | 29.1 KiB → 73.7 KiB | 16 → 32 | `_IO_default_xsputn` | `libio/libio/genops.c`  |
| +150.0% |      +384 B |          0.2% |       256 B → 640 B | 15 → 31 | `msort_with_tmp`     | `stdlib/stdlib/msort.c` |

#### Callers

Callers with the largest change in contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `_IO_default_xsputn` (`libio/libio/genops.c`)

|  Change |       Delta |      % |                Size |  Copies | Caller               | Location               |
| ------: | ----------: | -----: | ------------------: | ------: | -------------------- | ---------------------- |
| +153.5% | +44.643 KiB | 100.0% | 29.1 KiB → 73.7 KiB | 16 → 32 | `_IO_default_xsputn` | `libio/libio/genops.c` |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

|  Change |      Delta |      % |                Size |  Copies | Caller                                  | Location                         |
| ------: | ---------: | -----: | ------------------: | ------: | --------------------------------------- | -------------------------------- |
| +100.0% | +32.25 KiB | 100.0% | 32.3 KiB → 64.5 KiB | 16 → 32 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c` |

##### `HUF_compress_internal` (`./lib/compress/huf_compress.c`)

|  Change |       Delta |      % |                Size |  Copies | Caller                  | Location                        |
| ------: | ----------: | -----: | ------------------: | ------: | ----------------------- | ------------------------------- |
| +100.0% | +32.125 KiB | 100.0% | 32.1 KiB → 64.3 KiB | 16 → 32 | `HUF_compress4X_repeat` | `./lib/compress/huf_compress.c` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

|  Change |      Delta |     % |                Size |  Copies | Caller                          | Location                         |
| ------: | ---------: | ----: | ------------------: | ------: | ------------------------------- | -------------------------------- |
| +100.0% |    +16 KiB | 67.9% |     16 KiB → 32 KiB | 16 → 32 | `HUF_compress_internal`         | `./lib/compress/huf_compress.c`  |
| +100.0% | +7.562 KiB | 32.1% | 7.56 KiB → 15.1 KiB | 48 → 96 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |

##### `FIO_determineCompressedName` (`./programs/fileio.c`)

|  Change |  Delta |      % |          Size |  Copies | Caller                          | Location              |
| ------: | -----: | -----: | ------------: | ------: | ------------------------------- | --------------------- |
| +100.0% | +400 B | 100.0% | 400 B → 800 B | 32 → 64 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `msort_with_tmp` (`stdlib/stdlib/msort.c`)

|  Change |  Delta |             % |          Size |  Copies | Caller                  | Location                |
| ------: | -----: | ------------: | ------------: | ------: | ----------------------- | ----------------------- |
| +166.7% | +320 B | 75.0% → 80.0% | 192 B → 512 B | 14 → 30 | `msort_with_tmp.part.0` | `stdlib/stdlib/msort.c` |
| +100.0% |  +64 B | 25.0% → 20.0% |  64 B → 128 B |       1 | `qsort_r`               | `stdlib/stdlib/msort.c` |

##### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|  Change |  Delta |      % |          Size |  Copies | Caller                        | Location              |
| ------: | -----: | -----: | ------------: | ------: | ----------------------------- | --------------------- |
| +100.0% | +304 B | 100.0% | 304 B → 608 B | 32 → 64 | `FIO_determineCompressedName` | `./programs/fileio.c` |

##### `ZSTD_storeLastLiterals` (`./lib/compress/zstd_compress.c`)

|  Change | Delta |      % |         Size |  Copies | Caller               | Location                         |
| ------: | ----: | -----: | -----------: | ------: | -------------------- | -------------------------------- |
| +120.5% | +94 B | 100.0% | 78 B → 172 B | 16 → 32 | `ZSTD_buildSeqStore` | `./lib/compress/zstd_compress.c` |

### Total size

Every value includes callees.

#### Regressions

Functions with the largest increase in bytes copied within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |        Delta |             % |                Size |    Copies | Function                                     | Location                                  |
| ------: | -----------: | ------------: | ------------------: | --------: | -------------------------------------------- | ----------------------------------------- |
|     new | +175.875 KiB |  0.0% → 69.9% |       0 B → 176 KiB |   0 → 192 | `ZSTD_entropyCompressSeqStore_wExtLitBuffer` | `./lib/compress/zstd_compress.c`          |
| +113.3% | +133.735 KiB |        100.0% |   118 KiB → 252 KiB | 207 → 415 | `FIO_compressMultipleFilenames`              | `./programs/fileio.c`                     |
| +113.3% | +133.735 KiB |        100.0% |   118 KiB → 252 KiB | 207 → 415 | `main`                                       | `./programs/zstdcli.c`                    |
| +113.3% | +132.672 KiB |         99.2% |   117 KiB → 250 KiB | 128 → 256 | `FIO_compressZstdFrame`                      | `./programs/fileio.c`                     |
| +113.3% | +132.672 KiB |         99.2% |   117 KiB → 250 KiB | 128 → 256 | `FIO_compressFilename_internal`              | `./programs/fileio.c`                     |
| +113.3% | +132.672 KiB |         99.2% |   117 KiB → 250 KiB | 128 → 256 | `FIO_compressFilename_dstFile`               | `./programs/fileio.c`                     |
| +113.3% | +132.672 KiB |         99.2% |   117 KiB → 250 KiB | 128 → 256 | `FIO_compressFilename_srcFile`               | `./programs/fileio.c`                     |
| +100.0% |  +88.029 KiB | 74.6% → 69.9% |    88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressBlock_internal`                | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +88.029 KiB | 74.6% → 69.9% |    88 KiB → 176 KiB | 112 → 224 | `ZSTD_compress_frameChunk`                   | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +88.029 KiB | 74.6% → 69.9% |    88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressContinue_internal`             | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +88.029 KiB | 74.6% → 69.9% |    88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressEnd_public`                    | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +88.029 KiB | 74.6% → 69.9% |    88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressStream_generic`                | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +88.029 KiB | 74.6% → 69.9% |    88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressStream2`                       | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +87.937 KiB | 74.5% → 69.9% |  87.9 KiB → 176 KiB |  96 → 192 | `ZSTD_entropyCompressSeqStore_internal`      | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +87.937 KiB | 74.5% → 69.9% |  87.9 KiB → 176 KiB |  96 → 192 | `ZSTD_entropyCompressSeqStore`               | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +80.375 KiB | 68.1% → 63.9% |  80.4 KiB → 161 KiB |   48 → 96 | `ZSTD_compressLiterals`                      | `./lib/compress/zstd_compress_literals.c` |
| +100.0% |  +48.125 KiB | 40.8% → 38.2% | 48.1 KiB → 96.3 KiB |   32 → 64 | `HUF_compress_internal`                      | `./lib/compress/huf_compress.c`           |
| +100.0% |  +48.125 KiB | 40.8% → 38.2% | 48.1 KiB → 96.3 KiB |   32 → 64 | `HUF_compress4X_repeat`                      | `./lib/compress/huf_compress.c`           |
| +153.5% |  +44.643 KiB | 24.6% → 29.3% | 29.1 KiB → 73.7 KiB |   16 → 32 | `_IO_default_xsputn`                         | `libio/libio/genops.c`                    |
| +153.5% |  +44.643 KiB | 24.6% → 29.3% | 29.1 KiB → 73.7 KiB |   16 → 32 | `_IO_new_file_xsputn`                        | `libio/libio/fileops.c`                   |

##### Ours

|  Change |        Delta |             % |                Size |    Copies | Function                                     | Location                                  |
| ------: | -----------: | ------------: | ------------------: | --------: | -------------------------------------------- | ----------------------------------------- |
|     new | +175.875 KiB |  0.0% → 69.9% |       0 B → 176 KiB |   0 → 192 | `ZSTD_entropyCompressSeqStore_wExtLitBuffer` | `./lib/compress/zstd_compress.c`          |
| +113.3% | +133.735 KiB |        100.0% |   118 KiB → 252 KiB | 207 → 415 | `FIO_compressMultipleFilenames`              | `./programs/fileio.c`                     |
| +113.3% | +133.735 KiB |        100.0% |   118 KiB → 252 KiB | 207 → 415 | `main`                                       | `./programs/zstdcli.c`                    |
| +113.3% | +132.672 KiB |         99.2% |   117 KiB → 250 KiB | 128 → 256 | `FIO_compressZstdFrame`                      | `./programs/fileio.c`                     |
| +113.3% | +132.672 KiB |         99.2% |   117 KiB → 250 KiB | 128 → 256 | `FIO_compressFilename_internal`              | `./programs/fileio.c`                     |
| +113.3% | +132.672 KiB |         99.2% |   117 KiB → 250 KiB | 128 → 256 | `FIO_compressFilename_dstFile`               | `./programs/fileio.c`                     |
| +113.3% | +132.672 KiB |         99.2% |   117 KiB → 250 KiB | 128 → 256 | `FIO_compressFilename_srcFile`               | `./programs/fileio.c`                     |
| +100.0% |  +88.029 KiB | 74.6% → 69.9% |    88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressBlock_internal`                | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +88.029 KiB | 74.6% → 69.9% |    88 KiB → 176 KiB | 112 → 224 | `ZSTD_compress_frameChunk`                   | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +88.029 KiB | 74.6% → 69.9% |    88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressContinue_internal`             | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +88.029 KiB | 74.6% → 69.9% |    88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressEnd_public`                    | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +88.029 KiB | 74.6% → 69.9% |    88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressStream_generic`                | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +88.029 KiB | 74.6% → 69.9% |    88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressStream2`                       | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +87.937 KiB | 74.5% → 69.9% |  87.9 KiB → 176 KiB |  96 → 192 | `ZSTD_entropyCompressSeqStore_internal`      | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +87.937 KiB | 74.5% → 69.9% |  87.9 KiB → 176 KiB |  96 → 192 | `ZSTD_entropyCompressSeqStore`               | `./lib/compress/zstd_compress.c`          |
| +100.0% |  +80.375 KiB | 68.1% → 63.9% |  80.4 KiB → 161 KiB |   48 → 96 | `ZSTD_compressLiterals`                      | `./lib/compress/zstd_compress_literals.c` |
| +100.0% |  +48.125 KiB | 40.8% → 38.2% | 48.1 KiB → 96.3 KiB |   32 → 64 | `HUF_compress_internal`                      | `./lib/compress/huf_compress.c`           |
| +100.0% |  +48.125 KiB | 40.8% → 38.2% | 48.1 KiB → 96.3 KiB |   32 → 64 | `HUF_compress4X_repeat`                      | `./lib/compress/huf_compress.c`           |
| +153.5% |  +44.643 KiB | 24.6% → 29.3% | 29.1 KiB → 73.7 KiB |   16 → 32 | `AIO_fwriteSparse`                           | `./programs/fileio_asyncio.c`             |
| +153.5% |  +44.643 KiB | 24.6% → 29.3% | 29.1 KiB → 73.7 KiB |   16 → 32 | `AIO_WritePool_executeWriteJob`              | `./programs/fileio_asyncio.c`             |

##### Native

|  Change |       Delta |             % |                Size |  Copies | Function                      | Location                 |
| ------: | ----------: | ------------: | ------------------: | ------: | ----------------------------- | ------------------------ |
| +153.5% | +44.643 KiB | 24.6% → 29.3% | 29.1 KiB → 73.7 KiB | 16 → 32 | `_IO_default_xsputn`          | `libio/libio/genops.c`   |
| +153.5% | +44.643 KiB | 24.6% → 29.3% | 29.1 KiB → 73.7 KiB | 16 → 32 | `_IO_new_file_xsputn`         | `libio/libio/fileops.c`  |
| +153.5% | +44.643 KiB | 24.6% → 29.3% | 29.1 KiB → 73.7 KiB | 16 → 32 | `_IO_file_xsputn@@GLIBC_2.17` | `libio/libio/fileops.c`  |
| +153.5% | +44.643 KiB | 24.6% → 29.3% | 29.1 KiB → 73.7 KiB | 16 → 32 | `fwrite`                      | `libio/libio/iofwrite.c` |
| +150.0% |      +384 B |          0.2% |       256 B → 640 B | 15 → 31 | `msort_with_tmp`              | `stdlib/stdlib/msort.c`  |
| +150.0% |      +384 B |          0.2% |       256 B → 640 B | 15 → 31 | `qsort_r`                     | `stdlib/stdlib/msort.c`  |
| +166.7% |      +320 B |          0.2% |       192 B → 512 B | 14 → 30 | `msort_with_tmp.part.0`       | `stdlib/stdlib/msort.c`  |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTD_entropyCompressSeqStore_wExtLitBuffer` (`./lib/compress/zstd_compress.c`)

| Change |        Delta |             % |          Size |  Copies | Caller                         | Location                         |
| -----: | -----------: | ------------: | ------------: | ------: | ------------------------------ | -------------------------------- |
|    new | +175.875 KiB | 0.0% → 100.0% | 0 B → 176 KiB | 0 → 192 | `ZSTD_entropyCompressSeqStore` | `./lib/compress/zstd_compress.c` |

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|  Change |        Delta |      % |              Size |    Copies | Caller | Location               |
| ------: | -----------: | -----: | ----------------: | --------: | ------ | ---------------------- |
| +113.3% | +133.735 KiB | 100.0% | 118 KiB → 252 KiB | 207 → 415 | `main` | `./programs/zstdcli.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|  Change |        Delta |      % |              Size |    Copies | Caller                          | Location              |
| ------: | -----------: | -----: | ----------------: | --------: | ------------------------------- | --------------------- |
| +113.3% | +132.672 KiB | 100.0% | 117 KiB → 250 KiB | 128 → 256 | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|  Change |        Delta |      % |              Size |    Copies | Caller                         | Location              |
| ------: | -----------: | -----: | ----------------: | --------: | ------------------------------ | --------------------- |
| +113.3% | +132.672 KiB | 100.0% | 117 KiB → 250 KiB | 128 → 256 | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|  Change |        Delta |      % |              Size |    Copies | Caller                         | Location              |
| ------: | -----------: | -----: | ----------------: | --------: | ------------------------------ | --------------------- |
| +113.3% | +132.672 KiB | 100.0% | 117 KiB → 250 KiB | 128 → 256 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|  Change |        Delta |      % |              Size |    Copies | Caller                          | Location              |
| ------: | -----------: | -----: | ----------------: | --------: | ------------------------------- | --------------------- |
| +113.3% | +132.672 KiB | 100.0% | 117 KiB → 250 KiB | 128 → 256 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `ZSTD_compressBlock_internal` (`./lib/compress/zstd_compress.c`)

|  Change |       Delta |      % |             Size |    Copies | Caller                     | Location                         |
| ------: | ----------: | -----: | ---------------: | --------: | -------------------------- | -------------------------------- |
| +100.0% | +88.029 KiB | 100.0% | 88 KiB → 176 KiB | 112 → 224 | `ZSTD_compress_frameChunk` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compress_frameChunk` (`./lib/compress/zstd_compress.c`)

|  Change |       Delta |      % |             Size |    Copies | Caller                           | Location                         |
| ------: | ----------: | -----: | ---------------: | --------: | -------------------------------- | -------------------------------- |
| +100.0% | +88.029 KiB | 100.0% | 88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`)

|  Change |       Delta |      % |             Size |    Copies | Caller                    | Location                         |
| ------: | ----------: | -----: | ---------------: | --------: | ------------------------- | -------------------------------- |
| +100.0% | +88.029 KiB | 100.0% | 88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressEnd_public` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress.c`)

|  Change |       Delta |      % |             Size |    Copies | Caller                        | Location                         |
| ------: | ----------: | -----: | ---------------: | --------: | ----------------------------- | -------------------------------- |
| +100.0% | +88.029 KiB | 100.0% | 88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressStream_generic` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream_generic` (`./lib/compress/zstd_compress.c`)

|  Change |       Delta |      % |             Size |    Copies | Caller                 | Location                         |
| ------: | ----------: | -----: | ---------------: | --------: | ---------------------- | -------------------------------- |
| +100.0% | +88.029 KiB | 100.0% | 88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|  Change |       Delta |      % |             Size |    Copies | Caller                  | Location              |
| ------: | ----------: | -----: | ---------------: | --------: | ----------------------- | --------------------- |
| +100.0% | +88.029 KiB | 100.0% | 88 KiB → 176 KiB | 112 → 224 | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`)

|  Change |        Delta |             % |           Size |  Copies | Caller                                       | Location                         |
| ------: | -----------: | ------------: | -------------: | ------: | -------------------------------------------- | -------------------------------- |
|     new | +175.875 KiB | 0.0% → 100.0% |  0 B → 176 KiB | 0 → 192 | `ZSTD_entropyCompressSeqStore_wExtLitBuffer` | `./lib/compress/zstd_compress.c` |
| removed |  -87.937 KiB | 100.0% → 0.0% | 87.9 KiB → 0 B |  96 → 0 | `ZSTD_entropyCompressSeqStore`               | `./lib/compress/zstd_compress.c` |

##### `ZSTD_entropyCompressSeqStore` (`./lib/compress/zstd_compress.c`)

|  Change |       Delta |      % |               Size |   Copies | Caller                        | Location                         |
| ------: | ----------: | -----: | -----------------: | -------: | ----------------------------- | -------------------------------- |
| +100.0% | +87.937 KiB | 100.0% | 87.9 KiB → 176 KiB | 96 → 192 | `ZSTD_compressBlock_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

|  Change |       Delta |      % |               Size |  Copies | Caller                                  | Location                         |
| ------: | ----------: | -----: | -----------------: | ------: | --------------------------------------- | -------------------------------- |
| +100.0% | +80.375 KiB | 100.0% | 80.4 KiB → 161 KiB | 48 → 96 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c` |

##### `HUF_compress_internal` (`./lib/compress/huf_compress.c`)

|  Change |       Delta |      % |                Size |  Copies | Caller                  | Location                        |
| ------: | ----------: | -----: | ------------------: | ------: | ----------------------- | ------------------------------- |
| +100.0% | +48.125 KiB | 100.0% | 48.1 KiB → 96.3 KiB | 32 → 64 | `HUF_compress4X_repeat` | `./lib/compress/huf_compress.c` |

##### `HUF_compress4X_repeat` (`./lib/compress/huf_compress.c`)

|  Change |       Delta |      % |                Size |  Copies | Caller                  | Location                                  |
| ------: | ----------: | -----: | ------------------: | ------: | ----------------------- | ----------------------------------------- |
| +100.0% | +48.125 KiB | 100.0% | 48.1 KiB → 96.3 KiB | 32 → 64 | `ZSTD_compressLiterals` | `./lib/compress/zstd_compress_literals.c` |

##### `_IO_default_xsputn` (`libio/libio/genops.c`)

|  Change |       Delta |      % |                Size |  Copies | Caller                | Location                |
| ------: | ----------: | -----: | ------------------: | ------: | --------------------- | ----------------------- |
| +153.5% | +44.643 KiB | 100.0% | 29.1 KiB → 73.7 KiB | 16 → 32 | `_IO_default_xsputn`  | `libio/libio/genops.c`  |
| +153.5% | +44.643 KiB | 100.0% | 29.1 KiB → 73.7 KiB | 16 → 32 | `_IO_new_file_xsputn` | `libio/libio/fileops.c` |

##### `_IO_new_file_xsputn` (`libio/libio/fileops.c`)

|  Change |       Delta |      % |                Size |  Copies | Caller                        | Location                |
| ------: | ----------: | -----: | ------------------: | ------: | ----------------------------- | ----------------------- |
| +153.5% | +44.643 KiB | 100.0% | 29.1 KiB → 73.7 KiB | 16 → 32 | `_IO_file_xsputn@@GLIBC_2.17` | `libio/libio/fileops.c` |

##### `AIO_fwriteSparse` (`./programs/fileio_asyncio.c`)

|  Change |       Delta |      % |                Size |  Copies | Caller                          | Location                      |
| ------: | ----------: | -----: | ------------------: | ------: | ------------------------------- | ----------------------------- |
| +153.5% | +44.643 KiB | 100.0% | 29.1 KiB → 73.7 KiB | 16 → 32 | `AIO_WritePool_executeWriteJob` | `./programs/fileio_asyncio.c` |

##### `AIO_WritePool_executeWriteJob` (`./programs/fileio_asyncio.c`)

|  Change |       Delta |      % |                Size |  Copies | Caller                  | Location                      |
| ------: | ----------: | -----: | ------------------: | ------: | ----------------------- | ----------------------------- |
| +153.5% | +44.643 KiB | 100.0% | 29.1 KiB → 73.7 KiB | 16 → 32 | `AIO_IOPool_enqueueJob` | `./programs/fileio_asyncio.c` |

##### `_IO_file_xsputn@@GLIBC_2.17` (`libio/libio/fileops.c`)

|  Change |       Delta |      % |                Size |  Copies | Caller   | Location                 |
| ------: | ----------: | -----: | ------------------: | ------: | -------- | ------------------------ |
| +153.5% | +44.643 KiB | 100.0% | 29.1 KiB → 73.7 KiB | 16 → 32 | `fwrite` | `libio/libio/iofwrite.c` |

##### `fwrite` (`libio/libio/iofwrite.c`)

|  Change |       Delta |      % |                Size |  Copies | Caller             | Location                      |
| ------: | ----------: | -----: | ------------------: | ------: | ------------------ | ----------------------------- |
| +153.5% | +44.643 KiB | 100.0% | 29.1 KiB → 73.7 KiB | 16 → 32 | `AIO_fwriteSparse` | `./programs/fileio_asyncio.c` |

##### `msort_with_tmp` (`stdlib/stdlib/msort.c`)

|  Change |  Delta |             % |          Size |  Copies | Caller                  | Location                |
| ------: | -----: | ------------: | ------------: | ------: | ----------------------- | ----------------------- |
| +150.0% | +384 B |        100.0% | 256 B → 640 B | 15 → 31 | `qsort_r`               | `stdlib/stdlib/msort.c` |
| +166.7% | +320 B | 75.0% → 80.0% | 192 B → 512 B | 14 → 30 | `msort_with_tmp.part.0` | `stdlib/stdlib/msort.c` |

##### `qsort_r` (`stdlib/stdlib/msort.c`)

|  Change |  Delta |      % |          Size |  Copies | Caller                        | Location              |
| ------: | -----: | -----: | ------------: | ------: | ----------------------------- | --------------------- |
| +150.0% | +384 B | 100.0% | 256 B → 640 B | 15 → 31 | `FIO_checkFilenameCollisions` | `./programs/fileio.c` |

##### `msort_with_tmp.part.0` (`stdlib/stdlib/msort.c`)

|  Change |  Delta |      % |          Size |  Copies | Caller           | Location                |
| ------: | -----: | -----: | ------------: | ------: | ---------------- | ----------------------- |
| +166.7% | +320 B | 100.0% | 192 B → 512 B | 14 → 30 | `msort_with_tmp` | `stdlib/stdlib/msort.c` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTD_entropyCompressSeqStore_wExtLitBuffer` (`./lib/compress/zstd_compress.c`)

| Change |        Delta |             % |          Size |  Copies | Callee                                  | Location                         |
| -----: | -----------: | ------------: | ------------: | ------: | --------------------------------------- | -------------------------------- |
|    new | +175.875 KiB | 0.0% → 100.0% | 0 B → 176 KiB | 0 → 192 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c` |

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|  Change |        Delta |           % |              Size |    Copies | Callee                         | Location              |
| ------: | -----------: | ----------: | ----------------: | --------: | ------------------------------ | --------------------- |
| +113.3% | +132.672 KiB |       99.2% | 117 KiB → 250 KiB | 128 → 256 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
| +100.0% |       +704 B | 0.6% → 0.5% |  704 B → 1.38 KiB |  64 → 128 | `FIO_determineCompressedName`  | `./programs/fileio.c` |
| +150.0% |       +384 B |        0.2% |     256 B → 640 B |   15 → 31 | `FIO_checkFilenameCollisions`  | `./programs/fileio.c` |

##### `main` (`./programs/zstdcli.c`)

|  Change |        Delta |      % |              Size |    Copies | Callee                          | Location              |
| ------: | -----------: | -----: | ----------------: | --------: | ------------------------------- | --------------------- |
| +113.3% | +133.735 KiB | 100.0% | 118 KiB → 252 KiB | 207 → 415 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|  Change |       Delta |             % |                Size |    Copies | Callee                                      | Location                         |
| ------: | ----------: | ------------: | ------------------: | --------: | ------------------------------------------- | -------------------------------- |
| +100.0% | +88.029 KiB | 75.2% → 70.5% |    88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressStream2`                      | `./lib/compress/zstd_compress.c` |
| +153.5% | +44.643 KiB | 24.8% → 29.5% | 29.1 KiB → 73.7 KiB |   16 → 32 | `AIO_WritePool_enqueueAndReacquireWriteJob` | `./programs/fileio_asyncio.c`    |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|  Change |        Delta |      % |              Size |    Copies | Callee                  | Location              |
| ------: | -----------: | -----: | ----------------: | --------: | ----------------------- | --------------------- |
| +113.3% | +132.672 KiB | 100.0% | 117 KiB → 250 KiB | 128 → 256 | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|  Change |        Delta |      % |              Size |    Copies | Callee                          | Location              |
| ------: | -----------: | -----: | ----------------: | --------: | ------------------------------- | --------------------- |
| +113.3% | +132.672 KiB | 100.0% | 117 KiB → 250 KiB | 128 → 256 | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|  Change |        Delta |      % |              Size |    Copies | Callee                         | Location              |
| ------: | -----------: | -----: | ----------------: | --------: | ------------------------------ | --------------------- |
| +113.3% | +132.672 KiB | 100.0% | 117 KiB → 250 KiB | 128 → 256 | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `ZSTD_compressBlock_internal` (`./lib/compress/zstd_compress.c`)

|  Change |       Delta |     % |               Size |   Copies | Callee                         | Location                         |
| ------: | ----------: | ----: | -----------------: | -------: | ------------------------------ | -------------------------------- |
| +100.0% | +87.937 KiB | 99.9% | 87.9 KiB → 176 KiB | 96 → 192 | `ZSTD_entropyCompressSeqStore` | `./lib/compress/zstd_compress.c` |
| +120.5% |       +94 B |  0.1% |       78 B → 172 B |  16 → 32 | `ZSTD_buildSeqStore`           | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compress_frameChunk` (`./lib/compress/zstd_compress.c`)

|  Change |       Delta |      % |             Size |    Copies | Callee                        | Location                         |
| ------: | ----------: | -----: | ---------------: | --------: | ----------------------------- | -------------------------------- |
| +100.0% | +88.029 KiB | 100.0% | 88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressBlock_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`)

|  Change |       Delta |      % |             Size |    Copies | Callee                     | Location                         |
| ------: | ----------: | -----: | ---------------: | --------: | -------------------------- | -------------------------------- |
| +100.0% | +88.029 KiB | 100.0% | 88 KiB → 176 KiB | 112 → 224 | `ZSTD_compress_frameChunk` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress.c`)

|  Change |       Delta |      % |             Size |    Copies | Callee                           | Location                         |
| ------: | ----------: | -----: | ---------------: | --------: | -------------------------------- | -------------------------------- |
| +100.0% | +88.029 KiB | 100.0% | 88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream_generic` (`./lib/compress/zstd_compress.c`)

|  Change |       Delta |      % |             Size |    Copies | Callee                    | Location                         |
| ------: | ----------: | -----: | ---------------: | --------: | ------------------------- | -------------------------------- |
| +100.0% | +88.029 KiB | 100.0% | 88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressEnd_public` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|  Change |       Delta |      % |             Size |    Copies | Callee                        | Location                         |
| ------: | ----------: | -----: | ---------------: | --------: | ----------------------------- | -------------------------------- |
| +100.0% | +88.029 KiB | 100.0% | 88 KiB → 176 KiB | 112 → 224 | `ZSTD_compressStream_generic` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`)

|  Change |       Delta |     % |                Size |  Copies | Callee                          | Location                                  |
| ------: | ----------: | ----: | ------------------: | ------: | ------------------------------- | ----------------------------------------- |
| +100.0% | +80.375 KiB | 91.4% |  80.4 KiB → 161 KiB | 48 → 96 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c` |
| +100.0% |  +7.562 KiB |  8.6% | 7.56 KiB → 15.1 KiB | 48 → 96 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c`          |

##### `ZSTD_entropyCompressSeqStore` (`./lib/compress/zstd_compress.c`)

|  Change |        Delta |             % |           Size |  Copies | Callee                                       | Location                         |
| ------: | -----------: | ------------: | -------------: | ------: | -------------------------------------------- | -------------------------------- |
|     new | +175.875 KiB | 0.0% → 100.0% |  0 B → 176 KiB | 0 → 192 | `ZSTD_entropyCompressSeqStore_wExtLitBuffer` | `./lib/compress/zstd_compress.c` |
| removed |  -87.937 KiB | 100.0% → 0.0% | 87.9 KiB → 0 B |  96 → 0 | `ZSTD_entropyCompressSeqStore_internal`      | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

|  Change |       Delta |     % |                Size |  Copies | Callee                  | Location                        |
| ------: | ----------: | ----: | ------------------: | ------: | ----------------------- | ------------------------------- |
| +100.0% | +48.125 KiB | 59.9% | 48.1 KiB → 96.3 KiB | 32 → 64 | `HUF_compress4X_repeat` | `./lib/compress/huf_compress.c` |

##### `HUF_compress_internal` (`./lib/compress/huf_compress.c`)

|  Change |   Delta |     % |            Size |  Copies | Callee                     | Location                |
| ------: | ------: | ----: | --------------: | ------: | -------------------------- | ----------------------- |
| +100.0% | +16 KiB | 33.2% | 16 KiB → 32 KiB | 16 → 32 | `HIST_count_parallel_wksp` | `./lib/compress/hist.c` |

##### `HUF_compress4X_repeat` (`./lib/compress/huf_compress.c`)

|  Change |       Delta |      % |                Size |  Copies | Callee                  | Location                        |
| ------: | ----------: | -----: | ------------------: | ------: | ----------------------- | ------------------------------- |
| +100.0% | +48.125 KiB | 100.0% | 48.1 KiB → 96.3 KiB | 32 → 64 | `HUF_compress_internal` | `./lib/compress/huf_compress.c` |

##### `_IO_default_xsputn` (`libio/libio/genops.c`)

|  Change |       Delta |      % |                Size |  Copies | Callee               | Location               |
| ------: | ----------: | -----: | ------------------: | ------: | -------------------- | ---------------------- |
| +153.5% | +44.643 KiB | 100.0% | 29.1 KiB → 73.7 KiB | 16 → 32 | `_IO_default_xsputn` | `libio/libio/genops.c` |

##### `_IO_new_file_xsputn` (`libio/libio/fileops.c`)

|  Change |       Delta |      % |                Size |  Copies | Callee               | Location               |
| ------: | ----------: | -----: | ------------------: | ------: | -------------------- | ---------------------- |
| +153.5% | +44.643 KiB | 100.0% | 29.1 KiB → 73.7 KiB | 16 → 32 | `_IO_default_xsputn` | `libio/libio/genops.c` |

##### `AIO_fwriteSparse` (`./programs/fileio_asyncio.c`)

|  Change |       Delta |      % |                Size |  Copies | Callee   | Location                 |
| ------: | ----------: | -----: | ------------------: | ------: | -------- | ------------------------ |
| +153.5% | +44.643 KiB | 100.0% | 29.1 KiB → 73.7 KiB | 16 → 32 | `fwrite` | `libio/libio/iofwrite.c` |

##### `AIO_WritePool_executeWriteJob` (`./programs/fileio_asyncio.c`)

|  Change |       Delta |      % |                Size |  Copies | Callee             | Location                      |
| ------: | ----------: | -----: | ------------------: | ------: | ------------------ | ----------------------------- |
| +153.5% | +44.643 KiB | 100.0% | 29.1 KiB → 73.7 KiB | 16 → 32 | `AIO_fwriteSparse` | `./programs/fileio_asyncio.c` |

##### `_IO_file_xsputn@@GLIBC_2.17` (`libio/libio/fileops.c`)

|  Change |       Delta |      % |                Size |  Copies | Callee                | Location                |
| ------: | ----------: | -----: | ------------------: | ------: | --------------------- | ----------------------- |
| +153.5% | +44.643 KiB | 100.0% | 29.1 KiB → 73.7 KiB | 16 → 32 | `_IO_new_file_xsputn` | `libio/libio/fileops.c` |

##### `fwrite` (`libio/libio/iofwrite.c`)

|  Change |       Delta |      % |                Size |  Copies | Callee                        | Location                |
| ------: | ----------: | -----: | ------------------: | ------: | ----------------------------- | ----------------------- |
| +153.5% | +44.643 KiB | 100.0% | 29.1 KiB → 73.7 KiB | 16 → 32 | `_IO_file_xsputn@@GLIBC_2.17` | `libio/libio/fileops.c` |

##### `msort_with_tmp` (`stdlib/stdlib/msort.c`)

|  Change |  Delta |             % |          Size |  Copies | Callee                  | Location                |
| ------: | -----: | ------------: | ------------: | ------: | ----------------------- | ----------------------- |
| +166.7% | +320 B | 75.0% → 80.0% | 192 B → 512 B | 14 → 30 | `msort_with_tmp.part.0` | `stdlib/stdlib/msort.c` |

##### `qsort_r` (`stdlib/stdlib/msort.c`)

|  Change |  Delta |      % |          Size |  Copies | Callee           | Location                |
| ------: | -----: | -----: | ------------: | ------: | ---------------- | ----------------------- |
| +150.0% | +384 B | 100.0% | 256 B → 640 B | 15 → 31 | `msort_with_tmp` | `stdlib/stdlib/msort.c` |

##### `msort_with_tmp.part.0` (`stdlib/stdlib/msort.c`)

|  Change |  Delta |      % |          Size |  Copies | Callee           | Location                |
| ------: | -----: | -----: | ------------: | ------: | ---------------- | ----------------------- |
| +166.7% | +320 B | 100.0% | 192 B → 512 B | 14 → 30 | `msort_with_tmp` | `stdlib/stdlib/msort.c` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes copied in their leaf frame.

Common call stack: `FIO_compressMultipleFilenames` (`./programs/fileio.c`) ← `main` (`./programs/zstdcli.c`)

|  Change |       Delta |             % |                Size |  Copies | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------: | ----------: | ------------: | ------------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|     new |   +64.5 KiB |  0.0% → 25.6% |      0 B → 64.5 KiB |  0 → 32 | `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`) ← `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore_wExtLitBuffer` ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile`                                                                                                                                              |
|     new |  +64.25 KiB |  0.0% → 25.5% |      0 B → 64.3 KiB |  0 → 32 | `HUF_compress_internal` (`./lib/compress/huf_compress.c`) ← `HUF_compress4X_repeat` ← `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`) ← `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore_wExtLitBuffer` ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile`                                                        |
| +153.5% | +44.643 KiB | 24.6% → 29.3% | 29.1 KiB → 73.7 KiB | 16 → 32 | `_IO_default_xsputn` (`libio/libio/genops.c`) ← `_IO_default_xsputn` ← `_IO_new_file_xsputn` (`libio/libio/fileops.c`) ← `_IO_file_xsputn@@GLIBC_2.17` ← `fwrite` (`libio/libio/iofwrite.c`) ← `AIO_fwriteSparse` (`./programs/fileio_asyncio.c`) ← `AIO_WritePool_executeWriteJob` ← `AIO_IOPool_enqueueJob` ← `AIO_WritePool_enqueueAndReacquireWriteJob` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile`                                                                                                                                                                                                        |
|     new |     +32 KiB |  0.0% → 12.7% |        0 B → 32 KiB |  0 → 32 | `HIST_count_parallel_wksp` (`./lib/compress/hist.c`) ← `HUF_compress_internal` (`./lib/compress/huf_compress.c`) ← `HUF_compress4X_repeat` ← `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`) ← `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore_wExtLitBuffer` ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` |
|     new | +15.125 KiB |   0.0% → 6.0% |      0 B → 15.1 KiB |  0 → 96 | `HIST_count_parallel_wksp` (`./lib/compress/hist.c`) ← `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore_internal` ← `ZSTD_entropyCompressSeqStore_wExtLitBuffer` ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile`                                                                                                                           |
| +100.0% |      +400 B |          0.3% |       400 B → 800 B | 32 → 64 | `FIO_determineCompressedName` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| +100.0% |      +304 B |   0.3% → 0.2% |       304 B → 608 B | 32 → 64 | `FIO_createFilename_fromOutDir` (`./programs/fileio.c`) ← `FIO_determineCompressedName`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|     new |      +128 B |  0.0% → <0.1% |         0 B → 128 B |  0 → 16 | `msort_with_tmp` (`stdlib/stdlib/msort.c`) ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `qsort_r` ← `FIO_checkFilenameCollisions` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                       |
| +120.5% |       +94 B |          0.1% |        78 B → 172 B | 16 → 32 | `ZSTD_storeLastLiterals` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile`                                                                                                                                                                                                                                                                                            |
| +100.0% |       +64 B |  0.1% → <0.1% |        64 B → 128 B |       8 | `msort_with_tmp` (`stdlib/stdlib/msort.c`) ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `qsort_r` ← `FIO_checkFilenameCollisions` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| +100.0% |       +64 B |  0.1% → <0.1% |        64 B → 128 B |       4 | `msort_with_tmp` (`stdlib/stdlib/msort.c`) ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `qsort_r` ← `FIO_checkFilenameCollisions` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| +100.0% |       +64 B |  0.1% → <0.1% |        64 B → 128 B |       2 | `msort_with_tmp` (`stdlib/stdlib/msort.c`) ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `qsort_r` ← `FIO_checkFilenameCollisions` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| +100.0% |       +64 B |  0.1% → <0.1% |        64 B → 128 B |       1 | `msort_with_tmp` (`stdlib/stdlib/msort.c`) ← `qsort_r` ← `FIO_checkFilenameCollisions` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

### Improvements

Call stacks with the largest decrease in bytes copied in their leaf frame.

Common call stack: `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` ← `FIO_compressMultipleFilenames` ← `main` (`./programs/zstdcli.c`)

|  Change |       Delta |            % |           Size | Copies | Call stack                                                                                                                                                                                                       |
| ------: | ----------: | -----------: | -------------: | -----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed |  -32.25 KiB | 27.3% → 0.0% | 32.3 KiB → 0 B | 16 → 0 | `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)                                                                                                                                              |
| removed | -32.125 KiB | 27.2% → 0.0% | 32.1 KiB → 0 B | 16 → 0 | `HUF_compress_internal` (`./lib/compress/huf_compress.c`) ← `HUF_compress4X_repeat` ← `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)                                                        |
| removed |     -16 KiB | 13.6% → 0.0% |   16 KiB → 0 B | 16 → 0 | `HIST_count_parallel_wksp` (`./lib/compress/hist.c`) ← `HUF_compress_internal` (`./lib/compress/huf_compress.c`) ← `HUF_compress4X_repeat` ← `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`) |
| removed |  -7.562 KiB |  6.4% → 0.0% | 7.56 KiB → 0 B | 48 → 0 | `HIST_count_parallel_wksp` (`./lib/compress/hist.c`) ← `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`)                                                                                        |
