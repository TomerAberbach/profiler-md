# Allocated heap profile diff

Allocated 3.72 MiB → 3.86 MiB (+143.546 KiB, +3.8%) over 141 → 221 blocks (27 KiB → 17.9 KiB per block).

| Category | Change |       Delta |             % |              Size |   Blocks |
| -------- | -----: | ----------: | ------------: | ----------------: | -------: |
| Ours     |    ~0% |      +816 B | 96.2% → 92.8% |          3.58 MiB |  75 → 91 |
| Native   | +99.6% | +142.75 KiB |   3.8% → 7.2% | 143 KiB → 286 KiB | 66 → 130 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 3.72 MiB → 3.86 MiB (100.0%) main at ./programs/zstdcli.c
    └── 3.72 MiB → 3.86 MiB (100.0%) FIO_compressMultipleFilenames at ./programs/fileio.c
        ├── 2.76 MiB (74.3% → 71.6%) FIO_createCResources
        │   ├── 1.5 MiB (40.4% → 38.9%, self 6.7% → 6.5%) AIO_ReadPool_create at ./programs/fileio_asyncio.c
        │   │   └── 1.25 MiB (33.6% → 32.4%) AIO_IOPool_init
        │   │       └── 1.25 MiB (33.6% → 32.4%) AIO_IOPool_createIoJob
        │   ├── 1.26 MiB (33.8% → 32.5%) AIO_WritePool_create at ./programs/fileio_asyncio.c
        │   │   └── 1.26 MiB (33.8% → 32.5%) AIO_IOPool_init
        │   │       └── 1.26 MiB (33.7% → 32.5%, self 67.4% → 64.9% globally) AIO_IOPool_createIoJob
        │   └── 5.13 KiB → 5.16 KiB (0.1%) ZSTD_createCCtx at ./lib/compress/zstd_compress.c
        │       └── 5.13 KiB → 5.16 KiB (0.1%) ZSTD_createCCtx_advanced
        │           └── 5.13 KiB → 5.16 KiB (0.1%) ZSTD_customMalloc at ./lib/common/allocations.h
        └── 979 KiB → 1.1 MiB (25.7% → 28.4%) FIO_compressFilename_srcFile
            ├── 908 KiB → 979 KiB (23.8% → 24.8%) FIO_compressFilename_dstFile
            │   ├── 836 KiB (22.0% → 21.2%) FIO_compressFilename_internal
            │   │   └── 836 KiB (22.0% → 21.2%) FIO_compressZstdFrame
            │   │       └── 836 KiB (22.0% → 21.2%) ZSTD_compressStream2 at ./lib/compress/zstd_compress.c
            │   │           └── 836 KiB (22.0% → 21.2%) ZSTD_CCtx_init_compressStream2
            │   │               └── 836 KiB (22.0% → 21.2%) ZSTD_compressBegin_internal
            │   │                   └── 836 KiB (22.0% → 21.2%) ZSTD_resetCCtx_internal
            │   │                       └── 836 KiB (22.0% → 21.2%) ZSTD_cwksp_create at ./lib/compress/zstd_cwksp.h
            │   │                           └── 836 KiB (22.0% → 21.2%) ZSTD_customMalloc at ./lib/common/allocations.h
            │   └── 71.4 KiB → 143 KiB (1.9% → 3.6%) FIO_openDstFile
            │       ├── 64 KiB → 128 KiB (1.7% → 3.2%) setvbuf at libio/libio/iosetvbuf.c
            │       │   └── 64 KiB → 128 KiB (1.7% → 3.2%) _IO_file_doallocate at libio/libio/filedoalloc.c
            │       └── 7.38 KiB → 14.8 KiB (0.2% → 0.4%) fdopen@@GLIBC_2.17 at libio/libio/iofdopen.c
            ├── 64 KiB → 128 KiB (1.7% → 3.2%) AIO_ReadPool_setFile at ./programs/fileio_asyncio.c
            │   └── 64 KiB → 128 KiB (1.7% → 3.2%) AIO_ReadPool_startReading
            │       └── 64 KiB → 128 KiB (1.7% → 3.2%) AIO_ReadPool_enqueueRead
            │           └── 64 KiB → 128 KiB (1.7% → 3.2%) AIO_IOPool_enqueueJob
            │               └── 64 KiB → 128 KiB (1.7% → 3.2%) AIO_ReadPool_executeReadJob
            │                   └── 64 KiB → 128 KiB (1.7% → 3.2%) fread at libio/libio/iofread.c
            │                       └── 64 KiB → 128 KiB (1.7% → 3.2%) _IO_file_xsgetn at libio/libio/fileops.c
            │                           └── 64 KiB → 128 KiB (1.7% → 3.2%) _IO_doallocbuf at libio/libio/genops.c
            │                               └── … 64 KiB → 128 KiB (1.7% → 3.2%, self 3.4% → 6.5% globally) _IO_file_doallocate at libio/libio/filedoalloc.c
            └── 7.38 KiB → 14.8 KiB (0.2% → 0.4%) FIO_openSrcFile
                └── 7.38 KiB → 14.8 KiB (0.2% → 0.4%) __fopen_internal at libio/libio/iofopen.c
```

## Hottest functions

### Self size

#### Regressions

Functions with the largest increase in bytes allocated within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |      Delta |             % |                Size |  Blocks | Function                        | Location                     |
| ------: | ---------: | ------------: | ------------------: | ------: | ------------------------------- | ---------------------------- |
| +100.0% |   +128 KiB |   3.4% → 6.5% |   128 KiB → 256 KiB | 32 → 64 | `_IO_file_doallocate`           | `libio/libio/filedoalloc.c`  |
| +100.0% | +7.375 KiB |   0.2% → 0.4% | 7.38 KiB → 14.8 KiB | 16 → 32 | `__fopen_internal`              | `libio/libio/iofopen.c`      |
| +100.0% | +7.375 KiB |   0.2% → 0.4% | 7.38 KiB → 14.8 KiB | 16 → 32 | `fdopen@@GLIBC_2.17`            | `libio/libio/iofdopen.c`     |
| +100.0% |     +400 B |         <0.1% |       400 B → 800 B | 16 → 32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`        |
|  +69.6% |     +256 B |         <0.1% |       368 B → 624 B |       2 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`          |
| +100.0% |     +128 B |         <0.1% |       128 B → 256 B |       1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`        |
|     ~0% |      +32 B | 22.1% → 21.3% |             841 KiB |       2 | `ZSTD_customMalloc`             | `./lib/common/allocations.h` |

##### Ours

|  Change |  Delta |             % |          Size |  Blocks | Function                        | Location                     |
| ------: | -----: | ------------: | ------------: | ------: | ------------------------------- | ---------------------------- |
| +100.0% | +400 B |         <0.1% | 400 B → 800 B | 16 → 32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`        |
|  +69.6% | +256 B |         <0.1% | 368 B → 624 B |       2 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`          |
| +100.0% | +128 B |         <0.1% | 128 B → 256 B |       1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`        |
|     ~0% |  +32 B | 22.1% → 21.3% |       841 KiB |       2 | `ZSTD_customMalloc`             | `./lib/common/allocations.h` |

##### Native

|  Change |      Delta |           % |                Size |  Blocks | Function              | Location                    |
| ------: | ---------: | ----------: | ------------------: | ------: | --------------------- | --------------------------- |
| +100.0% |   +128 KiB | 3.4% → 6.5% |   128 KiB → 256 KiB | 32 → 64 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |
| +100.0% | +7.375 KiB | 0.2% → 0.4% | 7.38 KiB → 14.8 KiB | 16 → 32 | `__fopen_internal`    | `libio/libio/iofopen.c`     |
| +100.0% | +7.375 KiB | 0.2% → 0.4% | 7.38 KiB → 14.8 KiB | 16 → 32 | `fdopen@@GLIBC_2.17`  | `libio/libio/iofdopen.c`    |

#### Callers

Callers with the largest change in contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|  Change |   Delta |     % |             Size |  Blocks | Caller           | Location                  |
| ------: | ------: | ----: | ---------------: | ------: | ---------------- | ------------------------- |
| +100.0% | +64 KiB | 50.0% | 64 KiB → 128 KiB | 16 → 32 | `_IO_doallocbuf` | `libio/libio/genops.c`    |
| +100.0% | +64 KiB | 50.0% | 64 KiB → 128 KiB | 16 → 32 | `setvbuf`        | `libio/libio/iosetvbuf.c` |

##### `__fopen_internal` (`libio/libio/iofopen.c`)

|  Change |      Delta |      % |                Size |  Blocks | Caller            | Location              |
| ------: | ---------: | -----: | ------------------: | ------: | ----------------- | --------------------- |
| +100.0% | +7.375 KiB | 100.0% | 7.38 KiB → 14.8 KiB | 16 → 32 | `FIO_openSrcFile` | `./programs/fileio.c` |

##### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|  Change |      Delta |      % |                Size |  Blocks | Caller            | Location              |
| ------: | ---------: | -----: | ------------------: | ------: | ----------------- | --------------------- |
| +100.0% | +7.375 KiB | 100.0% | 7.38 KiB → 14.8 KiB | 16 → 32 | `FIO_openDstFile` | `./programs/fileio.c` |

##### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|  Change |  Delta |      % |          Size |  Blocks | Caller                        | Location              |
| ------: | -----: | -----: | ------------: | ------: | ----------------------------- | --------------------- |
| +100.0% | +400 B | 100.0% | 400 B → 800 B | 16 → 32 | `FIO_determineCompressedName` | `./programs/fileio.c` |

##### `UTIL_allocateFileNamesTable` (`./programs/util.c`)

| Change |  Delta |      % |          Size | Blocks | Caller | Location               |
| -----: | -----: | -----: | ------------: | -----: | ------ | ---------------------- |
| +69.6% | +256 B | 100.0% | 368 B → 624 B |      2 | `main` | `./programs/zstdcli.c` |

##### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|  Change |  Delta |      % |          Size | Blocks | Caller                          | Location              |
| ------: | -----: | -----: | ------------: | -----: | ------------------------------- | --------------------- |
| +100.0% | +128 B | 100.0% | 128 B → 256 B |      1 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

| Change | Delta |    % |                Size | Blocks | Caller                     | Location                         |
| -----: | ----: | ---: | ------------------: | -----: | -------------------------- | -------------------------------- |
|  +0.6% | +32 B | 0.6% | 5.13 KiB → 5.16 KiB |      1 | `ZSTD_createCCtx_advanced` | `./lib/compress/zstd_compress.c` |

### Total size

Every value includes callees.

#### Regressions

Functions with the largest increase in bytes allocated within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |        Delta |             % |                Size |    Blocks | Function                        | Location                      |
| ------: | -----------: | ------------: | ------------------: | --------: | ------------------------------- | ----------------------------- |
|   +3.8% | +143.546 KiB |        100.0% | 3.72 MiB → 3.86 MiB | 141 → 221 | `main`                          | `./programs/zstdcli.c`        |
|   +3.8% | +143.296 KiB |        100.0% | 3.72 MiB → 3.86 MiB | 135 → 215 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`         |
|  +14.6% |  +142.75 KiB | 25.7% → 28.4% |   979 KiB → 1.1 MiB |  65 → 129 | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`         |
| +100.0% |     +128 KiB |   3.4% → 6.5% |   128 KiB → 256 KiB |   32 → 64 | `_IO_file_doallocate`           | `libio/libio/filedoalloc.c`   |
|   +7.9% |  +71.375 KiB | 23.8% → 24.8% |   908 KiB → 979 KiB |   33 → 65 | `FIO_compressFilename_dstFile`  | `./programs/fileio.c`         |
| +100.0% |  +71.375 KiB |   1.9% → 3.6% |  71.4 KiB → 143 KiB |   32 → 64 | `FIO_openDstFile`               | `./programs/fileio.c`         |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB |   16 → 32 | `AIO_IOPool_enqueueJob`         | `./programs/fileio_asyncio.c` |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB |   16 → 32 | `AIO_ReadPool_enqueueRead`      | `./programs/fileio_asyncio.c` |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB |   16 → 32 | `AIO_ReadPool_executeReadJob`   | `./programs/fileio_asyncio.c` |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB |   16 → 32 | `AIO_ReadPool_setFile`          | `./programs/fileio_asyncio.c` |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB |   16 → 32 | `AIO_ReadPool_startReading`     | `./programs/fileio_asyncio.c` |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB |   16 → 32 | `_IO_doallocbuf`                | `libio/libio/genops.c`        |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB |   16 → 32 | `_IO_file_xsgetn`               | `libio/libio/fileops.c`       |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB |   16 → 32 | `fread`                         | `libio/libio/iofread.c`       |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB |   16 → 32 | `setvbuf`                       | `libio/libio/iosetvbuf.c`     |
| +100.0% |   +7.375 KiB |   0.2% → 0.4% | 7.38 KiB → 14.8 KiB |   16 → 32 | `FIO_openSrcFile`               | `./programs/fileio.c`         |
| +100.0% |   +7.375 KiB |   0.2% → 0.4% | 7.38 KiB → 14.8 KiB |   16 → 32 | `__fopen_internal`              | `libio/libio/iofopen.c`       |
| +100.0% |   +7.375 KiB |   0.2% → 0.4% | 7.38 KiB → 14.8 KiB |   16 → 32 | `fdopen@@GLIBC_2.17`            | `libio/libio/iofdopen.c`      |
| +100.0% |       +400 B |         <0.1% |       400 B → 800 B |   16 → 32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
|  +88.1% |       +400 B |         <0.1% |       454 B → 854 B |   17 → 33 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |

##### Ours

|  Change |        Delta |             % |                Size |    Blocks | Function                        | Location                         |
| ------: | -----------: | ------------: | ------------------: | --------: | ------------------------------- | -------------------------------- |
|   +3.8% | +143.546 KiB |        100.0% | 3.72 MiB → 3.86 MiB | 141 → 221 | `main`                          | `./programs/zstdcli.c`           |
|   +3.8% | +143.296 KiB |        100.0% | 3.72 MiB → 3.86 MiB | 135 → 215 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`            |
|  +14.6% |  +142.75 KiB | 25.7% → 28.4% |   979 KiB → 1.1 MiB |  65 → 129 | `FIO_compressFilename_srcFile`  | `./programs/fileio.c`            |
|   +7.9% |  +71.375 KiB | 23.8% → 24.8% |   908 KiB → 979 KiB |   33 → 65 | `FIO_compressFilename_dstFile`  | `./programs/fileio.c`            |
| +100.0% |  +71.375 KiB |   1.9% → 3.6% |  71.4 KiB → 143 KiB |   32 → 64 | `FIO_openDstFile`               | `./programs/fileio.c`            |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB |   16 → 32 | `AIO_IOPool_enqueueJob`         | `./programs/fileio_asyncio.c`    |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB |   16 → 32 | `AIO_ReadPool_enqueueRead`      | `./programs/fileio_asyncio.c`    |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB |   16 → 32 | `AIO_ReadPool_executeReadJob`   | `./programs/fileio_asyncio.c`    |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB |   16 → 32 | `AIO_ReadPool_setFile`          | `./programs/fileio_asyncio.c`    |
| +100.0% |      +64 KiB |   1.7% → 3.2% |    64 KiB → 128 KiB |   16 → 32 | `AIO_ReadPool_startReading`     | `./programs/fileio_asyncio.c`    |
| +100.0% |   +7.375 KiB |   0.2% → 0.4% | 7.38 KiB → 14.8 KiB |   16 → 32 | `FIO_openSrcFile`               | `./programs/fileio.c`            |
| +100.0% |       +400 B |         <0.1% |       400 B → 800 B |   16 → 32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`            |
|  +88.1% |       +400 B |         <0.1% |       454 B → 854 B |   17 → 33 | `FIO_determineCompressedName`   | `./programs/fileio.c`            |
|  +59.3% |       +256 B |         <0.1% |       432 B → 688 B |         4 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`              |
| +100.0% |       +128 B |         <0.1% |       128 B → 256 B |         1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`            |
|     ~0% |        +32 B | 74.3% → 71.6% |            2.76 MiB |        52 | `FIO_createCResources`          | `./programs/fileio.c`            |
|   +0.6% |        +32 B |          0.1% | 5.13 KiB → 5.16 KiB |         1 | `ZSTD_createCCtx`               | `./lib/compress/zstd_compress.c` |
|   +0.6% |        +32 B |          0.1% | 5.13 KiB → 5.16 KiB |         1 | `ZSTD_createCCtx_advanced`      | `./lib/compress/zstd_compress.c` |
|     ~0% |        +32 B | 22.1% → 21.3% |             841 KiB |         2 | `ZSTD_customMalloc`             | `./lib/common/allocations.h`     |

##### Native

|  Change |      Delta |           % |                Size |  Blocks | Function              | Location                    |
| ------: | ---------: | ----------: | ------------------: | ------: | --------------------- | --------------------------- |
| +100.0% |   +128 KiB | 3.4% → 6.5% |   128 KiB → 256 KiB | 32 → 64 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |
| +100.0% |    +64 KiB | 1.7% → 3.2% |    64 KiB → 128 KiB | 16 → 32 | `_IO_doallocbuf`      | `libio/libio/genops.c`      |
| +100.0% |    +64 KiB | 1.7% → 3.2% |    64 KiB → 128 KiB | 16 → 32 | `_IO_file_xsgetn`     | `libio/libio/fileops.c`     |
| +100.0% |    +64 KiB | 1.7% → 3.2% |    64 KiB → 128 KiB | 16 → 32 | `fread`               | `libio/libio/iofread.c`     |
| +100.0% |    +64 KiB | 1.7% → 3.2% |    64 KiB → 128 KiB | 16 → 32 | `setvbuf`             | `libio/libio/iosetvbuf.c`   |
| +100.0% | +7.375 KiB | 0.2% → 0.4% | 7.38 KiB → 14.8 KiB | 16 → 32 | `__fopen_internal`    | `libio/libio/iofopen.c`     |
| +100.0% | +7.375 KiB | 0.2% → 0.4% | 7.38 KiB → 14.8 KiB | 16 → 32 | `fdopen@@GLIBC_2.17`  | `libio/libio/iofdopen.c`    |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

| Change |        Delta |      % |                Size |    Blocks | Caller | Location               |
| -----: | -----------: | -----: | ------------------: | --------: | ------ | ---------------------- |
|  +3.8% | +143.296 KiB | 100.0% | 3.72 MiB → 3.86 MiB | 135 → 215 | `main` | `./programs/zstdcli.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

| Change |       Delta |      % |              Size |   Blocks | Caller                          | Location              |
| -----: | ----------: | -----: | ----------------: | -------: | ------------------------------- | --------------------- |
| +14.6% | +142.75 KiB | 100.0% | 979 KiB → 1.1 MiB | 65 → 129 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|  Change |   Delta |     % |             Size |  Blocks | Caller           | Location                  |
| ------: | ------: | ----: | ---------------: | ------: | ---------------- | ------------------------- |
| +100.0% | +64 KiB | 50.0% | 64 KiB → 128 KiB | 16 → 32 | `_IO_doallocbuf` | `libio/libio/genops.c`    |
| +100.0% | +64 KiB | 50.0% | 64 KiB → 128 KiB | 16 → 32 | `setvbuf`        | `libio/libio/iosetvbuf.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

| Change |       Delta |      % |              Size |  Blocks | Caller                         | Location              |
| -----: | ----------: | -----: | ----------------: | ------: | ------------------------------ | --------------------- |
|  +7.9% | +71.375 KiB | 100.0% | 908 KiB → 979 KiB | 33 → 65 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `FIO_openDstFile` (`./programs/fileio.c`)

|  Change |       Delta |      % |               Size |  Blocks | Caller                         | Location              |
| ------: | ----------: | -----: | -----------------: | ------: | ------------------------------ | --------------------- |
| +100.0% | +71.375 KiB | 100.0% | 71.4 KiB → 143 KiB | 32 → 64 | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `AIO_IOPool_enqueueJob` (`./programs/fileio_asyncio.c`)

|  Change |   Delta |      % |             Size |  Blocks | Caller                     | Location                      |
| ------: | ------: | -----: | ---------------: | ------: | -------------------------- | ----------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `AIO_ReadPool_enqueueRead` | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_enqueueRead` (`./programs/fileio_asyncio.c`)

|  Change |   Delta |      % |             Size |  Blocks | Caller                      | Location                      |
| ------: | ------: | -----: | ---------------: | ------: | --------------------------- | ----------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `AIO_ReadPool_startReading` | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|  Change |   Delta |      % |             Size |  Blocks | Caller                  | Location                      |
| ------: | ------: | -----: | ---------------: | ------: | ----------------------- | ----------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `AIO_IOPool_enqueueJob` | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_setFile` (`./programs/fileio_asyncio.c`)

|  Change |   Delta |      % |             Size |  Blocks | Caller                         | Location              |
| ------: | ------: | -----: | ---------------: | ------: | ------------------------------ | --------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `AIO_ReadPool_startReading` (`./programs/fileio_asyncio.c`)

|  Change |   Delta |      % |             Size |  Blocks | Caller                 | Location                      |
| ------: | ------: | -----: | ---------------: | ------: | ---------------------- | ----------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `AIO_ReadPool_setFile` | `./programs/fileio_asyncio.c` |

##### `_IO_doallocbuf` (`libio/libio/genops.c`)

|  Change |   Delta |      % |             Size |  Blocks | Caller            | Location                |
| ------: | ------: | -----: | ---------------: | ------: | ----------------- | ----------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `_IO_doallocbuf`  | `libio/libio/genops.c`  |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

##### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|  Change |   Delta |      % |             Size |  Blocks | Caller  | Location                |
| ------: | ------: | -----: | ---------------: | ------: | ------- | ----------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `fread` | `libio/libio/iofread.c` |

##### `fread` (`libio/libio/iofread.c`)

|  Change |   Delta |      % |             Size |  Blocks | Caller                        | Location                      |
| ------: | ------: | -----: | ---------------: | ------: | ----------------------------- | ----------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

##### `setvbuf` (`libio/libio/iosetvbuf.c`)

|  Change |   Delta |      % |             Size |  Blocks | Caller            | Location              |
| ------: | ------: | -----: | ---------------: | ------: | ----------------- | --------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `FIO_openDstFile` | `./programs/fileio.c` |

##### `FIO_openSrcFile` (`./programs/fileio.c`)

|  Change |      Delta |      % |                Size |  Blocks | Caller                         | Location              |
| ------: | ---------: | -----: | ------------------: | ------: | ------------------------------ | --------------------- |
| +100.0% | +7.375 KiB | 100.0% | 7.38 KiB → 14.8 KiB | 16 → 32 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `__fopen_internal` (`libio/libio/iofopen.c`)

|  Change |      Delta |      % |                Size |  Blocks | Caller            | Location              |
| ------: | ---------: | -----: | ------------------: | ------: | ----------------- | --------------------- |
| +100.0% | +7.375 KiB | 100.0% | 7.38 KiB → 14.8 KiB | 16 → 32 | `FIO_openSrcFile` | `./programs/fileio.c` |

##### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|  Change |      Delta |      % |                Size |  Blocks | Caller            | Location              |
| ------: | ---------: | -----: | ------------------: | ------: | ----------------- | --------------------- |
| +100.0% | +7.375 KiB | 100.0% | 7.38 KiB → 14.8 KiB | 16 → 32 | `FIO_openDstFile` | `./programs/fileio.c` |

##### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|  Change |  Delta |      % |          Size |  Blocks | Caller                        | Location              |
| ------: | -----: | -----: | ------------: | ------: | ----------------------------- | --------------------- |
| +100.0% | +400 B | 100.0% | 400 B → 800 B | 16 → 32 | `FIO_determineCompressedName` | `./programs/fileio.c` |

##### `FIO_determineCompressedName` (`./programs/fileio.c`)

| Change |  Delta |      % |          Size |  Blocks | Caller                          | Location              |
| -----: | -----: | -----: | ------------: | ------: | ------------------------------- | --------------------- |
| +88.1% | +400 B | 100.0% | 454 B → 854 B | 17 → 33 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `UTIL_allocateFileNamesTable` (`./programs/util.c`)

| Change |  Delta |      % |          Size | Blocks | Caller | Location               |
| -----: | -----: | -----: | ------------: | -----: | ------ | ---------------------- |
| +59.3% | +256 B | 100.0% | 432 B → 688 B |      4 | `main` | `./programs/zstdcli.c` |

##### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|  Change |  Delta |      % |          Size | Blocks | Caller                          | Location              |
| ------: | -----: | -----: | ------------: | -----: | ------------------------------- | --------------------- |
| +100.0% | +128 B | 100.0% | 128 B → 256 B |      1 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `FIO_createCResources` (`./programs/fileio.c`)

| Change | Delta |      % |     Size | Blocks | Caller                          | Location              |
| -----: | ----: | -----: | -------: | -----: | ------------------------------- | --------------------- |
|    ~0% | +32 B | 100.0% | 2.76 MiB |     52 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `ZSTD_createCCtx` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % |                Size | Blocks | Caller                 | Location              |
| -----: | ----: | -----: | ------------------: | -----: | ---------------------- | --------------------- |
|  +0.6% | +32 B | 100.0% | 5.13 KiB → 5.16 KiB |      1 | `FIO_createCResources` | `./programs/fileio.c` |

##### `ZSTD_createCCtx_advanced` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % |                Size | Blocks | Caller            | Location                         |
| -----: | ----: | -----: | ------------------: | -----: | ----------------- | -------------------------------- |
|  +0.6% | +32 B | 100.0% | 5.13 KiB → 5.16 KiB |      1 | `ZSTD_createCCtx` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

| Change | Delta |    % |                Size | Blocks | Caller                     | Location                         |
| -----: | ----: | ---: | ------------------: | -----: | -------------------------- | -------------------------------- |
|  +0.6% | +32 B | 0.6% | 5.13 KiB → 5.16 KiB |      1 | `ZSTD_createCCtx_advanced` | `./lib/compress/zstd_compress.c` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `main` (`./programs/zstdcli.c`)

| Change |        Delta |      % |                Size |    Blocks | Callee                          | Location              |
| -----: | -----------: | -----: | ------------------: | --------: | ------------------------------- | --------------------- |
|  +3.8% | +143.296 KiB | 100.0% | 3.72 MiB → 3.86 MiB | 135 → 215 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |
| +59.3% |       +256 B |  <0.1% |       432 B → 688 B |         4 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`   |

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|  Change |       Delta |             % |              Size |   Blocks | Callee                         | Location              |
| ------: | ----------: | ------------: | ----------------: | -------: | ------------------------------ | --------------------- |
|  +14.6% | +142.75 KiB | 25.7% → 28.4% | 979 KiB → 1.1 MiB | 65 → 129 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
|  +88.1% |      +400 B |         <0.1% |     454 B → 854 B |  17 → 33 | `FIO_determineCompressedName`  | `./programs/fileio.c` |
| +100.0% |      +128 B |         <0.1% |     128 B → 256 B |        1 | `FIO_checkFilenameCollisions`  | `./programs/fileio.c` |
|     ~0% |       +32 B | 74.3% → 71.6% |          2.76 MiB |       52 | `FIO_createCResources`         | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|  Change |       Delta |             % |                Size |  Blocks | Callee                         | Location                      |
| ------: | ----------: | ------------: | ------------------: | ------: | ------------------------------ | ----------------------------- |
|   +7.9% | +71.375 KiB | 92.7% → 87.3% |   908 KiB → 979 KiB | 33 → 65 | `FIO_compressFilename_dstFile` | `./programs/fileio.c`         |
| +100.0% |     +64 KiB |  6.5% → 11.4% |    64 KiB → 128 KiB | 16 → 32 | `AIO_ReadPool_setFile`         | `./programs/fileio_asyncio.c` |
| +100.0% |  +7.375 KiB |   0.8% → 1.3% | 7.38 KiB → 14.8 KiB | 16 → 32 | `FIO_openSrcFile`              | `./programs/fileio.c`         |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|  Change |       Delta |            % |               Size |  Blocks | Callee            | Location              |
| ------: | ----------: | -----------: | -----------------: | ------: | ----------------- | --------------------- |
| +100.0% | +71.375 KiB | 7.9% → 14.6% | 71.4 KiB → 143 KiB | 32 → 64 | `FIO_openDstFile` | `./programs/fileio.c` |

##### `FIO_openDstFile` (`./programs/fileio.c`)

|  Change |      Delta |     % |                Size |  Blocks | Callee               | Location                  |
| ------: | ---------: | ----: | ------------------: | ------: | -------------------- | ------------------------- |
| +100.0% |    +64 KiB | 89.7% |    64 KiB → 128 KiB | 16 → 32 | `setvbuf`            | `libio/libio/iosetvbuf.c` |
| +100.0% | +7.375 KiB | 10.3% | 7.38 KiB → 14.8 KiB | 16 → 32 | `fdopen@@GLIBC_2.17` | `libio/libio/iofdopen.c`  |

##### `AIO_IOPool_enqueueJob` (`./programs/fileio_asyncio.c`)

|  Change |   Delta |      % |             Size |  Blocks | Callee                        | Location                      |
| ------: | ------: | -----: | ---------------: | ------: | ----------------------------- | ----------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_enqueueRead` (`./programs/fileio_asyncio.c`)

|  Change |   Delta |      % |             Size |  Blocks | Callee                  | Location                      |
| ------: | ------: | -----: | ---------------: | ------: | ----------------------- | ----------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `AIO_IOPool_enqueueJob` | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|  Change |   Delta |      % |             Size |  Blocks | Callee  | Location                |
| ------: | ------: | -----: | ---------------: | ------: | ------- | ----------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `fread` | `libio/libio/iofread.c` |

##### `AIO_ReadPool_setFile` (`./programs/fileio_asyncio.c`)

|  Change |   Delta |      % |             Size |  Blocks | Callee                      | Location                      |
| ------: | ------: | -----: | ---------------: | ------: | --------------------------- | ----------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `AIO_ReadPool_startReading` | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_startReading` (`./programs/fileio_asyncio.c`)

|  Change |   Delta |      % |             Size |  Blocks | Callee                     | Location                      |
| ------: | ------: | -----: | ---------------: | ------: | -------------------------- | ----------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `AIO_ReadPool_enqueueRead` | `./programs/fileio_asyncio.c` |

##### `_IO_doallocbuf` (`libio/libio/genops.c`)

|  Change |   Delta |      % |             Size |  Blocks | Callee                | Location                    |
| ------: | ------: | -----: | ---------------: | ------: | --------------------- | --------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `_IO_doallocbuf`      | `libio/libio/genops.c`      |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

##### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|  Change |   Delta |      % |             Size |  Blocks | Callee           | Location               |
| ------: | ------: | -----: | ---------------: | ------: | ---------------- | ---------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `_IO_doallocbuf` | `libio/libio/genops.c` |

##### `fread` (`libio/libio/iofread.c`)

|  Change |   Delta |      % |             Size |  Blocks | Callee            | Location                |
| ------: | ------: | -----: | ---------------: | ------: | ----------------- | ----------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

##### `setvbuf` (`libio/libio/iosetvbuf.c`)

|  Change |   Delta |      % |             Size |  Blocks | Callee                | Location                    |
| ------: | ------: | -----: | ---------------: | ------: | --------------------- | --------------------------- |
| +100.0% | +64 KiB | 100.0% | 64 KiB → 128 KiB | 16 → 32 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

##### `FIO_openSrcFile` (`./programs/fileio.c`)

|  Change |      Delta |      % |                Size |  Blocks | Callee             | Location                |
| ------: | ---------: | -----: | ------------------: | ------: | ------------------ | ----------------------- |
| +100.0% | +7.375 KiB | 100.0% | 7.38 KiB → 14.8 KiB | 16 → 32 | `__fopen_internal` | `libio/libio/iofopen.c` |

##### `FIO_determineCompressedName` (`./programs/fileio.c`)

|  Change |  Delta |             % |          Size |  Blocks | Callee                          | Location              |
| ------: | -----: | ------------: | ------------: | ------: | ------------------------------- | --------------------- |
| +100.0% | +400 B | 88.1% → 93.7% | 400 B → 800 B | 16 → 32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c` |

##### `FIO_createCResources` (`./programs/fileio.c`)

| Change | Delta |    % |                Size | Blocks | Callee            | Location                         |
| -----: | ----: | ---: | ------------------: | -----: | ----------------- | -------------------------------- |
|  +0.6% | +32 B | 0.2% | 5.13 KiB → 5.16 KiB |      1 | `ZSTD_createCCtx` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_createCCtx` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % |                Size | Blocks | Callee                     | Location                         |
| -----: | ----: | -----: | ------------------: | -----: | -------------------------- | -------------------------------- |
|  +0.6% | +32 B | 100.0% | 5.13 KiB → 5.16 KiB |      1 | `ZSTD_createCCtx_advanced` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_createCCtx_advanced` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % |                Size | Blocks | Callee              | Location                     |
| -----: | ----: | -----: | ------------------: | -----: | ------------------- | ---------------------------- |
|  +0.6% | +32 B | 100.0% | 5.13 KiB → 5.16 KiB |      1 | `ZSTD_customMalloc` | `./lib/common/allocations.h` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes allocated in their leaf frame.

Common call stack: `main` (`./programs/zstdcli.c`)

|  Change |      Delta |           % |                Size |  Blocks | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------: | ---------: | ----------: | ------------------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +100.0% |    +64 KiB | 1.7% → 3.2% |    64 KiB → 128 KiB | 16 → 32 | `_IO_file_doallocate` (`libio/libio/filedoalloc.c`) ← `_IO_doallocbuf` (`libio/libio/genops.c`) ← `_IO_doallocbuf` ← `_IO_file_xsgetn` (`libio/libio/fileops.c`) ← `fread` (`libio/libio/iofread.c`) ← `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_enqueueJob` ← `AIO_ReadPool_enqueueRead` ← `AIO_ReadPool_startReading` ← `AIO_ReadPool_setFile` ← `FIO_compressFilename_srcFile` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames` |
| +100.0% |    +64 KiB | 1.7% → 3.2% |    64 KiB → 128 KiB | 16 → 32 | `_IO_file_doallocate` (`libio/libio/filedoalloc.c`) ← `setvbuf` (`libio/libio/iosetvbuf.c`) ← `FIO_openDstFile` (`./programs/fileio.c`) ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                   |
| +100.0% | +7.375 KiB | 0.2% → 0.4% | 7.38 KiB → 14.8 KiB | 16 → 32 | `__fopen_internal` (`libio/libio/iofopen.c`) ← `FIO_openSrcFile` (`./programs/fileio.c`) ← `FIO_compressFilename_srcFile` ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                                                   |
| +100.0% | +7.375 KiB | 0.2% → 0.4% | 7.38 KiB → 14.8 KiB | 16 → 32 | `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`) ← `FIO_openDstFile` (`./programs/fileio.c`) ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                               |
| +100.0% |     +400 B |       <0.1% |       400 B → 800 B | 16 → 32 | `FIO_createFilename_fromOutDir` (`./programs/fileio.c`) ← `FIO_determineCompressedName` ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                                                                                     |
|  +69.6% |     +256 B |       <0.1% |       368 B → 624 B |       2 | `UTIL_allocateFileNamesTable` (`./programs/util.c`)                                                                                                                                                                                                                                                                                                                                                                                                                           |
| +100.0% |     +128 B |       <0.1% |       128 B → 256 B |       1 | `FIO_checkFilenameCollisions` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                                                                                                                       |
|   +0.6% |      +32 B |        0.1% | 5.13 KiB → 5.16 KiB |       1 | `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTD_createCCtx_advanced` (`./lib/compress/zstd_compress.c`) ← `ZSTD_createCCtx` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                     |

# Peak memory profile diff

Held 3.59 MiB (+288 B, ~0%) over 64 blocks (57.4 KiB per block).

| Category | Change |  Delta |     % |     Size | Blocks |
| -------- | -----: | -----: | ----: | -------: | -----: |
| Ours     |    ~0% | +288 B | 99.7% | 3.58 MiB |     58 |
| Native   |   0.0% |    0 B |  0.3% | 9.45 KiB |      6 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 3.59 MiB (100.0%) main at ./programs/zstdcli.c
    └── 3.59 MiB (100.0%) FIO_compressMultipleFilenames at ./programs/fileio.c
        ├── 2.76 MiB (77.0%) FIO_createCResources
        │   ├── 1.5 MiB (41.8%, self 7.0%) AIO_ReadPool_create at ./programs/fileio_asyncio.c
        │   │   └── 1.25 MiB (34.9%) AIO_IOPool_init
        │   │       └── 1.25 MiB (34.8%) AIO_IOPool_createIoJob
        │   ├── 1.26 MiB (35.0%) AIO_WritePool_create at ./programs/fileio_asyncio.c
        │   │   └── 1.26 MiB (35.0%) AIO_IOPool_init
        │   │       └── 1.26 MiB (35.0%, self 69.8% globally) AIO_IOPool_createIoJob
        │   └── 5.13 KiB → 5.16 KiB (0.1%) ZSTD_createCCtx at ./lib/compress/zstd_compress.c
        │       └── 5.13 KiB → 5.16 KiB (0.1%) ZSTD_createCCtx_advanced
        │           └── 5.13 KiB → 5.16 KiB (0.1%) ZSTD_customMalloc at ./lib/common/allocations.h
        └── 845 KiB (23.0%) FIO_compressFilename_srcFile
            └── 841 KiB (22.9%) FIO_compressFilename_dstFile
                └── 836 KiB (22.8%) FIO_compressFilename_internal
                    └── 836 KiB (22.8%) FIO_compressZstdFrame
                        └── 836 KiB (22.8%) ZSTD_compressStream2 at ./lib/compress/zstd_compress.c
                            └── 836 KiB (22.8%) ZSTD_CCtx_init_compressStream2
                                └── 836 KiB (22.8%) ZSTD_compressBegin_internal
                                    └── 836 KiB (22.8%) ZSTD_resetCCtx_internal
                                        └── 836 KiB (22.8%) ZSTD_cwksp_create at ./lib/compress/zstd_cwksp.h
                                            └── 836 KiB (22.8%) ZSTD_customMalloc at ./lib/common/allocations.h
```

## Hottest functions

### Self size

#### Regressions

Functions with the largest increase in bytes held at peak memory within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

##### Ours

| Change |  Delta |     % |          Size | Blocks | Function                      | Location                     |
| -----: | -----: | ----: | ------------: | -----: | ----------------------------- | ---------------------------- |
| +69.6% | +256 B | <0.1% | 368 B → 624 B |      2 | `UTIL_allocateFileNamesTable` | `./programs/util.c`          |
|    ~0% |  +32 B | 22.9% |       841 KiB |      2 | `ZSTD_customMalloc`           | `./lib/common/allocations.h` |

#### Callers

Callers with the largest change in contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `UTIL_allocateFileNamesTable` (`./programs/util.c`)

| Change |  Delta |      % |          Size | Blocks | Caller | Location               |
| -----: | -----: | -----: | ------------: | -----: | ------ | ---------------------- |
| +69.6% | +256 B | 100.0% | 368 B → 624 B |      2 | `main` | `./programs/zstdcli.c` |

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

| Change | Delta |    % |                Size | Blocks | Caller                     | Location                         |
| -----: | ----: | ---: | ------------------: | -----: | -------------------------- | -------------------------------- |
|  +0.6% | +32 B | 0.6% | 5.13 KiB → 5.16 KiB |      1 | `ZSTD_createCCtx_advanced` | `./lib/compress/zstd_compress.c` |

### Total size

Every value includes callees.

#### Regressions

Functions with the largest increase in bytes held at peak memory within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

##### Ours

| Change |  Delta |      % |                Size | Blocks | Function                        | Location                         |
| -----: | -----: | -----: | ------------------: | -----: | ------------------------------- | -------------------------------- |
|    ~0% | +288 B | 100.0% |            3.59 MiB |     64 | `main`                          | `./programs/zstdcli.c`           |
| +59.3% | +256 B |  <0.1% |       432 B → 688 B |      4 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`              |
|    ~0% |  +32 B | 100.0% |            3.59 MiB |     58 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`            |
|    ~0% |  +32 B |  77.0% |            2.76 MiB |     52 | `FIO_createCResources`          | `./programs/fileio.c`            |
|  +0.6% |  +32 B |   0.1% | 5.13 KiB → 5.16 KiB |      1 | `ZSTD_createCCtx`               | `./lib/compress/zstd_compress.c` |
|  +0.6% |  +32 B |   0.1% | 5.13 KiB → 5.16 KiB |      1 | `ZSTD_createCCtx_advanced`      | `./lib/compress/zstd_compress.c` |
|    ~0% |  +32 B |  22.9% |             841 KiB |      2 | `ZSTD_customMalloc`             | `./lib/common/allocations.h`     |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `UTIL_allocateFileNamesTable` (`./programs/util.c`)

| Change |  Delta |      % |          Size | Blocks | Caller | Location               |
| -----: | -----: | -----: | ------------: | -----: | ------ | ---------------------- |
| +59.3% | +256 B | 100.0% | 432 B → 688 B |      4 | `main` | `./programs/zstdcli.c` |

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

| Change | Delta |      % |     Size | Blocks | Caller | Location               |
| -----: | ----: | -----: | -------: | -----: | ------ | ---------------------- |
|    ~0% | +32 B | 100.0% | 3.59 MiB |     58 | `main` | `./programs/zstdcli.c` |

##### `FIO_createCResources` (`./programs/fileio.c`)

| Change | Delta |      % |     Size | Blocks | Caller                          | Location              |
| -----: | ----: | -----: | -------: | -----: | ------------------------------- | --------------------- |
|    ~0% | +32 B | 100.0% | 2.76 MiB |     52 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `ZSTD_createCCtx` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % |                Size | Blocks | Caller                 | Location              |
| -----: | ----: | -----: | ------------------: | -----: | ---------------------- | --------------------- |
|  +0.6% | +32 B | 100.0% | 5.13 KiB → 5.16 KiB |      1 | `FIO_createCResources` | `./programs/fileio.c` |

##### `ZSTD_createCCtx_advanced` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % |                Size | Blocks | Caller            | Location                         |
| -----: | ----: | -----: | ------------------: | -----: | ----------------- | -------------------------------- |
|  +0.6% | +32 B | 100.0% | 5.13 KiB → 5.16 KiB |      1 | `ZSTD_createCCtx` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

| Change | Delta |    % |                Size | Blocks | Caller                     | Location                         |
| -----: | ----: | ---: | ------------------: | -----: | -------------------------- | -------------------------------- |
|  +0.6% | +32 B | 0.6% | 5.13 KiB → 5.16 KiB |      1 | `ZSTD_createCCtx_advanced` | `./lib/compress/zstd_compress.c` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `main` (`./programs/zstdcli.c`)

| Change |  Delta |      % |          Size | Blocks | Callee                          | Location              |
| -----: | -----: | -----: | ------------: | -----: | ------------------------------- | --------------------- |
| +59.3% | +256 B |  <0.1% | 432 B → 688 B |      4 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`   |
|    ~0% |  +32 B | 100.0% |      3.59 MiB |     58 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

| Change | Delta |     % |     Size | Blocks | Callee                 | Location              |
| -----: | ----: | ----: | -------: | -----: | ---------------------- | --------------------- |
|    ~0% | +32 B | 77.0% | 2.76 MiB |     52 | `FIO_createCResources` | `./programs/fileio.c` |

##### `FIO_createCResources` (`./programs/fileio.c`)

| Change | Delta |    % |                Size | Blocks | Callee            | Location                         |
| -----: | ----: | ---: | ------------------: | -----: | ----------------- | -------------------------------- |
|  +0.6% | +32 B | 0.2% | 5.13 KiB → 5.16 KiB |      1 | `ZSTD_createCCtx` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_createCCtx` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % |                Size | Blocks | Callee                     | Location                         |
| -----: | ----: | -----: | ------------------: | -----: | -------------------------- | -------------------------------- |
|  +0.6% | +32 B | 100.0% | 5.13 KiB → 5.16 KiB |      1 | `ZSTD_createCCtx_advanced` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_createCCtx_advanced` (`./lib/compress/zstd_compress.c`)

| Change | Delta |      % |                Size | Blocks | Callee              | Location                     |
| -----: | ----: | -----: | ------------------: | -----: | ------------------- | ---------------------------- |
|  +0.6% | +32 B | 100.0% | 5.13 KiB → 5.16 KiB |      1 | `ZSTD_customMalloc` | `./lib/common/allocations.h` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes held at peak memory in their leaf frame.

Common call stack: `main` (`./programs/zstdcli.c`)

| Change |  Delta |     % |                Size | Blocks | Call stack                                                                                                                                                                                                                |
| -----: | -----: | ----: | ------------------: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +69.6% | +256 B | <0.1% |       368 B → 624 B |      2 | `UTIL_allocateFileNamesTable` (`./programs/util.c`)                                                                                                                                                                       |
|  +0.6% |  +32 B |  0.1% | 5.13 KiB → 5.16 KiB |      1 | `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTD_createCCtx_advanced` (`./lib/compress/zstd_compress.c`) ← `ZSTD_createCCtx` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames` |

# Leaked memory profile diff

Leaked 54 B over 1 block (54 B per block).

| Category | Change | Delta |      % | Size | Blocks |
| -------- | -----: | ----: | -----: | ---: | -----: |
| Ours     |   0.0% |   0 B | 100.0% | 54 B |      1 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

## Call tree

No call path differed in bytes never freed.

## Hottest functions

### Self size

No function differed in bytes never freed within the function body, excluding callees.

### Total size

No function differed in bytes never freed within the function and its callees.

## Hottest call stacks

No call stack differed in bytes never freed in its leaf frame.
