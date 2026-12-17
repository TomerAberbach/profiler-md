# Copied memory profile

Copied 118 KiB over 207 copies (584 B per copy).

| Category |     % |     Size | Copies |
| -------- | ----: | -------: | -----: |
| Ours     | 75.2% | 88.7 KiB |    176 |
| Native   | 24.8% | 29.3 KiB |     31 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

## Call tree

Call paths to the hottest functions.

```
└── 118 KiB (100.0%) main at ./programs/zstdcli.c
    └── 118 KiB (100.0%) FIO_compressMultipleFilenames at ./programs/fileio.c
        ├── 117 KiB (99.2%) FIO_compressFilename_srcFile
        │   └── 117 KiB (99.2%) FIO_compressFilename_dstFile
        │       └── 117 KiB (99.2%) FIO_compressFilename_internal
        │           └── 117 KiB (99.2%) FIO_compressZstdFrame
        │               ├── 88 KiB (74.6%) ZSTD_compressStream2 at ./lib/compress/zstd_compress.c
        │               │   └── 88 KiB (74.6%) ZSTD_compressStream_generic
        │               │       └── 88 KiB (74.6%) ZSTD_compressEnd_public
        │               │           └── 88 KiB (74.6%) ZSTD_compressContinue_internal
        │               │               └── 88 KiB (74.6%) ZSTD_compress_frameChunk
        │               │                   └── 88 KiB (74.6%) ZSTD_compressBlock_internal
        │               │                       ├── 87.9 KiB (74.5%) ZSTD_entropyCompressSeqStore
        │               │                       │   └── 87.9 KiB (74.5%) ZSTD_entropyCompressSeqStore_internal
        │               │                       │       ├── 80.4 KiB (68.1%, self 27.3%) ZSTD_compressLiterals at ./lib/compress/zstd_compress_literals.c
        │               │                       │       │   └── 48.1 KiB (40.8%) HUF_compress4X_repeat at ./lib/compress/huf_compress.c
        │               │                       │       │       └── 48.1 KiB (40.8%, self 27.2%) HUF_compress_internal
        │               │                       │       │           └── 16 KiB (13.6%, self 20.0% globally) HIST_count_parallel_wksp at ./lib/compress/hist.c
        │               │                       │       └── 7.56 KiB (6.4%) ZSTD_buildSequencesStatistics
        │               │                       │           └── 7.56 KiB (6.4%) HIST_count_parallel_wksp at ./lib/compress/hist.c
        │               │                       └── 78 B (0.1%) ZSTD_buildSeqStore
        │               │                           └── 78 B (0.1%) ZSTD_storeLastLiterals
        │               └── 29.1 KiB (24.6%) AIO_WritePool_enqueueAndReacquireWriteJob at ./programs/fileio_asyncio.c
        │                   └── 29.1 KiB (24.6%) AIO_IOPool_enqueueJob
        │                       └── 29.1 KiB (24.6%) AIO_WritePool_executeWriteJob
        │                           └── 29.1 KiB (24.6%) AIO_fwriteSparse
        │                               └── 29.1 KiB (24.6%) fwrite at libio/libio/iofwrite.c
        │                                   └── 29.1 KiB (24.6%) _IO_file_xsputn@@GLIBC_2.17 at libio/libio/fileops.c
        │                                       └── 29.1 KiB (24.6%) _IO_new_file_xsputn
        │                                           └── 29.1 KiB (24.6%) _IO_default_xsputn at libio/libio/genops.c
        ├── 704 B (0.6%) FIO_determineCompressedName
        │   └── 304 B (0.3%) FIO_createFilename_fromOutDir
        └── 256 B (0.2%) FIO_checkFilenameCollisions
            └── 256 B (0.2%) qsort_r at stdlib/stdlib/msort.c
                └── 256 B (0.2%) msort_with_tmp
```

## Hottest functions

### Self size

Functions with the most bytes copied within the function body, excluding callees.

|     % |     Size | Copies | Function                        | Location                                  |
| ----: | -------: | -----: | ------------------------------- | ----------------------------------------- |
| 27.3% | 32.3 KiB |     16 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c` |
| 27.2% | 32.1 KiB |     16 | `HUF_compress_internal`         | `./lib/compress/huf_compress.c`           |
| 24.6% | 29.1 KiB |     16 | `_IO_default_xsputn`            | `libio/libio/genops.c`                    |
| 20.0% | 23.6 KiB |     64 | `HIST_count_parallel_wksp`      | `./lib/compress/hist.c`                   |
|  0.3% |    400 B |     32 | `FIO_determineCompressedName`   | `./programs/fileio.c`                     |
|  0.3% |    304 B |     32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`                     |
|  0.2% |    256 B |     15 | `msort_with_tmp`                | `stdlib/stdlib/msort.c`                   |
|  0.1% |     78 B |     16 | `ZSTD_storeLastLiterals`        | `./lib/compress/zstd_compress.c`          |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Ours

|     % |     Size | Copies | Function                        | Location                                  |
| ----: | -------: | -----: | ------------------------------- | ----------------------------------------- |
| 27.3% | 32.3 KiB |     16 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c` |
| 27.2% | 32.1 KiB |     16 | `HUF_compress_internal`         | `./lib/compress/huf_compress.c`           |
| 20.0% | 23.6 KiB |     64 | `HIST_count_parallel_wksp`      | `./lib/compress/hist.c`                   |
|  0.3% |    400 B |     32 | `FIO_determineCompressedName`   | `./programs/fileio.c`                     |
|  0.3% |    304 B |     32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`                     |
|  0.1% |     78 B |     16 | `ZSTD_storeLastLiterals`        | `./lib/compress/zstd_compress.c`          |

##### Native

|     % |     Size | Copies | Function             | Location                |
| ----: | -------: | -----: | -------------------- | ----------------------- |
| 24.6% | 29.1 KiB |     16 | `_IO_default_xsputn` | `libio/libio/genops.c`  |
|  0.2% |    256 B |     15 | `msort_with_tmp`     | `stdlib/stdlib/msort.c` |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

|      % |     Size | Copies | Caller                                  | Location                         |
| -----: | -------: | -----: | --------------------------------------- | -------------------------------- |
| 100.0% | 32.3 KiB |     16 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c` |

##### `HUF_compress_internal` (`./lib/compress/huf_compress.c`)

|      % |     Size | Copies | Caller                  | Location                        |
| -----: | -------: | -----: | ----------------------- | ------------------------------- |
| 100.0% | 32.1 KiB |     16 | `HUF_compress4X_repeat` | `./lib/compress/huf_compress.c` |

##### `_IO_default_xsputn` (`libio/libio/genops.c`)

|      % |     Size | Copies | Caller               | Location               |
| -----: | -------: | -----: | -------------------- | ---------------------- |
| 100.0% | 29.1 KiB |     16 | `_IO_default_xsputn` | `libio/libio/genops.c` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

|     % |     Size | Copies | Caller                          | Location                         |
| ----: | -------: | -----: | ------------------------------- | -------------------------------- |
| 67.9% |   16 KiB |     16 | `HUF_compress_internal`         | `./lib/compress/huf_compress.c`  |
| 32.1% | 7.56 KiB |     48 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |

##### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % |  Size | Copies | Caller                          | Location              |
| -----: | ----: | -----: | ------------------------------- | --------------------- |
| 100.0% | 400 B |     32 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|      % |  Size | Copies | Caller                        | Location              |
| -----: | ----: | -----: | ----------------------------- | --------------------- |
| 100.0% | 304 B |     32 | `FIO_determineCompressedName` | `./programs/fileio.c` |

##### `msort_with_tmp` (`stdlib/stdlib/msort.c`)

|     % |  Size | Copies | Caller                  | Location                |
| ----: | ----: | -----: | ----------------------- | ----------------------- |
| 75.0% | 192 B |     14 | `msort_with_tmp.part.0` | `stdlib/stdlib/msort.c` |
| 25.0% |  64 B |      1 | `qsort_r`               | `stdlib/stdlib/msort.c` |

##### `ZSTD_storeLastLiterals` (`./lib/compress/zstd_compress.c`)

|      % | Size | Copies | Caller               | Location                         |
| -----: | ---: | -----: | -------------------- | -------------------------------- |
| 100.0% | 78 B |     16 | `ZSTD_buildSeqStore` | `./lib/compress/zstd_compress.c` |

### Total size

Functions with the most bytes copied within the function and its callees. Every value includes callees.

|      % |     Size | Copies | Function                                | Location                                  |
| -----: | -------: | -----: | --------------------------------------- | ----------------------------------------- |
| 100.0% |  118 KiB |    207 | `FIO_compressMultipleFilenames`         | `./programs/fileio.c`                     |
| 100.0% |  118 KiB |    207 | `main`                                  | `./programs/zstdcli.c`                    |
|  99.2% |  117 KiB |    128 | `FIO_compressZstdFrame`                 | `./programs/fileio.c`                     |
|  99.2% |  117 KiB |    128 | `FIO_compressFilename_internal`         | `./programs/fileio.c`                     |
|  99.2% |  117 KiB |    128 | `FIO_compressFilename_dstFile`          | `./programs/fileio.c`                     |
|  99.2% |  117 KiB |    128 | `FIO_compressFilename_srcFile`          | `./programs/fileio.c`                     |
|  74.6% |   88 KiB |    112 | `ZSTD_compressBlock_internal`           | `./lib/compress/zstd_compress.c`          |
|  74.6% |   88 KiB |    112 | `ZSTD_compress_frameChunk`              | `./lib/compress/zstd_compress.c`          |
|  74.6% |   88 KiB |    112 | `ZSTD_compressContinue_internal`        | `./lib/compress/zstd_compress.c`          |
|  74.6% |   88 KiB |    112 | `ZSTD_compressEnd_public`               | `./lib/compress/zstd_compress.c`          |
|  74.6% |   88 KiB |    112 | `ZSTD_compressStream_generic`           | `./lib/compress/zstd_compress.c`          |
|  74.6% |   88 KiB |    112 | `ZSTD_compressStream2`                  | `./lib/compress/zstd_compress.c`          |
|  74.5% | 87.9 KiB |     96 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c`          |
|  74.5% | 87.9 KiB |     96 | `ZSTD_entropyCompressSeqStore`          | `./lib/compress/zstd_compress.c`          |
|  68.1% | 80.4 KiB |     48 | `ZSTD_compressLiterals`                 | `./lib/compress/zstd_compress_literals.c` |
|  40.8% | 48.1 KiB |     32 | `HUF_compress_internal`                 | `./lib/compress/huf_compress.c`           |
|  40.8% | 48.1 KiB |     32 | `HUF_compress4X_repeat`                 | `./lib/compress/huf_compress.c`           |
|  24.6% | 29.1 KiB |     16 | `_IO_default_xsputn`                    | `libio/libio/genops.c`                    |
|  24.6% | 29.1 KiB |     16 | `_IO_new_file_xsputn`                   | `libio/libio/fileops.c`                   |
|  24.6% | 29.1 KiB |     16 | `_IO_file_xsputn@@GLIBC_2.17`           | `libio/libio/fileops.c`                   |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Ours

|      % |     Size | Copies | Function                                | Location                                  |
| -----: | -------: | -----: | --------------------------------------- | ----------------------------------------- |
| 100.0% |  118 KiB |    207 | `FIO_compressMultipleFilenames`         | `./programs/fileio.c`                     |
| 100.0% |  118 KiB |    207 | `main`                                  | `./programs/zstdcli.c`                    |
|  99.2% |  117 KiB |    128 | `FIO_compressZstdFrame`                 | `./programs/fileio.c`                     |
|  99.2% |  117 KiB |    128 | `FIO_compressFilename_internal`         | `./programs/fileio.c`                     |
|  99.2% |  117 KiB |    128 | `FIO_compressFilename_dstFile`          | `./programs/fileio.c`                     |
|  99.2% |  117 KiB |    128 | `FIO_compressFilename_srcFile`          | `./programs/fileio.c`                     |
|  74.6% |   88 KiB |    112 | `ZSTD_compressBlock_internal`           | `./lib/compress/zstd_compress.c`          |
|  74.6% |   88 KiB |    112 | `ZSTD_compress_frameChunk`              | `./lib/compress/zstd_compress.c`          |
|  74.6% |   88 KiB |    112 | `ZSTD_compressContinue_internal`        | `./lib/compress/zstd_compress.c`          |
|  74.6% |   88 KiB |    112 | `ZSTD_compressEnd_public`               | `./lib/compress/zstd_compress.c`          |
|  74.6% |   88 KiB |    112 | `ZSTD_compressStream_generic`           | `./lib/compress/zstd_compress.c`          |
|  74.6% |   88 KiB |    112 | `ZSTD_compressStream2`                  | `./lib/compress/zstd_compress.c`          |
|  74.5% | 87.9 KiB |     96 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c`          |
|  74.5% | 87.9 KiB |     96 | `ZSTD_entropyCompressSeqStore`          | `./lib/compress/zstd_compress.c`          |
|  68.1% | 80.4 KiB |     48 | `ZSTD_compressLiterals`                 | `./lib/compress/zstd_compress_literals.c` |
|  40.8% | 48.1 KiB |     32 | `HUF_compress_internal`                 | `./lib/compress/huf_compress.c`           |
|  40.8% | 48.1 KiB |     32 | `HUF_compress4X_repeat`                 | `./lib/compress/huf_compress.c`           |
|  24.6% | 29.1 KiB |     16 | `AIO_fwriteSparse`                      | `./programs/fileio_asyncio.c`             |
|  24.6% | 29.1 KiB |     16 | `AIO_WritePool_executeWriteJob`         | `./programs/fileio_asyncio.c`             |
|  24.6% | 29.1 KiB |     16 | `AIO_IOPool_enqueueJob`                 | `./programs/fileio_asyncio.c`             |

##### Native

|     % |     Size | Copies | Function                      | Location                 |
| ----: | -------: | -----: | ----------------------------- | ------------------------ |
| 24.6% | 29.1 KiB |     16 | `_IO_default_xsputn`          | `libio/libio/genops.c`   |
| 24.6% | 29.1 KiB |     16 | `_IO_new_file_xsputn`         | `libio/libio/fileops.c`  |
| 24.6% | 29.1 KiB |     16 | `_IO_file_xsputn@@GLIBC_2.17` | `libio/libio/fileops.c`  |
| 24.6% | 29.1 KiB |     16 | `fwrite`                      | `libio/libio/iofwrite.c` |
|  0.2% |    256 B |     15 | `msort_with_tmp`              | `stdlib/stdlib/msort.c`  |
|  0.2% |    256 B |     15 | `qsort_r`                     | `stdlib/stdlib/msort.c`  |
|  0.2% |    192 B |     14 | `msort_with_tmp.part.0`       | `stdlib/stdlib/msort.c`  |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % |    Size | Copies | Caller | Location               |
| -----: | ------: | -----: | ------ | ---------------------- |
| 100.0% | 118 KiB |    207 | `main` | `./programs/zstdcli.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|      % |    Size | Copies | Caller                          | Location              |
| -----: | ------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 117 KiB |    128 | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|      % |    Size | Copies | Caller                         | Location              |
| -----: | ------: | -----: | ------------------------------ | --------------------- |
| 100.0% | 117 KiB |    128 | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|      % |    Size | Copies | Caller                         | Location              |
| -----: | ------: | -----: | ------------------------------ | --------------------- |
| 100.0% | 117 KiB |    128 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % |    Size | Copies | Caller                          | Location              |
| -----: | ------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 117 KiB |    128 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `ZSTD_compressBlock_internal` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Copies | Caller                     | Location                         |
| -----: | -----: | -----: | -------------------------- | -------------------------------- |
| 100.0% | 88 KiB |    112 | `ZSTD_compress_frameChunk` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compress_frameChunk` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Copies | Caller                           | Location                         |
| -----: | -----: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 88 KiB |    112 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Copies | Caller                    | Location                         |
| -----: | -----: | -----: | ------------------------- | -------------------------------- |
| 100.0% | 88 KiB |    112 | `ZSTD_compressEnd_public` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Copies | Caller                        | Location                         |
| -----: | -----: | -----: | ----------------------------- | -------------------------------- |
| 100.0% | 88 KiB |    112 | `ZSTD_compressStream_generic` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream_generic` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Copies | Caller                 | Location                         |
| -----: | -----: | -----: | ---------------------- | -------------------------------- |
| 100.0% | 88 KiB |    112 | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Copies | Caller                  | Location              |
| -----: | -----: | -----: | ----------------------- | --------------------- |
| 100.0% | 88 KiB |    112 | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`)

|      % |     Size | Copies | Caller                         | Location                         |
| -----: | -------: | -----: | ------------------------------ | -------------------------------- |
| 100.0% | 87.9 KiB |     96 | `ZSTD_entropyCompressSeqStore` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_entropyCompressSeqStore` (`./lib/compress/zstd_compress.c`)

|      % |     Size | Copies | Caller                        | Location                         |
| -----: | -------: | -----: | ----------------------------- | -------------------------------- |
| 100.0% | 87.9 KiB |     96 | `ZSTD_compressBlock_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

|      % |     Size | Copies | Caller                                  | Location                         |
| -----: | -------: | -----: | --------------------------------------- | -------------------------------- |
| 100.0% | 80.4 KiB |     48 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c` |

##### `HUF_compress_internal` (`./lib/compress/huf_compress.c`)

|      % |     Size | Copies | Caller                  | Location                        |
| -----: | -------: | -----: | ----------------------- | ------------------------------- |
| 100.0% | 48.1 KiB |     32 | `HUF_compress4X_repeat` | `./lib/compress/huf_compress.c` |

##### `HUF_compress4X_repeat` (`./lib/compress/huf_compress.c`)

|      % |     Size | Copies | Caller                  | Location                                  |
| -----: | -------: | -----: | ----------------------- | ----------------------------------------- |
| 100.0% | 48.1 KiB |     32 | `ZSTD_compressLiterals` | `./lib/compress/zstd_compress_literals.c` |

##### `_IO_default_xsputn` (`libio/libio/genops.c`)

|      % |     Size | Copies | Caller                | Location                |
| -----: | -------: | -----: | --------------------- | ----------------------- |
| 100.0% | 29.1 KiB |     16 | `_IO_default_xsputn`  | `libio/libio/genops.c`  |
| 100.0% | 29.1 KiB |     16 | `_IO_new_file_xsputn` | `libio/libio/fileops.c` |

##### `_IO_new_file_xsputn` (`libio/libio/fileops.c`)

|      % |     Size | Copies | Caller                        | Location                |
| -----: | -------: | -----: | ----------------------------- | ----------------------- |
| 100.0% | 29.1 KiB |     16 | `_IO_file_xsputn@@GLIBC_2.17` | `libio/libio/fileops.c` |

##### `_IO_file_xsputn@@GLIBC_2.17` (`libio/libio/fileops.c`)

|      % |     Size | Copies | Caller   | Location                 |
| -----: | -------: | -----: | -------- | ------------------------ |
| 100.0% | 29.1 KiB |     16 | `fwrite` | `libio/libio/iofwrite.c` |

##### `AIO_fwriteSparse` (`./programs/fileio_asyncio.c`)

|      % |     Size | Copies | Caller                          | Location                      |
| -----: | -------: | -----: | ------------------------------- | ----------------------------- |
| 100.0% | 29.1 KiB |     16 | `AIO_WritePool_executeWriteJob` | `./programs/fileio_asyncio.c` |

##### `AIO_WritePool_executeWriteJob` (`./programs/fileio_asyncio.c`)

|      % |     Size | Copies | Caller                  | Location                      |
| -----: | -------: | -----: | ----------------------- | ----------------------------- |
| 100.0% | 29.1 KiB |     16 | `AIO_IOPool_enqueueJob` | `./programs/fileio_asyncio.c` |

##### `AIO_IOPool_enqueueJob` (`./programs/fileio_asyncio.c`)

|      % |     Size | Copies | Caller                                      | Location                      |
| -----: | -------: | -----: | ------------------------------------------- | ----------------------------- |
| 100.0% | 29.1 KiB |     16 | `AIO_WritePool_enqueueAndReacquireWriteJob` | `./programs/fileio_asyncio.c` |

##### `fwrite` (`libio/libio/iofwrite.c`)

|      % |     Size | Copies | Caller             | Location                      |
| -----: | -------: | -----: | ------------------ | ----------------------------- |
| 100.0% | 29.1 KiB |     16 | `AIO_fwriteSparse` | `./programs/fileio_asyncio.c` |

##### `msort_with_tmp` (`stdlib/stdlib/msort.c`)

|      % |  Size | Copies | Caller                  | Location                |
| -----: | ----: | -----: | ----------------------- | ----------------------- |
| 100.0% | 256 B |     15 | `qsort_r`               | `stdlib/stdlib/msort.c` |
|  75.0% | 192 B |     14 | `msort_with_tmp.part.0` | `stdlib/stdlib/msort.c` |

##### `qsort_r` (`stdlib/stdlib/msort.c`)

|      % |  Size | Copies | Caller                        | Location              |
| -----: | ----: | -----: | ----------------------------- | --------------------- |
| 100.0% | 256 B |     15 | `FIO_checkFilenameCollisions` | `./programs/fileio.c` |

##### `msort_with_tmp.part.0` (`stdlib/stdlib/msort.c`)

|      % |  Size | Copies | Caller           | Location                |
| -----: | ----: | -----: | ---------------- | ----------------------- |
| 100.0% | 192 B |     14 | `msort_with_tmp` | `stdlib/stdlib/msort.c` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % |    Size | Copies | Callee                         | Location              |
| ----: | ------: | -----: | ------------------------------ | --------------------- |
| 99.2% | 117 KiB |    128 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
|  0.6% |   704 B |     64 | `FIO_determineCompressedName`  | `./programs/fileio.c` |
|  0.2% |   256 B |     15 | `FIO_checkFilenameCollisions`  | `./programs/fileio.c` |

##### `main` (`./programs/zstdcli.c`)

|      % |    Size | Copies | Callee                          | Location              |
| -----: | ------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 118 KiB |    207 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|     % |     Size | Copies | Callee                                      | Location                         |
| ----: | -------: | -----: | ------------------------------------------- | -------------------------------- |
| 75.2% |   88 KiB |    112 | `ZSTD_compressStream2`                      | `./lib/compress/zstd_compress.c` |
| 24.8% | 29.1 KiB |     16 | `AIO_WritePool_enqueueAndReacquireWriteJob` | `./programs/fileio_asyncio.c`    |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|      % |    Size | Copies | Callee                  | Location              |
| -----: | ------: | -----: | ----------------------- | --------------------- |
| 100.0% | 117 KiB |    128 | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|      % |    Size | Copies | Callee                          | Location              |
| -----: | ------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 117 KiB |    128 | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % |    Size | Copies | Callee                         | Location              |
| -----: | ------: | -----: | ------------------------------ | --------------------- |
| 100.0% | 117 KiB |    128 | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `ZSTD_compressBlock_internal` (`./lib/compress/zstd_compress.c`)

|     % |     Size | Copies | Callee                         | Location                         |
| ----: | -------: | -----: | ------------------------------ | -------------------------------- |
| 99.9% | 87.9 KiB |     96 | `ZSTD_entropyCompressSeqStore` | `./lib/compress/zstd_compress.c` |
|  0.1% |     78 B |     16 | `ZSTD_buildSeqStore`           | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compress_frameChunk` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Copies | Callee                        | Location                         |
| -----: | -----: | -----: | ----------------------------- | -------------------------------- |
| 100.0% | 88 KiB |    112 | `ZSTD_compressBlock_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Copies | Callee                     | Location                         |
| -----: | -----: | -----: | -------------------------- | -------------------------------- |
| 100.0% | 88 KiB |    112 | `ZSTD_compress_frameChunk` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Copies | Callee                           | Location                         |
| -----: | -----: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 88 KiB |    112 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream_generic` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Copies | Callee                    | Location                         |
| -----: | -----: | -----: | ------------------------- | -------------------------------- |
| 100.0% | 88 KiB |    112 | `ZSTD_compressEnd_public` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Copies | Callee                        | Location                         |
| -----: | -----: | -----: | ----------------------------- | -------------------------------- |
| 100.0% | 88 KiB |    112 | `ZSTD_compressStream_generic` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`)

|     % |     Size | Copies | Callee                          | Location                                  |
| ----: | -------: | -----: | ------------------------------- | ----------------------------------------- |
| 91.4% | 80.4 KiB |     48 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c` |
|  8.6% | 7.56 KiB |     48 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c`          |

##### `ZSTD_entropyCompressSeqStore` (`./lib/compress/zstd_compress.c`)

|      % |     Size | Copies | Callee                                  | Location                         |
| -----: | -------: | -----: | --------------------------------------- | -------------------------------- |
| 100.0% | 87.9 KiB |     96 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

|     % |     Size | Copies | Callee                  | Location                        |
| ----: | -------: | -----: | ----------------------- | ------------------------------- |
| 59.9% | 48.1 KiB |     32 | `HUF_compress4X_repeat` | `./lib/compress/huf_compress.c` |

##### `HUF_compress_internal` (`./lib/compress/huf_compress.c`)

|     % |   Size | Copies | Callee                     | Location                |
| ----: | -----: | -----: | -------------------------- | ----------------------- |
| 33.2% | 16 KiB |     16 | `HIST_count_parallel_wksp` | `./lib/compress/hist.c` |

##### `HUF_compress4X_repeat` (`./lib/compress/huf_compress.c`)

|      % |     Size | Copies | Callee                  | Location                        |
| -----: | -------: | -----: | ----------------------- | ------------------------------- |
| 100.0% | 48.1 KiB |     32 | `HUF_compress_internal` | `./lib/compress/huf_compress.c` |

##### `_IO_default_xsputn` (`libio/libio/genops.c`)

|      % |     Size | Copies | Callee               | Location               |
| -----: | -------: | -----: | -------------------- | ---------------------- |
| 100.0% | 29.1 KiB |     16 | `_IO_default_xsputn` | `libio/libio/genops.c` |

##### `_IO_new_file_xsputn` (`libio/libio/fileops.c`)

|      % |     Size | Copies | Callee               | Location               |
| -----: | -------: | -----: | -------------------- | ---------------------- |
| 100.0% | 29.1 KiB |     16 | `_IO_default_xsputn` | `libio/libio/genops.c` |

##### `_IO_file_xsputn@@GLIBC_2.17` (`libio/libio/fileops.c`)

|      % |     Size | Copies | Callee                | Location                |
| -----: | -------: | -----: | --------------------- | ----------------------- |
| 100.0% | 29.1 KiB |     16 | `_IO_new_file_xsputn` | `libio/libio/fileops.c` |

##### `AIO_fwriteSparse` (`./programs/fileio_asyncio.c`)

|      % |     Size | Copies | Callee   | Location                 |
| -----: | -------: | -----: | -------- | ------------------------ |
| 100.0% | 29.1 KiB |     16 | `fwrite` | `libio/libio/iofwrite.c` |

##### `AIO_WritePool_executeWriteJob` (`./programs/fileio_asyncio.c`)

|      % |     Size | Copies | Callee             | Location                      |
| -----: | -------: | -----: | ------------------ | ----------------------------- |
| 100.0% | 29.1 KiB |     16 | `AIO_fwriteSparse` | `./programs/fileio_asyncio.c` |

##### `AIO_IOPool_enqueueJob` (`./programs/fileio_asyncio.c`)

|      % |     Size | Copies | Callee                          | Location                      |
| -----: | -------: | -----: | ------------------------------- | ----------------------------- |
| 100.0% | 29.1 KiB |     16 | `AIO_WritePool_executeWriteJob` | `./programs/fileio_asyncio.c` |

##### `fwrite` (`libio/libio/iofwrite.c`)

|      % |     Size | Copies | Callee                        | Location                |
| -----: | -------: | -----: | ----------------------------- | ----------------------- |
| 100.0% | 29.1 KiB |     16 | `_IO_file_xsputn@@GLIBC_2.17` | `libio/libio/fileops.c` |

##### `msort_with_tmp` (`stdlib/stdlib/msort.c`)

|     % |  Size | Copies | Callee                  | Location                |
| ----: | ----: | -----: | ----------------------- | ----------------------- |
| 75.0% | 192 B |     14 | `msort_with_tmp.part.0` | `stdlib/stdlib/msort.c` |

##### `qsort_r` (`stdlib/stdlib/msort.c`)

|      % |  Size | Copies | Callee           | Location                |
| -----: | ----: | -----: | ---------------- | ----------------------- |
| 100.0% | 256 B |     15 | `msort_with_tmp` | `stdlib/stdlib/msort.c` |

##### `msort_with_tmp.part.0` (`stdlib/stdlib/msort.c`)

|      % |  Size | Copies | Callee           | Location                |
| -----: | ----: | -----: | ---------------- | ----------------------- |
| 100.0% | 192 B |     14 | `msort_with_tmp` | `stdlib/stdlib/msort.c` |

## Hottest call stacks

Call stacks with the most bytes copied in their leaf frame.

Common call stack: `FIO_compressMultipleFilenames` (`./programs/fileio.c`) ← `main` (`./programs/zstdcli.c`)

|     % |     Size | Copies | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ----: | -------: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 27.3% | 32.3 KiB |     16 | `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`) ← `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile`                                                                                                                                              |
| 27.2% | 32.1 KiB |     16 | `HUF_compress_internal` (`./lib/compress/huf_compress.c`) ← `HUF_compress4X_repeat` ← `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`) ← `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile`                                                        |
| 24.6% | 29.1 KiB |     16 | `_IO_default_xsputn` (`libio/libio/genops.c`) ← `_IO_default_xsputn` ← `_IO_new_file_xsputn` (`libio/libio/fileops.c`) ← `_IO_file_xsputn@@GLIBC_2.17` ← `fwrite` (`libio/libio/iofwrite.c`) ← `AIO_fwriteSparse` (`./programs/fileio_asyncio.c`) ← `AIO_WritePool_executeWriteJob` ← `AIO_IOPool_enqueueJob` ← `AIO_WritePool_enqueueAndReacquireWriteJob` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile`                                                                                                                                                         |
| 13.6% |   16 KiB |     16 | `HIST_count_parallel_wksp` (`./lib/compress/hist.c`) ← `HUF_compress_internal` (`./lib/compress/huf_compress.c`) ← `HUF_compress4X_repeat` ← `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`) ← `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` |
|  6.4% | 7.56 KiB |     48 | `HIST_count_parallel_wksp` (`./lib/compress/hist.c`) ← `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore_internal` ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile`                                                                                                                           |
|  0.3% |    400 B |     32 | `FIO_determineCompressedName` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.3% |    304 B |     32 | `FIO_createFilename_fromOutDir` (`./programs/fileio.c`) ← `FIO_determineCompressedName`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  0.1% |     78 B |     16 | `ZSTD_storeLastLiterals` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile`                                                                                                                                                                                                                                             |
|  0.1% |     64 B |      8 | `msort_with_tmp` (`stdlib/stdlib/msort.c`) ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `qsort_r` ← `FIO_checkFilenameCollisions` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.1% |     64 B |      4 | `msort_with_tmp` (`stdlib/stdlib/msort.c`) ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `qsort_r` ← `FIO_checkFilenameCollisions` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.1% |     64 B |      2 | `msort_with_tmp` (`stdlib/stdlib/msort.c`) ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `qsort_r` ← `FIO_checkFilenameCollisions` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  0.1% |     64 B |      1 | `msort_with_tmp` (`stdlib/stdlib/msort.c`) ← `qsort_r` ← `FIO_checkFilenameCollisions` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
