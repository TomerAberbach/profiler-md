# Copied memory profile

Copied 252 KiB over 415 copies (621 B per copy).

| Category |     % |     Size | Copies |
| -------- | ----: | -------: | -----: |
| Ours     | 70.5% |  177 KiB |    352 |
| Native   | 29.5% | 74.3 KiB |     63 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

## Call tree

Call paths to the hottest functions.

```
└── 252 KiB (100.0%) main at ./programs/zstdcli.c
    └── 252 KiB (100.0%) FIO_compressMultipleFilenames at ./programs/fileio.c
        ├── 250 KiB (99.2%) FIO_compressFilename_srcFile
        │   └── 250 KiB (99.2%) FIO_compressFilename_dstFile
        │       └── 250 KiB (99.2%) FIO_compressFilename_internal
        │           └── 250 KiB (99.2%) FIO_compressZstdFrame
        │               ├── 176 KiB (69.9%) ZSTD_compressStream2 at ./lib/compress/zstd_compress.c
        │               │   └── 176 KiB (69.9%) ZSTD_compressStream_generic
        │               │       └── 176 KiB (69.9%) ZSTD_compressEnd_public
        │               │           └── 176 KiB (69.9%) ZSTD_compressContinue_internal
        │               │               └── 176 KiB (69.9%) ZSTD_compress_frameChunk
        │               │                   └── 176 KiB (69.9%) ZSTD_compressBlock_internal
        │               │                       ├── 176 KiB (69.9%) ZSTD_entropyCompressSeqStore
        │               │                       │   └── 176 KiB (69.9%) ZSTD_entropyCompressSeqStore_wExtLitBuffer
        │               │                       │       └── 176 KiB (69.9%) ZSTD_entropyCompressSeqStore_internal
        │               │                       │           ├── 161 KiB (63.9%, self 25.6%) ZSTD_compressLiterals at ./lib/compress/zstd_compress_literals.c
        │               │                       │           │   └── 96.3 KiB (38.2%) HUF_compress4X_repeat at ./lib/compress/huf_compress.c
        │               │                       │           │       └── 96.3 KiB (38.2%, self 25.5%) HUF_compress_internal
        │               │                       │           │           └── 32 KiB (12.7%, self 18.7% globally) HIST_count_parallel_wksp at ./lib/compress/hist.c
        │               │                       │           └── 15.1 KiB (6.0%) ZSTD_buildSequencesStatistics
        │               │                       │               └── 15.1 KiB (6.0%) HIST_count_parallel_wksp at ./lib/compress/hist.c
        │               │                       └── 172 B (0.1%) ZSTD_buildSeqStore
        │               │                           └── 172 B (0.1%) ZSTD_storeLastLiterals
        │               └── 73.7 KiB (29.3%) AIO_WritePool_enqueueAndReacquireWriteJob at ./programs/fileio_asyncio.c
        │                   └── 73.7 KiB (29.3%) AIO_IOPool_enqueueJob
        │                       └── 73.7 KiB (29.3%) AIO_WritePool_executeWriteJob
        │                           └── 73.7 KiB (29.3%) AIO_fwriteSparse
        │                               └── 73.7 KiB (29.3%) fwrite at libio/libio/iofwrite.c
        │                                   └── 73.7 KiB (29.3%) _IO_file_xsputn@@GLIBC_2.17 at libio/libio/fileops.c
        │                                       └── 73.7 KiB (29.3%) _IO_new_file_xsputn
        │                                           └── 73.7 KiB (29.3%) _IO_default_xsputn at libio/libio/genops.c
        ├── 1.38 KiB (0.5%) FIO_determineCompressedName
        │   └── 608 B (0.2%) FIO_createFilename_fromOutDir
        └── 640 B (0.2%) FIO_checkFilenameCollisions
            └── 640 B (0.2%) qsort_r at stdlib/stdlib/msort.c
                └── 640 B (0.2%) msort_with_tmp
```

## Hottest functions

### Self size

Functions with the most bytes copied within the function body, excluding callees.

|     % |     Size | Copies | Function                        | Location                                  |
| ----: | -------: | -----: | ------------------------------- | ----------------------------------------- |
| 29.3% | 73.7 KiB |     32 | `_IO_default_xsputn`            | `libio/libio/genops.c`                    |
| 25.6% | 64.5 KiB |     32 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c` |
| 25.5% | 64.3 KiB |     32 | `HUF_compress_internal`         | `./lib/compress/huf_compress.c`           |
| 18.7% | 47.1 KiB |    128 | `HIST_count_parallel_wksp`      | `./lib/compress/hist.c`                   |
|  0.3% |    800 B |     64 | `FIO_determineCompressedName`   | `./programs/fileio.c`                     |
|  0.2% |    640 B |     31 | `msort_with_tmp`                | `stdlib/stdlib/msort.c`                   |
|  0.2% |    608 B |     64 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`                     |
|  0.1% |    172 B |     32 | `ZSTD_storeLastLiterals`        | `./lib/compress/zstd_compress.c`          |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Ours

|     % |     Size | Copies | Function                        | Location                                  |
| ----: | -------: | -----: | ------------------------------- | ----------------------------------------- |
| 25.6% | 64.5 KiB |     32 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c` |
| 25.5% | 64.3 KiB |     32 | `HUF_compress_internal`         | `./lib/compress/huf_compress.c`           |
| 18.7% | 47.1 KiB |    128 | `HIST_count_parallel_wksp`      | `./lib/compress/hist.c`                   |
|  0.3% |    800 B |     64 | `FIO_determineCompressedName`   | `./programs/fileio.c`                     |
|  0.2% |    608 B |     64 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`                     |
|  0.1% |    172 B |     32 | `ZSTD_storeLastLiterals`        | `./lib/compress/zstd_compress.c`          |

##### Native

|     % |     Size | Copies | Function             | Location                |
| ----: | -------: | -----: | -------------------- | ----------------------- |
| 29.3% | 73.7 KiB |     32 | `_IO_default_xsputn` | `libio/libio/genops.c`  |
|  0.2% |    640 B |     31 | `msort_with_tmp`     | `stdlib/stdlib/msort.c` |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `_IO_default_xsputn` (`libio/libio/genops.c`)

|      % |     Size | Copies | Caller               | Location               |
| -----: | -------: | -----: | -------------------- | ---------------------- |
| 100.0% | 73.7 KiB |     32 | `_IO_default_xsputn` | `libio/libio/genops.c` |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

|      % |     Size | Copies | Caller                                  | Location                         |
| -----: | -------: | -----: | --------------------------------------- | -------------------------------- |
| 100.0% | 64.5 KiB |     32 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c` |

##### `HUF_compress_internal` (`./lib/compress/huf_compress.c`)

|      % |     Size | Copies | Caller                  | Location                        |
| -----: | -------: | -----: | ----------------------- | ------------------------------- |
| 100.0% | 64.3 KiB |     32 | `HUF_compress4X_repeat` | `./lib/compress/huf_compress.c` |

##### `HIST_count_parallel_wksp` (`./lib/compress/hist.c`)

|     % |     Size | Copies | Caller                          | Location                         |
| ----: | -------: | -----: | ------------------------------- | -------------------------------- |
| 67.9% |   32 KiB |     32 | `HUF_compress_internal`         | `./lib/compress/huf_compress.c`  |
| 32.1% | 15.1 KiB |     96 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c` |

##### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % |  Size | Copies | Caller                          | Location              |
| -----: | ----: | -----: | ------------------------------- | --------------------- |
| 100.0% | 800 B |     64 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `msort_with_tmp` (`stdlib/stdlib/msort.c`)

|     % |  Size | Copies | Caller                  | Location                |
| ----: | ----: | -----: | ----------------------- | ----------------------- |
| 80.0% | 512 B |     30 | `msort_with_tmp.part.0` | `stdlib/stdlib/msort.c` |
| 20.0% | 128 B |      1 | `qsort_r`               | `stdlib/stdlib/msort.c` |

##### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|      % |  Size | Copies | Caller                        | Location              |
| -----: | ----: | -----: | ----------------------------- | --------------------- |
| 100.0% | 608 B |     64 | `FIO_determineCompressedName` | `./programs/fileio.c` |

##### `ZSTD_storeLastLiterals` (`./lib/compress/zstd_compress.c`)

|      % |  Size | Copies | Caller               | Location                         |
| -----: | ----: | -----: | -------------------- | -------------------------------- |
| 100.0% | 172 B |     32 | `ZSTD_buildSeqStore` | `./lib/compress/zstd_compress.c` |

### Total size

Functions with the most bytes copied within the function and its callees. Every value includes callees.

|      % |     Size | Copies | Function                                     | Location                                  |
| -----: | -------: | -----: | -------------------------------------------- | ----------------------------------------- |
| 100.0% |  252 KiB |    415 | `FIO_compressMultipleFilenames`              | `./programs/fileio.c`                     |
| 100.0% |  252 KiB |    415 | `main`                                       | `./programs/zstdcli.c`                    |
|  99.2% |  250 KiB |    256 | `FIO_compressZstdFrame`                      | `./programs/fileio.c`                     |
|  99.2% |  250 KiB |    256 | `FIO_compressFilename_internal`              | `./programs/fileio.c`                     |
|  99.2% |  250 KiB |    256 | `FIO_compressFilename_dstFile`               | `./programs/fileio.c`                     |
|  99.2% |  250 KiB |    256 | `FIO_compressFilename_srcFile`               | `./programs/fileio.c`                     |
|  69.9% |  176 KiB |    224 | `ZSTD_compressBlock_internal`                | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    224 | `ZSTD_compress_frameChunk`                   | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    224 | `ZSTD_compressContinue_internal`             | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    224 | `ZSTD_compressEnd_public`                    | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    224 | `ZSTD_compressStream_generic`                | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    224 | `ZSTD_compressStream2`                       | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    192 | `ZSTD_entropyCompressSeqStore_internal`      | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    192 | `ZSTD_entropyCompressSeqStore_wExtLitBuffer` | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    192 | `ZSTD_entropyCompressSeqStore`               | `./lib/compress/zstd_compress.c`          |
|  63.9% |  161 KiB |     96 | `ZSTD_compressLiterals`                      | `./lib/compress/zstd_compress_literals.c` |
|  38.2% | 96.3 KiB |     64 | `HUF_compress_internal`                      | `./lib/compress/huf_compress.c`           |
|  38.2% | 96.3 KiB |     64 | `HUF_compress4X_repeat`                      | `./lib/compress/huf_compress.c`           |
|  29.3% | 73.7 KiB |     32 | `_IO_default_xsputn`                         | `libio/libio/genops.c`                    |
|  29.3% | 73.7 KiB |     32 | `_IO_new_file_xsputn`                        | `libio/libio/fileops.c`                   |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Ours

|      % |     Size | Copies | Function                                     | Location                                  |
| -----: | -------: | -----: | -------------------------------------------- | ----------------------------------------- |
| 100.0% |  252 KiB |    415 | `FIO_compressMultipleFilenames`              | `./programs/fileio.c`                     |
| 100.0% |  252 KiB |    415 | `main`                                       | `./programs/zstdcli.c`                    |
|  99.2% |  250 KiB |    256 | `FIO_compressZstdFrame`                      | `./programs/fileio.c`                     |
|  99.2% |  250 KiB |    256 | `FIO_compressFilename_internal`              | `./programs/fileio.c`                     |
|  99.2% |  250 KiB |    256 | `FIO_compressFilename_dstFile`               | `./programs/fileio.c`                     |
|  99.2% |  250 KiB |    256 | `FIO_compressFilename_srcFile`               | `./programs/fileio.c`                     |
|  69.9% |  176 KiB |    224 | `ZSTD_compressBlock_internal`                | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    224 | `ZSTD_compress_frameChunk`                   | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    224 | `ZSTD_compressContinue_internal`             | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    224 | `ZSTD_compressEnd_public`                    | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    224 | `ZSTD_compressStream_generic`                | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    224 | `ZSTD_compressStream2`                       | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    192 | `ZSTD_entropyCompressSeqStore_internal`      | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    192 | `ZSTD_entropyCompressSeqStore_wExtLitBuffer` | `./lib/compress/zstd_compress.c`          |
|  69.9% |  176 KiB |    192 | `ZSTD_entropyCompressSeqStore`               | `./lib/compress/zstd_compress.c`          |
|  63.9% |  161 KiB |     96 | `ZSTD_compressLiterals`                      | `./lib/compress/zstd_compress_literals.c` |
|  38.2% | 96.3 KiB |     64 | `HUF_compress_internal`                      | `./lib/compress/huf_compress.c`           |
|  38.2% | 96.3 KiB |     64 | `HUF_compress4X_repeat`                      | `./lib/compress/huf_compress.c`           |
|  29.3% | 73.7 KiB |     32 | `AIO_fwriteSparse`                           | `./programs/fileio_asyncio.c`             |
|  29.3% | 73.7 KiB |     32 | `AIO_WritePool_executeWriteJob`              | `./programs/fileio_asyncio.c`             |

##### Native

|     % |     Size | Copies | Function                      | Location                 |
| ----: | -------: | -----: | ----------------------------- | ------------------------ |
| 29.3% | 73.7 KiB |     32 | `_IO_default_xsputn`          | `libio/libio/genops.c`   |
| 29.3% | 73.7 KiB |     32 | `_IO_new_file_xsputn`         | `libio/libio/fileops.c`  |
| 29.3% | 73.7 KiB |     32 | `_IO_file_xsputn@@GLIBC_2.17` | `libio/libio/fileops.c`  |
| 29.3% | 73.7 KiB |     32 | `fwrite`                      | `libio/libio/iofwrite.c` |
|  0.2% |    640 B |     31 | `msort_with_tmp`              | `stdlib/stdlib/msort.c`  |
|  0.2% |    640 B |     31 | `qsort_r`                     | `stdlib/stdlib/msort.c`  |
|  0.2% |    512 B |     30 | `msort_with_tmp.part.0`       | `stdlib/stdlib/msort.c`  |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % |    Size | Copies | Caller | Location               |
| -----: | ------: | -----: | ------ | ---------------------- |
| 100.0% | 252 KiB |    415 | `main` | `./programs/zstdcli.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|      % |    Size | Copies | Caller                          | Location              |
| -----: | ------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 250 KiB |    256 | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|      % |    Size | Copies | Caller                         | Location              |
| -----: | ------: | -----: | ------------------------------ | --------------------- |
| 100.0% | 250 KiB |    256 | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|      % |    Size | Copies | Caller                         | Location              |
| -----: | ------: | -----: | ------------------------------ | --------------------- |
| 100.0% | 250 KiB |    256 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % |    Size | Copies | Caller                          | Location              |
| -----: | ------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 250 KiB |    256 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `ZSTD_compressBlock_internal` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Caller                     | Location                         |
| -----: | ------: | -----: | -------------------------- | -------------------------------- |
| 100.0% | 176 KiB |    224 | `ZSTD_compress_frameChunk` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compress_frameChunk` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Caller                           | Location                         |
| -----: | ------: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 176 KiB |    224 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Caller                    | Location                         |
| -----: | ------: | -----: | ------------------------- | -------------------------------- |
| 100.0% | 176 KiB |    224 | `ZSTD_compressEnd_public` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Caller                        | Location                         |
| -----: | ------: | -----: | ----------------------------- | -------------------------------- |
| 100.0% | 176 KiB |    224 | `ZSTD_compressStream_generic` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream_generic` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Caller                 | Location                         |
| -----: | ------: | -----: | ---------------------- | -------------------------------- |
| 100.0% | 176 KiB |    224 | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Caller                  | Location              |
| -----: | ------: | -----: | ----------------------- | --------------------- |
| 100.0% | 176 KiB |    224 | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Caller                                       | Location                         |
| -----: | ------: | -----: | -------------------------------------------- | -------------------------------- |
| 100.0% | 176 KiB |    192 | `ZSTD_entropyCompressSeqStore_wExtLitBuffer` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_entropyCompressSeqStore_wExtLitBuffer` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Caller                         | Location                         |
| -----: | ------: | -----: | ------------------------------ | -------------------------------- |
| 100.0% | 176 KiB |    192 | `ZSTD_entropyCompressSeqStore` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_entropyCompressSeqStore` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Caller                        | Location                         |
| -----: | ------: | -----: | ----------------------------- | -------------------------------- |
| 100.0% | 176 KiB |    192 | `ZSTD_compressBlock_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

|      % |    Size | Copies | Caller                                  | Location                         |
| -----: | ------: | -----: | --------------------------------------- | -------------------------------- |
| 100.0% | 161 KiB |     96 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c` |

##### `HUF_compress_internal` (`./lib/compress/huf_compress.c`)

|      % |     Size | Copies | Caller                  | Location                        |
| -----: | -------: | -----: | ----------------------- | ------------------------------- |
| 100.0% | 96.3 KiB |     64 | `HUF_compress4X_repeat` | `./lib/compress/huf_compress.c` |

##### `HUF_compress4X_repeat` (`./lib/compress/huf_compress.c`)

|      % |     Size | Copies | Caller                  | Location                                  |
| -----: | -------: | -----: | ----------------------- | ----------------------------------------- |
| 100.0% | 96.3 KiB |     64 | `ZSTD_compressLiterals` | `./lib/compress/zstd_compress_literals.c` |

##### `_IO_default_xsputn` (`libio/libio/genops.c`)

|      % |     Size | Copies | Caller                | Location                |
| -----: | -------: | -----: | --------------------- | ----------------------- |
| 100.0% | 73.7 KiB |     32 | `_IO_default_xsputn`  | `libio/libio/genops.c`  |
| 100.0% | 73.7 KiB |     32 | `_IO_new_file_xsputn` | `libio/libio/fileops.c` |

##### `_IO_new_file_xsputn` (`libio/libio/fileops.c`)

|      % |     Size | Copies | Caller                        | Location                |
| -----: | -------: | -----: | ----------------------------- | ----------------------- |
| 100.0% | 73.7 KiB |     32 | `_IO_file_xsputn@@GLIBC_2.17` | `libio/libio/fileops.c` |

##### `AIO_fwriteSparse` (`./programs/fileio_asyncio.c`)

|      % |     Size | Copies | Caller                          | Location                      |
| -----: | -------: | -----: | ------------------------------- | ----------------------------- |
| 100.0% | 73.7 KiB |     32 | `AIO_WritePool_executeWriteJob` | `./programs/fileio_asyncio.c` |

##### `AIO_WritePool_executeWriteJob` (`./programs/fileio_asyncio.c`)

|      % |     Size | Copies | Caller                  | Location                      |
| -----: | -------: | -----: | ----------------------- | ----------------------------- |
| 100.0% | 73.7 KiB |     32 | `AIO_IOPool_enqueueJob` | `./programs/fileio_asyncio.c` |

##### `_IO_file_xsputn@@GLIBC_2.17` (`libio/libio/fileops.c`)

|      % |     Size | Copies | Caller   | Location                 |
| -----: | -------: | -----: | -------- | ------------------------ |
| 100.0% | 73.7 KiB |     32 | `fwrite` | `libio/libio/iofwrite.c` |

##### `fwrite` (`libio/libio/iofwrite.c`)

|      % |     Size | Copies | Caller             | Location                      |
| -----: | -------: | -----: | ------------------ | ----------------------------- |
| 100.0% | 73.7 KiB |     32 | `AIO_fwriteSparse` | `./programs/fileio_asyncio.c` |

##### `msort_with_tmp` (`stdlib/stdlib/msort.c`)

|      % |  Size | Copies | Caller                  | Location                |
| -----: | ----: | -----: | ----------------------- | ----------------------- |
| 100.0% | 640 B |     31 | `qsort_r`               | `stdlib/stdlib/msort.c` |
|  80.0% | 512 B |     30 | `msort_with_tmp.part.0` | `stdlib/stdlib/msort.c` |

##### `qsort_r` (`stdlib/stdlib/msort.c`)

|      % |  Size | Copies | Caller                        | Location              |
| -----: | ----: | -----: | ----------------------------- | --------------------- |
| 100.0% | 640 B |     31 | `FIO_checkFilenameCollisions` | `./programs/fileio.c` |

##### `msort_with_tmp.part.0` (`stdlib/stdlib/msort.c`)

|      % |  Size | Copies | Caller           | Location                |
| -----: | ----: | -----: | ---------------- | ----------------------- |
| 100.0% | 512 B |     30 | `msort_with_tmp` | `stdlib/stdlib/msort.c` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % |     Size | Copies | Callee                         | Location              |
| ----: | -------: | -----: | ------------------------------ | --------------------- |
| 99.2% |  250 KiB |    256 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
|  0.5% | 1.38 KiB |    128 | `FIO_determineCompressedName`  | `./programs/fileio.c` |
|  0.2% |    640 B |     31 | `FIO_checkFilenameCollisions`  | `./programs/fileio.c` |

##### `main` (`./programs/zstdcli.c`)

|      % |    Size | Copies | Callee                          | Location              |
| -----: | ------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 252 KiB |    415 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|     % |     Size | Copies | Callee                                      | Location                         |
| ----: | -------: | -----: | ------------------------------------------- | -------------------------------- |
| 70.5% |  176 KiB |    224 | `ZSTD_compressStream2`                      | `./lib/compress/zstd_compress.c` |
| 29.5% | 73.7 KiB |     32 | `AIO_WritePool_enqueueAndReacquireWriteJob` | `./programs/fileio_asyncio.c`    |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|      % |    Size | Copies | Callee                  | Location              |
| -----: | ------: | -----: | ----------------------- | --------------------- |
| 100.0% | 250 KiB |    256 | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|      % |    Size | Copies | Callee                          | Location              |
| -----: | ------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 250 KiB |    256 | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % |    Size | Copies | Callee                         | Location              |
| -----: | ------: | -----: | ------------------------------ | --------------------- |
| 100.0% | 250 KiB |    256 | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `ZSTD_compressBlock_internal` (`./lib/compress/zstd_compress.c`)

|     % |    Size | Copies | Callee                         | Location                         |
| ----: | ------: | -----: | ------------------------------ | -------------------------------- |
| 99.9% | 176 KiB |    192 | `ZSTD_entropyCompressSeqStore` | `./lib/compress/zstd_compress.c` |
|  0.1% |   172 B |     32 | `ZSTD_buildSeqStore`           | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compress_frameChunk` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Callee                        | Location                         |
| -----: | ------: | -----: | ----------------------------- | -------------------------------- |
| 100.0% | 176 KiB |    224 | `ZSTD_compressBlock_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressContinue_internal` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Callee                     | Location                         |
| -----: | ------: | -----: | -------------------------- | -------------------------------- |
| 100.0% | 176 KiB |    224 | `ZSTD_compress_frameChunk` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressEnd_public` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Callee                           | Location                         |
| -----: | ------: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 176 KiB |    224 | `ZSTD_compressContinue_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream_generic` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Callee                    | Location                         |
| -----: | ------: | -----: | ------------------------- | -------------------------------- |
| 100.0% | 176 KiB |    224 | `ZSTD_compressEnd_public` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Callee                        | Location                         |
| -----: | ------: | -----: | ----------------------------- | -------------------------------- |
| 100.0% | 176 KiB |    224 | `ZSTD_compressStream_generic` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`)

|     % |     Size | Copies | Callee                          | Location                                  |
| ----: | -------: | -----: | ------------------------------- | ----------------------------------------- |
| 91.4% |  161 KiB |     96 | `ZSTD_compressLiterals`         | `./lib/compress/zstd_compress_literals.c` |
|  8.6% | 15.1 KiB |     96 | `ZSTD_buildSequencesStatistics` | `./lib/compress/zstd_compress.c`          |

##### `ZSTD_entropyCompressSeqStore_wExtLitBuffer` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Callee                                  | Location                         |
| -----: | ------: | -----: | --------------------------------------- | -------------------------------- |
| 100.0% | 176 KiB |    192 | `ZSTD_entropyCompressSeqStore_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_entropyCompressSeqStore` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Copies | Callee                                       | Location                         |
| -----: | ------: | -----: | -------------------------------------------- | -------------------------------- |
| 100.0% | 176 KiB |    192 | `ZSTD_entropyCompressSeqStore_wExtLitBuffer` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`)

|     % |     Size | Copies | Callee                  | Location                        |
| ----: | -------: | -----: | ----------------------- | ------------------------------- |
| 59.9% | 96.3 KiB |     64 | `HUF_compress4X_repeat` | `./lib/compress/huf_compress.c` |

##### `HUF_compress_internal` (`./lib/compress/huf_compress.c`)

|     % |   Size | Copies | Callee                     | Location                |
| ----: | -----: | -----: | -------------------------- | ----------------------- |
| 33.2% | 32 KiB |     32 | `HIST_count_parallel_wksp` | `./lib/compress/hist.c` |

##### `HUF_compress4X_repeat` (`./lib/compress/huf_compress.c`)

|      % |     Size | Copies | Callee                  | Location                        |
| -----: | -------: | -----: | ----------------------- | ------------------------------- |
| 100.0% | 96.3 KiB |     64 | `HUF_compress_internal` | `./lib/compress/huf_compress.c` |

##### `_IO_default_xsputn` (`libio/libio/genops.c`)

|      % |     Size | Copies | Callee               | Location               |
| -----: | -------: | -----: | -------------------- | ---------------------- |
| 100.0% | 73.7 KiB |     32 | `_IO_default_xsputn` | `libio/libio/genops.c` |

##### `_IO_new_file_xsputn` (`libio/libio/fileops.c`)

|      % |     Size | Copies | Callee               | Location               |
| -----: | -------: | -----: | -------------------- | ---------------------- |
| 100.0% | 73.7 KiB |     32 | `_IO_default_xsputn` | `libio/libio/genops.c` |

##### `AIO_fwriteSparse` (`./programs/fileio_asyncio.c`)

|      % |     Size | Copies | Callee   | Location                 |
| -----: | -------: | -----: | -------- | ------------------------ |
| 100.0% | 73.7 KiB |     32 | `fwrite` | `libio/libio/iofwrite.c` |

##### `AIO_WritePool_executeWriteJob` (`./programs/fileio_asyncio.c`)

|      % |     Size | Copies | Callee             | Location                      |
| -----: | -------: | -----: | ------------------ | ----------------------------- |
| 100.0% | 73.7 KiB |     32 | `AIO_fwriteSparse` | `./programs/fileio_asyncio.c` |

##### `_IO_file_xsputn@@GLIBC_2.17` (`libio/libio/fileops.c`)

|      % |     Size | Copies | Callee                | Location                |
| -----: | -------: | -----: | --------------------- | ----------------------- |
| 100.0% | 73.7 KiB |     32 | `_IO_new_file_xsputn` | `libio/libio/fileops.c` |

##### `fwrite` (`libio/libio/iofwrite.c`)

|      % |     Size | Copies | Callee                        | Location                |
| -----: | -------: | -----: | ----------------------------- | ----------------------- |
| 100.0% | 73.7 KiB |     32 | `_IO_file_xsputn@@GLIBC_2.17` | `libio/libio/fileops.c` |

##### `msort_with_tmp` (`stdlib/stdlib/msort.c`)

|     % |  Size | Copies | Callee                  | Location                |
| ----: | ----: | -----: | ----------------------- | ----------------------- |
| 80.0% | 512 B |     30 | `msort_with_tmp.part.0` | `stdlib/stdlib/msort.c` |

##### `qsort_r` (`stdlib/stdlib/msort.c`)

|      % |  Size | Copies | Callee           | Location                |
| -----: | ----: | -----: | ---------------- | ----------------------- |
| 100.0% | 640 B |     31 | `msort_with_tmp` | `stdlib/stdlib/msort.c` |

##### `msort_with_tmp.part.0` (`stdlib/stdlib/msort.c`)

|      % |  Size | Copies | Callee           | Location                |
| -----: | ----: | -----: | ---------------- | ----------------------- |
| 100.0% | 512 B |     30 | `msort_with_tmp` | `stdlib/stdlib/msort.c` |

## Hottest call stacks

Call stacks with the most bytes copied in their leaf frame.

Common call stack: `FIO_compressMultipleFilenames` (`./programs/fileio.c`) ← `main` (`./programs/zstdcli.c`)

|     % |     Size | Copies | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----: | -------: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 29.3% | 73.7 KiB |     32 | `_IO_default_xsputn` (`libio/libio/genops.c`) ← `_IO_default_xsputn` ← `_IO_new_file_xsputn` (`libio/libio/fileops.c`) ← `_IO_file_xsputn@@GLIBC_2.17` ← `fwrite` (`libio/libio/iofwrite.c`) ← `AIO_fwriteSparse` (`./programs/fileio_asyncio.c`) ← `AIO_WritePool_executeWriteJob` ← `AIO_IOPool_enqueueJob` ← `AIO_WritePool_enqueueAndReacquireWriteJob` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile`                                                                                                                                                                                                        |
| 25.6% | 64.5 KiB |     32 | `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`) ← `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore_wExtLitBuffer` ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile`                                                                                                                                              |
| 25.5% | 64.3 KiB |     32 | `HUF_compress_internal` (`./lib/compress/huf_compress.c`) ← `HUF_compress4X_repeat` ← `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`) ← `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore_wExtLitBuffer` ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile`                                                        |
| 12.7% |   32 KiB |     32 | `HIST_count_parallel_wksp` (`./lib/compress/hist.c`) ← `HUF_compress_internal` (`./lib/compress/huf_compress.c`) ← `HUF_compress4X_repeat` ← `ZSTD_compressLiterals` (`./lib/compress/zstd_compress_literals.c`) ← `ZSTD_entropyCompressSeqStore_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore_wExtLitBuffer` ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` |
|  6.0% | 15.1 KiB |     96 | `HIST_count_parallel_wksp` (`./lib/compress/hist.c`) ← `ZSTD_buildSequencesStatistics` (`./lib/compress/zstd_compress.c`) ← `ZSTD_entropyCompressSeqStore_internal` ← `ZSTD_entropyCompressSeqStore_wExtLitBuffer` ← `ZSTD_entropyCompressSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile`                                                                                                                           |
|  0.3% |    800 B |     64 | `FIO_determineCompressedName` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.2% |    608 B |     64 | `FIO_createFilename_fromOutDir` (`./programs/fileio.c`) ← `FIO_determineCompressedName`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.1% |    172 B |     32 | `ZSTD_storeLastLiterals` (`./lib/compress/zstd_compress.c`) ← `ZSTD_buildSeqStore` ← `ZSTD_compressBlock_internal` ← `ZSTD_compress_frameChunk` ← `ZSTD_compressContinue_internal` ← `ZSTD_compressEnd_public` ← `ZSTD_compressStream_generic` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile`                                                                                                                                                                                                                                                                                            |
| <0.1% |    128 B |     16 | `msort_with_tmp` (`stdlib/stdlib/msort.c`) ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `qsort_r` ← `FIO_checkFilenameCollisions` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                       |
| <0.1% |    128 B |      8 | `msort_with_tmp` (`stdlib/stdlib/msort.c`) ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `qsort_r` ← `FIO_checkFilenameCollisions` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| <0.1% |    128 B |      4 | `msort_with_tmp` (`stdlib/stdlib/msort.c`) ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `qsort_r` ← `FIO_checkFilenameCollisions` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| <0.1% |    128 B |      2 | `msort_with_tmp` (`stdlib/stdlib/msort.c`) ← `msort_with_tmp.part.0` ← `msort_with_tmp` ← `qsort_r` ← `FIO_checkFilenameCollisions` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| <0.1% |    128 B |      1 | `msort_with_tmp` (`stdlib/stdlib/msort.c`) ← `qsort_r` ← `FIO_checkFilenameCollisions` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
