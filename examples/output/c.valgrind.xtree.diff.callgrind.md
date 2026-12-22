# Currently allocated bytes, currently allocated blocks, allocated bytes, allocated blocks, freed bytes, and freed blocks profile diff

Retained 54 B, recorded 1 currently allocated block, allocated 3.72 MiB → 3.86 MiB (+143.546 KiB, +3.8%), recorded 141 → 221 allocated blocks (+80 allocated blocks, +56.7%), freed 3.72 MiB → 3.86 MiB (+143.546 KiB, +3.8%), and recorded 140 → 220 freed blocks (+80 freed blocks, +57.1%).

| Category | Change | Delta |      % | Currently allocated bytes | Currently allocated blocks |   Allocated bytes | Allocated blocks |       Freed bytes | Freed blocks |
| -------- | -----: | ----: | -----: | ------------------------: | -------------------------: | ----------------: | ---------------: | ----------------: | -----------: |
| Ours     |   0.0% |   0 B | 100.0% |                      54 B |                          1 |          3.58 MiB |          75 → 91 |          3.58 MiB |      74 → 90 |
| Native   |      — |   0 B |   0.0% |                       0 B |                          0 | 143 KiB → 286 KiB |         66 → 130 | 143 KiB → 286 KiB |     66 → 130 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

## Currently allocated bytes

### Hottest functions

#### Self currently allocated bytes

No function differed in currently allocated bytes recorded within the function body, excluding callees.

#### Total currently allocated bytes

No function differed in currently allocated bytes recorded within the function and its callees, excluding recursive calls.

## Currently allocated blocks

### Hottest functions

#### Self currently allocated blocks

No function differed in currently allocated blocks recorded within the function body, excluding callees.

#### Total currently allocated blocks

No function differed in currently allocated blocks recorded within the function and its callees, excluding recursive calls.

## Allocated bytes

### Hottest functions

#### Self allocated bytes

##### Regressions

Functions with the largest increase in allocated bytes recorded within the function body, excluding callees. Categories account for at least 1.0% of self allocated bytes on the base or the current side.

|  Change |      Delta |           % |     Allocated bytes | Function                        | Location                     |
| ------: | ---------: | ----------: | ------------------: | ------------------------------- | ---------------------------- |
| +100.0% |   +128 KiB | 3.4% → 6.5% |   128 KiB → 256 KiB | `_IO_file_doallocate`           | `libio/libio/filedoalloc.c`  |
| +100.0% | +7.375 KiB | 0.2% → 0.4% | 7.38 KiB → 14.8 KiB | `__fopen_internal`              | `libio/libio/iofopen.c`      |
| +100.0% | +7.375 KiB | 0.2% → 0.4% | 7.38 KiB → 14.8 KiB | `fdopen@@GLIBC_2.17`            | `libio/libio/iofdopen.c`     |
| +100.0% |     +400 B |       <0.1% |       400 B → 800 B | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`        |
|  +59.3% |     +256 B |       <0.1% |       432 B → 688 B | `UTIL_allocateFileNamesTable`   | `./programs/util.c`          |
| +100.0% |     +128 B |       <0.1% |       128 B → 256 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`        |
|   +0.6% |      +32 B |        0.1% | 5.13 KiB → 5.16 KiB | `ZSTD_createCCtx`               | `./lib/common/allocations.h` |

###### Ours

|  Change |  Delta |     % |     Allocated bytes | Function                        | Location                     |
| ------: | -----: | ----: | ------------------: | ------------------------------- | ---------------------------- |
| +100.0% | +400 B | <0.1% |       400 B → 800 B | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`        |
|  +59.3% | +256 B | <0.1% |       432 B → 688 B | `UTIL_allocateFileNamesTable`   | `./programs/util.c`          |
| +100.0% | +128 B | <0.1% |       128 B → 256 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`        |
|   +0.6% |  +32 B |  0.1% | 5.13 KiB → 5.16 KiB | `ZSTD_createCCtx`               | `./lib/common/allocations.h` |

###### Native

|  Change |      Delta |           % |     Allocated bytes | Function              | Location                    |
| ------: | ---------: | ----------: | ------------------: | --------------------- | --------------------------- |
| +100.0% |   +128 KiB | 3.4% → 6.5% |   128 KiB → 256 KiB | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |
| +100.0% | +7.375 KiB | 0.2% → 0.4% | 7.38 KiB → 14.8 KiB | `__fopen_internal`    | `libio/libio/iofopen.c`     |
| +100.0% | +7.375 KiB | 0.2% → 0.4% | 7.38 KiB → 14.8 KiB | `fdopen@@GLIBC_2.17`  | `libio/libio/iofdopen.c`    |

##### Lines

Lines with the largest change in contribution to each function's self allocated bytes.

###### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|  Change |    Delta |      % |   Allocated bytes | Location                        |
| ------: | -------: | -----: | ----------------: | ------------------------------- |
| +100.0% | +128 KiB | 100.0% | 128 KiB → 256 KiB | `libio/libio/filedoalloc.c:101` |

###### `__fopen_internal` (`libio/libio/iofopen.c`)

|  Change |      Delta |      % |     Allocated bytes | Location                   |
| ------: | ---------: | -----: | ------------------: | -------------------------- |
| +100.0% | +7.375 KiB | 100.0% | 7.38 KiB → 14.8 KiB | `libio/libio/iofopen.c:65` |

###### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|  Change |      Delta |      % |     Allocated bytes | Location                     |
| ------: | ---------: | -----: | ------------------: | ---------------------------- |
| +100.0% | +7.375 KiB | 100.0% | 7.38 KiB → 14.8 KiB | `libio/libio/iofdopen.c:122` |

###### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|  Change |  Delta |      % | Allocated bytes | Location                  |
| ------: | -----: | -----: | --------------: | ------------------------- |
| +100.0% | +400 B | 100.0% |   400 B → 800 B | `./programs/fileio.c:934` |

###### `UTIL_allocateFileNamesTable` (`./programs/util.c`)

| Change |  Delta |             % | Allocated bytes | Location                      |
| -----: | -----: | ------------: | --------------: | ----------------------------- |
| +69.6% | +256 B | 85.2% → 90.7% |   368 B → 624 B | `./programs/util.c:745 → 740` |

###### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|  Change |  Delta |      % | Allocated bytes | Location                  |
| ------: | -----: | -----: | --------------: | ------------------------- |
| +100.0% | +128 B | 100.0% |   128 B → 256 B | `./programs/fileio.c:875` |

###### `ZSTD_createCCtx` (`./lib/common/allocations.h`)

| Change | Delta |      % |     Allocated bytes | Location                        |
| -----: | ----: | -----: | ------------------: | ------------------------------- |
|  +0.6% | +32 B | 100.0% | 5.13 KiB → 5.16 KiB | `./lib/common/allocations.h:30` |

#### Total allocated bytes

##### Regressions

Functions with the largest increase in allocated bytes recorded within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self allocated bytes on the base or the current side.

|  Change |        Delta |             % |     Allocated bytes | Function                        | Location                      |
| ------: | -----------: | ------------: | ------------------: | ------------------------------- | ----------------------------- |
|   +3.8% | +143.546 KiB |        100.0% | 3.72 MiB → 3.86 MiB | `main`                          | `./programs/zstdcli.c`        |
|   +3.8% | +143.296 KiB |        100.0% | 3.72 MiB → 3.86 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
|  +14.6% |  +142.75 KiB | 25.7% → 28.4% |   979 KiB → 1.1 MiB | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`         |
| +100.0% |     +128 KiB |   3.4% → 6.5% |   128 KiB → 256 KiB | `_IO_file_doallocate`           | `libio/libio/filedoalloc.c`   |
| +100.0% |  +71.375 KiB |   1.9% → 3.6% |  71.4 KiB → 143 KiB | `FIO_openDstFile`               | `./programs/fileio.c`         |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB | `AIO_ReadPool_executeReadJob`   | `./programs/fileio_asyncio.c` |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB | `AIO_ReadPool_setFile`          | `./programs/fileio_asyncio.c` |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB | `_IO_doallocbuf`                | `libio/libio/genops.c`        |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB | `_IO_file_xsgetn`               | `libio/libio/fileops.c`       |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB | `fread`                         | `libio/libio/iofread.c`       |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB | `setvbuf`                       | `libio/libio/iosetvbuf.c`     |
| +100.0% |   +7.375 KiB |   0.2% → 0.4% | 7.38 KiB → 14.8 KiB | `FIO_openSrcFile`               | `./programs/fileio.c`         |
| +100.0% |   +7.375 KiB |   0.2% → 0.4% | 7.38 KiB → 14.8 KiB | `__fopen_internal`              | `libio/libio/iofopen.c`       |
| +100.0% |   +7.375 KiB |   0.2% → 0.4% | 7.38 KiB → 14.8 KiB | `fdopen@@GLIBC_2.17`            | `libio/libio/iofdopen.c`      |
| +100.0% |       +400 B |         <0.1% |       400 B → 800 B | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
|  +88.1% |       +400 B |         <0.1% |       454 B → 854 B | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
|  +59.3% |       +256 B |         <0.1% |       432 B → 688 B | `UTIL_allocateFileNamesTable`   | `./programs/util.c`           |
| +100.0% |       +128 B |         <0.1% |       128 B → 256 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
|     ~0% |        +32 B | 74.3% → 71.6% |            2.76 MiB | `FIO_createCResources`          | `./programs/fileio.c`         |
|   +0.6% |        +32 B |          0.1% | 5.13 KiB → 5.16 KiB | `ZSTD_createCCtx`               | `./lib/common/allocations.h`  |

###### Ours

|  Change |        Delta |             % |     Allocated bytes | Function                        | Location                      |
| ------: | -----------: | ------------: | ------------------: | ------------------------------- | ----------------------------- |
|   +3.8% | +143.546 KiB |        100.0% | 3.72 MiB → 3.86 MiB | `main`                          | `./programs/zstdcli.c`        |
|   +3.8% | +143.296 KiB |        100.0% | 3.72 MiB → 3.86 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
|  +14.6% |  +142.75 KiB | 25.7% → 28.4% |   979 KiB → 1.1 MiB | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`         |
| +100.0% |  +71.375 KiB |   1.9% → 3.6% |  71.4 KiB → 143 KiB | `FIO_openDstFile`               | `./programs/fileio.c`         |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB | `AIO_ReadPool_executeReadJob`   | `./programs/fileio_asyncio.c` |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB | `AIO_ReadPool_setFile`          | `./programs/fileio_asyncio.c` |
| +100.0% |   +7.375 KiB |   0.2% → 0.4% | 7.38 KiB → 14.8 KiB | `FIO_openSrcFile`               | `./programs/fileio.c`         |
| +100.0% |       +400 B |         <0.1% |       400 B → 800 B | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
|  +88.1% |       +400 B |         <0.1% |       454 B → 854 B | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
|  +59.3% |       +256 B |         <0.1% |       432 B → 688 B | `UTIL_allocateFileNamesTable`   | `./programs/util.c`           |
| +100.0% |       +128 B |         <0.1% |       128 B → 256 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
|     ~0% |        +32 B | 74.3% → 71.6% |            2.76 MiB | `FIO_createCResources`          | `./programs/fileio.c`         |
|   +0.6% |        +32 B |          0.1% | 5.13 KiB → 5.16 KiB | `ZSTD_createCCtx`               | `./lib/common/allocations.h`  |

###### Native

|  Change |      Delta |           % |     Allocated bytes | Function              | Location                    |
| ------: | ---------: | ----------: | ------------------: | --------------------- | --------------------------- |
| +100.0% |   +128 KiB | 3.4% → 6.5% |   128 KiB → 256 KiB | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |
| +100.0% |    +64 KiB | 1.7% → 3.2% |    64 KiB → 128 KiB | `_IO_doallocbuf`      | `libio/libio/genops.c`      |
| +100.0% |    +64 KiB | 1.7% → 3.2% |    64 KiB → 128 KiB | `_IO_file_xsgetn`     | `libio/libio/fileops.c`     |
| +100.0% |    +64 KiB | 1.7% → 3.2% |    64 KiB → 128 KiB | `fread`               | `libio/libio/iofread.c`     |
| +100.0% |    +64 KiB | 1.7% → 3.2% |    64 KiB → 128 KiB | `setvbuf`             | `libio/libio/iosetvbuf.c`   |
| +100.0% | +7.375 KiB | 0.2% → 0.4% | 7.38 KiB → 14.8 KiB | `__fopen_internal`    | `libio/libio/iofopen.c`     |
| +100.0% | +7.375 KiB | 0.2% → 0.4% | 7.38 KiB → 14.8 KiB | `fdopen@@GLIBC_2.17`  | `libio/libio/iofdopen.c`    |

##### Callers

Callers with the largest change in contribution to each function's total allocated bytes. Inlining can make caller attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

| Change |        Delta |      % |     Allocated bytes | Caller | Location               |
| -----: | -----------: | -----: | ------------------: | ------ | ---------------------- |
|  +3.8% | +143.296 KiB | 100.0% | 3.72 MiB → 3.86 MiB | `main` | `./programs/zstdcli.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

| Change |       Delta |      % |   Allocated bytes | Caller                          | Location              |
| -----: | ----------: | -----: | ----------------: | ------------------------------- | --------------------- |
| +14.6% | +142.75 KiB | 100.0% | 979 KiB → 1.1 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|  Change |   Delta |     % |  Allocated bytes | Caller           | Location                  |
| ------: | ------: | ----: | ---------------: | ---------------- | ------------------------- |
| +100.0% | +64 KiB | 50.0% | 64 KiB → 128 KiB | `_IO_doallocbuf` | `libio/libio/genops.c`    |
| +100.0% | +64 KiB | 50.0% | 64 KiB → 128 KiB | `setvbuf`        | `libio/libio/iosetvbuf.c` |

###### `FIO_openDstFile` (`./programs/fileio.c`)

|  Change |       Delta |      % |    Allocated bytes | Caller                         | Location              |
| ------: | ----------: | -----: | -----------------: | ------------------------------ | --------------------- |
| +100.0% | +71.375 KiB | 100.0% | 71.4 KiB → 143 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|  Change |   Delta |      % |  Allocated bytes | Caller                 | Location                      |
| ------: | ------: | -----: | ---------------: | ---------------------- | ----------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | `AIO_ReadPool_setFile` | `./programs/fileio_asyncio.c` |

###### `AIO_ReadPool_setFile` (`./programs/fileio_asyncio.c`)

|  Change |   Delta |      % |  Allocated bytes | Caller                         | Location              |
| ------: | ------: | -----: | ---------------: | ------------------------------ | --------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `_IO_doallocbuf` (`libio/libio/genops.c`)

|  Change |   Delta |      % |  Allocated bytes | Caller            | Location                |
| ------: | ------: | -----: | ---------------: | ----------------- | ----------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

###### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|  Change |   Delta |      % |  Allocated bytes | Caller  | Location                |
| ------: | ------: | -----: | ---------------: | ------- | ----------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | `fread` | `libio/libio/iofread.c` |

###### `fread` (`libio/libio/iofread.c`)

|  Change |   Delta |      % |  Allocated bytes | Caller                        | Location                      |
| ------: | ------: | -----: | ---------------: | ----------------------------- | ----------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

###### `setvbuf` (`libio/libio/iosetvbuf.c`)

|  Change |   Delta |      % |  Allocated bytes | Caller            | Location              |
| ------: | ------: | -----: | ---------------: | ----------------- | --------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | `FIO_openDstFile` | `./programs/fileio.c` |

###### `FIO_openSrcFile` (`./programs/fileio.c`)

|  Change |      Delta |      % |     Allocated bytes | Caller                         | Location              |
| ------: | ---------: | -----: | ------------------: | ------------------------------ | --------------------- |
| +100.0% | +7.375 KiB | 100.0% | 7.38 KiB → 14.8 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `__fopen_internal` (`libio/libio/iofopen.c`)

|  Change |      Delta |      % |     Allocated bytes | Caller            | Location              |
| ------: | ---------: | -----: | ------------------: | ----------------- | --------------------- |
| +100.0% | +7.375 KiB | 100.0% | 7.38 KiB → 14.8 KiB | `FIO_openSrcFile` | `./programs/fileio.c` |

###### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|  Change |      Delta |      % |     Allocated bytes | Caller            | Location              |
| ------: | ---------: | -----: | ------------------: | ----------------- | --------------------- |
| +100.0% | +7.375 KiB | 100.0% | 7.38 KiB → 14.8 KiB | `FIO_openDstFile` | `./programs/fileio.c` |

###### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|  Change |  Delta |      % | Allocated bytes | Caller                        | Location              |
| ------: | -----: | -----: | --------------: | ----------------------------- | --------------------- |
| +100.0% | +400 B | 100.0% |   400 B → 800 B | `FIO_determineCompressedName` | `./programs/fileio.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

| Change |  Delta |      % | Allocated bytes | Caller                          | Location              |
| -----: | -----: | -----: | --------------: | ------------------------------- | --------------------- |
| +88.1% | +400 B | 100.0% |   454 B → 854 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `UTIL_allocateFileNamesTable` (`./programs/util.c`)

| Change |  Delta |      % | Allocated bytes | Caller | Location               |
| -----: | -----: | -----: | --------------: | ------ | ---------------------- |
| +59.3% | +256 B | 100.0% |   432 B → 688 B | `main` | `./programs/zstdcli.c` |

###### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|  Change |  Delta |      % | Allocated bytes | Caller                          | Location              |
| ------: | -----: | -----: | --------------: | ------------------------------- | --------------------- |
| +100.0% | +128 B | 100.0% |   128 B → 256 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `FIO_createCResources` (`./programs/fileio.c`)

| Change | Delta |      % | Allocated bytes | Caller                          | Location              |
| -----: | ----: | -----: | --------------: | ------------------------------- | --------------------- |
|    ~0% | +32 B | 100.0% |        2.76 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `ZSTD_createCCtx` (`./lib/common/allocations.h`)

| Change | Delta |      % |     Allocated bytes | Caller                 | Location              |
| -----: | ----: | -----: | ------------------: | ---------------------- | --------------------- |
|  +0.6% | +32 B | 100.0% | 5.13 KiB → 5.16 KiB | `FIO_createCResources` | `./programs/fileio.c` |

##### Callees

Callees with the largest change in contribution to each function's total allocated bytes. Inlining can make callee attribution imprecise.

###### `main` (`./programs/zstdcli.c`)

| Change |        Delta |      % |     Allocated bytes | Callee                          | Location              |
| -----: | -----------: | -----: | ------------------: | ------------------------------- | --------------------- |
|  +3.8% | +143.296 KiB | 100.0% | 3.72 MiB → 3.86 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |
| +59.3% |       +256 B |  <0.1% |       432 B → 688 B | `UTIL_allocateFileNamesTable`   | `./programs/util.c`   |

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|  Change |       Delta |             % |   Allocated bytes | Callee                         | Location              |
| ------: | ----------: | ------------: | ----------------: | ------------------------------ | --------------------- |
|  +14.6% | +142.75 KiB | 25.7% → 28.4% | 979 KiB → 1.1 MiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
|  +88.1% |      +400 B |         <0.1% |     454 B → 854 B | `FIO_determineCompressedName`  | `./programs/fileio.c` |
| +100.0% |      +128 B |         <0.1% |     128 B → 256 B | `FIO_checkFilenameCollisions`  | `./programs/fileio.c` |
|     ~0% |       +32 B | 74.3% → 71.6% |          2.76 MiB | `FIO_createCResources`         | `./programs/fileio.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|  Change |       Delta |            % |     Allocated bytes | Callee                 | Location                      |
| ------: | ----------: | -----------: | ------------------: | ---------------------- | ----------------------------- |
| +100.0% | +71.375 KiB | 7.3% → 12.7% |  71.4 KiB → 143 KiB | `FIO_openDstFile`      | `./programs/fileio.c`         |
| +100.0% |     +64 KiB | 6.5% → 11.4% |    64 KiB → 128 KiB | `AIO_ReadPool_setFile` | `./programs/fileio_asyncio.c` |
| +100.0% |  +7.375 KiB |  0.8% → 1.3% | 7.38 KiB → 14.8 KiB | `FIO_openSrcFile`      | `./programs/fileio.c`         |

###### `FIO_openDstFile` (`./programs/fileio.c`)

|  Change |      Delta |     % |     Allocated bytes | Callee               | Location                  |
| ------: | ---------: | ----: | ------------------: | -------------------- | ------------------------- |
| +100.0% |    +64 KiB | 89.7% |    64 KiB → 128 KiB | `setvbuf`            | `libio/libio/iosetvbuf.c` |
| +100.0% | +7.375 KiB | 10.3% | 7.38 KiB → 14.8 KiB | `fdopen@@GLIBC_2.17` | `libio/libio/iofdopen.c`  |

###### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|  Change |   Delta |      % |  Allocated bytes | Callee  | Location                |
| ------: | ------: | -----: | ---------------: | ------- | ----------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | `fread` | `libio/libio/iofread.c` |

###### `AIO_ReadPool_setFile` (`./programs/fileio_asyncio.c`)

|  Change |   Delta |      % |  Allocated bytes | Callee                        | Location                      |
| ------: | ------: | -----: | ---------------: | ----------------------------- | ----------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

###### `_IO_doallocbuf` (`libio/libio/genops.c`)

|  Change |   Delta |      % |  Allocated bytes | Callee                | Location                    |
| ------: | ------: | -----: | ---------------: | --------------------- | --------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

###### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|  Change |   Delta |      % |  Allocated bytes | Callee           | Location               |
| ------: | ------: | -----: | ---------------: | ---------------- | ---------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | `_IO_doallocbuf` | `libio/libio/genops.c` |

###### `fread` (`libio/libio/iofread.c`)

|  Change |   Delta |      % |  Allocated bytes | Callee            | Location                |
| ------: | ------: | -----: | ---------------: | ----------------- | ----------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

###### `setvbuf` (`libio/libio/iosetvbuf.c`)

|  Change |   Delta |      % |  Allocated bytes | Callee                | Location                    |
| ------: | ------: | -----: | ---------------: | --------------------- | --------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

###### `FIO_openSrcFile` (`./programs/fileio.c`)

|  Change |      Delta |      % |     Allocated bytes | Callee             | Location                |
| ------: | ---------: | -----: | ------------------: | ------------------ | ----------------------- |
| +100.0% | +7.375 KiB | 100.0% | 7.38 KiB → 14.8 KiB | `__fopen_internal` | `libio/libio/iofopen.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|  Change |  Delta |             % | Allocated bytes | Callee                          | Location              |
| ------: | -----: | ------------: | --------------: | ------------------------------- | --------------------- |
| +100.0% | +400 B | 88.1% → 93.7% |   400 B → 800 B | `FIO_createFilename_fromOutDir` | `./programs/fileio.c` |

###### `FIO_createCResources` (`./programs/fileio.c`)

| Change | Delta |    % |     Allocated bytes | Callee            | Location                     |
| -----: | ----: | ---: | ------------------: | ----------------- | ---------------------------- |
|  +0.6% | +32 B | 0.2% | 5.13 KiB → 5.16 KiB | `ZSTD_createCCtx` | `./lib/common/allocations.h` |

## Allocated blocks

### Hottest functions

#### Self allocated blocks

##### Regressions

Functions with the largest increase in allocated blocks recorded within the function body, excluding callees. Categories account for at least 1.0% of self allocated blocks on the base or the current side.

|  Change | Delta |             % | Allocated blocks | Function                        | Location                    |
| ------: | ----: | ------------: | ---------------: | ------------------------------- | --------------------------- |
| +100.0% |   +32 | 22.7% → 29.0% |          32 → 64 | `_IO_file_doallocate`           | `libio/libio/filedoalloc.c` |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`       |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `__fopen_internal`              | `libio/libio/iofopen.c`     |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `fdopen@@GLIBC_2.17`            | `libio/libio/iofdopen.c`    |

###### Native

|  Change | Delta |             % | Allocated blocks | Function              | Location                    |
| ------: | ----: | ------------: | ---------------: | --------------------- | --------------------------- |
| +100.0% |   +32 | 22.7% → 29.0% |          32 → 64 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `__fopen_internal`    | `libio/libio/iofopen.c`     |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `fdopen@@GLIBC_2.17`  | `libio/libio/iofdopen.c`    |

###### Ours

|  Change | Delta |             % | Allocated blocks | Function                        | Location              |
| ------: | ----: | ------------: | ---------------: | ------------------------------- | --------------------- |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c` |

##### Lines

Lines with the largest change in contribution to each function's self allocated blocks.

###### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|  Change | Delta |      % | Allocated blocks | Location                        |
| ------: | ----: | -----: | ---------------: | ------------------------------- |
| +100.0% |   +32 | 100.0% |          32 → 64 | `libio/libio/filedoalloc.c:101` |

###### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|  Change | Delta |      % | Allocated blocks | Location                  |
| ------: | ----: | -----: | ---------------: | ------------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `./programs/fileio.c:934` |

###### `__fopen_internal` (`libio/libio/iofopen.c`)

|  Change | Delta |      % | Allocated blocks | Location                   |
| ------: | ----: | -----: | ---------------: | -------------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `libio/libio/iofopen.c:65` |

###### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|  Change | Delta |      % | Allocated blocks | Location                     |
| ------: | ----: | -----: | ---------------: | ---------------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `libio/libio/iofdopen.c:122` |

#### Total allocated blocks

##### Regressions

Functions with the largest increase in allocated blocks recorded within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self allocated blocks on the base or the current side.

|  Change | Delta |             % | Allocated blocks | Function                        | Location                      |
| ------: | ----: | ------------: | ---------------: | ------------------------------- | ----------------------------- |
|  +59.3% |   +80 | 95.7% → 97.3% |        135 → 215 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
|  +56.7% |   +80 |        100.0% |        141 → 221 | `main`                          | `./programs/zstdcli.c`        |
|  +98.5% |   +64 | 46.1% → 58.4% |         65 → 129 | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`         |
| +100.0% |   +32 | 22.7% → 29.0% |          32 → 64 | `FIO_openDstFile`               | `./programs/fileio.c`         |
| +100.0% |   +32 | 22.7% → 29.0% |          32 → 64 | `_IO_file_doallocate`           | `libio/libio/filedoalloc.c`   |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `AIO_ReadPool_executeReadJob`   | `./programs/fileio_asyncio.c` |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `AIO_ReadPool_setFile`          | `./programs/fileio_asyncio.c` |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
|  +94.1% |   +16 | 12.1% → 14.9% |          17 → 33 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `FIO_openSrcFile`               | `./programs/fileio.c`         |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `_IO_doallocbuf`                | `libio/libio/genops.c`        |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `_IO_file_xsgetn`               | `libio/libio/fileops.c`       |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `__fopen_internal`              | `libio/libio/iofopen.c`       |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `fdopen@@GLIBC_2.17`            | `libio/libio/iofdopen.c`      |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `fread`                         | `libio/libio/iofread.c`       |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `setvbuf`                       | `libio/libio/iosetvbuf.c`     |

###### Native

|  Change | Delta |             % | Allocated blocks | Function              | Location                    |
| ------: | ----: | ------------: | ---------------: | --------------------- | --------------------------- |
| +100.0% |   +32 | 22.7% → 29.0% |          32 → 64 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `_IO_doallocbuf`      | `libio/libio/genops.c`      |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `_IO_file_xsgetn`     | `libio/libio/fileops.c`     |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `__fopen_internal`    | `libio/libio/iofopen.c`     |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `fdopen@@GLIBC_2.17`  | `libio/libio/iofdopen.c`    |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `fread`               | `libio/libio/iofread.c`     |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `setvbuf`             | `libio/libio/iosetvbuf.c`   |

###### Ours

|  Change | Delta |             % | Allocated blocks | Function                        | Location                      |
| ------: | ----: | ------------: | ---------------: | ------------------------------- | ----------------------------- |
|  +59.3% |   +80 | 95.7% → 97.3% |        135 → 215 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
|  +56.7% |   +80 |        100.0% |        141 → 221 | `main`                          | `./programs/zstdcli.c`        |
|  +98.5% |   +64 | 46.1% → 58.4% |         65 → 129 | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`         |
| +100.0% |   +32 | 22.7% → 29.0% |          32 → 64 | `FIO_openDstFile`               | `./programs/fileio.c`         |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `AIO_ReadPool_executeReadJob`   | `./programs/fileio_asyncio.c` |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `AIO_ReadPool_setFile`          | `./programs/fileio_asyncio.c` |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
|  +94.1% |   +16 | 12.1% → 14.9% |          17 → 33 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
| +100.0% |   +16 | 11.3% → 14.5% |          16 → 32 | `FIO_openSrcFile`               | `./programs/fileio.c`         |

##### Callers

Callers with the largest change in contribution to each function's total allocated blocks. Inlining can make caller attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

| Change | Delta |      % | Allocated blocks | Caller | Location               |
| -----: | ----: | -----: | ---------------: | ------ | ---------------------- |
| +59.3% |   +80 | 100.0% |        135 → 215 | `main` | `./programs/zstdcli.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

| Change | Delta |      % | Allocated blocks | Caller                          | Location              |
| -----: | ----: | -----: | ---------------: | ------------------------------- | --------------------- |
| +98.5% |   +64 | 100.0% |         65 → 129 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `FIO_openDstFile` (`./programs/fileio.c`)

|  Change | Delta |      % | Allocated blocks | Caller                         | Location              |
| ------: | ----: | -----: | ---------------: | ------------------------------ | --------------------- |
| +100.0% |   +32 | 100.0% |          32 → 64 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|  Change | Delta |     % | Allocated blocks | Caller           | Location                  |
| ------: | ----: | ----: | ---------------: | ---------------- | ------------------------- |
| +100.0% |   +16 | 50.0% |          16 → 32 | `_IO_doallocbuf` | `libio/libio/genops.c`    |
| +100.0% |   +16 | 50.0% |          16 → 32 | `setvbuf`        | `libio/libio/iosetvbuf.c` |

###### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|  Change | Delta |      % | Allocated blocks | Caller                 | Location                      |
| ------: | ----: | -----: | ---------------: | ---------------------- | ----------------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `AIO_ReadPool_setFile` | `./programs/fileio_asyncio.c` |

###### `AIO_ReadPool_setFile` (`./programs/fileio_asyncio.c`)

|  Change | Delta |      % | Allocated blocks | Caller                         | Location              |
| ------: | ----: | -----: | ---------------: | ------------------------------ | --------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|  Change | Delta |      % | Allocated blocks | Caller                        | Location              |
| ------: | ----: | -----: | ---------------: | ----------------------------- | --------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `FIO_determineCompressedName` | `./programs/fileio.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

| Change | Delta |      % | Allocated blocks | Caller                          | Location              |
| -----: | ----: | -----: | ---------------: | ------------------------------- | --------------------- |
| +94.1% |   +16 | 100.0% |          17 → 33 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `FIO_openSrcFile` (`./programs/fileio.c`)

|  Change | Delta |      % | Allocated blocks | Caller                         | Location              |
| ------: | ----: | -----: | ---------------: | ------------------------------ | --------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `_IO_doallocbuf` (`libio/libio/genops.c`)

|  Change | Delta |      % | Allocated blocks | Caller            | Location                |
| ------: | ----: | -----: | ---------------: | ----------------- | ----------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

###### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|  Change | Delta |      % | Allocated blocks | Caller  | Location                |
| ------: | ----: | -----: | ---------------: | ------- | ----------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `fread` | `libio/libio/iofread.c` |

###### `__fopen_internal` (`libio/libio/iofopen.c`)

|  Change | Delta |      % | Allocated blocks | Caller            | Location              |
| ------: | ----: | -----: | ---------------: | ----------------- | --------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `FIO_openSrcFile` | `./programs/fileio.c` |

###### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|  Change | Delta |      % | Allocated blocks | Caller            | Location              |
| ------: | ----: | -----: | ---------------: | ----------------- | --------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `FIO_openDstFile` | `./programs/fileio.c` |

###### `fread` (`libio/libio/iofread.c`)

|  Change | Delta |      % | Allocated blocks | Caller                        | Location                      |
| ------: | ----: | -----: | ---------------: | ----------------------------- | ----------------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

###### `setvbuf` (`libio/libio/iosetvbuf.c`)

|  Change | Delta |      % | Allocated blocks | Caller            | Location              |
| ------: | ----: | -----: | ---------------: | ----------------- | --------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `FIO_openDstFile` | `./programs/fileio.c` |

##### Callees

Callees with the largest change in contribution to each function's total allocated blocks. Inlining can make callee attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

| Change | Delta |             % | Allocated blocks | Callee                         | Location              |
| -----: | ----: | ------------: | ---------------: | ------------------------------ | --------------------- |
| +98.5% |   +64 | 48.1% → 60.0% |         65 → 129 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
| +94.1% |   +16 | 12.6% → 15.3% |          17 → 33 | `FIO_determineCompressedName`  | `./programs/fileio.c` |

###### `main` (`./programs/zstdcli.c`)

| Change | Delta |             % | Allocated blocks | Callee                          | Location              |
| -----: | ----: | ------------: | ---------------: | ------------------------------- | --------------------- |
| +59.3% |   +80 | 95.7% → 97.3% |        135 → 215 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|  Change | Delta |             % | Allocated blocks | Callee                 | Location                      |
| ------: | ----: | ------------: | ---------------: | ---------------------- | ----------------------------- |
| +100.0% |   +32 | 49.2% → 49.6% |          32 → 64 | `FIO_openDstFile`      | `./programs/fileio.c`         |
| +100.0% |   +16 | 24.6% → 24.8% |          16 → 32 | `AIO_ReadPool_setFile` | `./programs/fileio_asyncio.c` |
| +100.0% |   +16 | 24.6% → 24.8% |          16 → 32 | `FIO_openSrcFile`      | `./programs/fileio.c`         |

###### `FIO_openDstFile` (`./programs/fileio.c`)

|  Change | Delta |     % | Allocated blocks | Callee               | Location                  |
| ------: | ----: | ----: | ---------------: | -------------------- | ------------------------- |
| +100.0% |   +16 | 50.0% |          16 → 32 | `fdopen@@GLIBC_2.17` | `libio/libio/iofdopen.c`  |
| +100.0% |   +16 | 50.0% |          16 → 32 | `setvbuf`            | `libio/libio/iosetvbuf.c` |

###### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|  Change | Delta |      % | Allocated blocks | Callee  | Location                |
| ------: | ----: | -----: | ---------------: | ------- | ----------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `fread` | `libio/libio/iofread.c` |

###### `AIO_ReadPool_setFile` (`./programs/fileio_asyncio.c`)

|  Change | Delta |      % | Allocated blocks | Callee                        | Location                      |
| ------: | ----: | -----: | ---------------: | ----------------------------- | ----------------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|  Change | Delta |             % | Allocated blocks | Callee                          | Location              |
| ------: | ----: | ------------: | ---------------: | ------------------------------- | --------------------- |
| +100.0% |   +16 | 94.1% → 97.0% |          16 → 32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c` |

###### `FIO_openSrcFile` (`./programs/fileio.c`)

|  Change | Delta |      % | Allocated blocks | Callee             | Location                |
| ------: | ----: | -----: | ---------------: | ------------------ | ----------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `__fopen_internal` | `libio/libio/iofopen.c` |

###### `_IO_doallocbuf` (`libio/libio/genops.c`)

|  Change | Delta |      % | Allocated blocks | Callee                | Location                    |
| ------: | ----: | -----: | ---------------: | --------------------- | --------------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

###### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|  Change | Delta |      % | Allocated blocks | Callee           | Location               |
| ------: | ----: | -----: | ---------------: | ---------------- | ---------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `_IO_doallocbuf` | `libio/libio/genops.c` |

###### `fread` (`libio/libio/iofread.c`)

|  Change | Delta |      % | Allocated blocks | Callee            | Location                |
| ------: | ----: | -----: | ---------------: | ----------------- | ----------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

###### `setvbuf` (`libio/libio/iosetvbuf.c`)

|  Change | Delta |      % | Allocated blocks | Callee                | Location                    |
| ------: | ----: | -----: | ---------------: | --------------------- | --------------------------- |
| +100.0% |   +16 | 100.0% |          16 → 32 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

## Freed bytes

### Hottest functions

#### Self freed bytes

##### Increases

Functions with the largest increase in freed bytes recorded within the function body, excluding callees. Categories account for at least 1.0% of self freed bytes on the base or the current side.

|  Change |      Delta |             % |         Freed bytes | Function                      | Location                     |
| ------: | ---------: | ------------: | ------------------: | ----------------------------- | ---------------------------- |
| +100.0% |   +128 KiB |   3.4% → 6.5% |   128 KiB → 256 KiB | `_IO_setb`                    | `libio/libio/genops.c`       |
| +100.0% | +14.75 KiB |   0.4% → 0.7% | 14.8 KiB → 29.5 KiB | `fclose@@GLIBC_2.17`          | `libio/libio/libioP.h`       |
| +100.0% |     +400 B |         <0.1% |       400 B → 800 B | `FIO_determineCompressedName` | `./programs/fileio.c`        |
|  +69.6% |     +256 B |         <0.1% |       368 B → 624 B | `UTIL_freeFileNamesTable`     | `./programs/util.c`          |
| +100.0% |     +128 B |         <0.1% |       128 B → 256 B | `FIO_checkFilenameCollisions` | `./programs/fileio.c`        |
|     ~0% |      +32 B | 22.1% → 21.3% |             841 KiB | `ZSTD_freeCStream`            | `./lib/common/allocations.h` |

###### Ours

|  Change |  Delta |             % |   Freed bytes | Function                      | Location                     |
| ------: | -----: | ------------: | ------------: | ----------------------------- | ---------------------------- |
| +100.0% | +400 B |         <0.1% | 400 B → 800 B | `FIO_determineCompressedName` | `./programs/fileio.c`        |
|  +69.6% | +256 B |         <0.1% | 368 B → 624 B | `UTIL_freeFileNamesTable`     | `./programs/util.c`          |
| +100.0% | +128 B |         <0.1% | 128 B → 256 B | `FIO_checkFilenameCollisions` | `./programs/fileio.c`        |
|     ~0% |  +32 B | 22.1% → 21.3% |       841 KiB | `ZSTD_freeCStream`            | `./lib/common/allocations.h` |

###### Native

|  Change |      Delta |           % |         Freed bytes | Function             | Location               |
| ------: | ---------: | ----------: | ------------------: | -------------------- | ---------------------- |
| +100.0% |   +128 KiB | 3.4% → 6.5% |   128 KiB → 256 KiB | `_IO_setb`           | `libio/libio/genops.c` |
| +100.0% | +14.75 KiB | 0.4% → 0.7% | 14.8 KiB → 29.5 KiB | `fclose@@GLIBC_2.17` | `libio/libio/libioP.h` |

##### Lines

Lines with the largest change in contribution to each function's self freed bytes.

###### `_IO_setb` (`libio/libio/genops.c`)

|  Change |    Delta |      % |       Freed bytes | Location                   |
| ------: | -------: | -----: | ----------------: | -------------------------- |
| +100.0% | +128 KiB | 100.0% | 128 KiB → 256 KiB | `libio/libio/genops.c:331` |

###### `fclose@@GLIBC_2.17` (`libio/libio/libioP.h`)

|  Change |      Delta |      % |         Freed bytes | Location                   |
| ------: | ---------: | -----: | ------------------: | -------------------------- |
| +100.0% | +14.75 KiB | 100.0% | 14.8 KiB → 29.5 KiB | `libio/libio/libioP.h:862` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|  Change |  Delta |      % |   Freed bytes | Location                          |
| ------: | -----: | -----: | ------------: | --------------------------------- |
| +100.0% | +400 B | 100.0% | 400 B → 800 B | `./programs/fileio.c:2193 → 2192` |

###### `UTIL_freeFileNamesTable` (`./programs/util.c`)

| Change |  Delta |      % |   Freed bytes | Location                      |
| -----: | -----: | -----: | ------------: | ----------------------------- |
| +69.6% | +256 B | 100.0% | 368 B → 624 B | `./programs/util.c:738 → 733` |

###### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|  Change |  Delta |      % |   Freed bytes | Location                  |
| ------: | -----: | -----: | ------------: | ------------------------- |
| +100.0% | +128 B | 100.0% | 128 B → 256 B | `./programs/fileio.c:899` |

###### `ZSTD_freeCStream` (`./lib/common/allocations.h`)

| Change | Delta |      % | Freed bytes | Location                        |
| -----: | ----: | -----: | ----------: | ------------------------------- |
|    ~0% | +32 B | 100.0% |     841 KiB | `./lib/common/allocations.h:51` |

#### Total freed bytes

##### Increases

Functions with the largest increase in freed bytes recorded within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self freed bytes on the base or the current side.

|  Change |        Delta |             % |         Freed bytes | Function                        | Location                     |
| ------: | -----------: | ------------: | ------------------: | ------------------------------- | ---------------------------- |
|   +3.8% | +143.546 KiB |        100.0% | 3.72 MiB → 3.86 MiB | `main`                          | `./programs/zstdcli.c`       |
|   +3.8% | +143.296 KiB |        100.0% | 3.72 MiB → 3.86 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c`        |
| +100.0% |  +142.75 KiB |   3.7% → 7.2% |   143 KiB → 286 KiB | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`        |
| +100.0% |     +128 KiB |   3.4% → 6.5% |   128 KiB → 256 KiB | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c`      |
| +100.0% |     +128 KiB |   3.4% → 6.5% |   128 KiB → 256 KiB | `_IO_setb`                      | `libio/libio/genops.c`       |
| +100.0% |     +128 KiB |   3.4% → 6.5% |   128 KiB → 256 KiB | `fclose@@GLIBC_2.17`            | `libio/libio/iofclose.c`     |
| +100.0% |   +14.75 KiB |   0.4% → 0.7% | 14.8 KiB → 29.5 KiB | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`       |
| +100.0% |       +400 B |         <0.1% |       400 B → 800 B | `FIO_determineCompressedName`   | `./programs/fileio.c`        |
|  +69.6% |       +256 B |         <0.1% |       368 B → 624 B | `UTIL_freeFileNamesTable`       | `./programs/util.c`          |
| +100.0% |       +128 B |         <0.1% |       128 B → 256 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`        |
|     ~0% |        +32 B | 22.1% → 21.3% |             841 KiB | `ZSTD_freeCStream`              | `./lib/common/allocations.h` |

###### Ours

|  Change |        Delta |             % |         Freed bytes | Function                        | Location                     |
| ------: | -----------: | ------------: | ------------------: | ------------------------------- | ---------------------------- |
|   +3.8% | +143.546 KiB |        100.0% | 3.72 MiB → 3.86 MiB | `main`                          | `./programs/zstdcli.c`       |
|   +3.8% | +143.296 KiB |        100.0% | 3.72 MiB → 3.86 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c`        |
| +100.0% |  +142.75 KiB |   3.7% → 7.2% |   143 KiB → 286 KiB | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`        |
| +100.0% |       +400 B |         <0.1% |       400 B → 800 B | `FIO_determineCompressedName`   | `./programs/fileio.c`        |
|  +69.6% |       +256 B |         <0.1% |       368 B → 624 B | `UTIL_freeFileNamesTable`       | `./programs/util.c`          |
| +100.0% |       +128 B |         <0.1% |       128 B → 256 B | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`        |
|     ~0% |        +32 B | 22.1% → 21.3% |             841 KiB | `ZSTD_freeCStream`              | `./lib/common/allocations.h` |

###### Native

|  Change |      Delta |           % |         Freed bytes | Function                        | Location                 |
| ------: | ---------: | ----------: | ------------------: | ------------------------------- | ------------------------ |
| +100.0% |   +128 KiB | 3.4% → 6.5% |   128 KiB → 256 KiB | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c`  |
| +100.0% |   +128 KiB | 3.4% → 6.5% |   128 KiB → 256 KiB | `_IO_setb`                      | `libio/libio/genops.c`   |
| +100.0% |   +128 KiB | 3.4% → 6.5% |   128 KiB → 256 KiB | `fclose@@GLIBC_2.17`            | `libio/libio/iofclose.c` |
| +100.0% | +14.75 KiB | 0.4% → 0.7% | 14.8 KiB → 29.5 KiB | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`   |

##### Callers

Callers with the largest change in contribution to each function's total freed bytes. Inlining can make caller attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

| Change |        Delta |      % |         Freed bytes | Caller | Location               |
| -----: | -----------: | -----: | ------------------: | ------ | ---------------------- |
|  +3.8% | +143.296 KiB | 100.0% | 3.72 MiB → 3.86 MiB | `main` | `./programs/zstdcli.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|  Change |       Delta |      % |       Freed bytes | Caller                          | Location              |
| ------: | ----------: | -----: | ----------------: | ------------------------------- | --------------------- |
| +100.0% | +142.75 KiB | 100.0% | 143 KiB → 286 KiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `_IO_file_close_it@@GLIBC_2.17` (`libio/libio/fileops.c`)

|  Change |    Delta |      % |       Freed bytes | Caller               | Location                 |
| ------: | -------: | -----: | ----------------: | -------------------- | ------------------------ |
| +100.0% | +128 KiB | 100.0% | 128 KiB → 256 KiB | `fclose@@GLIBC_2.17` | `libio/libio/iofclose.c` |

###### `_IO_setb` (`libio/libio/genops.c`)

|  Change |    Delta |      % |       Freed bytes | Caller                          | Location                |
| ------: | -------: | -----: | ----------------: | ------------------------------- | ----------------------- |
| +100.0% | +128 KiB | 100.0% | 128 KiB → 256 KiB | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/iofclose.c`)

|  Change |    Delta |      % |       Freed bytes | Caller                         | Location              |
| ------: | -------: | -----: | ----------------: | ------------------------------ | --------------------- |
| +100.0% | +128 KiB | 100.0% | 128 KiB → 256 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/libioP.h`)

|  Change |      Delta |      % |         Freed bytes | Caller                         | Location              |
| ------: | ---------: | -----: | ------------------: | ------------------------------ | --------------------- |
| +100.0% | +14.75 KiB | 100.0% | 14.8 KiB → 29.5 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|  Change |  Delta |      % |   Freed bytes | Caller                          | Location              |
| ------: | -----: | -----: | ------------: | ------------------------------- | --------------------- |
| +100.0% | +400 B | 100.0% | 400 B → 800 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `UTIL_freeFileNamesTable` (`./programs/util.c`)

| Change |  Delta |      % |   Freed bytes | Caller | Location               |
| -----: | -----: | -----: | ------------: | ------ | ---------------------- |
| +69.6% | +256 B | 100.0% | 368 B → 624 B | `main` | `./programs/zstdcli.c` |

###### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|  Change |  Delta |      % |   Freed bytes | Caller                          | Location              |
| ------: | -----: | -----: | ------------: | ------------------------------- | --------------------- |
| +100.0% | +128 B | 100.0% | 128 B → 256 B | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `ZSTD_freeCStream` (`./lib/common/allocations.h`)

| Change | Delta |      % | Freed bytes | Caller                          | Location              |
| -----: | ----: | -----: | ----------: | ------------------------------- | --------------------- |
|    ~0% | +32 B | 100.0% |     841 KiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### Callees

Callees with the largest change in contribution to each function's total freed bytes. Inlining can make callee attribution imprecise.

###### `main` (`./programs/zstdcli.c`)

| Change |        Delta |      % |         Freed bytes | Callee                          | Location              |
| -----: | -----------: | -----: | ------------------: | ------------------------------- | --------------------- |
|  +3.8% | +143.296 KiB | 100.0% | 3.72 MiB → 3.86 MiB | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |
| +69.6% |       +256 B |  <0.1% |       368 B → 624 B | `UTIL_freeFileNamesTable`       | `./programs/util.c`   |

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|  Change |       Delta |             % |       Freed bytes | Callee                         | Location                     |
| ------: | ----------: | ------------: | ----------------: | ------------------------------ | ---------------------------- |
| +100.0% | +142.75 KiB |   3.7% → 7.2% | 143 KiB → 286 KiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c`        |
| +100.0% |      +400 B |         <0.1% |     400 B → 800 B | `FIO_determineCompressedName`  | `./programs/fileio.c`        |
| +100.0% |      +128 B |         <0.1% |     128 B → 256 B | `FIO_checkFilenameCollisions`  | `./programs/fileio.c`        |
|     ~0% |       +32 B | 22.1% → 21.3% |           841 KiB | `ZSTD_freeCStream`             | `./lib/common/allocations.h` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|  Change |      Delta |     % |         Freed bytes | Callee               | Location                 |
| ------: | ---------: | ----: | ------------------: | -------------------- | ------------------------ |
| +100.0% |   +128 KiB | 89.7% |   128 KiB → 256 KiB | `fclose@@GLIBC_2.17` | `libio/libio/iofclose.c` |
| +100.0% | +14.75 KiB | 10.3% | 14.8 KiB → 29.5 KiB | `fclose@@GLIBC_2.17` | `libio/libio/libioP.h`   |

###### `_IO_file_close_it@@GLIBC_2.17` (`libio/libio/fileops.c`)

|  Change |    Delta |      % |       Freed bytes | Callee     | Location               |
| ------: | -------: | -----: | ----------------: | ---------- | ---------------------- |
| +100.0% | +128 KiB | 100.0% | 128 KiB → 256 KiB | `_IO_setb` | `libio/libio/genops.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/iofclose.c`)

|  Change |    Delta |      % |       Freed bytes | Callee                          | Location                |
| ------: | -------: | -----: | ----------------: | ------------------------------- | ----------------------- |
| +100.0% | +128 KiB | 100.0% | 128 KiB → 256 KiB | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c` |

## Freed blocks

### Hottest functions

#### Self freed blocks

##### Increases

Functions with the largest increase in freed blocks recorded within the function body, excluding callees. Categories account for at least 1.0% of self freed blocks on the base or the current side.

|  Change | Delta |             % | Freed blocks | Function                      | Location               |
| ------: | ----: | ------------: | -----------: | ----------------------------- | ---------------------- |
| +100.0% |   +32 | 22.9% → 29.1% |      32 → 64 | `_IO_setb`                    | `libio/libio/genops.c` |
| +100.0% |   +32 | 22.9% → 29.1% |      32 → 64 | `fclose@@GLIBC_2.17`          | `libio/libio/libioP.h` |
| +100.0% |   +16 | 11.4% → 14.5% |      16 → 32 | `FIO_determineCompressedName` | `./programs/fileio.c`  |

###### Native

|  Change | Delta |             % | Freed blocks | Function             | Location               |
| ------: | ----: | ------------: | -----------: | -------------------- | ---------------------- |
| +100.0% |   +32 | 22.9% → 29.1% |      32 → 64 | `_IO_setb`           | `libio/libio/genops.c` |
| +100.0% |   +32 | 22.9% → 29.1% |      32 → 64 | `fclose@@GLIBC_2.17` | `libio/libio/libioP.h` |

###### Ours

|  Change | Delta |             % | Freed blocks | Function                      | Location              |
| ------: | ----: | ------------: | -----------: | ----------------------------- | --------------------- |
| +100.0% |   +16 | 11.4% → 14.5% |      16 → 32 | `FIO_determineCompressedName` | `./programs/fileio.c` |

##### Lines

Lines with the largest change in contribution to each function's self freed blocks.

###### `_IO_setb` (`libio/libio/genops.c`)

|  Change | Delta |      % | Freed blocks | Location                   |
| ------: | ----: | -----: | -----------: | -------------------------- |
| +100.0% |   +32 | 100.0% |      32 → 64 | `libio/libio/genops.c:331` |

###### `fclose@@GLIBC_2.17` (`libio/libio/libioP.h`)

|  Change | Delta |      % | Freed blocks | Location                   |
| ------: | ----: | -----: | -----------: | -------------------------- |
| +100.0% |   +32 | 100.0% |      32 → 64 | `libio/libio/libioP.h:862` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|  Change | Delta |      % | Freed blocks | Location                          |
| ------: | ----: | -----: | -----------: | --------------------------------- |
| +100.0% |   +16 | 100.0% |      16 → 32 | `./programs/fileio.c:2193 → 2192` |

#### Total freed blocks

##### Increases

Functions with the largest increase in freed blocks recorded within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self freed blocks on the base or the current side.

|  Change | Delta |             % | Freed blocks | Function                        | Location                 |
| ------: | ----: | ------------: | -----------: | ------------------------------- | ------------------------ |
|  +60.6% |   +80 | 94.3% → 96.4% |    132 → 212 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`    |
|  +58.0% |   +80 | 98.6% → 99.1% |    138 → 218 | `main`                          | `./programs/zstdcli.c`   |
| +100.0% |   +64 | 45.7% → 58.2% |     64 → 128 | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`    |
| +100.0% |   +32 | 22.9% → 29.1% |      32 → 64 | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c`  |
| +100.0% |   +32 | 22.9% → 29.1% |      32 → 64 | `_IO_setb`                      | `libio/libio/genops.c`   |
| +100.0% |   +32 | 22.9% → 29.1% |      32 → 64 | `fclose@@GLIBC_2.17`            | `libio/libio/iofclose.c` |
| +100.0% |   +32 | 22.9% → 29.1% |      32 → 64 | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`   |
| +100.0% |   +16 | 11.4% → 14.5% |      16 → 32 | `FIO_determineCompressedName`   | `./programs/fileio.c`    |

###### Native

|  Change | Delta |             % | Freed blocks | Function                        | Location                 |
| ------: | ----: | ------------: | -----------: | ------------------------------- | ------------------------ |
| +100.0% |   +32 | 22.9% → 29.1% |      32 → 64 | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c`  |
| +100.0% |   +32 | 22.9% → 29.1% |      32 → 64 | `_IO_setb`                      | `libio/libio/genops.c`   |
| +100.0% |   +32 | 22.9% → 29.1% |      32 → 64 | `fclose@@GLIBC_2.17`            | `libio/libio/iofclose.c` |
| +100.0% |   +32 | 22.9% → 29.1% |      32 → 64 | `fclose@@GLIBC_2.17`            | `libio/libio/libioP.h`   |

###### Ours

|  Change | Delta |             % | Freed blocks | Function                        | Location               |
| ------: | ----: | ------------: | -----------: | ------------------------------- | ---------------------- |
|  +60.6% |   +80 | 94.3% → 96.4% |    132 → 212 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`  |
|  +58.0% |   +80 | 98.6% → 99.1% |    138 → 218 | `main`                          | `./programs/zstdcli.c` |
| +100.0% |   +64 | 45.7% → 58.2% |     64 → 128 | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`  |
| +100.0% |   +16 | 11.4% → 14.5% |      16 → 32 | `FIO_determineCompressedName`   | `./programs/fileio.c`  |

##### Callers

Callers with the largest change in contribution to each function's total freed blocks. Inlining can make caller attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

| Change | Delta |      % | Freed blocks | Caller | Location               |
| -----: | ----: | -----: | -----------: | ------ | ---------------------- |
| +60.6% |   +80 | 100.0% |    132 → 212 | `main` | `./programs/zstdcli.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|  Change | Delta |      % | Freed blocks | Caller                          | Location              |
| ------: | ----: | -----: | -----------: | ------------------------------- | --------------------- |
| +100.0% |   +64 | 100.0% |     64 → 128 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `_IO_file_close_it@@GLIBC_2.17` (`libio/libio/fileops.c`)

|  Change | Delta |      % | Freed blocks | Caller               | Location                 |
| ------: | ----: | -----: | -----------: | -------------------- | ------------------------ |
| +100.0% |   +32 | 100.0% |      32 → 64 | `fclose@@GLIBC_2.17` | `libio/libio/iofclose.c` |

###### `_IO_setb` (`libio/libio/genops.c`)

|  Change | Delta |      % | Freed blocks | Caller                          | Location                |
| ------: | ----: | -----: | -----------: | ------------------------------- | ----------------------- |
| +100.0% |   +32 | 100.0% |      32 → 64 | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/iofclose.c`)

|  Change | Delta |      % | Freed blocks | Caller                         | Location              |
| ------: | ----: | -----: | -----------: | ------------------------------ | --------------------- |
| +100.0% |   +32 | 100.0% |      32 → 64 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/libioP.h`)

|  Change | Delta |      % | Freed blocks | Caller                         | Location              |
| ------: | ----: | -----: | -----------: | ------------------------------ | --------------------- |
| +100.0% |   +32 | 100.0% |      32 → 64 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

###### `FIO_determineCompressedName` (`./programs/fileio.c`)

|  Change | Delta |      % | Freed blocks | Caller                          | Location              |
| ------: | ----: | -----: | -----------: | ------------------------------- | --------------------- |
| +100.0% |   +16 | 100.0% |      16 → 32 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### Callees

Callees with the largest change in contribution to each function's total freed blocks. Inlining can make callee attribution imprecise.

###### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|  Change | Delta |             % | Freed blocks | Callee                         | Location              |
| ------: | ----: | ------------: | -----------: | ------------------------------ | --------------------- |
| +100.0% |   +64 | 48.5% → 60.4% |     64 → 128 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
| +100.0% |   +16 | 12.1% → 15.1% |      16 → 32 | `FIO_determineCompressedName`  | `./programs/fileio.c` |

###### `main` (`./programs/zstdcli.c`)

| Change | Delta |             % | Freed blocks | Callee                          | Location              |
| -----: | ----: | ------------: | -----------: | ------------------------------- | --------------------- |
| +60.6% |   +80 | 95.7% → 97.2% |    132 → 212 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

###### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|  Change | Delta |     % | Freed blocks | Callee               | Location                 |
| ------: | ----: | ----: | -----------: | -------------------- | ------------------------ |
| +100.0% |   +32 | 50.0% |      32 → 64 | `fclose@@GLIBC_2.17` | `libio/libio/iofclose.c` |
| +100.0% |   +32 | 50.0% |      32 → 64 | `fclose@@GLIBC_2.17` | `libio/libio/libioP.h`   |

###### `_IO_file_close_it@@GLIBC_2.17` (`libio/libio/fileops.c`)

|  Change | Delta |      % | Freed blocks | Callee     | Location               |
| ------: | ----: | -----: | -----------: | ---------- | ---------------------- |
| +100.0% |   +32 | 100.0% |      32 → 64 | `_IO_setb` | `libio/libio/genops.c` |

###### `fclose@@GLIBC_2.17` (`libio/libio/iofclose.c`)

|  Change | Delta |      % | Freed blocks | Callee                          | Location                |
| ------: | ----: | -----: | -----------: | ------------------------------- | ----------------------- |
| +100.0% |   +32 | 100.0% |      32 → 64 | `_IO_file_close_it@@GLIBC_2.17` | `libio/libio/fileops.c` |
