# Currently allocated bytes, currently allocated blocks, allocated bytes, allocated blocks, freed bytes, and freed blocks profile

Retained 54 B, recorded 1 currently allocated block, allocated 3.72 MiB, recorded 141 allocated blocks, freed 3.72 MiB, and recorded 140 freed blocks.

| Category |      % | Currently allocated bytes | Currently allocated blocks | Allocated bytes | Allocated blocks | Freed bytes | Freed blocks |
| -------- | -----: | ------------------------: | -------------------------: | --------------: | ---------------: | ----------: | -----------: |
| Ours     | 100.0% |                      54 B |                          1 |        3.58 MiB |               75 |    3.58 MiB |           74 |
| Native   |   0.0% |                       0 B |                          0 |         143 KiB |               66 |     143 KiB |           66 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

## Currently allocated bytes

### Hottest functions

#### Self currently allocated bytes

Functions with the most currently allocated bytes recorded within the function body, excluding callees.

##### Categories

Categories accounting for at least 1.0% of self currently allocated bytes.

###### Ours

|      % | Currently allocated bytes | Function                      | Location              |
| -----: | ------------------------: | ----------------------------- | --------------------- |
| 100.0% |                      54 B | `FIO_determineCompressedName` | `./programs/fileio.c` |

##### Lines

Lines with the largest contribution to each function's self currently allocated bytes.

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Currently allocated bytes | Location                   |
| -----: | ------------------------: | -------------------------- |
| 100.0% |                      54 B | `./programs/fileio.c:2184` |

#### Total currently allocated bytes

Functions with the most currently allocated bytes recorded within the function and its callees, excluding recursive calls.

##### Categories

Categories accounting for at least 1.0% of self currently allocated bytes.

###### Ours

|      % | Currently allocated bytes | Function                        | Location               |
| -----: | ------------------------: | ------------------------------- | ---------------------- |
| 100.0% |                      54 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c`  |
| 100.0% |                      54 B | `FIO_determineCompressedName`   | `./programs/fileio.c`  |
| 100.0% |                      54 B | `main`                          | `./programs/zstdcli.c` |

##### Callers

Callers with the largest contribution to each function's total currently allocated bytes. Inlining can make caller attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % | Currently allocated bytes | Caller | Location               |
| -----: | ------------------------: | ------ | ---------------------- |
| 100.0% |                      54 B | `main` | `./programs/zstdcli.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Currently allocated bytes | Caller                          | Location              |
| -----: | ------------------------: | ------------------------------- | --------------------- |
| 100.0% |                      54 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### Callees

Callees with the largest contribution to each function's total currently allocated bytes. Inlining can make callee attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % | Currently allocated bytes | Callee                        | Location              |
| -----: | ------------------------: | ----------------------------- | --------------------- |
| 100.0% |                      54 B | `FIO_determineCompressedName` | `./programs/fileio.c` |

###### `main` (`./programs/zstdcli.c`)

|      % | Currently allocated bytes | Callee                          | Location              |
| -----: | ------------------------: | ------------------------------- | --------------------- |
| 100.0% |                      54 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

## Currently allocated blocks

### Hottest functions

#### Self currently allocated blocks

Functions with the most currently allocated blocks recorded within the function body, excluding callees.

##### Categories

Categories accounting for at least 1.0% of self currently allocated blocks.

###### Ours

|      % | Currently allocated blocks | Function                      | Location              |
| -----: | -------------------------: | ----------------------------- | --------------------- |
| 100.0% |                          1 | `FIO_determineCompressedName` | `./programs/fileio.c` |

##### Lines

Lines with the largest contribution to each function's self currently allocated blocks.

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Currently allocated blocks | Location                   |
| -----: | -------------------------: | -------------------------- |
| 100.0% |                          1 | `./programs/fileio.c:2184` |

#### Total currently allocated blocks

Functions with the most currently allocated blocks recorded within the function and its callees, excluding recursive calls.

##### Categories

Categories accounting for at least 1.0% of self currently allocated blocks.

###### Ours

|      % | Currently allocated blocks | Function                        | Location               |
| -----: | -------------------------: | ------------------------------- | ---------------------- |
| 100.0% |                          1 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`  |
| 100.0% |                          1 | `FIO_determineCompressedName`   | `./programs/fileio.c`  |
| 100.0% |                          1 | `main`                          | `./programs/zstdcli.c` |

##### Callers

Callers with the largest contribution to each function's total currently allocated blocks. Inlining can make caller attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % | Currently allocated blocks | Caller | Location               |
| -----: | -------------------------: | ------ | ---------------------- |
| 100.0% |                          1 | `main` | `./programs/zstdcli.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Currently allocated blocks | Caller                          | Location              |
| -----: | -------------------------: | ------------------------------- | --------------------- |
| 100.0% |                          1 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### Callees

Callees with the largest contribution to each function's total currently allocated blocks. Inlining can make callee attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % | Currently allocated blocks | Callee                        | Location              |
| -----: | -------------------------: | ----------------------------- | --------------------- |
| 100.0% |                          1 | `FIO_determineCompressedName` | `./programs/fileio.c` |

###### `main` (`./programs/zstdcli.c`)

|      % | Currently allocated blocks | Callee                          | Location              |
| -----: | -------------------------: | ------------------------------- | --------------------- |
| 100.0% |                          1 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

## Allocated bytes

### Hottest functions

#### Self allocated bytes

Functions with the most allocated bytes recorded within the function body, excluding callees.

|     % | Allocated bytes | Function                        | Location                      |
| ----: | --------------: | ------------------------------- | ----------------------------- |
| 67.4% |        2.51 MiB | `AIO_IOPool_init`               | `./programs/fileio_asyncio.c` |
| 22.0% |         836 KiB | `ZSTD_resetCCtx_internal`       | `./lib/common/allocations.h`  |
|  6.7% |         256 KiB | `AIO_ReadPool_create`           | `./programs/fileio_asyncio.c` |
|  3.4% |         128 KiB | `_IO_file_doallocate`           | `libio/libio/filedoalloc.c`   |
|  0.2% |        7.38 KiB | `__fopen_internal`              | `libio/libio/iofopen.c`       |
|  0.2% |        7.38 KiB | `fdopen@@GLIBC_2.17`            | `libio/libio/iofdopen.c`      |
|  0.1% |        5.13 KiB | `ZSTD_createCCtx`               | `./lib/common/allocations.h`  |
| <0.1% |           800 B | `POOL_create_advanced`          | `./lib/common/allocations.h`  |
| <0.1% |           544 B | `allocate_dtv`                  | `include/rtld-malloc.h`       |
| <0.1% |           432 B | `UTIL_allocateFileNamesTable`   | `./programs/util.c`           |
| <0.1% |           400 B | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
| <0.1% |           192 B | `AIO_WritePool_create`          | `./programs/fileio_asyncio.c` |
| <0.1% |           136 B | `FIO_createPreferences`         | `./programs/fileio.c`         |
| <0.1% |           128 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
| <0.1% |            54 B | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
| <0.1% |            40 B | `FIO_createContext`             | `./programs/fileio.c`         |

##### Categories

Categories accounting for at least 1.0% of self allocated bytes.

###### Ours

|     % | Allocated bytes | Function                        | Location                      |
| ----: | --------------: | ------------------------------- | ----------------------------- |
| 67.4% |        2.51 MiB | `AIO_IOPool_init`               | `./programs/fileio_asyncio.c` |
| 22.0% |         836 KiB | `ZSTD_resetCCtx_internal`       | `./lib/common/allocations.h`  |
|  6.7% |         256 KiB | `AIO_ReadPool_create`           | `./programs/fileio_asyncio.c` |
|  0.1% |        5.13 KiB | `ZSTD_createCCtx`               | `./lib/common/allocations.h`  |
| <0.1% |           800 B | `POOL_create_advanced`          | `./lib/common/allocations.h`  |
| <0.1% |           432 B | `UTIL_allocateFileNamesTable`   | `./programs/util.c`           |
| <0.1% |           400 B | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
| <0.1% |           192 B | `AIO_WritePool_create`          | `./programs/fileio_asyncio.c` |
| <0.1% |           136 B | `FIO_createPreferences`         | `./programs/fileio.c`         |
| <0.1% |           128 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
| <0.1% |            54 B | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
| <0.1% |            40 B | `FIO_createContext`             | `./programs/fileio.c`         |

###### Native

|     % | Allocated bytes | Function              | Location                    |
| ----: | --------------: | --------------------- | --------------------------- |
|  3.4% |         128 KiB | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |
|  0.2% |        7.38 KiB | `__fopen_internal`    | `libio/libio/iofopen.c`     |
|  0.2% |        7.38 KiB | `fdopen@@GLIBC_2.17`  | `libio/libio/iofdopen.c`    |
| <0.1% |           544 B | `allocate_dtv`        | `include/rtld-malloc.h`     |

##### Lines

Lines with the largest contribution to each function's self allocated bytes.

###### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|      % | Allocated bytes | Location                          |
| -----: | --------------: | --------------------------------- |
| 100.0% |         2.5 MiB | `./programs/fileio_asyncio.c:148` |
|  <0.1% |           960 B | `./programs/fileio_asyncio.c:147` |

###### `ZSTD_resetCCtx_internal` (`./lib/common/allocations.h`)

|      % | Allocated bytes | Location                        |
| -----: | --------------: | ------------------------------- |
| 100.0% |         836 KiB | `./lib/common/allocations.h:30` |

###### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|     % | Allocated bytes | Location                          |
| ----: | --------------: | --------------------------------- |
| 99.9% |         256 KiB | `./programs/fileio_asyncio.c:552` |
|  0.1% |           376 B | `./programs/fileio_asyncio.c:548` |

###### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|      % | Allocated bytes | Location                        |
| -----: | --------------: | ------------------------------- |
| 100.0% |         128 KiB | `libio/libio/filedoalloc.c:101` |

###### `__fopen_internal` (`libio/libio/iofopen.c`)

|      % | Allocated bytes | Location                   |
| -----: | --------------: | -------------------------- |
| 100.0% |        7.38 KiB | `libio/libio/iofopen.c:65` |

###### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|      % | Allocated bytes | Location                     |
| -----: | --------------: | ---------------------------- |
| 100.0% |        7.38 KiB | `libio/libio/iofdopen.c:122` |

###### `ZSTD_createCCtx` (`./lib/common/allocations.h`)

|      % | Allocated bytes | Location                        |
| -----: | --------------: | ------------------------------- |
| 100.0% |        5.13 KiB | `./lib/common/allocations.h:30` |

###### `POOL_create_advanced` (`./lib/common/allocations.h`)

|      % | Allocated bytes | Location                        |
| -----: | --------------: | ------------------------------- |
| 100.0% |           800 B | `./lib/common/allocations.h:42` |

###### `allocate_dtv` (`include/rtld-malloc.h`)

|      % | Allocated bytes | Location                   |
| -----: | --------------: | -------------------------- |
| 100.0% |           544 B | `include/rtld-malloc.h:44` |

###### `UTIL_allocateFileNamesTable` (`./programs/util.c`)

|     % | Allocated bytes | Location                |
| ----: | --------------: | ----------------------- |
| 85.2% |           368 B | `./programs/util.c:745` |
| 14.8% |            64 B | `./programs/util.c:720` |

###### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|      % | Allocated bytes | Location                  |
| -----: | --------------: | ------------------------- |
| 100.0% |           400 B | `./programs/fileio.c:934` |

###### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|      % | Allocated bytes | Location                          |
| -----: | --------------: | --------------------------------- |
| 100.0% |           192 B | `./programs/fileio_asyncio.c:383` |

###### `FIO_createPreferences` (`./programs/fileio.c`)

|      % | Allocated bytes | Location                  |
| -----: | --------------: | ------------------------- |
| 100.0% |           136 B | `./programs/fileio.c:280` |

###### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|      % | Allocated bytes | Location                  |
| -----: | --------------: | ------------------------- |
| 100.0% |           128 B | `./programs/fileio.c:875` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Allocated bytes | Location                   |
| -----: | --------------: | -------------------------- |
| 100.0% |            54 B | `./programs/fileio.c:2184` |

###### `FIO_createContext` (`./programs/fileio.c`)

|      % | Allocated bytes | Location                  |
| -----: | --------------: | ------------------------- |
| 100.0% |            40 B | `./programs/fileio.c:316` |

#### Total allocated bytes

Functions with the most allocated bytes recorded within the function and its callees, excluding recursive calls.

|      % | Allocated bytes | Function                         | Location                         |
| -----: | --------------: | -------------------------------- | -------------------------------- |
| 100.0% |        3.72 MiB | `main`                           | `./programs/zstdcli.c`           |
| 100.0% |        3.72 MiB | `FIO_compressMultipleFilenames`  | `./programs/fileio.c`            |
|  74.3% |        2.76 MiB | `FIO_createCResources`           | `./programs/fileio.c`            |
|  67.4% |        2.51 MiB | `AIO_IOPool_init`                | `./programs/fileio_asyncio.c`    |
|  40.4% |         1.5 MiB | `AIO_ReadPool_create`            | `./programs/fileio_asyncio.c`    |
|  33.8% |        1.26 MiB | `AIO_WritePool_create`           | `./programs/fileio_asyncio.c`    |
|  25.7% |         979 KiB | `FIO_compressFilename_srcFile`   | `./programs/fileio.c`            |
|  22.0% |         836 KiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |
|  22.0% |         836 KiB | `ZSTD_compressBegin_internal`    | `./lib/compress/zstd_compress.c` |
|  22.0% |         836 KiB | `ZSTD_compressStream2`           | `./lib/compress/zstd_compress.c` |
|  22.0% |         836 KiB | `ZSTD_resetCCtx_internal`        | `./lib/common/allocations.h`     |
|   3.4% |         128 KiB | `_IO_file_doallocate`            | `libio/libio/filedoalloc.c`      |
|   1.9% |        71.4 KiB | `FIO_openDstFile`                | `./programs/fileio.c`            |
|   1.7% |          64 KiB | `AIO_ReadPool_executeReadJob`    | `./programs/fileio_asyncio.c`    |
|   1.7% |          64 KiB | `AIO_ReadPool_setFile`           | `./programs/fileio_asyncio.c`    |
|   1.7% |          64 KiB | `_IO_doallocbuf`                 | `libio/libio/genops.c`           |
|   1.7% |          64 KiB | `_IO_file_xsgetn`                | `libio/libio/fileops.c`          |
|   1.7% |          64 KiB | `fread`                          | `libio/libio/iofread.c`          |
|   1.7% |          64 KiB | `setvbuf`                        | `libio/libio/iosetvbuf.c`        |
|   0.2% |        7.38 KiB | `FIO_openSrcFile`                | `./programs/fileio.c`            |

##### Categories

Categories accounting for at least 1.0% of self allocated bytes.

###### Ours

|      % | Allocated bytes | Function                         | Location                         |
| -----: | --------------: | -------------------------------- | -------------------------------- |
| 100.0% |        3.72 MiB | `main`                           | `./programs/zstdcli.c`           |
| 100.0% |        3.72 MiB | `FIO_compressMultipleFilenames`  | `./programs/fileio.c`            |
|  74.3% |        2.76 MiB | `FIO_createCResources`           | `./programs/fileio.c`            |
|  67.4% |        2.51 MiB | `AIO_IOPool_init`                | `./programs/fileio_asyncio.c`    |
|  40.4% |         1.5 MiB | `AIO_ReadPool_create`            | `./programs/fileio_asyncio.c`    |
|  33.8% |        1.26 MiB | `AIO_WritePool_create`           | `./programs/fileio_asyncio.c`    |
|  25.7% |         979 KiB | `FIO_compressFilename_srcFile`   | `./programs/fileio.c`            |
|  22.0% |         836 KiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |
|  22.0% |         836 KiB | `ZSTD_compressBegin_internal`    | `./lib/compress/zstd_compress.c` |
|  22.0% |         836 KiB | `ZSTD_compressStream2`           | `./lib/compress/zstd_compress.c` |
|  22.0% |         836 KiB | `ZSTD_resetCCtx_internal`        | `./lib/common/allocations.h`     |
|   1.9% |        71.4 KiB | `FIO_openDstFile`                | `./programs/fileio.c`            |
|   1.7% |          64 KiB | `AIO_ReadPool_executeReadJob`    | `./programs/fileio_asyncio.c`    |
|   1.7% |          64 KiB | `AIO_ReadPool_setFile`           | `./programs/fileio_asyncio.c`    |
|   0.2% |        7.38 KiB | `FIO_openSrcFile`                | `./programs/fileio.c`            |
|   0.1% |        5.13 KiB | `ZSTD_createCCtx`                | `./lib/common/allocations.h`     |
|  <0.1% |        1.31 KiB | `POOL_create`                    | `./lib/common/pool.c`            |
|  <0.1% |           800 B | `POOL_create_advanced`           | `./lib/common/allocations.h`     |
|  <0.1% |           544 B | `POOL_create_advanced`           | `./lib/common/pool.c`            |
|  <0.1% |           454 B | `FIO_determineCompressedName`    | `./programs/fileio.c`            |

###### Native

|     % | Allocated bytes | Function                     | Location                    |
| ----: | --------------: | ---------------------------- | --------------------------- |
|  3.4% |         128 KiB | `_IO_file_doallocate`        | `libio/libio/filedoalloc.c` |
|  1.7% |          64 KiB | `_IO_doallocbuf`             | `libio/libio/genops.c`      |
|  1.7% |          64 KiB | `_IO_file_xsgetn`            | `libio/libio/fileops.c`     |
|  1.7% |          64 KiB | `fread`                      | `libio/libio/iofread.c`     |
|  1.7% |          64 KiB | `setvbuf`                    | `libio/libio/iosetvbuf.c`   |
|  0.2% |        7.38 KiB | `__fopen_internal`           | `libio/libio/iofopen.c`     |
|  0.2% |        7.38 KiB | `fdopen@@GLIBC_2.17`         | `libio/libio/iofdopen.c`    |
| <0.1% |           544 B | `_dl_allocate_tls`           | `elf/elf/dl-tls.c`          |
| <0.1% |           544 B | `allocate_dtv`               | `include/rtld-malloc.h`     |
| <0.1% |           544 B | `pthread_create@@GLIBC_2.34` | `nptl/nptl/allocatestack.c` |

##### Callers

Callers with the largest contribution to each function's total allocated bytes. Inlining can make caller attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % | Allocated bytes | Caller | Location               |
| -----: | --------------: | ------ | ---------------------- |
| 100.0% |        3.72 MiB | `main` | `./programs/zstdcli.c` |

###### `FIO_createCResources` (`./programs/fileio.c`)

|      % | Allocated bytes | Caller                          | Location              |
| -----: | --------------: | ------------------------------- | --------------------- |
| 100.0% |        2.76 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|     % | Allocated bytes | Caller                 | Location                      |
| ----: | --------------: | ---------------------- | ----------------------------- |
| 50.1% |        1.26 MiB | `AIO_WritePool_create` | `./programs/fileio_asyncio.c` |
| 49.9% |        1.25 MiB | `AIO_ReadPool_create`  | `./programs/fileio_asyncio.c` |

###### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|      % | Allocated bytes | Caller                 | Location              |
| -----: | --------------: | ---------------------- | --------------------- |
| 100.0% |         1.5 MiB | `FIO_createCResources` | `./programs/fileio.c` |

###### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|      % | Allocated bytes | Caller                 | Location              |
| -----: | --------------: | ---------------------- | --------------------- |
| 100.0% |        1.26 MiB | `FIO_createCResources` | `./programs/fileio.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % | Allocated bytes | Caller                          | Location              |
| -----: | --------------: | ------------------------------- | --------------------- |
| 100.0% |         979 KiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % | Allocated bytes | Caller                 | Location                         |
| -----: | --------------: | ---------------------- | -------------------------------- |
| 100.0% |         836 KiB | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

###### `ZSTD_compressBegin_internal` (`./lib/compress/zstd_compress.c`)

|      % | Allocated bytes | Caller                           | Location                         |
| -----: | --------------: | -------------------------------- | -------------------------------- |
| 100.0% |         836 KiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |

###### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % | Allocated bytes | Caller                         | Location              |
| -----: | --------------: | ------------------------------ | --------------------- |
| 100.0% |         836 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `ZSTD_resetCCtx_internal` (`./lib/common/allocations.h`)

|      % | Allocated bytes | Caller                        | Location                         |
| -----: | --------------: | ----------------------------- | -------------------------------- |
| 100.0% |         836 KiB | `ZSTD_compressBegin_internal` | `./lib/compress/zstd_compress.c` |

###### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|     % | Allocated bytes | Caller           | Location                  |
| ----: | --------------: | ---------------- | ------------------------- |
| 50.0% |          64 KiB | `_IO_doallocbuf` | `libio/libio/genops.c`    |
| 50.0% |          64 KiB | `setvbuf`        | `libio/libio/iosetvbuf.c` |

###### `FIO_openDstFile` (`./programs/fileio.c`)

|      % | Allocated bytes | Caller                         | Location              |
| -----: | --------------: | ------------------------------ | --------------------- |
| 100.0% |        71.4 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|      % | Allocated bytes | Caller                 | Location                      |
| -----: | --------------: | ---------------------- | ----------------------------- |
| 100.0% |          64 KiB | `AIO_ReadPool_setFile` | `./programs/fileio_asyncio.c` |

###### `AIO_ReadPool_setFile` (`./programs/fileio_asyncio.c`)

|      % | Allocated bytes | Caller                         | Location              |
| -----: | --------------: | ------------------------------ | --------------------- |
| 100.0% |          64 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `_IO_doallocbuf` (`libio/libio/genops.c`)

|      % | Allocated bytes | Caller            | Location                |
| -----: | --------------: | ----------------- | ----------------------- |
| 100.0% |          64 KiB | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

###### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|      % | Allocated bytes | Caller  | Location                |
| -----: | --------------: | ------- | ----------------------- |
| 100.0% |          64 KiB | `fread` | `libio/libio/iofread.c` |

###### `fread` (`libio/libio/iofread.c`)

|      % | Allocated bytes | Caller                        | Location                      |
| -----: | --------------: | ----------------------------- | ----------------------------- |
| 100.0% |          64 KiB | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

###### `setvbuf` (`libio/libio/iosetvbuf.c`)

|      % | Allocated bytes | Caller            | Location              |
| -----: | --------------: | ----------------- | --------------------- |
| 100.0% |          64 KiB | `FIO_openDstFile` | `./programs/fileio.c` |

###### `FIO_openSrcFile` (`./programs/fileio.c`)

|      % | Allocated bytes | Caller                         | Location              |
| -----: | --------------: | ------------------------------ | --------------------- |
| 100.0% |        7.38 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `__fopen_internal` (`libio/libio/iofopen.c`)

|      % | Allocated bytes | Caller            | Location              |
| -----: | --------------: | ----------------- | --------------------- |
| 100.0% |        7.38 KiB | `FIO_openSrcFile` | `./programs/fileio.c` |

###### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|      % | Allocated bytes | Caller            | Location              |
| -----: | --------------: | ----------------- | --------------------- |
| 100.0% |        7.38 KiB | `FIO_openDstFile` | `./programs/fileio.c` |

###### `ZSTD_createCCtx` (`./lib/common/allocations.h`)

|      % | Allocated bytes | Caller                 | Location              |
| -----: | --------------: | ---------------------- | --------------------- |
| 100.0% |        5.13 KiB | `FIO_createCResources` | `./programs/fileio.c` |

###### `POOL_create` (`./lib/common/pool.c`)

|      % | Allocated bytes | Caller            | Location                      |
| -----: | --------------: | ----------------- | ----------------------------- |
| 100.0% |        1.31 KiB | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

###### `POOL_create_advanced` (`./lib/common/allocations.h`)

|      % | Allocated bytes | Caller        | Location              |
| -----: | --------------: | ------------- | --------------------- |
| 100.0% |           800 B | `POOL_create` | `./lib/common/pool.c` |

###### `POOL_create_advanced` (`./lib/common/pool.c`)

|      % | Allocated bytes | Caller        | Location              |
| -----: | --------------: | ------------- | --------------------- |
| 100.0% |           544 B | `POOL_create` | `./lib/common/pool.c` |

###### `_dl_allocate_tls` (`elf/elf/dl-tls.c`)

|      % | Allocated bytes | Caller                       | Location                    |
| -----: | --------------: | ---------------------------- | --------------------------- |
| 100.0% |           544 B | `pthread_create@@GLIBC_2.34` | `nptl/nptl/allocatestack.c` |

###### `allocate_dtv` (`include/rtld-malloc.h`)

|      % | Allocated bytes | Caller             | Location           |
| -----: | --------------: | ------------------ | ------------------ |
| 100.0% |           544 B | `_dl_allocate_tls` | `elf/elf/dl-tls.c` |

###### `pthread_create@@GLIBC_2.34` (`nptl/nptl/allocatestack.c`)

|      % | Allocated bytes | Caller                 | Location              |
| -----: | --------------: | ---------------------- | --------------------- |
| 100.0% |           544 B | `POOL_create_advanced` | `./lib/common/pool.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Allocated bytes | Caller                          | Location              |
| -----: | --------------: | ------------------------------- | --------------------- |
| 100.0% |           454 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### Callees

Callees with the largest contribution to each function's total allocated bytes. Inlining can make callee attribution imprecise.

###### `main` (`./programs/zstdcli.c`)

|      % | Allocated bytes | Callee                          | Location              |
| -----: | --------------: | ------------------------------- | --------------------- |
| 100.0% |        3.72 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |
|  <0.1% |           432 B | `UTIL_allocateFileNamesTable`   | `./programs/util.c`   |
|  <0.1% |           136 B | `FIO_createPreferences`         | `./programs/fileio.c` |
|  <0.1% |            40 B | `FIO_createContext`             | `./programs/fileio.c` |

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % | Allocated bytes | Callee                         | Location              |
| ----: | --------------: | ------------------------------ | --------------------- |
| 74.3% |        2.76 MiB | `FIO_createCResources`         | `./programs/fileio.c` |
| 25.7% |         979 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
| <0.1% |           454 B | `FIO_determineCompressedName`  | `./programs/fileio.c` |
| <0.1% |           128 B | `FIO_checkFilenameCollisions`  | `./programs/fileio.c` |

###### `FIO_createCResources` (`./programs/fileio.c`)

|     % | Allocated bytes | Callee                 | Location                      |
| ----: | --------------: | ---------------------- | ----------------------------- |
| 54.3% |         1.5 MiB | `AIO_ReadPool_create`  | `./programs/fileio_asyncio.c` |
| 45.5% |        1.26 MiB | `AIO_WritePool_create` | `./programs/fileio_asyncio.c` |
|  0.2% |        5.13 KiB | `ZSTD_createCCtx`      | `./lib/common/allocations.h`  |

###### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|    % | Allocated bytes | Callee        | Location              |
| ---: | --------------: | ------------- | --------------------- |
| 0.1% |        1.31 KiB | `POOL_create` | `./lib/common/pool.c` |

###### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|     % | Allocated bytes | Callee            | Location                      |
| ----: | --------------: | ----------------- | ----------------------------- |
| 83.3% |        1.25 MiB | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

###### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|      % | Allocated bytes | Callee            | Location                      |
| -----: | --------------: | ----------------- | ----------------------------- |
| 100.0% |        1.26 MiB | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|     % | Allocated bytes | Callee                 | Location                         |
| ----: | --------------: | ---------------------- | -------------------------------- |
| 85.4% |         836 KiB | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |
|  7.3% |        71.4 KiB | `FIO_openDstFile`      | `./programs/fileio.c`            |
|  6.5% |          64 KiB | `AIO_ReadPool_setFile` | `./programs/fileio_asyncio.c`    |
|  0.8% |        7.38 KiB | `FIO_openSrcFile`      | `./programs/fileio.c`            |

###### `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % | Allocated bytes | Callee                        | Location                         |
| -----: | --------------: | ----------------------------- | -------------------------------- |
| 100.0% |         836 KiB | `ZSTD_compressBegin_internal` | `./lib/compress/zstd_compress.c` |

###### `ZSTD_compressBegin_internal` (`./lib/compress/zstd_compress.c`)

|      % | Allocated bytes | Callee                    | Location                     |
| -----: | --------------: | ------------------------- | ---------------------------- |
| 100.0% |         836 KiB | `ZSTD_resetCCtx_internal` | `./lib/common/allocations.h` |

###### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % | Allocated bytes | Callee                           | Location                         |
| -----: | --------------: | -------------------------------- | -------------------------------- |
| 100.0% |         836 KiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |

###### `FIO_openDstFile` (`./programs/fileio.c`)

|     % | Allocated bytes | Callee               | Location                  |
| ----: | --------------: | -------------------- | ------------------------- |
| 89.7% |          64 KiB | `setvbuf`            | `libio/libio/iosetvbuf.c` |
| 10.3% |        7.38 KiB | `fdopen@@GLIBC_2.17` | `libio/libio/iofdopen.c`  |

###### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|      % | Allocated bytes | Callee  | Location                |
| -----: | --------------: | ------- | ----------------------- |
| 100.0% |          64 KiB | `fread` | `libio/libio/iofread.c` |

###### `AIO_ReadPool_setFile` (`./programs/fileio_asyncio.c`)

|      % | Allocated bytes | Callee                        | Location                      |
| -----: | --------------: | ----------------------------- | ----------------------------- |
| 100.0% |          64 KiB | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

###### `_IO_doallocbuf` (`libio/libio/genops.c`)

|      % | Allocated bytes | Callee                | Location                    |
| -----: | --------------: | --------------------- | --------------------------- |
| 100.0% |          64 KiB | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

###### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|      % | Allocated bytes | Callee           | Location               |
| -----: | --------------: | ---------------- | ---------------------- |
| 100.0% |          64 KiB | `_IO_doallocbuf` | `libio/libio/genops.c` |

###### `fread` (`libio/libio/iofread.c`)

|      % | Allocated bytes | Callee            | Location                |
| -----: | --------------: | ----------------- | ----------------------- |
| 100.0% |          64 KiB | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

###### `setvbuf` (`libio/libio/iosetvbuf.c`)

|      % | Allocated bytes | Callee                | Location                    |
| -----: | --------------: | --------------------- | --------------------------- |
| 100.0% |          64 KiB | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

###### `FIO_openSrcFile` (`./programs/fileio.c`)

|      % | Allocated bytes | Callee             | Location                |
| -----: | --------------: | ------------------ | ----------------------- |
| 100.0% |        7.38 KiB | `__fopen_internal` | `libio/libio/iofopen.c` |

###### `POOL_create` (`./lib/common/pool.c`)

|     % | Allocated bytes | Callee                 | Location                     |
| ----: | --------------: | ---------------------- | ---------------------------- |
| 59.5% |           800 B | `POOL_create_advanced` | `./lib/common/allocations.h` |
| 40.5% |           544 B | `POOL_create_advanced` | `./lib/common/pool.c`        |

###### `POOL_create_advanced` (`./lib/common/pool.c`)

|      % | Allocated bytes | Callee                       | Location                    |
| -----: | --------------: | ---------------------------- | --------------------------- |
| 100.0% |           544 B | `pthread_create@@GLIBC_2.34` | `nptl/nptl/allocatestack.c` |

###### `_dl_allocate_tls` (`elf/elf/dl-tls.c`)

|      % | Allocated bytes | Callee         | Location                |
| -----: | --------------: | -------------- | ----------------------- |
| 100.0% |           544 B | `allocate_dtv` | `include/rtld-malloc.h` |

###### `pthread_create@@GLIBC_2.34` (`nptl/nptl/allocatestack.c`)

|      % | Allocated bytes | Callee             | Location           |
| -----: | --------------: | ------------------ | ------------------ |
| 100.0% |           544 B | `_dl_allocate_tls` | `elf/elf/dl-tls.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|     % | Allocated bytes | Callee                          | Location              |
| ----: | --------------: | ------------------------------- | --------------------- |
| 88.1% |           400 B | `FIO_createFilename_fromOutDir` | `./programs/fileio.c` |

## Allocated blocks

### Hottest functions

#### Self allocated blocks

Functions with the most allocated blocks recorded within the function body, excluding callees.

|     % | Allocated blocks | Function                        | Location                      |
| ----: | ---------------: | ------------------------------- | ----------------------------- |
| 28.4% |               40 | `AIO_IOPool_init`               | `./programs/fileio_asyncio.c` |
| 22.7% |               32 | `_IO_file_doallocate`           | `libio/libio/filedoalloc.c`   |
| 11.3% |               16 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
| 11.3% |               16 | `__fopen_internal`              | `libio/libio/iofopen.c`       |
| 11.3% |               16 | `fdopen@@GLIBC_2.17`            | `libio/libio/iofdopen.c`      |
|  4.3% |                6 | `POOL_create_advanced`          | `./lib/common/allocations.h`  |
|  2.8% |                4 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`           |
|  1.4% |                2 | `AIO_ReadPool_create`           | `./programs/fileio_asyncio.c` |
|  1.4% |                2 | `allocate_dtv`                  | `include/rtld-malloc.h`       |
|  0.7% |                1 | `AIO_WritePool_create`          | `./programs/fileio_asyncio.c` |
|  0.7% |                1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
|  0.7% |                1 | `FIO_createContext`             | `./programs/fileio.c`         |
|  0.7% |                1 | `FIO_createPreferences`         | `./programs/fileio.c`         |
|  0.7% |                1 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
|  0.7% |                1 | `ZSTD_createCCtx`               | `./lib/common/allocations.h`  |
|  0.7% |                1 | `ZSTD_resetCCtx_internal`       | `./lib/common/allocations.h`  |

##### Categories

Categories accounting for at least 1.0% of self allocated blocks.

###### Ours

|     % | Allocated blocks | Function                        | Location                      |
| ----: | ---------------: | ------------------------------- | ----------------------------- |
| 28.4% |               40 | `AIO_IOPool_init`               | `./programs/fileio_asyncio.c` |
| 11.3% |               16 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
|  4.3% |                6 | `POOL_create_advanced`          | `./lib/common/allocations.h`  |
|  2.8% |                4 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`           |
|  1.4% |                2 | `AIO_ReadPool_create`           | `./programs/fileio_asyncio.c` |
|  0.7% |                1 | `AIO_WritePool_create`          | `./programs/fileio_asyncio.c` |
|  0.7% |                1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
|  0.7% |                1 | `FIO_createContext`             | `./programs/fileio.c`         |
|  0.7% |                1 | `FIO_createPreferences`         | `./programs/fileio.c`         |
|  0.7% |                1 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
|  0.7% |                1 | `ZSTD_createCCtx`               | `./lib/common/allocations.h`  |
|  0.7% |                1 | `ZSTD_resetCCtx_internal`       | `./lib/common/allocations.h`  |

###### Native

|     % | Allocated blocks | Function              | Location                    |
| ----: | ---------------: | --------------------- | --------------------------- |
| 22.7% |               32 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |
| 11.3% |               16 | `__fopen_internal`    | `libio/libio/iofopen.c`     |
| 11.3% |               16 | `fdopen@@GLIBC_2.17`  | `libio/libio/iofdopen.c`    |
|  1.4% |                2 | `allocate_dtv`        | `include/rtld-malloc.h`     |

##### Lines

Lines with the largest contribution to each function's self allocated blocks.

###### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|     % | Allocated blocks | Location                          |
| ----: | ---------------: | --------------------------------- |
| 50.0% |               20 | `./programs/fileio_asyncio.c:147` |
| 50.0% |               20 | `./programs/fileio_asyncio.c:148` |

###### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|      % | Allocated blocks | Location                        |
| -----: | ---------------: | ------------------------------- |
| 100.0% |               32 | `libio/libio/filedoalloc.c:101` |

###### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|      % | Allocated blocks | Location                  |
| -----: | ---------------: | ------------------------- |
| 100.0% |               16 | `./programs/fileio.c:934` |

###### `__fopen_internal` (`libio/libio/iofopen.c`)

|      % | Allocated blocks | Location                   |
| -----: | ---------------: | -------------------------- |
| 100.0% |               16 | `libio/libio/iofopen.c:65` |

###### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|      % | Allocated blocks | Location                     |
| -----: | ---------------: | ---------------------------- |
| 100.0% |               16 | `libio/libio/iofdopen.c:122` |

###### `POOL_create_advanced` (`./lib/common/allocations.h`)

|      % | Allocated blocks | Location                        |
| -----: | ---------------: | ------------------------------- |
| 100.0% |                6 | `./lib/common/allocations.h:42` |

###### `UTIL_allocateFileNamesTable` (`./programs/util.c`)

|     % | Allocated blocks | Location                |
| ----: | ---------------: | ----------------------- |
| 50.0% |                2 | `./programs/util.c:720` |
| 50.0% |                2 | `./programs/util.c:745` |

###### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|     % | Allocated blocks | Location                          |
| ----: | ---------------: | --------------------------------- |
| 50.0% |                1 | `./programs/fileio_asyncio.c:548` |
| 50.0% |                1 | `./programs/fileio_asyncio.c:552` |

###### `allocate_dtv` (`include/rtld-malloc.h`)

|      % | Allocated blocks | Location                   |
| -----: | ---------------: | -------------------------- |
| 100.0% |                2 | `include/rtld-malloc.h:44` |

###### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|      % | Allocated blocks | Location                          |
| -----: | ---------------: | --------------------------------- |
| 100.0% |                1 | `./programs/fileio_asyncio.c:383` |

###### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|      % | Allocated blocks | Location                  |
| -----: | ---------------: | ------------------------- |
| 100.0% |                1 | `./programs/fileio.c:875` |

###### `FIO_createContext` (`./programs/fileio.c`)

|      % | Allocated blocks | Location                  |
| -----: | ---------------: | ------------------------- |
| 100.0% |                1 | `./programs/fileio.c:316` |

###### `FIO_createPreferences` (`./programs/fileio.c`)

|      % | Allocated blocks | Location                  |
| -----: | ---------------: | ------------------------- |
| 100.0% |                1 | `./programs/fileio.c:280` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Allocated blocks | Location                   |
| -----: | ---------------: | -------------------------- |
| 100.0% |                1 | `./programs/fileio.c:2184` |

###### `ZSTD_createCCtx` (`./lib/common/allocations.h`)

|      % | Allocated blocks | Location                        |
| -----: | ---------------: | ------------------------------- |
| 100.0% |                1 | `./lib/common/allocations.h:30` |

###### `ZSTD_resetCCtx_internal` (`./lib/common/allocations.h`)

|      % | Allocated blocks | Location                        |
| -----: | ---------------: | ------------------------------- |
| 100.0% |                1 | `./lib/common/allocations.h:30` |

#### Total allocated blocks

Functions with the most allocated blocks recorded within the function and its callees, excluding recursive calls.

|      % | Allocated blocks | Function                        | Location                      |
| -----: | ---------------: | ------------------------------- | ----------------------------- |
| 100.0% |              141 | `main`                          | `./programs/zstdcli.c`        |
|  95.7% |              135 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
|  46.1% |               65 | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`         |
|  36.9% |               52 | `FIO_createCResources`          | `./programs/fileio.c`         |
|  34.0% |               48 | `AIO_IOPool_init`               | `./programs/fileio_asyncio.c` |
|  22.7% |               32 | `FIO_openDstFile`               | `./programs/fileio.c`         |
|  22.7% |               32 | `_IO_file_doallocate`           | `libio/libio/filedoalloc.c`   |
|  18.4% |               26 | `AIO_ReadPool_create`           | `./programs/fileio_asyncio.c` |
|  17.7% |               25 | `AIO_WritePool_create`          | `./programs/fileio_asyncio.c` |
|  12.1% |               17 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
|  11.3% |               16 | `AIO_ReadPool_executeReadJob`   | `./programs/fileio_asyncio.c` |
|  11.3% |               16 | `AIO_ReadPool_setFile`          | `./programs/fileio_asyncio.c` |
|  11.3% |               16 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
|  11.3% |               16 | `FIO_openSrcFile`               | `./programs/fileio.c`         |
|  11.3% |               16 | `_IO_doallocbuf`                | `libio/libio/genops.c`        |
|  11.3% |               16 | `_IO_file_xsgetn`               | `libio/libio/fileops.c`       |
|  11.3% |               16 | `__fopen_internal`              | `libio/libio/iofopen.c`       |
|  11.3% |               16 | `fdopen@@GLIBC_2.17`            | `libio/libio/iofdopen.c`      |
|  11.3% |               16 | `fread`                         | `libio/libio/iofread.c`       |
|  11.3% |               16 | `setvbuf`                       | `libio/libio/iosetvbuf.c`     |

##### Categories

Categories accounting for at least 1.0% of self allocated blocks.

###### Ours

|      % | Allocated blocks | Function                        | Location                      |
| -----: | ---------------: | ------------------------------- | ----------------------------- |
| 100.0% |              141 | `main`                          | `./programs/zstdcli.c`        |
|  95.7% |              135 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
|  46.1% |               65 | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`         |
|  36.9% |               52 | `FIO_createCResources`          | `./programs/fileio.c`         |
|  34.0% |               48 | `AIO_IOPool_init`               | `./programs/fileio_asyncio.c` |
|  22.7% |               32 | `FIO_openDstFile`               | `./programs/fileio.c`         |
|  18.4% |               26 | `AIO_ReadPool_create`           | `./programs/fileio_asyncio.c` |
|  17.7% |               25 | `AIO_WritePool_create`          | `./programs/fileio_asyncio.c` |
|  12.1% |               17 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
|  11.3% |               16 | `AIO_ReadPool_executeReadJob`   | `./programs/fileio_asyncio.c` |
|  11.3% |               16 | `AIO_ReadPool_setFile`          | `./programs/fileio_asyncio.c` |
|  11.3% |               16 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
|  11.3% |               16 | `FIO_openSrcFile`               | `./programs/fileio.c`         |
|   5.7% |                8 | `POOL_create`                   | `./lib/common/pool.c`         |
|   4.3% |                6 | `POOL_create_advanced`          | `./lib/common/allocations.h`  |
|   2.8% |                4 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`           |
|   1.4% |                2 | `POOL_create_advanced`          | `./lib/common/pool.c`         |
|   0.7% |                1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
|   0.7% |                1 | `FIO_createContext`             | `./programs/fileio.c`         |
|   0.7% |                1 | `FIO_createPreferences`         | `./programs/fileio.c`         |

###### Native

|     % | Allocated blocks | Function                     | Location                    |
| ----: | ---------------: | ---------------------------- | --------------------------- |
| 22.7% |               32 | `_IO_file_doallocate`        | `libio/libio/filedoalloc.c` |
| 11.3% |               16 | `_IO_doallocbuf`             | `libio/libio/genops.c`      |
| 11.3% |               16 | `_IO_file_xsgetn`            | `libio/libio/fileops.c`     |
| 11.3% |               16 | `__fopen_internal`           | `libio/libio/iofopen.c`     |
| 11.3% |               16 | `fdopen@@GLIBC_2.17`         | `libio/libio/iofdopen.c`    |
| 11.3% |               16 | `fread`                      | `libio/libio/iofread.c`     |
| 11.3% |               16 | `setvbuf`                    | `libio/libio/iosetvbuf.c`   |
|  1.4% |                2 | `_dl_allocate_tls`           | `elf/elf/dl-tls.c`          |
|  1.4% |                2 | `allocate_dtv`               | `include/rtld-malloc.h`     |
|  1.4% |                2 | `pthread_create@@GLIBC_2.34` | `nptl/nptl/allocatestack.c` |

##### Callers

Callers with the largest contribution to each function's total allocated blocks. Inlining can make caller attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller | Location               |
| -----: | ---------------: | ------ | ---------------------- |
| 100.0% |              135 | `main` | `./programs/zstdcli.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller                          | Location              |
| -----: | ---------------: | ------------------------------- | --------------------- |
| 100.0% |               65 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `FIO_createCResources` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller                          | Location              |
| -----: | ---------------: | ------------------------------- | --------------------- |
| 100.0% |               52 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|     % | Allocated blocks | Caller                 | Location                      |
| ----: | ---------------: | ---------------------- | ----------------------------- |
| 50.0% |               24 | `AIO_ReadPool_create`  | `./programs/fileio_asyncio.c` |
| 50.0% |               24 | `AIO_WritePool_create` | `./programs/fileio_asyncio.c` |

###### `FIO_openDstFile` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller                         | Location              |
| -----: | ---------------: | ------------------------------ | --------------------- |
| 100.0% |               32 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|     % | Allocated blocks | Caller           | Location                  |
| ----: | ---------------: | ---------------- | ------------------------- |
| 50.0% |               16 | `_IO_doallocbuf` | `libio/libio/genops.c`    |
| 50.0% |               16 | `setvbuf`        | `libio/libio/iosetvbuf.c` |

###### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|      % | Allocated blocks | Caller                 | Location              |
| -----: | ---------------: | ---------------------- | --------------------- |
| 100.0% |               26 | `FIO_createCResources` | `./programs/fileio.c` |

###### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|      % | Allocated blocks | Caller                 | Location              |
| -----: | ---------------: | ---------------------- | --------------------- |
| 100.0% |               25 | `FIO_createCResources` | `./programs/fileio.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller                          | Location              |
| -----: | ---------------: | ------------------------------- | --------------------- |
| 100.0% |               17 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|      % | Allocated blocks | Caller                 | Location                      |
| -----: | ---------------: | ---------------------- | ----------------------------- |
| 100.0% |               16 | `AIO_ReadPool_setFile` | `./programs/fileio_asyncio.c` |

###### `AIO_ReadPool_setFile` (`./programs/fileio_asyncio.c`)

|      % | Allocated blocks | Caller                         | Location              |
| -----: | ---------------: | ------------------------------ | --------------------- |
| 100.0% |               16 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller                        | Location              |
| -----: | ---------------: | ----------------------------- | --------------------- |
| 100.0% |               16 | `FIO_determineCompressedName` | `./programs/fileio.c` |

###### `FIO_openSrcFile` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller                         | Location              |
| -----: | ---------------: | ------------------------------ | --------------------- |
| 100.0% |               16 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `_IO_doallocbuf` (`libio/libio/genops.c`)

|      % | Allocated blocks | Caller            | Location                |
| -----: | ---------------: | ----------------- | ----------------------- |
| 100.0% |               16 | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

###### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|      % | Allocated blocks | Caller  | Location                |
| -----: | ---------------: | ------- | ----------------------- |
| 100.0% |               16 | `fread` | `libio/libio/iofread.c` |

###### `__fopen_internal` (`libio/libio/iofopen.c`)

|      % | Allocated blocks | Caller            | Location              |
| -----: | ---------------: | ----------------- | --------------------- |
| 100.0% |               16 | `FIO_openSrcFile` | `./programs/fileio.c` |

###### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|      % | Allocated blocks | Caller            | Location              |
| -----: | ---------------: | ----------------- | --------------------- |
| 100.0% |               16 | `FIO_openDstFile` | `./programs/fileio.c` |

###### `fread` (`libio/libio/iofread.c`)

|      % | Allocated blocks | Caller                        | Location                      |
| -----: | ---------------: | ----------------------------- | ----------------------------- |
| 100.0% |               16 | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

###### `setvbuf` (`libio/libio/iosetvbuf.c`)

|      % | Allocated blocks | Caller            | Location              |
| -----: | ---------------: | ----------------- | --------------------- |
| 100.0% |               16 | `FIO_openDstFile` | `./programs/fileio.c` |

###### `POOL_create` (`./lib/common/pool.c`)

|      % | Allocated blocks | Caller            | Location                      |
| -----: | ---------------: | ----------------- | ----------------------------- |
| 100.0% |                8 | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

###### `POOL_create_advanced` (`./lib/common/allocations.h`)

|      % | Allocated blocks | Caller        | Location              |
| -----: | ---------------: | ------------- | --------------------- |
| 100.0% |                6 | `POOL_create` | `./lib/common/pool.c` |

###### `UTIL_allocateFileNamesTable` (`./programs/util.c`)

|      % | Allocated blocks | Caller | Location               |
| -----: | ---------------: | ------ | ---------------------- |
| 100.0% |                4 | `main` | `./programs/zstdcli.c` |

###### `POOL_create_advanced` (`./lib/common/pool.c`)

|      % | Allocated blocks | Caller        | Location              |
| -----: | ---------------: | ------------- | --------------------- |
| 100.0% |                2 | `POOL_create` | `./lib/common/pool.c` |

###### `_dl_allocate_tls` (`elf/elf/dl-tls.c`)

|      % | Allocated blocks | Caller                       | Location                    |
| -----: | ---------------: | ---------------------------- | --------------------------- |
| 100.0% |                2 | `pthread_create@@GLIBC_2.34` | `nptl/nptl/allocatestack.c` |

###### `allocate_dtv` (`include/rtld-malloc.h`)

|      % | Allocated blocks | Caller             | Location           |
| -----: | ---------------: | ------------------ | ------------------ |
| 100.0% |                2 | `_dl_allocate_tls` | `elf/elf/dl-tls.c` |

###### `pthread_create@@GLIBC_2.34` (`nptl/nptl/allocatestack.c`)

|      % | Allocated blocks | Caller                 | Location              |
| -----: | ---------------: | ---------------------- | --------------------- |
| 100.0% |                2 | `POOL_create_advanced` | `./lib/common/pool.c` |

###### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller                          | Location              |
| -----: | ---------------: | ------------------------------- | --------------------- |
| 100.0% |                1 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `FIO_createContext` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller | Location               |
| -----: | ---------------: | ------ | ---------------------- |
| 100.0% |                1 | `main` | `./programs/zstdcli.c` |

###### `FIO_createPreferences` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller | Location               |
| -----: | ---------------: | ------ | ---------------------- |
| 100.0% |                1 | `main` | `./programs/zstdcli.c` |

##### Callees

Callees with the largest contribution to each function's total allocated blocks. Inlining can make callee attribution imprecise.

###### `main` (`./programs/zstdcli.c`)

|     % | Allocated blocks | Callee                          | Location              |
| ----: | ---------------: | ------------------------------- | --------------------- |
| 95.7% |              135 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |
|  2.8% |                4 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`   |
|  0.7% |                1 | `FIO_createContext`             | `./programs/fileio.c` |
|  0.7% |                1 | `FIO_createPreferences`         | `./programs/fileio.c` |

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % | Allocated blocks | Callee                         | Location              |
| ----: | ---------------: | ------------------------------ | --------------------- |
| 48.1% |               65 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
| 38.5% |               52 | `FIO_createCResources`         | `./programs/fileio.c` |
| 12.6% |               17 | `FIO_determineCompressedName`  | `./programs/fileio.c` |
|  0.7% |                1 | `FIO_checkFilenameCollisions`  | `./programs/fileio.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|     % | Allocated blocks | Callee                 | Location                         |
| ----: | ---------------: | ---------------------- | -------------------------------- |
| 49.2% |               32 | `FIO_openDstFile`      | `./programs/fileio.c`            |
| 24.6% |               16 | `AIO_ReadPool_setFile` | `./programs/fileio_asyncio.c`    |
| 24.6% |               16 | `FIO_openSrcFile`      | `./programs/fileio.c`            |
|  1.5% |                1 | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

###### `FIO_createCResources` (`./programs/fileio.c`)

|     % | Allocated blocks | Callee                 | Location                      |
| ----: | ---------------: | ---------------------- | ----------------------------- |
| 50.0% |               26 | `AIO_ReadPool_create`  | `./programs/fileio_asyncio.c` |
| 48.1% |               25 | `AIO_WritePool_create` | `./programs/fileio_asyncio.c` |
|  1.9% |                1 | `ZSTD_createCCtx`      | `./lib/common/allocations.h`  |

###### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|     % | Allocated blocks | Callee        | Location              |
| ----: | ---------------: | ------------- | --------------------- |
| 16.7% |                8 | `POOL_create` | `./lib/common/pool.c` |

###### `FIO_openDstFile` (`./programs/fileio.c`)

|     % | Allocated blocks | Callee               | Location                  |
| ----: | ---------------: | -------------------- | ------------------------- |
| 50.0% |               16 | `fdopen@@GLIBC_2.17` | `libio/libio/iofdopen.c`  |
| 50.0% |               16 | `setvbuf`            | `libio/libio/iosetvbuf.c` |

###### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|     % | Allocated blocks | Callee            | Location                      |
| ----: | ---------------: | ----------------- | ----------------------------- |
| 92.3% |               24 | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

###### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|     % | Allocated blocks | Callee            | Location                      |
| ----: | ---------------: | ----------------- | ----------------------------- |
| 96.0% |               24 | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|     % | Allocated blocks | Callee                          | Location              |
| ----: | ---------------: | ------------------------------- | --------------------- |
| 94.1% |               16 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c` |

###### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|      % | Allocated blocks | Callee  | Location                |
| -----: | ---------------: | ------- | ----------------------- |
| 100.0% |               16 | `fread` | `libio/libio/iofread.c` |

###### `AIO_ReadPool_setFile` (`./programs/fileio_asyncio.c`)

|      % | Allocated blocks | Callee                        | Location                      |
| -----: | ---------------: | ----------------------------- | ----------------------------- |
| 100.0% |               16 | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

###### `FIO_openSrcFile` (`./programs/fileio.c`)

|      % | Allocated blocks | Callee             | Location                |
| -----: | ---------------: | ------------------ | ----------------------- |
| 100.0% |               16 | `__fopen_internal` | `libio/libio/iofopen.c` |

###### `_IO_doallocbuf` (`libio/libio/genops.c`)

|      % | Allocated blocks | Callee                | Location                    |
| -----: | ---------------: | --------------------- | --------------------------- |
| 100.0% |               16 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

###### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|      % | Allocated blocks | Callee           | Location               |
| -----: | ---------------: | ---------------- | ---------------------- |
| 100.0% |               16 | `_IO_doallocbuf` | `libio/libio/genops.c` |

###### `fread` (`libio/libio/iofread.c`)

|      % | Allocated blocks | Callee            | Location                |
| -----: | ---------------: | ----------------- | ----------------------- |
| 100.0% |               16 | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

###### `setvbuf` (`libio/libio/iosetvbuf.c`)

|      % | Allocated blocks | Callee                | Location                    |
| -----: | ---------------: | --------------------- | --------------------------- |
| 100.0% |               16 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

###### `POOL_create` (`./lib/common/pool.c`)

|     % | Allocated blocks | Callee                 | Location                     |
| ----: | ---------------: | ---------------------- | ---------------------------- |
| 75.0% |                6 | `POOL_create_advanced` | `./lib/common/allocations.h` |
| 25.0% |                2 | `POOL_create_advanced` | `./lib/common/pool.c`        |

###### `POOL_create_advanced` (`./lib/common/pool.c`)

|      % | Allocated blocks | Callee                       | Location                    |
| -----: | ---------------: | ---------------------------- | --------------------------- |
| 100.0% |                2 | `pthread_create@@GLIBC_2.34` | `nptl/nptl/allocatestack.c` |

###### `_dl_allocate_tls` (`elf/elf/dl-tls.c`)

|      % | Allocated blocks | Callee         | Location                |
| -----: | ---------------: | -------------- | ----------------------- |
| 100.0% |                2 | `allocate_dtv` | `include/rtld-malloc.h` |

###### `pthread_create@@GLIBC_2.34` (`nptl/nptl/allocatestack.c`)

|      % | Allocated blocks | Callee             | Location           |
| -----: | ---------------: | ------------------ | ------------------ |
| 100.0% |                2 | `_dl_allocate_tls` | `elf/elf/dl-tls.c` |

## Freed bytes

### Hottest functions

#### Self freed bytes

Functions with the most freed bytes recorded within the function body, excluding callees.

|     % | Freed bytes | Function                        | Location                      |
| ----: | ----------: | ------------------------------- | ----------------------------- |
| 67.4% |    2.51 MiB | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c` |
| 22.1% |     841 KiB | `ZSTD_freeCStream`              | `./lib/common/allocations.h`  |
|  6.7% |     256 KiB | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c` |
|  3.4% |     128 KiB | `_IO_setb`                      | `libio/libio/genops.c`        |
|  0.4% |    14.8 KiB | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`        |
| <0.1% |       568 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
| <0.1% |       544 B | `_dl_deallocate_tls`            | `include/rtld-malloc.h`       |
| <0.1% |       400 B | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
| <0.1% |       368 B | `UTIL_freeFileNamesTable`       | `./programs/util.c`           |
| <0.1% |       304 B | `POOL_free.part.0`              | `./lib/common/allocations.h`  |
| <0.1% |       240 B | `main`                          | `./programs/zstdcli.c`        |
| <0.1% |       128 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |

##### Categories

Categories accounting for at least 1.0% of self freed bytes.

###### Ours

|     % | Freed bytes | Function                        | Location                      |
| ----: | ----------: | ------------------------------- | ----------------------------- |
| 67.4% |    2.51 MiB | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c` |
| 22.1% |     841 KiB | `ZSTD_freeCStream`              | `./lib/common/allocations.h`  |
|  6.7% |     256 KiB | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c` |
| <0.1% |       568 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
| <0.1% |       400 B | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
| <0.1% |       368 B | `UTIL_freeFileNamesTable`       | `./programs/util.c`           |
| <0.1% |       304 B | `POOL_free.part.0`              | `./lib/common/allocations.h`  |
| <0.1% |       240 B | `main`                          | `./programs/zstdcli.c`        |
| <0.1% |       128 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |

###### Native

|     % | Freed bytes | Function             | Location                |
| ----: | ----------: | -------------------- | ----------------------- |
|  3.4% |     128 KiB | `_IO_setb`           | `libio/libio/genops.c`  |
|  0.4% |    14.8 KiB | `fclose@@GLIBC_2.17` | `libio/libio/libioP.h`  |
| <0.1% |       544 B | `_dl_deallocate_tls` | `include/rtld-malloc.h` |

##### Lines

Lines with the largest contribution to each function's self freed bytes.

###### `AIO_IOPool_destroy` (`./programs/fileio_asyncio.c`)

|     % | Freed bytes | Location                          |
| ----: | ----------: | --------------------------------- |
| 99.9% |     2.5 MiB | `./programs/fileio_asyncio.c:263` |
| <0.1% |       960 B | `./programs/fileio_asyncio.c:264` |
| <0.1% |       496 B | `./programs/fileio_asyncio.c:257` |

###### `ZSTD_freeCStream` (`./lib/common/allocations.h`)

|      % | Freed bytes | Location                        |
| -----: | ----------: | ------------------------------- |
| 100.0% |     841 KiB | `./lib/common/allocations.h:51` |

###### `AIO_ReadPool_free` (`./programs/fileio_asyncio.c`)

|      % | Freed bytes | Location                          |
| -----: | ----------: | --------------------------------- |
| 100.0% |     256 KiB | `./programs/fileio_asyncio.c:574` |

###### `_IO_setb` (`libio/libio/genops.c`)

|      % | Freed bytes | Location                   |
| -----: | ----------: | -------------------------- |
| 100.0% |     128 KiB | `libio/libio/genops.c:331` |

###### `fclose@@GLIBC_2.17` (`libio/libio/libioP.h`)

|      % | Freed bytes | Location                   |
| -----: | ----------: | -------------------------- |
| 100.0% |    14.8 KiB | `libio/libio/libioP.h:862` |

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % | Freed bytes | Location                   |
| ----: | ----------: | -------------------------- |
| 66.2% |       376 B | `./programs/fileio.c:1206` |
| 33.8% |       192 B | `./programs/fileio.c:1205` |

###### `_dl_deallocate_tls` (`include/rtld-malloc.h`)

|      % | Freed bytes | Location                   |
| -----: | ----------: | -------------------------- |
| 100.0% |       544 B | `include/rtld-malloc.h:50` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Freed bytes | Location                   |
| -----: | ----------: | -------------------------- |
| 100.0% |       400 B | `./programs/fileio.c:2193` |

###### `UTIL_freeFileNamesTable` (`./programs/util.c`)

|      % | Freed bytes | Location                |
| -----: | ----------: | ----------------------- |
| 100.0% |       368 B | `./programs/util.c:738` |

###### `POOL_free.part.0` (`./lib/common/allocations.h`)

|      % | Freed bytes | Location                        |
| -----: | ----------: | ------------------------------- |
| 100.0% |       304 B | `./lib/common/allocations.h:51` |

###### `main` (`./programs/zstdcli.c`)

|     % | Freed bytes | Location                    |
| ----: | ----------: | --------------------------- |
| 56.7% |       136 B | `./programs/zstdcli.c:1615` |
| 16.7% |        40 B | `./programs/zstdcli.c:1616` |
| 13.3% |        32 B | `./programs/zstdcli.c:1618` |
| 13.3% |        32 B | `./programs/zstdcli.c:1619` |

###### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|      % | Freed bytes | Location                  |
| -----: | ----------: | ------------------------- |
| 100.0% |       128 B | `./programs/fileio.c:899` |

#### Total freed bytes

Functions with the most freed bytes recorded within the function and its callees, excluding recursive calls.

|      % | Freed bytes | Function                        | Location                              |
| -----: | ----------: | ------------------------------- | ------------------------------------- |
| 100.0% |    3.72 MiB | `main`                          | `./programs/zstdcli.c`                |
| 100.0% |    3.72 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c`                 |
|  67.4% |    2.51 MiB | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c`         |
|  40.3% |     1.5 MiB | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c`         |
|  33.8% |    1.26 MiB | `AIO_WritePool_free`            | `./programs/fileio_asyncio.c`         |
|  22.1% |     841 KiB | `ZSTD_freeCStream`              | `./lib/common/allocations.h`          |
|   3.7% |     143 KiB | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`                 |
|   3.4% |     128 KiB | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c`               |
|   3.4% |     128 KiB | `_IO_setb`                      | `libio/libio/genops.c`                |
|   3.4% |     128 KiB | `fclose@@GLIBC_2.17`            | `libio/libio/iofclose.c`              |
|   0.4% |    14.8 KiB | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`                |
|  <0.1% |       544 B | `(below main)`                  | `sysdeps/nptl/libc_start_call_main.h` |
|  <0.1% |       544 B | `__libc_freeres`                | `UnknownFile???`                      |
|  <0.1% |       544 B | `__nptl_free_stacks`            | `nptl/nptl/nptl-stack.c`              |
|  <0.1% |       544 B | `__run_exit_handlers`           | `stdlib/stdlib/exit.c`                |
|  <0.1% |       544 B | `_dl_deallocate_tls`            | `include/rtld-malloc.h`               |
|  <0.1% |       544 B | `_vgnU_freeres`                 | `UnknownFile???`                      |
|  <0.1% |       544 B | `exit`                          | `stdlib/stdlib/exit.c`                |
|  <0.1% |       400 B | `FIO_determineCompressedName`   | `./programs/fileio.c`                 |
|  <0.1% |       368 B | `UTIL_freeFileNamesTable`       | `./programs/util.c`                   |

##### Categories

Categories accounting for at least 1.0% of self freed bytes.

###### Ours

|      % | Freed bytes | Function                        | Location                              |
| -----: | ----------: | ------------------------------- | ------------------------------------- |
| 100.0% |    3.72 MiB | `main`                          | `./programs/zstdcli.c`                |
| 100.0% |    3.72 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c`                 |
|  67.4% |    2.51 MiB | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c`         |
|  40.3% |     1.5 MiB | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c`         |
|  33.8% |    1.26 MiB | `AIO_WritePool_free`            | `./programs/fileio_asyncio.c`         |
|  22.1% |     841 KiB | `ZSTD_freeCStream`              | `./lib/common/allocations.h`          |
|   3.7% |     143 KiB | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`                 |
|  <0.1% |       544 B | `(below main)`                  | `sysdeps/nptl/libc_start_call_main.h` |
|  <0.1% |       544 B | `__libc_freeres`                | `UnknownFile???`                      |
|  <0.1% |       544 B | `_vgnU_freeres`                 | `UnknownFile???`                      |
|  <0.1% |       400 B | `FIO_determineCompressedName`   | `./programs/fileio.c`                 |
|  <0.1% |       368 B | `UTIL_freeFileNamesTable`       | `./programs/util.c`                   |
|  <0.1% |       304 B | `POOL_free.part.0`              | `./lib/common/allocations.h`          |
|  <0.1% |       128 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`                 |

###### Native

|     % | Freed bytes | Function                        | Location                 |
| ----: | ----------: | ------------------------------- | ------------------------ |
|  3.4% |     128 KiB | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c`  |
|  3.4% |     128 KiB | `_IO_setb`                      | `libio/libio/genops.c`   |
|  3.4% |     128 KiB | `fclose@@GLIBC_2.17`            | `libio/libio/iofclose.c` |
|  0.4% |    14.8 KiB | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`   |
| <0.1% |       544 B | `__nptl_free_stacks`            | `nptl/nptl/nptl-stack.c` |
| <0.1% |       544 B | `__run_exit_handlers`           | `stdlib/stdlib/exit.c`   |
| <0.1% |       544 B | `_dl_deallocate_tls`            | `include/rtld-malloc.h`  |
| <0.1% |       544 B | `exit`                          | `stdlib/stdlib/exit.c`   |

##### Callers

Callers with the largest contribution to each function's total freed bytes. Inlining can make caller attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % | Freed bytes | Caller | Location               |
| -----: | ----------: | ------ | ---------------------- |
| 100.0% |    3.72 MiB | `main` | `./programs/zstdcli.c` |

###### `AIO_IOPool_destroy` (`./programs/fileio_asyncio.c`)

|     % | Freed bytes | Caller               | Location                      |
| ----: | ----------: | -------------------- | ----------------------------- |
| 50.1% |    1.26 MiB | `AIO_WritePool_free` | `./programs/fileio_asyncio.c` |
| 49.9% |    1.25 MiB | `AIO_ReadPool_free`  | `./programs/fileio_asyncio.c` |

###### `AIO_ReadPool_free` (`./programs/fileio_asyncio.c`)

|      % | Freed bytes | Caller                          | Location              |
| -----: | ----------: | ------------------------------- | --------------------- |
| 100.0% |     1.5 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `AIO_WritePool_free` (`./programs/fileio_asyncio.c`)

|      % | Freed bytes | Caller                          | Location              |
| -----: | ----------: | ------------------------------- | --------------------- |
| 100.0% |    1.26 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `ZSTD_freeCStream` (`./lib/common/allocations.h`)

|      % | Freed bytes | Caller                          | Location              |
| -----: | ----------: | ------------------------------- | --------------------- |
| 100.0% |     841 KiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % | Freed bytes | Caller                          | Location              |
| -----: | ----------: | ------------------------------- | --------------------- |
| 100.0% |     143 KiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `_IO_file_close_it@@GLIBC_2.17` (`libio/libio/fileops.c`)

|      % | Freed bytes | Caller               | Location                 |
| -----: | ----------: | -------------------- | ------------------------ |
| 100.0% |     128 KiB | `fclose@@GLIBC_2.17` | `libio/libio/iofclose.c` |

###### `_IO_setb` (`libio/libio/genops.c`)

|      % | Freed bytes | Caller                          | Location                |
| -----: | ----------: | ------------------------------- | ----------------------- |
| 100.0% |     128 KiB | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/iofclose.c`)

|      % | Freed bytes | Caller                         | Location              |
| -----: | ----------: | ------------------------------ | --------------------- |
| 100.0% |     128 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/libioP.h`)

|      % | Freed bytes | Caller                         | Location              |
| -----: | ----------: | ------------------------------ | --------------------- |
| 100.0% |    14.8 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `__libc_freeres` (`UnknownFile???`)

|      % | Freed bytes | Caller          | Location         |
| -----: | ----------: | --------------- | ---------------- |
| 100.0% |       544 B | `_vgnU_freeres` | `UnknownFile???` |

###### `__nptl_free_stacks` (`nptl/nptl/nptl-stack.c`)

|      % | Freed bytes | Caller           | Location         |
| -----: | ----------: | ---------------- | ---------------- |
| 100.0% |       544 B | `__libc_freeres` | `UnknownFile???` |

###### `__run_exit_handlers` (`stdlib/stdlib/exit.c`)

|      % | Freed bytes | Caller | Location               |
| -----: | ----------: | ------ | ---------------------- |
| 100.0% |       544 B | `exit` | `stdlib/stdlib/exit.c` |

###### `_dl_deallocate_tls` (`include/rtld-malloc.h`)

|      % | Freed bytes | Caller               | Location                 |
| -----: | ----------: | -------------------- | ------------------------ |
| 100.0% |       544 B | `__nptl_free_stacks` | `nptl/nptl/nptl-stack.c` |

###### `_vgnU_freeres` (`UnknownFile???`)

|      % | Freed bytes | Caller                | Location               |
| -----: | ----------: | --------------------- | ---------------------- |
| 100.0% |       544 B | `__run_exit_handlers` | `stdlib/stdlib/exit.c` |

###### `exit` (`stdlib/stdlib/exit.c`)

|      % | Freed bytes | Caller         | Location                              |
| -----: | ----------: | -------------- | ------------------------------------- |
| 100.0% |       544 B | `(below main)` | `sysdeps/nptl/libc_start_call_main.h` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Freed bytes | Caller                          | Location              |
| -----: | ----------: | ------------------------------- | --------------------- |
| 100.0% |       400 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `UTIL_freeFileNamesTable` (`./programs/util.c`)

|      % | Freed bytes | Caller | Location               |
| -----: | ----------: | ------ | ---------------------- |
| 100.0% |       368 B | `main` | `./programs/zstdcli.c` |

###### `POOL_free.part.0` (`./lib/common/allocations.h`)

|      % | Freed bytes | Caller               | Location                      |
| -----: | ----------: | -------------------- | ----------------------------- |
| 100.0% |       304 B | `AIO_IOPool_destroy` | `./programs/fileio_asyncio.c` |

###### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|      % | Freed bytes | Caller                          | Location              |
| -----: | ----------: | ------------------------------- | --------------------- |
| 100.0% |       128 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### Callees

Callees with the largest contribution to each function's total freed bytes. Inlining can make callee attribution imprecise.

###### `main` (`./programs/zstdcli.c`)

|      % | Freed bytes | Callee                          | Location              |
| -----: | ----------: | ------------------------------- | --------------------- |
| 100.0% |    3.72 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |
|  <0.1% |       368 B | `UTIL_freeFileNamesTable`       | `./programs/util.c`   |

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % | Freed bytes | Callee                         | Location                      |
| ----: | ----------: | ------------------------------ | ----------------------------- |
| 40.4% |     1.5 MiB | `AIO_ReadPool_free`            | `./programs/fileio_asyncio.c` |
| 33.8% |    1.26 MiB | `AIO_WritePool_free`           | `./programs/fileio_asyncio.c` |
| 22.1% |     841 KiB | `ZSTD_freeCStream`             | `./lib/common/allocations.h`  |
|  3.7% |     143 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c`         |
| <0.1% |       400 B | `FIO_determineCompressedName`  | `./programs/fileio.c`         |

###### `AIO_IOPool_destroy` (`./programs/fileio_asyncio.c`)

|     % | Freed bytes | Callee             | Location                     |
| ----: | ----------: | ------------------ | ---------------------------- |
| <0.1% |       304 B | `POOL_free.part.0` | `./lib/common/allocations.h` |

###### `AIO_ReadPool_free` (`./programs/fileio_asyncio.c`)

|     % | Freed bytes | Callee               | Location                      |
| ----: | ----------: | -------------------- | ----------------------------- |
| 83.3% |    1.25 MiB | `AIO_IOPool_destroy` | `./programs/fileio_asyncio.c` |

###### `AIO_WritePool_free` (`./programs/fileio_asyncio.c`)

|      % | Freed bytes | Callee               | Location                      |
| -----: | ----------: | -------------------- | ----------------------------- |
| 100.0% |    1.26 MiB | `AIO_IOPool_destroy` | `./programs/fileio_asyncio.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|     % | Freed bytes | Callee               | Location                 |
| ----: | ----------: | -------------------- | ------------------------ |
| 89.7% |     128 KiB | `fclose@@GLIBC_2.17` | `libio/libio/iofclose.c` |
| 10.3% |    14.8 KiB | `fclose@@GLIBC_2.17` | `libio/libio/libioP.h`   |

###### `_IO_file_close_it@@GLIBC_2.17` (`libio/libio/fileops.c`)

|      % | Freed bytes | Callee     | Location               |
| -----: | ----------: | ---------- | ---------------------- |
| 100.0% |     128 KiB | `_IO_setb` | `libio/libio/genops.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/iofclose.c`)

|      % | Freed bytes | Callee                          | Location                |
| -----: | ----------: | ------------------------------- | ----------------------- |
| 100.0% |     128 KiB | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c` |

###### `(below main)` (`sysdeps/nptl/libc_start_call_main.h`)

|      % | Freed bytes | Callee | Location               |
| -----: | ----------: | ------ | ---------------------- |
| 100.0% |       544 B | `exit` | `stdlib/stdlib/exit.c` |

###### `__libc_freeres` (`UnknownFile???`)

|      % | Freed bytes | Callee               | Location                 |
| -----: | ----------: | -------------------- | ------------------------ |
| 100.0% |       544 B | `__nptl_free_stacks` | `nptl/nptl/nptl-stack.c` |

###### `__nptl_free_stacks` (`nptl/nptl/nptl-stack.c`)

|      % | Freed bytes | Callee               | Location                |
| -----: | ----------: | -------------------- | ----------------------- |
| 100.0% |       544 B | `_dl_deallocate_tls` | `include/rtld-malloc.h` |

###### `__run_exit_handlers` (`stdlib/stdlib/exit.c`)

|      % | Freed bytes | Callee          | Location         |
| -----: | ----------: | --------------- | ---------------- |
| 100.0% |       544 B | `_vgnU_freeres` | `UnknownFile???` |

###### `_vgnU_freeres` (`UnknownFile???`)

|      % | Freed bytes | Callee           | Location         |
| -----: | ----------: | ---------------- | ---------------- |
| 100.0% |       544 B | `__libc_freeres` | `UnknownFile???` |

###### `exit` (`stdlib/stdlib/exit.c`)

|      % | Freed bytes | Callee                | Location               |
| -----: | ----------: | --------------------- | ---------------------- |
| 100.0% |       544 B | `__run_exit_handlers` | `stdlib/stdlib/exit.c` |

## Freed blocks

### Hottest functions

#### Self freed blocks

Functions with the most freed blocks recorded within the function body, excluding callees.

|     % | Freed blocks | Function                        | Location                      |
| ----: | -----------: | ------------------------------- | ----------------------------- |
| 30.0% |           42 | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c` |
| 22.9% |           32 | `_IO_setb`                      | `libio/libio/genops.c`        |
| 22.9% |           32 | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`        |
| 11.4% |           16 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
|  2.9% |            4 | `POOL_free.part.0`              | `./lib/common/allocations.h`  |
|  2.9% |            4 | `main`                          | `./programs/zstdcli.c`        |
|  1.4% |            2 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
|  1.4% |            2 | `UTIL_freeFileNamesTable`       | `./programs/util.c`           |
|  1.4% |            2 | `ZSTD_freeCStream`              | `./lib/common/allocations.h`  |
|  1.4% |            2 | `_dl_deallocate_tls`            | `include/rtld-malloc.h`       |
|  0.7% |            1 | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c` |
|  0.7% |            1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |

##### Categories

Categories accounting for at least 1.0% of self freed blocks.

###### Ours

|     % | Freed blocks | Function                        | Location                      |
| ----: | -----------: | ------------------------------- | ----------------------------- |
| 30.0% |           42 | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c` |
| 11.4% |           16 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
|  2.9% |            4 | `POOL_free.part.0`              | `./lib/common/allocations.h`  |
|  2.9% |            4 | `main`                          | `./programs/zstdcli.c`        |
|  1.4% |            2 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
|  1.4% |            2 | `UTIL_freeFileNamesTable`       | `./programs/util.c`           |
|  1.4% |            2 | `ZSTD_freeCStream`              | `./lib/common/allocations.h`  |
|  0.7% |            1 | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c` |
|  0.7% |            1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |

###### Native

|     % | Freed blocks | Function             | Location                |
| ----: | -----------: | -------------------- | ----------------------- |
| 22.9% |           32 | `_IO_setb`           | `libio/libio/genops.c`  |
| 22.9% |           32 | `fclose@@GLIBC_2.17` | `libio/libio/libioP.h`  |
|  1.4% |            2 | `_dl_deallocate_tls` | `include/rtld-malloc.h` |

##### Lines

Lines with the largest contribution to each function's self freed blocks.

###### `AIO_IOPool_destroy` (`./programs/fileio_asyncio.c`)

|     % | Freed blocks | Location                          |
| ----: | -----------: | --------------------------------- |
| 47.6% |           20 | `./programs/fileio_asyncio.c:263` |
| 47.6% |           20 | `./programs/fileio_asyncio.c:264` |
|  4.8% |            2 | `./programs/fileio_asyncio.c:257` |

###### `_IO_setb` (`libio/libio/genops.c`)

|      % | Freed blocks | Location                   |
| -----: | -----------: | -------------------------- |
| 100.0% |           32 | `libio/libio/genops.c:331` |

###### `fclose@@GLIBC_2.17` (`libio/libio/libioP.h`)

|      % | Freed blocks | Location                   |
| -----: | -----------: | -------------------------- |
| 100.0% |           32 | `libio/libio/libioP.h:862` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Freed blocks | Location                   |
| -----: | -----------: | -------------------------- |
| 100.0% |           16 | `./programs/fileio.c:2193` |

###### `POOL_free.part.0` (`./lib/common/allocations.h`)

|      % | Freed blocks | Location                        |
| -----: | -----------: | ------------------------------- |
| 100.0% |            4 | `./lib/common/allocations.h:51` |

###### `main` (`./programs/zstdcli.c`)

|     % | Freed blocks | Location                    |
| ----: | -----------: | --------------------------- |
| 25.0% |            1 | `./programs/zstdcli.c:1615` |
| 25.0% |            1 | `./programs/zstdcli.c:1616` |
| 25.0% |            1 | `./programs/zstdcli.c:1618` |
| 25.0% |            1 | `./programs/zstdcli.c:1619` |

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % | Freed blocks | Location                   |
| ----: | -----------: | -------------------------- |
| 50.0% |            1 | `./programs/fileio.c:1205` |
| 50.0% |            1 | `./programs/fileio.c:1206` |

###### `UTIL_freeFileNamesTable` (`./programs/util.c`)

|      % | Freed blocks | Location                |
| -----: | -----------: | ----------------------- |
| 100.0% |            2 | `./programs/util.c:738` |

###### `ZSTD_freeCStream` (`./lib/common/allocations.h`)

|      % | Freed blocks | Location                        |
| -----: | -----------: | ------------------------------- |
| 100.0% |            2 | `./lib/common/allocations.h:51` |

###### `_dl_deallocate_tls` (`include/rtld-malloc.h`)

|      % | Freed blocks | Location                   |
| -----: | -----------: | -------------------------- |
| 100.0% |            2 | `include/rtld-malloc.h:50` |

###### `AIO_ReadPool_free` (`./programs/fileio_asyncio.c`)

|      % | Freed blocks | Location                          |
| -----: | -----------: | --------------------------------- |
| 100.0% |            1 | `./programs/fileio_asyncio.c:574` |

###### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|      % | Freed blocks | Location                  |
| -----: | -----------: | ------------------------- |
| 100.0% |            1 | `./programs/fileio.c:899` |

#### Total freed blocks

Functions with the most freed blocks recorded within the function and its callees, excluding recursive calls.

|     % | Freed blocks | Function                        | Location                              |
| ----: | -----------: | ------------------------------- | ------------------------------------- |
| 98.6% |          138 | `main`                          | `./programs/zstdcli.c`                |
| 94.3% |          132 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`                 |
| 45.7% |           64 | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`                 |
| 32.9% |           46 | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c`         |
| 22.9% |           32 | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c`               |
| 22.9% |           32 | `_IO_setb`                      | `libio/libio/genops.c`                |
| 22.9% |           32 | `fclose@@GLIBC_2.17`            | `libio/libio/iofclose.c`              |
| 22.9% |           32 | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`                |
| 17.1% |           24 | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c`         |
| 16.4% |           23 | `AIO_WritePool_free`            | `./programs/fileio_asyncio.c`         |
| 11.4% |           16 | `FIO_determineCompressedName`   | `./programs/fileio.c`                 |
|  2.9% |            4 | `POOL_free.part.0`              | `./lib/common/allocations.h`          |
|  1.4% |            2 | `(below main)`                  | `sysdeps/nptl/libc_start_call_main.h` |
|  1.4% |            2 | `UTIL_freeFileNamesTable`       | `./programs/util.c`                   |
|  1.4% |            2 | `ZSTD_freeCStream`              | `./lib/common/allocations.h`          |
|  1.4% |            2 | `__libc_freeres`                | `UnknownFile???`                      |
|  1.4% |            2 | `__nptl_free_stacks`            | `nptl/nptl/nptl-stack.c`              |
|  1.4% |            2 | `__run_exit_handlers`           | `stdlib/stdlib/exit.c`                |
|  1.4% |            2 | `_dl_deallocate_tls`            | `include/rtld-malloc.h`               |
|  1.4% |            2 | `_vgnU_freeres`                 | `UnknownFile???`                      |

##### Categories

Categories accounting for at least 1.0% of self freed blocks.

###### Ours

|     % | Freed blocks | Function                        | Location                              |
| ----: | -----------: | ------------------------------- | ------------------------------------- |
| 98.6% |          138 | `main`                          | `./programs/zstdcli.c`                |
| 94.3% |          132 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`                 |
| 45.7% |           64 | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`                 |
| 32.9% |           46 | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c`         |
| 17.1% |           24 | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c`         |
| 16.4% |           23 | `AIO_WritePool_free`            | `./programs/fileio_asyncio.c`         |
| 11.4% |           16 | `FIO_determineCompressedName`   | `./programs/fileio.c`                 |
|  2.9% |            4 | `POOL_free.part.0`              | `./lib/common/allocations.h`          |
|  1.4% |            2 | `(below main)`                  | `sysdeps/nptl/libc_start_call_main.h` |
|  1.4% |            2 | `UTIL_freeFileNamesTable`       | `./programs/util.c`                   |
|  1.4% |            2 | `ZSTD_freeCStream`              | `./lib/common/allocations.h`          |
|  1.4% |            2 | `__libc_freeres`                | `UnknownFile???`                      |
|  1.4% |            2 | `_vgnU_freeres`                 | `UnknownFile???`                      |
|  0.7% |            1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`                 |

###### Native

|     % | Freed blocks | Function                        | Location                 |
| ----: | -----------: | ------------------------------- | ------------------------ |
| 22.9% |           32 | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c`  |
| 22.9% |           32 | `_IO_setb`                      | `libio/libio/genops.c`   |
| 22.9% |           32 | `fclose@@GLIBC_2.17`            | `libio/libio/iofclose.c` |
| 22.9% |           32 | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`   |
|  1.4% |            2 | `__nptl_free_stacks`            | `nptl/nptl/nptl-stack.c` |
|  1.4% |            2 | `__run_exit_handlers`           | `stdlib/stdlib/exit.c`   |
|  1.4% |            2 | `_dl_deallocate_tls`            | `include/rtld-malloc.h`  |
|  1.4% |            2 | `exit`                          | `stdlib/stdlib/exit.c`   |

##### Callers

Callers with the largest contribution to each function's total freed blocks. Inlining can make caller attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % | Freed blocks | Caller | Location               |
| -----: | -----------: | ------ | ---------------------- |
| 100.0% |          132 | `main` | `./programs/zstdcli.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % | Freed blocks | Caller                          | Location              |
| -----: | -----------: | ------------------------------- | --------------------- |
| 100.0% |           64 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `AIO_IOPool_destroy` (`./programs/fileio_asyncio.c`)

|     % | Freed blocks | Caller               | Location                      |
| ----: | -----------: | -------------------- | ----------------------------- |
| 50.0% |           23 | `AIO_ReadPool_free`  | `./programs/fileio_asyncio.c` |
| 50.0% |           23 | `AIO_WritePool_free` | `./programs/fileio_asyncio.c` |

###### `_IO_file_close_it@@GLIBC_2.17` (`libio/libio/fileops.c`)

|      % | Freed blocks | Caller               | Location                 |
| -----: | -----------: | -------------------- | ------------------------ |
| 100.0% |           32 | `fclose@@GLIBC_2.17` | `libio/libio/iofclose.c` |

###### `_IO_setb` (`libio/libio/genops.c`)

|      % | Freed blocks | Caller                          | Location                |
| -----: | -----------: | ------------------------------- | ----------------------- |
| 100.0% |           32 | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/iofclose.c`)

|      % | Freed blocks | Caller                         | Location              |
| -----: | -----------: | ------------------------------ | --------------------- |
| 100.0% |           32 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/libioP.h`)

|      % | Freed blocks | Caller                         | Location              |
| -----: | -----------: | ------------------------------ | --------------------- |
| 100.0% |           32 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `AIO_ReadPool_free` (`./programs/fileio_asyncio.c`)

|      % | Freed blocks | Caller                          | Location              |
| -----: | -----------: | ------------------------------- | --------------------- |
| 100.0% |           24 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `AIO_WritePool_free` (`./programs/fileio_asyncio.c`)

|      % | Freed blocks | Caller                          | Location              |
| -----: | -----------: | ------------------------------- | --------------------- |
| 100.0% |           23 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Freed blocks | Caller                          | Location              |
| -----: | -----------: | ------------------------------- | --------------------- |
| 100.0% |           16 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `POOL_free.part.0` (`./lib/common/allocations.h`)

|      % | Freed blocks | Caller               | Location                      |
| -----: | -----------: | -------------------- | ----------------------------- |
| 100.0% |            4 | `AIO_IOPool_destroy` | `./programs/fileio_asyncio.c` |

###### `UTIL_freeFileNamesTable` (`./programs/util.c`)

|      % | Freed blocks | Caller | Location               |
| -----: | -----------: | ------ | ---------------------- |
| 100.0% |            2 | `main` | `./programs/zstdcli.c` |

###### `ZSTD_freeCStream` (`./lib/common/allocations.h`)

|      % | Freed blocks | Caller                          | Location              |
| -----: | -----------: | ------------------------------- | --------------------- |
| 100.0% |            2 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `__libc_freeres` (`UnknownFile???`)

|      % | Freed blocks | Caller          | Location         |
| -----: | -----------: | --------------- | ---------------- |
| 100.0% |            2 | `_vgnU_freeres` | `UnknownFile???` |

###### `__nptl_free_stacks` (`nptl/nptl/nptl-stack.c`)

|      % | Freed blocks | Caller           | Location         |
| -----: | -----------: | ---------------- | ---------------- |
| 100.0% |            2 | `__libc_freeres` | `UnknownFile???` |

###### `__run_exit_handlers` (`stdlib/stdlib/exit.c`)

|      % | Freed blocks | Caller | Location               |
| -----: | -----------: | ------ | ---------------------- |
| 100.0% |            2 | `exit` | `stdlib/stdlib/exit.c` |

###### `_dl_deallocate_tls` (`include/rtld-malloc.h`)

|      % | Freed blocks | Caller               | Location                 |
| -----: | -----------: | -------------------- | ------------------------ |
| 100.0% |            2 | `__nptl_free_stacks` | `nptl/nptl/nptl-stack.c` |

###### `_vgnU_freeres` (`UnknownFile???`)

|      % | Freed blocks | Caller                | Location               |
| -----: | -----------: | --------------------- | ---------------------- |
| 100.0% |            2 | `__run_exit_handlers` | `stdlib/stdlib/exit.c` |

###### `exit` (`stdlib/stdlib/exit.c`)

|      % | Freed blocks | Caller         | Location                              |
| -----: | -----------: | -------------- | ------------------------------------- |
| 100.0% |            2 | `(below main)` | `sysdeps/nptl/libc_start_call_main.h` |

###### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|      % | Freed blocks | Caller                          | Location              |
| -----: | -----------: | ------------------------------- | --------------------- |
| 100.0% |            1 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### Callees

Callees with the largest contribution to each function's total freed blocks. Inlining can make callee attribution imprecise.

###### `main` (`./programs/zstdcli.c`)

|     % | Freed blocks | Callee                          | Location              |
| ----: | -----------: | ------------------------------- | --------------------- |
| 95.7% |          132 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |
|  1.4% |            2 | `UTIL_freeFileNamesTable`       | `./programs/util.c`   |

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % | Freed blocks | Callee                         | Location                      |
| ----: | -----------: | ------------------------------ | ----------------------------- |
| 48.5% |           64 | `FIO_compressFilename_srcFile` | `./programs/fileio.c`         |
| 18.2% |           24 | `AIO_ReadPool_free`            | `./programs/fileio_asyncio.c` |
| 17.4% |           23 | `AIO_WritePool_free`           | `./programs/fileio_asyncio.c` |
| 12.1% |           16 | `FIO_determineCompressedName`  | `./programs/fileio.c`         |
|  1.5% |            2 | `ZSTD_freeCStream`             | `./lib/common/allocations.h`  |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|     % | Freed blocks | Callee               | Location                 |
| ----: | -----------: | -------------------- | ------------------------ |
| 50.0% |           32 | `fclose@@GLIBC_2.17` | `libio/libio/iofclose.c` |
| 50.0% |           32 | `fclose@@GLIBC_2.17` | `libio/libio/libioP.h`   |

###### `AIO_IOPool_destroy` (`./programs/fileio_asyncio.c`)

|    % | Freed blocks | Callee             | Location                     |
| ---: | -----------: | ------------------ | ---------------------------- |
| 8.7% |            4 | `POOL_free.part.0` | `./lib/common/allocations.h` |

###### `_IO_file_close_it@@GLIBC_2.17` (`libio/libio/fileops.c`)

|      % | Freed blocks | Callee     | Location               |
| -----: | -----------: | ---------- | ---------------------- |
| 100.0% |           32 | `_IO_setb` | `libio/libio/genops.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/iofclose.c`)

|      % | Freed blocks | Callee                          | Location                |
| -----: | -----------: | ------------------------------- | ----------------------- |
| 100.0% |           32 | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c` |

###### `AIO_ReadPool_free` (`./programs/fileio_asyncio.c`)

|     % | Freed blocks | Callee               | Location                      |
| ----: | -----------: | -------------------- | ----------------------------- |
| 95.8% |           23 | `AIO_IOPool_destroy` | `./programs/fileio_asyncio.c` |

###### `AIO_WritePool_free` (`./programs/fileio_asyncio.c`)

|      % | Freed blocks | Callee               | Location                      |
| -----: | -----------: | -------------------- | ----------------------------- |
| 100.0% |           23 | `AIO_IOPool_destroy` | `./programs/fileio_asyncio.c` |

###### `(below main)` (`sysdeps/nptl/libc_start_call_main.h`)

|      % | Freed blocks | Callee | Location               |
| -----: | -----------: | ------ | ---------------------- |
| 100.0% |            2 | `exit` | `stdlib/stdlib/exit.c` |

###### `__libc_freeres` (`UnknownFile???`)

|      % | Freed blocks | Callee               | Location                 |
| -----: | -----------: | -------------------- | ------------------------ |
| 100.0% |            2 | `__nptl_free_stacks` | `nptl/nptl/nptl-stack.c` |

###### `__nptl_free_stacks` (`nptl/nptl/nptl-stack.c`)

|      % | Freed blocks | Callee               | Location                |
| -----: | -----------: | -------------------- | ----------------------- |
| 100.0% |            2 | `_dl_deallocate_tls` | `include/rtld-malloc.h` |

###### `__run_exit_handlers` (`stdlib/stdlib/exit.c`)

|      % | Freed blocks | Callee          | Location         |
| -----: | -----------: | --------------- | ---------------- |
| 100.0% |            2 | `_vgnU_freeres` | `UnknownFile???` |

###### `_vgnU_freeres` (`UnknownFile???`)

|      % | Freed blocks | Callee           | Location         |
| -----: | -----------: | ---------------- | ---------------- |
| 100.0% |            2 | `__libc_freeres` | `UnknownFile???` |

###### `exit` (`stdlib/stdlib/exit.c`)

|      % | Freed blocks | Callee                | Location               |
| -----: | -----------: | --------------------- | ---------------------- |
| 100.0% |            2 | `__run_exit_handlers` | `stdlib/stdlib/exit.c` |
