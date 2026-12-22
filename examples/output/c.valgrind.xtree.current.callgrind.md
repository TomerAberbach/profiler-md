# Currently allocated bytes, currently allocated blocks, allocated bytes, allocated blocks, freed bytes, and freed blocks profile

Retained 54 B, recorded 1 currently allocated block, allocated 3.86 MiB, recorded 221 allocated blocks, freed 3.86 MiB, and recorded 220 freed blocks.

| Category |      % | Currently allocated bytes | Currently allocated blocks | Allocated bytes | Allocated blocks | Freed bytes | Freed blocks |
| -------- | -----: | ------------------------: | -------------------------: | --------------: | ---------------: | ----------: | -----------: |
| Ours     | 100.0% |                      54 B |                          1 |        3.58 MiB |               91 |    3.58 MiB |           90 |
| Native   |   0.0% |                       0 B |                          0 |         286 KiB |              130 |     286 KiB |          130 |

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
| 100.0% |                      54 B | `./programs/fileio.c:2183` |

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
| 100.0% |                          1 | `./programs/fileio.c:2183` |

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
| 64.9% |        2.51 MiB | `AIO_IOPool_init`               | `./programs/fileio_asyncio.c` |
| 21.2% |         836 KiB | `ZSTD_resetCCtx_internal`       | `./lib/common/allocations.h`  |
|  6.5% |         256 KiB | `AIO_ReadPool_create`           | `./programs/fileio_asyncio.c` |
|  6.5% |         256 KiB | `_IO_file_doallocate`           | `libio/libio/filedoalloc.c`   |
|  0.4% |        14.8 KiB | `__fopen_internal`              | `libio/libio/iofopen.c`       |
|  0.4% |        14.8 KiB | `fdopen@@GLIBC_2.17`            | `libio/libio/iofdopen.c`      |
|  0.1% |        5.16 KiB | `ZSTD_createCCtx`               | `./lib/common/allocations.h`  |
| <0.1% |           800 B | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
| <0.1% |           800 B | `POOL_create_advanced`          | `./lib/common/allocations.h`  |
| <0.1% |           688 B | `UTIL_allocateFileNamesTable`   | `./programs/util.c`           |
| <0.1% |           544 B | `allocate_dtv`                  | `include/rtld-malloc.h`       |
| <0.1% |           256 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
| <0.1% |           192 B | `AIO_WritePool_create`          | `./programs/fileio_asyncio.c` |
| <0.1% |           136 B | `FIO_createPreferences`         | `./programs/fileio.c`         |
| <0.1% |            54 B | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
| <0.1% |            40 B | `FIO_createContext`             | `./programs/fileio.c`         |

##### Categories

Categories accounting for at least 1.0% of self allocated bytes.

###### Ours

|     % | Allocated bytes | Function                        | Location                      |
| ----: | --------------: | ------------------------------- | ----------------------------- |
| 64.9% |        2.51 MiB | `AIO_IOPool_init`               | `./programs/fileio_asyncio.c` |
| 21.2% |         836 KiB | `ZSTD_resetCCtx_internal`       | `./lib/common/allocations.h`  |
|  6.5% |         256 KiB | `AIO_ReadPool_create`           | `./programs/fileio_asyncio.c` |
|  0.1% |        5.16 KiB | `ZSTD_createCCtx`               | `./lib/common/allocations.h`  |
| <0.1% |           800 B | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
| <0.1% |           800 B | `POOL_create_advanced`          | `./lib/common/allocations.h`  |
| <0.1% |           688 B | `UTIL_allocateFileNamesTable`   | `./programs/util.c`           |
| <0.1% |           256 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
| <0.1% |           192 B | `AIO_WritePool_create`          | `./programs/fileio_asyncio.c` |
| <0.1% |           136 B | `FIO_createPreferences`         | `./programs/fileio.c`         |
| <0.1% |            54 B | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
| <0.1% |            40 B | `FIO_createContext`             | `./programs/fileio.c`         |

###### Native

|     % | Allocated bytes | Function              | Location                    |
| ----: | --------------: | --------------------- | --------------------------- |
|  6.5% |         256 KiB | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |
|  0.4% |        14.8 KiB | `__fopen_internal`    | `libio/libio/iofopen.c`     |
|  0.4% |        14.8 KiB | `fdopen@@GLIBC_2.17`  | `libio/libio/iofdopen.c`    |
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
| 100.0% |         256 KiB | `libio/libio/filedoalloc.c:101` |

###### `__fopen_internal` (`libio/libio/iofopen.c`)

|      % | Allocated bytes | Location                   |
| -----: | --------------: | -------------------------- |
| 100.0% |        14.8 KiB | `libio/libio/iofopen.c:65` |

###### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|      % | Allocated bytes | Location                     |
| -----: | --------------: | ---------------------------- |
| 100.0% |        14.8 KiB | `libio/libio/iofdopen.c:122` |

###### `ZSTD_createCCtx` (`./lib/common/allocations.h`)

|      % | Allocated bytes | Location                        |
| -----: | --------------: | ------------------------------- |
| 100.0% |        5.16 KiB | `./lib/common/allocations.h:30` |

###### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|      % | Allocated bytes | Location                  |
| -----: | --------------: | ------------------------- |
| 100.0% |           800 B | `./programs/fileio.c:934` |

###### `POOL_create_advanced` (`./lib/common/allocations.h`)

|      % | Allocated bytes | Location                        |
| -----: | --------------: | ------------------------------- |
| 100.0% |           800 B | `./lib/common/allocations.h:42` |

###### `UTIL_allocateFileNamesTable` (`./programs/util.c`)

|     % | Allocated bytes | Location                |
| ----: | --------------: | ----------------------- |
| 90.7% |           624 B | `./programs/util.c:740` |
|  9.3% |            64 B | `./programs/util.c:715` |

###### `allocate_dtv` (`include/rtld-malloc.h`)

|      % | Allocated bytes | Location                   |
| -----: | --------------: | -------------------------- |
| 100.0% |           544 B | `include/rtld-malloc.h:44` |

###### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|      % | Allocated bytes | Location                  |
| -----: | --------------: | ------------------------- |
| 100.0% |           256 B | `./programs/fileio.c:875` |

###### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|      % | Allocated bytes | Location                          |
| -----: | --------------: | --------------------------------- |
| 100.0% |           192 B | `./programs/fileio_asyncio.c:383` |

###### `FIO_createPreferences` (`./programs/fileio.c`)

|      % | Allocated bytes | Location                  |
| -----: | --------------: | ------------------------- |
| 100.0% |           136 B | `./programs/fileio.c:280` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Allocated bytes | Location                   |
| -----: | --------------: | -------------------------- |
| 100.0% |            54 B | `./programs/fileio.c:2183` |

###### `FIO_createContext` (`./programs/fileio.c`)

|      % | Allocated bytes | Location                  |
| -----: | --------------: | ------------------------- |
| 100.0% |            40 B | `./programs/fileio.c:316` |

#### Total allocated bytes

Functions with the most allocated bytes recorded within the function and its callees, excluding recursive calls.

|      % | Allocated bytes | Function                         | Location                         |
| -----: | --------------: | -------------------------------- | -------------------------------- |
| 100.0% |        3.86 MiB | `main`                           | `./programs/zstdcli.c`           |
| 100.0% |        3.86 MiB | `FIO_compressMultipleFilenames`  | `./programs/fileio.c`            |
|  71.6% |        2.76 MiB | `FIO_createCResources`           | `./programs/fileio.c`            |
|  65.0% |        2.51 MiB | `AIO_IOPool_init`                | `./programs/fileio_asyncio.c`    |
|  38.9% |         1.5 MiB | `AIO_ReadPool_create`            | `./programs/fileio_asyncio.c`    |
|  32.5% |        1.26 MiB | `AIO_WritePool_create`           | `./programs/fileio_asyncio.c`    |
|  28.4% |         1.1 MiB | `FIO_compressFilename_srcFile`   | `./programs/fileio.c`            |
|  21.2% |         836 KiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |
|  21.2% |         836 KiB | `ZSTD_compressBegin_internal`    | `./lib/compress/zstd_compress.c` |
|  21.2% |         836 KiB | `ZSTD_compressStream2`           | `./lib/compress/zstd_compress.c` |
|  21.2% |         836 KiB | `ZSTD_resetCCtx_internal`        | `./lib/common/allocations.h`     |
|   6.5% |         256 KiB | `_IO_file_doallocate`            | `libio/libio/filedoalloc.c`      |
|   3.6% |         143 KiB | `FIO_openDstFile`                | `./programs/fileio.c`            |
|   3.2% |         128 KiB | `AIO_ReadPool_executeReadJob`    | `./programs/fileio_asyncio.c`    |
|   3.2% |         128 KiB | `AIO_ReadPool_setFile`           | `./programs/fileio_asyncio.c`    |
|   3.2% |         128 KiB | `_IO_doallocbuf`                 | `libio/libio/genops.c`           |
|   3.2% |         128 KiB | `_IO_file_xsgetn`                | `libio/libio/fileops.c`          |
|   3.2% |         128 KiB | `fread`                          | `libio/libio/iofread.c`          |
|   3.2% |         128 KiB | `setvbuf`                        | `libio/libio/iosetvbuf.c`        |
|   0.4% |        14.8 KiB | `FIO_openSrcFile`                | `./programs/fileio.c`            |

##### Categories

Categories accounting for at least 1.0% of self allocated bytes.

###### Ours

|      % | Allocated bytes | Function                         | Location                         |
| -----: | --------------: | -------------------------------- | -------------------------------- |
| 100.0% |        3.86 MiB | `main`                           | `./programs/zstdcli.c`           |
| 100.0% |        3.86 MiB | `FIO_compressMultipleFilenames`  | `./programs/fileio.c`            |
|  71.6% |        2.76 MiB | `FIO_createCResources`           | `./programs/fileio.c`            |
|  65.0% |        2.51 MiB | `AIO_IOPool_init`                | `./programs/fileio_asyncio.c`    |
|  38.9% |         1.5 MiB | `AIO_ReadPool_create`            | `./programs/fileio_asyncio.c`    |
|  32.5% |        1.26 MiB | `AIO_WritePool_create`           | `./programs/fileio_asyncio.c`    |
|  28.4% |         1.1 MiB | `FIO_compressFilename_srcFile`   | `./programs/fileio.c`            |
|  21.2% |         836 KiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |
|  21.2% |         836 KiB | `ZSTD_compressBegin_internal`    | `./lib/compress/zstd_compress.c` |
|  21.2% |         836 KiB | `ZSTD_compressStream2`           | `./lib/compress/zstd_compress.c` |
|  21.2% |         836 KiB | `ZSTD_resetCCtx_internal`        | `./lib/common/allocations.h`     |
|   3.6% |         143 KiB | `FIO_openDstFile`                | `./programs/fileio.c`            |
|   3.2% |         128 KiB | `AIO_ReadPool_executeReadJob`    | `./programs/fileio_asyncio.c`    |
|   3.2% |         128 KiB | `AIO_ReadPool_setFile`           | `./programs/fileio_asyncio.c`    |
|   0.4% |        14.8 KiB | `FIO_openSrcFile`                | `./programs/fileio.c`            |
|   0.1% |        5.16 KiB | `ZSTD_createCCtx`                | `./lib/common/allocations.h`     |
|  <0.1% |        1.31 KiB | `POOL_create`                    | `./lib/common/pool.c`            |
|  <0.1% |           854 B | `FIO_determineCompressedName`    | `./programs/fileio.c`            |
|  <0.1% |           800 B | `FIO_createFilename_fromOutDir`  | `./programs/fileio.c`            |
|  <0.1% |           800 B | `POOL_create_advanced`           | `./lib/common/allocations.h`     |

###### Native

|     % | Allocated bytes | Function                     | Location                    |
| ----: | --------------: | ---------------------------- | --------------------------- |
|  6.5% |         256 KiB | `_IO_file_doallocate`        | `libio/libio/filedoalloc.c` |
|  3.2% |         128 KiB | `_IO_doallocbuf`             | `libio/libio/genops.c`      |
|  3.2% |         128 KiB | `_IO_file_xsgetn`            | `libio/libio/fileops.c`     |
|  3.2% |         128 KiB | `fread`                      | `libio/libio/iofread.c`     |
|  3.2% |         128 KiB | `setvbuf`                    | `libio/libio/iosetvbuf.c`   |
|  0.4% |        14.8 KiB | `__fopen_internal`           | `libio/libio/iofopen.c`     |
|  0.4% |        14.8 KiB | `fdopen@@GLIBC_2.17`         | `libio/libio/iofdopen.c`    |
| <0.1% |           544 B | `_dl_allocate_tls`           | `elf/elf/dl-tls.c`          |
| <0.1% |           544 B | `allocate_dtv`               | `include/rtld-malloc.h`     |
| <0.1% |           544 B | `pthread_create@@GLIBC_2.34` | `nptl/nptl/allocatestack.c` |

##### Callers

Callers with the largest contribution to each function's total allocated bytes. Inlining can make caller attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % | Allocated bytes | Caller | Location               |
| -----: | --------------: | ------ | ---------------------- |
| 100.0% |        3.86 MiB | `main` | `./programs/zstdcli.c` |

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
| 100.0% |         1.1 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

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
| 50.0% |         128 KiB | `_IO_doallocbuf` | `libio/libio/genops.c`    |
| 50.0% |         128 KiB | `setvbuf`        | `libio/libio/iosetvbuf.c` |

###### `FIO_openDstFile` (`./programs/fileio.c`)

|      % | Allocated bytes | Caller                         | Location              |
| -----: | --------------: | ------------------------------ | --------------------- |
| 100.0% |         143 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|      % | Allocated bytes | Caller                 | Location                      |
| -----: | --------------: | ---------------------- | ----------------------------- |
| 100.0% |         128 KiB | `AIO_ReadPool_setFile` | `./programs/fileio_asyncio.c` |

###### `AIO_ReadPool_setFile` (`./programs/fileio_asyncio.c`)

|      % | Allocated bytes | Caller                         | Location              |
| -----: | --------------: | ------------------------------ | --------------------- |
| 100.0% |         128 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `_IO_doallocbuf` (`libio/libio/genops.c`)

|      % | Allocated bytes | Caller            | Location                |
| -----: | --------------: | ----------------- | ----------------------- |
| 100.0% |         128 KiB | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

###### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|      % | Allocated bytes | Caller  | Location                |
| -----: | --------------: | ------- | ----------------------- |
| 100.0% |         128 KiB | `fread` | `libio/libio/iofread.c` |

###### `fread` (`libio/libio/iofread.c`)

|      % | Allocated bytes | Caller                        | Location                      |
| -----: | --------------: | ----------------------------- | ----------------------------- |
| 100.0% |         128 KiB | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

###### `setvbuf` (`libio/libio/iosetvbuf.c`)

|      % | Allocated bytes | Caller            | Location              |
| -----: | --------------: | ----------------- | --------------------- |
| 100.0% |         128 KiB | `FIO_openDstFile` | `./programs/fileio.c` |

###### `FIO_openSrcFile` (`./programs/fileio.c`)

|      % | Allocated bytes | Caller                         | Location              |
| -----: | --------------: | ------------------------------ | --------------------- |
| 100.0% |        14.8 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `__fopen_internal` (`libio/libio/iofopen.c`)

|      % | Allocated bytes | Caller            | Location              |
| -----: | --------------: | ----------------- | --------------------- |
| 100.0% |        14.8 KiB | `FIO_openSrcFile` | `./programs/fileio.c` |

###### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|      % | Allocated bytes | Caller            | Location              |
| -----: | --------------: | ----------------- | --------------------- |
| 100.0% |        14.8 KiB | `FIO_openDstFile` | `./programs/fileio.c` |

###### `ZSTD_createCCtx` (`./lib/common/allocations.h`)

|      % | Allocated bytes | Caller                 | Location              |
| -----: | --------------: | ---------------------- | --------------------- |
| 100.0% |        5.16 KiB | `FIO_createCResources` | `./programs/fileio.c` |

###### `POOL_create` (`./lib/common/pool.c`)

|      % | Allocated bytes | Caller            | Location                      |
| -----: | --------------: | ----------------- | ----------------------------- |
| 100.0% |        1.31 KiB | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Allocated bytes | Caller                          | Location              |
| -----: | --------------: | ------------------------------- | --------------------- |
| 100.0% |           854 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|      % | Allocated bytes | Caller                        | Location              |
| -----: | --------------: | ----------------------------- | --------------------- |
| 100.0% |           800 B | `FIO_determineCompressedName` | `./programs/fileio.c` |

###### `POOL_create_advanced` (`./lib/common/allocations.h`)

|      % | Allocated bytes | Caller        | Location              |
| -----: | --------------: | ------------- | --------------------- |
| 100.0% |           800 B | `POOL_create` | `./lib/common/pool.c` |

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

##### Callees

Callees with the largest contribution to each function's total allocated bytes. Inlining can make callee attribution imprecise.

###### `main` (`./programs/zstdcli.c`)

|      % | Allocated bytes | Callee                          | Location              |
| -----: | --------------: | ------------------------------- | --------------------- |
| 100.0% |        3.86 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |
|  <0.1% |           688 B | `UTIL_allocateFileNamesTable`   | `./programs/util.c`   |
|  <0.1% |           136 B | `FIO_createPreferences`         | `./programs/fileio.c` |
|  <0.1% |            40 B | `FIO_createContext`             | `./programs/fileio.c` |

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % | Allocated bytes | Callee                         | Location              |
| ----: | --------------: | ------------------------------ | --------------------- |
| 71.6% |        2.76 MiB | `FIO_createCResources`         | `./programs/fileio.c` |
| 28.4% |         1.1 MiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
| <0.1% |           854 B | `FIO_determineCompressedName`  | `./programs/fileio.c` |
| <0.1% |           256 B | `FIO_checkFilenameCollisions`  | `./programs/fileio.c` |

###### `FIO_createCResources` (`./programs/fileio.c`)

|     % | Allocated bytes | Callee                 | Location                      |
| ----: | --------------: | ---------------------- | ----------------------------- |
| 54.3% |         1.5 MiB | `AIO_ReadPool_create`  | `./programs/fileio_asyncio.c` |
| 45.5% |        1.26 MiB | `AIO_WritePool_create` | `./programs/fileio_asyncio.c` |
|  0.2% |        5.16 KiB | `ZSTD_createCCtx`      | `./lib/common/allocations.h`  |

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
| 74.5% |         836 KiB | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |
| 12.7% |         143 KiB | `FIO_openDstFile`      | `./programs/fileio.c`            |
| 11.4% |         128 KiB | `AIO_ReadPool_setFile` | `./programs/fileio_asyncio.c`    |
|  1.3% |        14.8 KiB | `FIO_openSrcFile`      | `./programs/fileio.c`            |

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
| 89.7% |         128 KiB | `setvbuf`            | `libio/libio/iosetvbuf.c` |
| 10.3% |        14.8 KiB | `fdopen@@GLIBC_2.17` | `libio/libio/iofdopen.c`  |

###### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|      % | Allocated bytes | Callee  | Location                |
| -----: | --------------: | ------- | ----------------------- |
| 100.0% |         128 KiB | `fread` | `libio/libio/iofread.c` |

###### `AIO_ReadPool_setFile` (`./programs/fileio_asyncio.c`)

|      % | Allocated bytes | Callee                        | Location                      |
| -----: | --------------: | ----------------------------- | ----------------------------- |
| 100.0% |         128 KiB | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

###### `_IO_doallocbuf` (`libio/libio/genops.c`)

|      % | Allocated bytes | Callee                | Location                    |
| -----: | --------------: | --------------------- | --------------------------- |
| 100.0% |         128 KiB | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

###### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|      % | Allocated bytes | Callee           | Location               |
| -----: | --------------: | ---------------- | ---------------------- |
| 100.0% |         128 KiB | `_IO_doallocbuf` | `libio/libio/genops.c` |

###### `fread` (`libio/libio/iofread.c`)

|      % | Allocated bytes | Callee            | Location                |
| -----: | --------------: | ----------------- | ----------------------- |
| 100.0% |         128 KiB | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

###### `setvbuf` (`libio/libio/iosetvbuf.c`)

|      % | Allocated bytes | Callee                | Location                    |
| -----: | --------------: | --------------------- | --------------------------- |
| 100.0% |         128 KiB | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

###### `FIO_openSrcFile` (`./programs/fileio.c`)

|      % | Allocated bytes | Callee             | Location                |
| -----: | --------------: | ------------------ | ----------------------- |
| 100.0% |        14.8 KiB | `__fopen_internal` | `libio/libio/iofopen.c` |

###### `POOL_create` (`./lib/common/pool.c`)

|     % | Allocated bytes | Callee                 | Location                     |
| ----: | --------------: | ---------------------- | ---------------------------- |
| 59.5% |           800 B | `POOL_create_advanced` | `./lib/common/allocations.h` |
| 40.5% |           544 B | `POOL_create_advanced` | `./lib/common/pool.c`        |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|     % | Allocated bytes | Callee                          | Location              |
| ----: | --------------: | ------------------------------- | --------------------- |
| 93.7% |           800 B | `FIO_createFilename_fromOutDir` | `./programs/fileio.c` |

###### `_dl_allocate_tls` (`elf/elf/dl-tls.c`)

|      % | Allocated bytes | Callee         | Location                |
| -----: | --------------: | -------------- | ----------------------- |
| 100.0% |           544 B | `allocate_dtv` | `include/rtld-malloc.h` |

###### `pthread_create@@GLIBC_2.34` (`nptl/nptl/allocatestack.c`)

|      % | Allocated bytes | Callee             | Location           |
| -----: | --------------: | ------------------ | ------------------ |
| 100.0% |           544 B | `_dl_allocate_tls` | `elf/elf/dl-tls.c` |

## Allocated blocks

### Hottest functions

#### Self allocated blocks

Functions with the most allocated blocks recorded within the function body, excluding callees.

|     % | Allocated blocks | Function                        | Location                      |
| ----: | ---------------: | ------------------------------- | ----------------------------- |
| 29.0% |               64 | `_IO_file_doallocate`           | `libio/libio/filedoalloc.c`   |
| 18.1% |               40 | `AIO_IOPool_init`               | `./programs/fileio_asyncio.c` |
| 14.5% |               32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
| 14.5% |               32 | `__fopen_internal`              | `libio/libio/iofopen.c`       |
| 14.5% |               32 | `fdopen@@GLIBC_2.17`            | `libio/libio/iofdopen.c`      |
|  2.7% |                6 | `POOL_create_advanced`          | `./lib/common/allocations.h`  |
|  1.8% |                4 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`           |
|  0.9% |                2 | `AIO_ReadPool_create`           | `./programs/fileio_asyncio.c` |
|  0.9% |                2 | `allocate_dtv`                  | `include/rtld-malloc.h`       |
|  0.5% |                1 | `AIO_WritePool_create`          | `./programs/fileio_asyncio.c` |
|  0.5% |                1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
|  0.5% |                1 | `FIO_createContext`             | `./programs/fileio.c`         |
|  0.5% |                1 | `FIO_createPreferences`         | `./programs/fileio.c`         |
|  0.5% |                1 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
|  0.5% |                1 | `ZSTD_createCCtx`               | `./lib/common/allocations.h`  |
|  0.5% |                1 | `ZSTD_resetCCtx_internal`       | `./lib/common/allocations.h`  |

##### Categories

Categories accounting for at least 1.0% of self allocated blocks.

###### Native

|     % | Allocated blocks | Function              | Location                    |
| ----: | ---------------: | --------------------- | --------------------------- |
| 29.0% |               64 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |
| 14.5% |               32 | `__fopen_internal`    | `libio/libio/iofopen.c`     |
| 14.5% |               32 | `fdopen@@GLIBC_2.17`  | `libio/libio/iofdopen.c`    |
|  0.9% |                2 | `allocate_dtv`        | `include/rtld-malloc.h`     |

###### Ours

|     % | Allocated blocks | Function                        | Location                      |
| ----: | ---------------: | ------------------------------- | ----------------------------- |
| 18.1% |               40 | `AIO_IOPool_init`               | `./programs/fileio_asyncio.c` |
| 14.5% |               32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
|  2.7% |                6 | `POOL_create_advanced`          | `./lib/common/allocations.h`  |
|  1.8% |                4 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`           |
|  0.9% |                2 | `AIO_ReadPool_create`           | `./programs/fileio_asyncio.c` |
|  0.5% |                1 | `AIO_WritePool_create`          | `./programs/fileio_asyncio.c` |
|  0.5% |                1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
|  0.5% |                1 | `FIO_createContext`             | `./programs/fileio.c`         |
|  0.5% |                1 | `FIO_createPreferences`         | `./programs/fileio.c`         |
|  0.5% |                1 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
|  0.5% |                1 | `ZSTD_createCCtx`               | `./lib/common/allocations.h`  |
|  0.5% |                1 | `ZSTD_resetCCtx_internal`       | `./lib/common/allocations.h`  |

##### Lines

Lines with the largest contribution to each function's self allocated blocks.

###### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|      % | Allocated blocks | Location                        |
| -----: | ---------------: | ------------------------------- |
| 100.0% |               64 | `libio/libio/filedoalloc.c:101` |

###### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|     % | Allocated blocks | Location                          |
| ----: | ---------------: | --------------------------------- |
| 50.0% |               20 | `./programs/fileio_asyncio.c:147` |
| 50.0% |               20 | `./programs/fileio_asyncio.c:148` |

###### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|      % | Allocated blocks | Location                  |
| -----: | ---------------: | ------------------------- |
| 100.0% |               32 | `./programs/fileio.c:934` |

###### `__fopen_internal` (`libio/libio/iofopen.c`)

|      % | Allocated blocks | Location                   |
| -----: | ---------------: | -------------------------- |
| 100.0% |               32 | `libio/libio/iofopen.c:65` |

###### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|      % | Allocated blocks | Location                     |
| -----: | ---------------: | ---------------------------- |
| 100.0% |               32 | `libio/libio/iofdopen.c:122` |

###### `POOL_create_advanced` (`./lib/common/allocations.h`)

|      % | Allocated blocks | Location                        |
| -----: | ---------------: | ------------------------------- |
| 100.0% |                6 | `./lib/common/allocations.h:42` |

###### `UTIL_allocateFileNamesTable` (`./programs/util.c`)

|     % | Allocated blocks | Location                |
| ----: | ---------------: | ----------------------- |
| 50.0% |                2 | `./programs/util.c:715` |
| 50.0% |                2 | `./programs/util.c:740` |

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
| 100.0% |                1 | `./programs/fileio.c:2183` |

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
| 100.0% |              221 | `main`                          | `./programs/zstdcli.c`        |
|  97.3% |              215 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
|  58.4% |              129 | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`         |
|  29.0% |               64 | `FIO_openDstFile`               | `./programs/fileio.c`         |
|  29.0% |               64 | `_IO_file_doallocate`           | `libio/libio/filedoalloc.c`   |
|  23.5% |               52 | `FIO_createCResources`          | `./programs/fileio.c`         |
|  21.7% |               48 | `AIO_IOPool_init`               | `./programs/fileio_asyncio.c` |
|  14.9% |               33 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
|  14.5% |               32 | `AIO_ReadPool_executeReadJob`   | `./programs/fileio_asyncio.c` |
|  14.5% |               32 | `AIO_ReadPool_setFile`          | `./programs/fileio_asyncio.c` |
|  14.5% |               32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
|  14.5% |               32 | `FIO_openSrcFile`               | `./programs/fileio.c`         |
|  14.5% |               32 | `_IO_doallocbuf`                | `libio/libio/genops.c`        |
|  14.5% |               32 | `_IO_file_xsgetn`               | `libio/libio/fileops.c`       |
|  14.5% |               32 | `__fopen_internal`              | `libio/libio/iofopen.c`       |
|  14.5% |               32 | `fdopen@@GLIBC_2.17`            | `libio/libio/iofdopen.c`      |
|  14.5% |               32 | `fread`                         | `libio/libio/iofread.c`       |
|  14.5% |               32 | `setvbuf`                       | `libio/libio/iosetvbuf.c`     |
|  11.8% |               26 | `AIO_ReadPool_create`           | `./programs/fileio_asyncio.c` |
|  11.3% |               25 | `AIO_WritePool_create`          | `./programs/fileio_asyncio.c` |

##### Categories

Categories accounting for at least 1.0% of self allocated blocks.

###### Native

|     % | Allocated blocks | Function                     | Location                    |
| ----: | ---------------: | ---------------------------- | --------------------------- |
| 29.0% |               64 | `_IO_file_doallocate`        | `libio/libio/filedoalloc.c` |
| 14.5% |               32 | `_IO_doallocbuf`             | `libio/libio/genops.c`      |
| 14.5% |               32 | `_IO_file_xsgetn`            | `libio/libio/fileops.c`     |
| 14.5% |               32 | `__fopen_internal`           | `libio/libio/iofopen.c`     |
| 14.5% |               32 | `fdopen@@GLIBC_2.17`         | `libio/libio/iofdopen.c`    |
| 14.5% |               32 | `fread`                      | `libio/libio/iofread.c`     |
| 14.5% |               32 | `setvbuf`                    | `libio/libio/iosetvbuf.c`   |
|  0.9% |                2 | `_dl_allocate_tls`           | `elf/elf/dl-tls.c`          |
|  0.9% |                2 | `allocate_dtv`               | `include/rtld-malloc.h`     |
|  0.9% |                2 | `pthread_create@@GLIBC_2.34` | `nptl/nptl/allocatestack.c` |

###### Ours

|      % | Allocated blocks | Function                        | Location                      |
| -----: | ---------------: | ------------------------------- | ----------------------------- |
| 100.0% |              221 | `main`                          | `./programs/zstdcli.c`        |
|  97.3% |              215 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
|  58.4% |              129 | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`         |
|  29.0% |               64 | `FIO_openDstFile`               | `./programs/fileio.c`         |
|  23.5% |               52 | `FIO_createCResources`          | `./programs/fileio.c`         |
|  21.7% |               48 | `AIO_IOPool_init`               | `./programs/fileio_asyncio.c` |
|  14.9% |               33 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
|  14.5% |               32 | `AIO_ReadPool_executeReadJob`   | `./programs/fileio_asyncio.c` |
|  14.5% |               32 | `AIO_ReadPool_setFile`          | `./programs/fileio_asyncio.c` |
|  14.5% |               32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
|  14.5% |               32 | `FIO_openSrcFile`               | `./programs/fileio.c`         |
|  11.8% |               26 | `AIO_ReadPool_create`           | `./programs/fileio_asyncio.c` |
|  11.3% |               25 | `AIO_WritePool_create`          | `./programs/fileio_asyncio.c` |
|   3.6% |                8 | `POOL_create`                   | `./lib/common/pool.c`         |
|   2.7% |                6 | `POOL_create_advanced`          | `./lib/common/allocations.h`  |
|   1.8% |                4 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`           |
|   0.9% |                2 | `POOL_create_advanced`          | `./lib/common/pool.c`         |
|   0.5% |                1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
|   0.5% |                1 | `FIO_createContext`             | `./programs/fileio.c`         |
|   0.5% |                1 | `FIO_createPreferences`         | `./programs/fileio.c`         |

##### Callers

Callers with the largest contribution to each function's total allocated blocks. Inlining can make caller attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller | Location               |
| -----: | ---------------: | ------ | ---------------------- |
| 100.0% |              215 | `main` | `./programs/zstdcli.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller                          | Location              |
| -----: | ---------------: | ------------------------------- | --------------------- |
| 100.0% |              129 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `FIO_openDstFile` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller                         | Location              |
| -----: | ---------------: | ------------------------------ | --------------------- |
| 100.0% |               64 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|     % | Allocated blocks | Caller           | Location                  |
| ----: | ---------------: | ---------------- | ------------------------- |
| 50.0% |               32 | `_IO_doallocbuf` | `libio/libio/genops.c`    |
| 50.0% |               32 | `setvbuf`        | `libio/libio/iosetvbuf.c` |

###### `FIO_createCResources` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller                          | Location              |
| -----: | ---------------: | ------------------------------- | --------------------- |
| 100.0% |               52 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|     % | Allocated blocks | Caller                 | Location                      |
| ----: | ---------------: | ---------------------- | ----------------------------- |
| 50.0% |               24 | `AIO_ReadPool_create`  | `./programs/fileio_asyncio.c` |
| 50.0% |               24 | `AIO_WritePool_create` | `./programs/fileio_asyncio.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller                          | Location              |
| -----: | ---------------: | ------------------------------- | --------------------- |
| 100.0% |               33 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|      % | Allocated blocks | Caller                 | Location                      |
| -----: | ---------------: | ---------------------- | ----------------------------- |
| 100.0% |               32 | `AIO_ReadPool_setFile` | `./programs/fileio_asyncio.c` |

###### `AIO_ReadPool_setFile` (`./programs/fileio_asyncio.c`)

|      % | Allocated blocks | Caller                         | Location              |
| -----: | ---------------: | ------------------------------ | --------------------- |
| 100.0% |               32 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller                        | Location              |
| -----: | ---------------: | ----------------------------- | --------------------- |
| 100.0% |               32 | `FIO_determineCompressedName` | `./programs/fileio.c` |

###### `FIO_openSrcFile` (`./programs/fileio.c`)

|      % | Allocated blocks | Caller                         | Location              |
| -----: | ---------------: | ------------------------------ | --------------------- |
| 100.0% |               32 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `_IO_doallocbuf` (`libio/libio/genops.c`)

|      % | Allocated blocks | Caller            | Location                |
| -----: | ---------------: | ----------------- | ----------------------- |
| 100.0% |               32 | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

###### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|      % | Allocated blocks | Caller  | Location                |
| -----: | ---------------: | ------- | ----------------------- |
| 100.0% |               32 | `fread` | `libio/libio/iofread.c` |

###### `__fopen_internal` (`libio/libio/iofopen.c`)

|      % | Allocated blocks | Caller            | Location              |
| -----: | ---------------: | ----------------- | --------------------- |
| 100.0% |               32 | `FIO_openSrcFile` | `./programs/fileio.c` |

###### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|      % | Allocated blocks | Caller            | Location              |
| -----: | ---------------: | ----------------- | --------------------- |
| 100.0% |               32 | `FIO_openDstFile` | `./programs/fileio.c` |

###### `fread` (`libio/libio/iofread.c`)

|      % | Allocated blocks | Caller                        | Location                      |
| -----: | ---------------: | ----------------------------- | ----------------------------- |
| 100.0% |               32 | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

###### `setvbuf` (`libio/libio/iosetvbuf.c`)

|      % | Allocated blocks | Caller            | Location              |
| -----: | ---------------: | ----------------- | --------------------- |
| 100.0% |               32 | `FIO_openDstFile` | `./programs/fileio.c` |

###### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|      % | Allocated blocks | Caller                 | Location              |
| -----: | ---------------: | ---------------------- | --------------------- |
| 100.0% |               26 | `FIO_createCResources` | `./programs/fileio.c` |

###### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|      % | Allocated blocks | Caller                 | Location              |
| -----: | ---------------: | ---------------------- | --------------------- |
| 100.0% |               25 | `FIO_createCResources` | `./programs/fileio.c` |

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

###### `POOL_create_advanced` (`./lib/common/pool.c`)

|      % | Allocated blocks | Caller        | Location              |
| -----: | ---------------: | ------------- | --------------------- |
| 100.0% |                2 | `POOL_create` | `./lib/common/pool.c` |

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
| 97.3% |              215 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |
|  1.8% |                4 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`   |
|  0.5% |                1 | `FIO_createContext`             | `./programs/fileio.c` |
|  0.5% |                1 | `FIO_createPreferences`         | `./programs/fileio.c` |

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % | Allocated blocks | Callee                         | Location              |
| ----: | ---------------: | ------------------------------ | --------------------- |
| 60.0% |              129 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
| 24.2% |               52 | `FIO_createCResources`         | `./programs/fileio.c` |
| 15.3% |               33 | `FIO_determineCompressedName`  | `./programs/fileio.c` |
|  0.5% |                1 | `FIO_checkFilenameCollisions`  | `./programs/fileio.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|     % | Allocated blocks | Callee                 | Location                         |
| ----: | ---------------: | ---------------------- | -------------------------------- |
| 49.6% |               64 | `FIO_openDstFile`      | `./programs/fileio.c`            |
| 24.8% |               32 | `AIO_ReadPool_setFile` | `./programs/fileio_asyncio.c`    |
| 24.8% |               32 | `FIO_openSrcFile`      | `./programs/fileio.c`            |
|  0.8% |                1 | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

###### `FIO_openDstFile` (`./programs/fileio.c`)

|     % | Allocated blocks | Callee               | Location                  |
| ----: | ---------------: | -------------------- | ------------------------- |
| 50.0% |               32 | `fdopen@@GLIBC_2.17` | `libio/libio/iofdopen.c`  |
| 50.0% |               32 | `setvbuf`            | `libio/libio/iosetvbuf.c` |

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

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|     % | Allocated blocks | Callee                          | Location              |
| ----: | ---------------: | ------------------------------- | --------------------- |
| 97.0% |               32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c` |

###### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|      % | Allocated blocks | Callee  | Location                |
| -----: | ---------------: | ------- | ----------------------- |
| 100.0% |               32 | `fread` | `libio/libio/iofread.c` |

###### `AIO_ReadPool_setFile` (`./programs/fileio_asyncio.c`)

|      % | Allocated blocks | Callee                        | Location                      |
| -----: | ---------------: | ----------------------------- | ----------------------------- |
| 100.0% |               32 | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

###### `FIO_openSrcFile` (`./programs/fileio.c`)

|      % | Allocated blocks | Callee             | Location                |
| -----: | ---------------: | ------------------ | ----------------------- |
| 100.0% |               32 | `__fopen_internal` | `libio/libio/iofopen.c` |

###### `_IO_doallocbuf` (`libio/libio/genops.c`)

|      % | Allocated blocks | Callee                | Location                    |
| -----: | ---------------: | --------------------- | --------------------------- |
| 100.0% |               32 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

###### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|      % | Allocated blocks | Callee           | Location               |
| -----: | ---------------: | ---------------- | ---------------------- |
| 100.0% |               32 | `_IO_doallocbuf` | `libio/libio/genops.c` |

###### `fread` (`libio/libio/iofread.c`)

|      % | Allocated blocks | Callee            | Location                |
| -----: | ---------------: | ----------------- | ----------------------- |
| 100.0% |               32 | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

###### `setvbuf` (`libio/libio/iosetvbuf.c`)

|      % | Allocated blocks | Callee                | Location                    |
| -----: | ---------------: | --------------------- | --------------------------- |
| 100.0% |               32 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

###### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|     % | Allocated blocks | Callee            | Location                      |
| ----: | ---------------: | ----------------- | ----------------------------- |
| 92.3% |               24 | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

###### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|     % | Allocated blocks | Callee            | Location                      |
| ----: | ---------------: | ----------------- | ----------------------------- |
| 96.0% |               24 | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

###### `POOL_create` (`./lib/common/pool.c`)

|     % | Allocated blocks | Callee                 | Location                     |
| ----: | ---------------: | ---------------------- | ---------------------------- |
| 75.0% |                6 | `POOL_create_advanced` | `./lib/common/allocations.h` |
| 25.0% |                2 | `POOL_create_advanced` | `./lib/common/pool.c`        |

###### `_dl_allocate_tls` (`elf/elf/dl-tls.c`)

|      % | Allocated blocks | Callee         | Location                |
| -----: | ---------------: | -------------- | ----------------------- |
| 100.0% |                2 | `allocate_dtv` | `include/rtld-malloc.h` |

###### `pthread_create@@GLIBC_2.34` (`nptl/nptl/allocatestack.c`)

|      % | Allocated blocks | Callee             | Location           |
| -----: | ---------------: | ------------------ | ------------------ |
| 100.0% |                2 | `_dl_allocate_tls` | `elf/elf/dl-tls.c` |

###### `POOL_create_advanced` (`./lib/common/pool.c`)

|      % | Allocated blocks | Callee                       | Location                    |
| -----: | ---------------: | ---------------------------- | --------------------------- |
| 100.0% |                2 | `pthread_create@@GLIBC_2.34` | `nptl/nptl/allocatestack.c` |

## Freed bytes

### Hottest functions

#### Self freed bytes

Functions with the most freed bytes recorded within the function body, excluding callees.

|     % | Freed bytes | Function                        | Location                      |
| ----: | ----------: | ------------------------------- | ----------------------------- |
| 64.9% |    2.51 MiB | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c` |
| 21.3% |     841 KiB | `ZSTD_freeCStream`              | `./lib/common/allocations.h`  |
|  6.5% |     256 KiB | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c` |
|  6.5% |     256 KiB | `_IO_setb`                      | `libio/libio/genops.c`        |
|  0.7% |    29.5 KiB | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`        |
| <0.1% |       800 B | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
| <0.1% |       624 B | `UTIL_freeFileNamesTable`       | `./programs/util.c`           |
| <0.1% |       568 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
| <0.1% |       544 B | `_dl_deallocate_tls`            | `include/rtld-malloc.h`       |
| <0.1% |       304 B | `POOL_free.part.0`              | `./lib/common/allocations.h`  |
| <0.1% |       256 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
| <0.1% |       240 B | `main`                          | `./programs/zstdcli.c`        |

##### Categories

Categories accounting for at least 1.0% of self freed bytes.

###### Ours

|     % | Freed bytes | Function                        | Location                      |
| ----: | ----------: | ------------------------------- | ----------------------------- |
| 64.9% |    2.51 MiB | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c` |
| 21.3% |     841 KiB | `ZSTD_freeCStream`              | `./lib/common/allocations.h`  |
|  6.5% |     256 KiB | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c` |
| <0.1% |       800 B | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
| <0.1% |       624 B | `UTIL_freeFileNamesTable`       | `./programs/util.c`           |
| <0.1% |       568 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
| <0.1% |       304 B | `POOL_free.part.0`              | `./lib/common/allocations.h`  |
| <0.1% |       256 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
| <0.1% |       240 B | `main`                          | `./programs/zstdcli.c`        |

###### Native

|     % | Freed bytes | Function             | Location                |
| ----: | ----------: | -------------------- | ----------------------- |
|  6.5% |     256 KiB | `_IO_setb`           | `libio/libio/genops.c`  |
|  0.7% |    29.5 KiB | `fclose@@GLIBC_2.17` | `libio/libio/libioP.h`  |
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
| 100.0% |     256 KiB | `libio/libio/genops.c:331` |

###### `fclose@@GLIBC_2.17` (`libio/libio/libioP.h`)

|      % | Freed bytes | Location                   |
| -----: | ----------: | -------------------------- |
| 100.0% |    29.5 KiB | `libio/libio/libioP.h:862` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Freed bytes | Location                   |
| -----: | ----------: | -------------------------- |
| 100.0% |       800 B | `./programs/fileio.c:2192` |

###### `UTIL_freeFileNamesTable` (`./programs/util.c`)

|      % | Freed bytes | Location                |
| -----: | ----------: | ----------------------- |
| 100.0% |       624 B | `./programs/util.c:733` |

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % | Freed bytes | Location                   |
| ----: | ----------: | -------------------------- |
| 66.2% |       376 B | `./programs/fileio.c:1207` |
| 33.8% |       192 B | `./programs/fileio.c:1206` |

###### `_dl_deallocate_tls` (`include/rtld-malloc.h`)

|      % | Freed bytes | Location                   |
| -----: | ----------: | -------------------------- |
| 100.0% |       544 B | `include/rtld-malloc.h:50` |

###### `POOL_free.part.0` (`./lib/common/allocations.h`)

|      % | Freed bytes | Location                        |
| -----: | ----------: | ------------------------------- |
| 100.0% |       304 B | `./lib/common/allocations.h:51` |

###### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|      % | Freed bytes | Location                  |
| -----: | ----------: | ------------------------- |
| 100.0% |       256 B | `./programs/fileio.c:899` |

###### `main` (`./programs/zstdcli.c`)

|     % | Freed bytes | Location                    |
| ----: | ----------: | --------------------------- |
| 56.7% |       136 B | `./programs/zstdcli.c:1648` |
| 16.7% |        40 B | `./programs/zstdcli.c:1649` |
| 13.3% |        32 B | `./programs/zstdcli.c:1651` |
| 13.3% |        32 B | `./programs/zstdcli.c:1652` |

#### Total freed bytes

Functions with the most freed bytes recorded within the function and its callees, excluding recursive calls.

|      % | Freed bytes | Function                        | Location                              |
| -----: | ----------: | ------------------------------- | ------------------------------------- |
| 100.0% |    3.86 MiB | `main`                          | `./programs/zstdcli.c`                |
| 100.0% |    3.86 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c`                 |
|  64.9% |    2.51 MiB | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c`         |
|  38.9% |     1.5 MiB | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c`         |
|  32.5% |    1.26 MiB | `AIO_WritePool_free`            | `./programs/fileio_asyncio.c`         |
|  21.3% |     841 KiB | `ZSTD_freeCStream`              | `./lib/common/allocations.h`          |
|   7.2% |     286 KiB | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`                 |
|   6.5% |     256 KiB | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c`               |
|   6.5% |     256 KiB | `_IO_setb`                      | `libio/libio/genops.c`                |
|   6.5% |     256 KiB | `fclose@@GLIBC_2.17`            | `libio/libio/iofclose.c`              |
|   0.7% |    29.5 KiB | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`                |
|  <0.1% |       800 B | `FIO_determineCompressedName`   | `./programs/fileio.c`                 |
|  <0.1% |       624 B | `UTIL_freeFileNamesTable`       | `./programs/util.c`                   |
|  <0.1% |       544 B | `(below main)`                  | `sysdeps/nptl/libc_start_call_main.h` |
|  <0.1% |       544 B | `__libc_freeres`                | `UnknownFile???`                      |
|  <0.1% |       544 B | `__nptl_free_stacks`            | `nptl/nptl/nptl-stack.c`              |
|  <0.1% |       544 B | `__run_exit_handlers`           | `stdlib/stdlib/exit.c`                |
|  <0.1% |       544 B | `_dl_deallocate_tls`            | `include/rtld-malloc.h`               |
|  <0.1% |       544 B | `_vgnU_freeres`                 | `UnknownFile???`                      |
|  <0.1% |       544 B | `exit`                          | `stdlib/stdlib/exit.c`                |

##### Categories

Categories accounting for at least 1.0% of self freed bytes.

###### Ours

|      % | Freed bytes | Function                        | Location                              |
| -----: | ----------: | ------------------------------- | ------------------------------------- |
| 100.0% |    3.86 MiB | `main`                          | `./programs/zstdcli.c`                |
| 100.0% |    3.86 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c`                 |
|  64.9% |    2.51 MiB | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c`         |
|  38.9% |     1.5 MiB | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c`         |
|  32.5% |    1.26 MiB | `AIO_WritePool_free`            | `./programs/fileio_asyncio.c`         |
|  21.3% |     841 KiB | `ZSTD_freeCStream`              | `./lib/common/allocations.h`          |
|   7.2% |     286 KiB | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`                 |
|  <0.1% |       800 B | `FIO_determineCompressedName`   | `./programs/fileio.c`                 |
|  <0.1% |       624 B | `UTIL_freeFileNamesTable`       | `./programs/util.c`                   |
|  <0.1% |       544 B | `(below main)`                  | `sysdeps/nptl/libc_start_call_main.h` |
|  <0.1% |       544 B | `__libc_freeres`                | `UnknownFile???`                      |
|  <0.1% |       544 B | `_vgnU_freeres`                 | `UnknownFile???`                      |
|  <0.1% |       304 B | `POOL_free.part.0`              | `./lib/common/allocations.h`          |
|  <0.1% |       256 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`                 |

###### Native

|     % | Freed bytes | Function                        | Location                 |
| ----: | ----------: | ------------------------------- | ------------------------ |
|  6.5% |     256 KiB | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c`  |
|  6.5% |     256 KiB | `_IO_setb`                      | `libio/libio/genops.c`   |
|  6.5% |     256 KiB | `fclose@@GLIBC_2.17`            | `libio/libio/iofclose.c` |
|  0.7% |    29.5 KiB | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`   |
| <0.1% |       544 B | `__nptl_free_stacks`            | `nptl/nptl/nptl-stack.c` |
| <0.1% |       544 B | `__run_exit_handlers`           | `stdlib/stdlib/exit.c`   |
| <0.1% |       544 B | `_dl_deallocate_tls`            | `include/rtld-malloc.h`  |
| <0.1% |       544 B | `exit`                          | `stdlib/stdlib/exit.c`   |

##### Callers

Callers with the largest contribution to each function's total freed bytes. Inlining can make caller attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % | Freed bytes | Caller | Location               |
| -----: | ----------: | ------ | ---------------------- |
| 100.0% |    3.86 MiB | `main` | `./programs/zstdcli.c` |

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
| 100.0% |     286 KiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `_IO_file_close_it@@GLIBC_2.17` (`libio/libio/fileops.c`)

|      % | Freed bytes | Caller               | Location                 |
| -----: | ----------: | -------------------- | ------------------------ |
| 100.0% |     256 KiB | `fclose@@GLIBC_2.17` | `libio/libio/iofclose.c` |

###### `_IO_setb` (`libio/libio/genops.c`)

|      % | Freed bytes | Caller                          | Location                |
| -----: | ----------: | ------------------------------- | ----------------------- |
| 100.0% |     256 KiB | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/iofclose.c`)

|      % | Freed bytes | Caller                         | Location              |
| -----: | ----------: | ------------------------------ | --------------------- |
| 100.0% |     256 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/libioP.h`)

|      % | Freed bytes | Caller                         | Location              |
| -----: | ----------: | ------------------------------ | --------------------- |
| 100.0% |    29.5 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Freed bytes | Caller                          | Location              |
| -----: | ----------: | ------------------------------- | --------------------- |
| 100.0% |       800 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `UTIL_freeFileNamesTable` (`./programs/util.c`)

|      % | Freed bytes | Caller | Location               |
| -----: | ----------: | ------ | ---------------------- |
| 100.0% |       624 B | `main` | `./programs/zstdcli.c` |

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

###### `POOL_free.part.0` (`./lib/common/allocations.h`)

|      % | Freed bytes | Caller               | Location                      |
| -----: | ----------: | -------------------- | ----------------------------- |
| 100.0% |       304 B | `AIO_IOPool_destroy` | `./programs/fileio_asyncio.c` |

###### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|      % | Freed bytes | Caller                          | Location              |
| -----: | ----------: | ------------------------------- | --------------------- |
| 100.0% |       256 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### Callees

Callees with the largest contribution to each function's total freed bytes. Inlining can make callee attribution imprecise.

###### `main` (`./programs/zstdcli.c`)

|      % | Freed bytes | Callee                          | Location              |
| -----: | ----------: | ------------------------------- | --------------------- |
| 100.0% |    3.86 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |
|  <0.1% |       624 B | `UTIL_freeFileNamesTable`       | `./programs/util.c`   |

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % | Freed bytes | Callee                         | Location                      |
| ----: | ----------: | ------------------------------ | ----------------------------- |
| 38.9% |     1.5 MiB | `AIO_ReadPool_free`            | `./programs/fileio_asyncio.c` |
| 32.5% |    1.26 MiB | `AIO_WritePool_free`           | `./programs/fileio_asyncio.c` |
| 21.3% |     841 KiB | `ZSTD_freeCStream`             | `./lib/common/allocations.h`  |
|  7.2% |     286 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c`         |
| <0.1% |       800 B | `FIO_determineCompressedName`  | `./programs/fileio.c`         |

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
| 89.7% |     256 KiB | `fclose@@GLIBC_2.17` | `libio/libio/iofclose.c` |
| 10.3% |    29.5 KiB | `fclose@@GLIBC_2.17` | `libio/libio/libioP.h`   |

###### `_IO_file_close_it@@GLIBC_2.17` (`libio/libio/fileops.c`)

|      % | Freed bytes | Callee     | Location               |
| -----: | ----------: | ---------- | ---------------------- |
| 100.0% |     256 KiB | `_IO_setb` | `libio/libio/genops.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/iofclose.c`)

|      % | Freed bytes | Callee                          | Location                |
| -----: | ----------: | ------------------------------- | ----------------------- |
| 100.0% |     256 KiB | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c` |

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
| 29.1% |           64 | `_IO_setb`                      | `libio/libio/genops.c`        |
| 29.1% |           64 | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`        |
| 19.1% |           42 | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c` |
| 14.5% |           32 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
|  1.8% |            4 | `POOL_free.part.0`              | `./lib/common/allocations.h`  |
|  1.8% |            4 | `main`                          | `./programs/zstdcli.c`        |
|  0.9% |            2 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
|  0.9% |            2 | `UTIL_freeFileNamesTable`       | `./programs/util.c`           |
|  0.9% |            2 | `ZSTD_freeCStream`              | `./lib/common/allocations.h`  |
|  0.9% |            2 | `_dl_deallocate_tls`            | `include/rtld-malloc.h`       |
|  0.5% |            1 | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c` |
|  0.5% |            1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |

##### Categories

Categories accounting for at least 1.0% of self freed blocks.

###### Native

|     % | Freed blocks | Function             | Location                |
| ----: | -----------: | -------------------- | ----------------------- |
| 29.1% |           64 | `_IO_setb`           | `libio/libio/genops.c`  |
| 29.1% |           64 | `fclose@@GLIBC_2.17` | `libio/libio/libioP.h`  |
|  0.9% |            2 | `_dl_deallocate_tls` | `include/rtld-malloc.h` |

###### Ours

|     % | Freed blocks | Function                        | Location                      |
| ----: | -----------: | ------------------------------- | ----------------------------- |
| 19.1% |           42 | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c` |
| 14.5% |           32 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
|  1.8% |            4 | `POOL_free.part.0`              | `./lib/common/allocations.h`  |
|  1.8% |            4 | `main`                          | `./programs/zstdcli.c`        |
|  0.9% |            2 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
|  0.9% |            2 | `UTIL_freeFileNamesTable`       | `./programs/util.c`           |
|  0.9% |            2 | `ZSTD_freeCStream`              | `./lib/common/allocations.h`  |
|  0.5% |            1 | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c` |
|  0.5% |            1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |

##### Lines

Lines with the largest contribution to each function's self freed blocks.

###### `_IO_setb` (`libio/libio/genops.c`)

|      % | Freed blocks | Location                   |
| -----: | -----------: | -------------------------- |
| 100.0% |           64 | `libio/libio/genops.c:331` |

###### `fclose@@GLIBC_2.17` (`libio/libio/libioP.h`)

|      % | Freed blocks | Location                   |
| -----: | -----------: | -------------------------- |
| 100.0% |           64 | `libio/libio/libioP.h:862` |

###### `AIO_IOPool_destroy` (`./programs/fileio_asyncio.c`)

|     % | Freed blocks | Location                          |
| ----: | -----------: | --------------------------------- |
| 47.6% |           20 | `./programs/fileio_asyncio.c:263` |
| 47.6% |           20 | `./programs/fileio_asyncio.c:264` |
|  4.8% |            2 | `./programs/fileio_asyncio.c:257` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Freed blocks | Location                   |
| -----: | -----------: | -------------------------- |
| 100.0% |           32 | `./programs/fileio.c:2192` |

###### `POOL_free.part.0` (`./lib/common/allocations.h`)

|      % | Freed blocks | Location                        |
| -----: | -----------: | ------------------------------- |
| 100.0% |            4 | `./lib/common/allocations.h:51` |

###### `main` (`./programs/zstdcli.c`)

|     % | Freed blocks | Location                    |
| ----: | -----------: | --------------------------- |
| 25.0% |            1 | `./programs/zstdcli.c:1648` |
| 25.0% |            1 | `./programs/zstdcli.c:1649` |
| 25.0% |            1 | `./programs/zstdcli.c:1651` |
| 25.0% |            1 | `./programs/zstdcli.c:1652` |

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % | Freed blocks | Location                   |
| ----: | -----------: | -------------------------- |
| 50.0% |            1 | `./programs/fileio.c:1206` |
| 50.0% |            1 | `./programs/fileio.c:1207` |

###### `UTIL_freeFileNamesTable` (`./programs/util.c`)

|      % | Freed blocks | Location                |
| -----: | -----------: | ----------------------- |
| 100.0% |            2 | `./programs/util.c:733` |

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
| 99.1% |          218 | `main`                          | `./programs/zstdcli.c`                |
| 96.4% |          212 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`                 |
| 58.2% |          128 | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`                 |
| 29.1% |           64 | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c`               |
| 29.1% |           64 | `_IO_setb`                      | `libio/libio/genops.c`                |
| 29.1% |           64 | `fclose@@GLIBC_2.17`            | `libio/libio/iofclose.c`              |
| 29.1% |           64 | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`                |
| 20.9% |           46 | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c`         |
| 14.5% |           32 | `FIO_determineCompressedName`   | `./programs/fileio.c`                 |
| 10.9% |           24 | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c`         |
| 10.5% |           23 | `AIO_WritePool_free`            | `./programs/fileio_asyncio.c`         |
|  1.8% |            4 | `POOL_free.part.0`              | `./lib/common/allocations.h`          |
|  0.9% |            2 | `(below main)`                  | `sysdeps/nptl/libc_start_call_main.h` |
|  0.9% |            2 | `UTIL_freeFileNamesTable`       | `./programs/util.c`                   |
|  0.9% |            2 | `ZSTD_freeCStream`              | `./lib/common/allocations.h`          |
|  0.9% |            2 | `__libc_freeres`                | `UnknownFile???`                      |
|  0.9% |            2 | `__nptl_free_stacks`            | `nptl/nptl/nptl-stack.c`              |
|  0.9% |            2 | `__run_exit_handlers`           | `stdlib/stdlib/exit.c`                |
|  0.9% |            2 | `_dl_deallocate_tls`            | `include/rtld-malloc.h`               |
|  0.9% |            2 | `_vgnU_freeres`                 | `UnknownFile???`                      |

##### Categories

Categories accounting for at least 1.0% of self freed blocks.

###### Native

|     % | Freed blocks | Function                        | Location                 |
| ----: | -----------: | ------------------------------- | ------------------------ |
| 29.1% |           64 | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c`  |
| 29.1% |           64 | `_IO_setb`                      | `libio/libio/genops.c`   |
| 29.1% |           64 | `fclose@@GLIBC_2.17`            | `libio/libio/iofclose.c` |
| 29.1% |           64 | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`   |
|  0.9% |            2 | `__nptl_free_stacks`            | `nptl/nptl/nptl-stack.c` |
|  0.9% |            2 | `__run_exit_handlers`           | `stdlib/stdlib/exit.c`   |
|  0.9% |            2 | `_dl_deallocate_tls`            | `include/rtld-malloc.h`  |
|  0.9% |            2 | `exit`                          | `stdlib/stdlib/exit.c`   |

###### Ours

|     % | Freed blocks | Function                        | Location                              |
| ----: | -----------: | ------------------------------- | ------------------------------------- |
| 99.1% |          218 | `main`                          | `./programs/zstdcli.c`                |
| 96.4% |          212 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`                 |
| 58.2% |          128 | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`                 |
| 20.9% |           46 | `AIO_IOPool_destroy`            | `./programs/fileio_asyncio.c`         |
| 14.5% |           32 | `FIO_determineCompressedName`   | `./programs/fileio.c`                 |
| 10.9% |           24 | `AIO_ReadPool_free`             | `./programs/fileio_asyncio.c`         |
| 10.5% |           23 | `AIO_WritePool_free`            | `./programs/fileio_asyncio.c`         |
|  1.8% |            4 | `POOL_free.part.0`              | `./lib/common/allocations.h`          |
|  0.9% |            2 | `(below main)`                  | `sysdeps/nptl/libc_start_call_main.h` |
|  0.9% |            2 | `UTIL_freeFileNamesTable`       | `./programs/util.c`                   |
|  0.9% |            2 | `ZSTD_freeCStream`              | `./lib/common/allocations.h`          |
|  0.9% |            2 | `__libc_freeres`                | `UnknownFile???`                      |
|  0.9% |            2 | `_vgnU_freeres`                 | `UnknownFile???`                      |
|  0.5% |            1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`                 |

##### Callers

Callers with the largest contribution to each function's total freed blocks. Inlining can make caller attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % | Freed blocks | Caller | Location               |
| -----: | -----------: | ------ | ---------------------- |
| 100.0% |          212 | `main` | `./programs/zstdcli.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % | Freed blocks | Caller                          | Location              |
| -----: | -----------: | ------------------------------- | --------------------- |
| 100.0% |          128 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `_IO_file_close_it@@GLIBC_2.17` (`libio/libio/fileops.c`)

|      % | Freed blocks | Caller               | Location                 |
| -----: | -----------: | -------------------- | ------------------------ |
| 100.0% |           64 | `fclose@@GLIBC_2.17` | `libio/libio/iofclose.c` |

###### `_IO_setb` (`libio/libio/genops.c`)

|      % | Freed blocks | Caller                          | Location                |
| -----: | -----------: | ------------------------------- | ----------------------- |
| 100.0% |           64 | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/iofclose.c`)

|      % | Freed blocks | Caller                         | Location              |
| -----: | -----------: | ------------------------------ | --------------------- |
| 100.0% |           64 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/libioP.h`)

|      % | Freed blocks | Caller                         | Location              |
| -----: | -----------: | ------------------------------ | --------------------- |
| 100.0% |           64 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `AIO_IOPool_destroy` (`./programs/fileio_asyncio.c`)

|     % | Freed blocks | Caller               | Location                      |
| ----: | -----------: | -------------------- | ----------------------------- |
| 50.0% |           23 | `AIO_ReadPool_free`  | `./programs/fileio_asyncio.c` |
| 50.0% |           23 | `AIO_WritePool_free` | `./programs/fileio_asyncio.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Freed blocks | Caller                          | Location              |
| -----: | -----------: | ------------------------------- | --------------------- |
| 100.0% |           32 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `AIO_ReadPool_free` (`./programs/fileio_asyncio.c`)

|      % | Freed blocks | Caller                          | Location              |
| -----: | -----------: | ------------------------------- | --------------------- |
| 100.0% |           24 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `AIO_WritePool_free` (`./programs/fileio_asyncio.c`)

|      % | Freed blocks | Caller                          | Location              |
| -----: | -----------: | ------------------------------- | --------------------- |
| 100.0% |           23 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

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
| 97.2% |          212 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |
|  0.9% |            2 | `UTIL_freeFileNamesTable`       | `./programs/util.c`   |

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % | Freed blocks | Callee                         | Location                      |
| ----: | -----------: | ------------------------------ | ----------------------------- |
| 60.4% |          128 | `FIO_compressFilename_srcFile` | `./programs/fileio.c`         |
| 15.1% |           32 | `FIO_determineCompressedName`  | `./programs/fileio.c`         |
| 11.3% |           24 | `AIO_ReadPool_free`            | `./programs/fileio_asyncio.c` |
| 10.8% |           23 | `AIO_WritePool_free`           | `./programs/fileio_asyncio.c` |
|  0.9% |            2 | `ZSTD_freeCStream`             | `./lib/common/allocations.h`  |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|     % | Freed blocks | Callee               | Location                 |
| ----: | -----------: | -------------------- | ------------------------ |
| 50.0% |           64 | `fclose@@GLIBC_2.17` | `libio/libio/iofclose.c` |
| 50.0% |           64 | `fclose@@GLIBC_2.17` | `libio/libio/libioP.h`   |

###### `_IO_file_close_it@@GLIBC_2.17` (`libio/libio/fileops.c`)

|      % | Freed blocks | Callee     | Location               |
| -----: | -----------: | ---------- | ---------------------- |
| 100.0% |           64 | `_IO_setb` | `libio/libio/genops.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/iofclose.c`)

|      % | Freed blocks | Callee                          | Location                |
| -----: | -----------: | ------------------------------- | ----------------------- |
| 100.0% |           64 | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c` |

###### `AIO_IOPool_destroy` (`./programs/fileio_asyncio.c`)

|    % | Freed blocks | Callee             | Location                     |
| ---: | -----------: | ------------------ | ---------------------------- |
| 8.7% |            4 | `POOL_free.part.0` | `./lib/common/allocations.h` |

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
