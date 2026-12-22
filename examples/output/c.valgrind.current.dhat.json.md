# Allocated heap profile

Allocated 3.86 MiB over 221 blocks (17.9 KiB per block).

| Category |     % |     Size | Blocks |
| -------- | ----: | -------: | -----: |
| Ours     | 92.8% | 3.58 MiB |     91 |
| Native   |  7.2% |  286 KiB |    130 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 3.86 MiB (100.0%) main at ./programs/zstdcli.c
    └── 3.86 MiB (100.0%) FIO_compressMultipleFilenames at ./programs/fileio.c
        ├── 2.76 MiB (71.6%) FIO_createCResources
        │   ├── 1.5 MiB (38.9%, self 6.5%) AIO_ReadPool_create at ./programs/fileio_asyncio.c
        │   │   └── 1.25 MiB (32.4%) AIO_IOPool_init
        │   │       └── 1.25 MiB (32.4%) AIO_IOPool_createIoJob
        │   └── 1.26 MiB (32.5%) AIO_WritePool_create at ./programs/fileio_asyncio.c
        │       └── 1.26 MiB (32.5%) AIO_IOPool_init
        │           └── 1.26 MiB (32.5%, self 64.9% globally) AIO_IOPool_createIoJob
        └── 1.1 MiB (28.4%) FIO_compressFilename_srcFile
            ├── 979 KiB (24.8%) FIO_compressFilename_dstFile
            │   ├── 836 KiB (21.2%) FIO_compressFilename_internal
            │   │   └── 836 KiB (21.2%) FIO_compressZstdFrame
            │   │       └── 836 KiB (21.2%) ZSTD_compressStream2 at ./lib/compress/zstd_compress.c
            │   │           └── 836 KiB (21.2%) ZSTD_CCtx_init_compressStream2
            │   │               └── 836 KiB (21.2%) ZSTD_compressBegin_internal
            │   │                   └── 836 KiB (21.2%) ZSTD_resetCCtx_internal
            │   │                       └── 836 KiB (21.2%) ZSTD_cwksp_create at ./lib/compress/zstd_cwksp.h
            │   │                           └── 836 KiB (21.2%) ZSTD_customMalloc at ./lib/common/allocations.h
            │   └── 143 KiB (3.6%) FIO_openDstFile
            │       ├── 128 KiB (3.2%) setvbuf at libio/libio/iosetvbuf.c
            │       │   └── 128 KiB (3.2%) _IO_file_doallocate at libio/libio/filedoalloc.c
            │       └── 14.8 KiB (0.4%) fdopen@@GLIBC_2.17 at libio/libio/iofdopen.c
            ├── 128 KiB (3.2%) AIO_ReadPool_setFile at ./programs/fileio_asyncio.c
            │   └── 128 KiB (3.2%) AIO_ReadPool_startReading
            │       └── 128 KiB (3.2%) AIO_ReadPool_enqueueRead
            │           └── 128 KiB (3.2%) AIO_IOPool_enqueueJob
            │               └── 128 KiB (3.2%) AIO_ReadPool_executeReadJob
            │                   └── 128 KiB (3.2%) fread at libio/libio/iofread.c
            │                       └── 128 KiB (3.2%) _IO_file_xsgetn at libio/libio/fileops.c
            │                           └── 128 KiB (3.2%) _IO_doallocbuf at libio/libio/genops.c
            │                               └── … 128 KiB (3.2%, self 6.5% globally) _IO_file_doallocate at libio/libio/filedoalloc.c
            └── 14.8 KiB (0.4%) FIO_openSrcFile
                └── 14.8 KiB (0.4%) __fopen_internal at libio/libio/iofopen.c
```

## Hottest functions

### Self size

Functions with the most bytes allocated within the function body, excluding callees.

|     % |     Size | Blocks | Function                        | Location                      |
| ----: | -------: | -----: | ------------------------------- | ----------------------------- |
| 64.9% | 2.51 MiB |     40 | `AIO_IOPool_createIoJob`        | `./programs/fileio_asyncio.c` |
| 21.3% |  841 KiB |      2 | `ZSTD_customMalloc`             | `./lib/common/allocations.h`  |
|  6.5% |  256 KiB |      2 | `AIO_ReadPool_create`           | `./programs/fileio_asyncio.c` |
|  6.5% |  256 KiB |     64 | `_IO_file_doallocate`           | `libio/libio/filedoalloc.c`   |
|  0.4% | 14.8 KiB |     32 | `__fopen_internal`              | `libio/libio/iofopen.c`       |
|  0.4% | 14.8 KiB |     32 | `fdopen@@GLIBC_2.17`            | `libio/libio/iofdopen.c`      |
| <0.1% |    800 B |     32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
| <0.1% |    800 B |      6 | `ZSTD_customCalloc`             | `./lib/common/allocations.h`  |
| <0.1% |    624 B |      2 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`           |
| <0.1% |    544 B |      2 | `calloc`                        | `include/rtld-malloc.h`       |
| <0.1% |    256 B |      1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
| <0.1% |    192 B |      1 | `AIO_WritePool_create`          | `./programs/fileio_asyncio.c` |
| <0.1% |    136 B |      1 | `FIO_createPreferences`         | `./programs/fileio.c`         |
| <0.1% |     64 B |      2 | `UTIL_assembleFileNamesTable2`  | `./programs/util.c`           |
| <0.1% |     54 B |      1 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
| <0.1% |     40 B |      1 | `FIO_createContext`             | `./programs/fileio.c`         |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Ours

|     % |     Size | Blocks | Function                        | Location                      |
| ----: | -------: | -----: | ------------------------------- | ----------------------------- |
| 64.9% | 2.51 MiB |     40 | `AIO_IOPool_createIoJob`        | `./programs/fileio_asyncio.c` |
| 21.3% |  841 KiB |      2 | `ZSTD_customMalloc`             | `./lib/common/allocations.h`  |
|  6.5% |  256 KiB |      2 | `AIO_ReadPool_create`           | `./programs/fileio_asyncio.c` |
| <0.1% |    800 B |     32 | `FIO_createFilename_fromOutDir` | `./programs/fileio.c`         |
| <0.1% |    800 B |      6 | `ZSTD_customCalloc`             | `./lib/common/allocations.h`  |
| <0.1% |    624 B |      2 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`           |
| <0.1% |    256 B |      1 | `FIO_checkFilenameCollisions`   | `./programs/fileio.c`         |
| <0.1% |    192 B |      1 | `AIO_WritePool_create`          | `./programs/fileio_asyncio.c` |
| <0.1% |    136 B |      1 | `FIO_createPreferences`         | `./programs/fileio.c`         |
| <0.1% |     64 B |      2 | `UTIL_assembleFileNamesTable2`  | `./programs/util.c`           |
| <0.1% |     54 B |      1 | `FIO_determineCompressedName`   | `./programs/fileio.c`         |
| <0.1% |     40 B |      1 | `FIO_createContext`             | `./programs/fileio.c`         |

##### Native

|     % |     Size | Blocks | Function              | Location                    |
| ----: | -------: | -----: | --------------------- | --------------------------- |
|  6.5% |  256 KiB |     64 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |
|  0.4% | 14.8 KiB |     32 | `__fopen_internal`    | `libio/libio/iofopen.c`     |
|  0.4% | 14.8 KiB |     32 | `fdopen@@GLIBC_2.17`  | `libio/libio/iofdopen.c`    |
| <0.1% |    544 B |      2 | `calloc`              | `include/rtld-malloc.h`     |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`)

|      % |     Size | Blocks | Caller            | Location                      |
| -----: | -------: | -----: | ----------------- | ----------------------------- |
| 100.0% | 2.51 MiB |     40 | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

|     % |     Size | Blocks | Caller                     | Location                         |
| ----: | -------: | -----: | -------------------------- | -------------------------------- |
| 99.4% |  836 KiB |      1 | `ZSTD_cwksp_create`        | `./lib/compress/zstd_cwksp.h`    |
|  0.6% | 5.16 KiB |      1 | `ZSTD_createCCtx_advanced` | `./lib/compress/zstd_compress.c` |

##### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|      % |    Size | Blocks | Caller                 | Location              |
| -----: | ------: | -----: | ---------------------- | --------------------- |
| 100.0% | 256 KiB |      2 | `FIO_createCResources` | `./programs/fileio.c` |

##### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|     % |    Size | Blocks | Caller           | Location                  |
| ----: | ------: | -----: | ---------------- | ------------------------- |
| 50.0% | 128 KiB |     32 | `_IO_doallocbuf` | `libio/libio/genops.c`    |
| 50.0% | 128 KiB |     32 | `setvbuf`        | `libio/libio/iosetvbuf.c` |

##### `__fopen_internal` (`libio/libio/iofopen.c`)

|      % |     Size | Blocks | Caller            | Location              |
| -----: | -------: | -----: | ----------------- | --------------------- |
| 100.0% | 14.8 KiB |     32 | `FIO_openSrcFile` | `./programs/fileio.c` |

##### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|      % |     Size | Blocks | Caller            | Location              |
| -----: | -------: | -----: | ----------------- | --------------------- |
| 100.0% | 14.8 KiB |     32 | `FIO_openDstFile` | `./programs/fileio.c` |

##### `FIO_createFilename_fromOutDir` (`./programs/fileio.c`)

|      % |  Size | Blocks | Caller                        | Location              |
| -----: | ----: | -----: | ----------------------------- | --------------------- |
| 100.0% | 800 B |     32 | `FIO_determineCompressedName` | `./programs/fileio.c` |

##### `ZSTD_customCalloc` (`./lib/common/allocations.h`)

|      % |  Size | Blocks | Caller              | Location                     |
| -----: | ----: | -----: | ------------------- | ---------------------------- |
| 100.0% | 800 B |      6 | `ZSTD_customCalloc` | `./lib/common/allocations.h` |

##### `UTIL_allocateFileNamesTable` (`./programs/util.c`)

|      % |  Size | Blocks | Caller | Location               |
| -----: | ----: | -----: | ------ | ---------------------- |
| 100.0% | 624 B |      2 | `main` | `./programs/zstdcli.c` |

##### `calloc` (`include/rtld-malloc.h`)

|      % |  Size | Blocks | Caller         | Location           |
| -----: | ----: | -----: | -------------- | ------------------ |
| 100.0% | 544 B |      2 | `allocate_dtv` | `elf/elf/dl-tls.c` |

##### `FIO_checkFilenameCollisions` (`./programs/fileio.c`)

|      % |  Size | Blocks | Caller                          | Location              |
| -----: | ----: | -----: | ------------------------------- | --------------------- |
| 100.0% | 256 B |      1 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|      % |  Size | Blocks | Caller                 | Location              |
| -----: | ----: | -----: | ---------------------- | --------------------- |
| 100.0% | 192 B |      1 | `FIO_createCResources` | `./programs/fileio.c` |

##### `FIO_createPreferences` (`./programs/fileio.c`)

|      % |  Size | Blocks | Caller | Location               |
| -----: | ----: | -----: | ------ | ---------------------- |
| 100.0% | 136 B |      1 | `main` | `./programs/zstdcli.c` |

##### `UTIL_assembleFileNamesTable2` (`./programs/util.c`)

|      % | Size | Blocks | Caller                        | Location            |
| -----: | ---: | -----: | ----------------------------- | ------------------- |
| 100.0% | 64 B |      2 | `UTIL_assembleFileNamesTable` | `./programs/util.c` |

##### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Size | Blocks | Caller                          | Location              |
| -----: | ---: | -----: | ------------------------------- | --------------------- |
| 100.0% | 54 B |      1 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `FIO_createContext` (`./programs/fileio.c`)

|      % | Size | Blocks | Caller | Location               |
| -----: | ---: | -----: | ------ | ---------------------- |
| 100.0% | 40 B |      1 | `main` | `./programs/zstdcli.c` |

### Total size

Functions with the most bytes allocated within the function and its callees. Every value includes callees.

|      % |     Size | Blocks | Function                         | Location                         |
| -----: | -------: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 3.86 MiB |    221 | `main`                           | `./programs/zstdcli.c`           |
| 100.0% | 3.86 MiB |    215 | `FIO_compressMultipleFilenames`  | `./programs/fileio.c`            |
|  71.6% | 2.76 MiB |     52 | `FIO_createCResources`           | `./programs/fileio.c`            |
|  65.0% | 2.51 MiB |     48 | `AIO_IOPool_init`                | `./programs/fileio_asyncio.c`    |
|  64.9% | 2.51 MiB |     40 | `AIO_IOPool_createIoJob`         | `./programs/fileio_asyncio.c`    |
|  38.9% |  1.5 MiB |     26 | `AIO_ReadPool_create`            | `./programs/fileio_asyncio.c`    |
|  32.5% | 1.26 MiB |     25 | `AIO_WritePool_create`           | `./programs/fileio_asyncio.c`    |
|  28.4% |  1.1 MiB |    129 | `FIO_compressFilename_srcFile`   | `./programs/fileio.c`            |
|  24.8% |  979 KiB |     65 | `FIO_compressFilename_dstFile`   | `./programs/fileio.c`            |
|  21.3% |  841 KiB |      2 | `ZSTD_customMalloc`              | `./lib/common/allocations.h`     |
|  21.2% |  836 KiB |      1 | `FIO_compressFilename_internal`  | `./programs/fileio.c`            |
|  21.2% |  836 KiB |      1 | `FIO_compressZstdFrame`          | `./programs/fileio.c`            |
|  21.2% |  836 KiB |      1 | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |
|  21.2% |  836 KiB |      1 | `ZSTD_compressBegin_internal`    | `./lib/compress/zstd_compress.c` |
|  21.2% |  836 KiB |      1 | `ZSTD_compressStream2`           | `./lib/compress/zstd_compress.c` |
|  21.2% |  836 KiB |      1 | `ZSTD_cwksp_create`              | `./lib/compress/zstd_cwksp.h`    |
|  21.2% |  836 KiB |      1 | `ZSTD_resetCCtx_internal`        | `./lib/compress/zstd_compress.c` |
|   6.5% |  256 KiB |     64 | `_IO_file_doallocate`            | `libio/libio/filedoalloc.c`      |
|   3.6% |  143 KiB |     64 | `FIO_openDstFile`                | `./programs/fileio.c`            |
|   3.2% |  128 KiB |     32 | `AIO_IOPool_enqueueJob`          | `./programs/fileio_asyncio.c`    |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Ours

|      % |     Size | Blocks | Function                         | Location                         |
| -----: | -------: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 3.86 MiB |    221 | `main`                           | `./programs/zstdcli.c`           |
| 100.0% | 3.86 MiB |    215 | `FIO_compressMultipleFilenames`  | `./programs/fileio.c`            |
|  71.6% | 2.76 MiB |     52 | `FIO_createCResources`           | `./programs/fileio.c`            |
|  65.0% | 2.51 MiB |     48 | `AIO_IOPool_init`                | `./programs/fileio_asyncio.c`    |
|  64.9% | 2.51 MiB |     40 | `AIO_IOPool_createIoJob`         | `./programs/fileio_asyncio.c`    |
|  38.9% |  1.5 MiB |     26 | `AIO_ReadPool_create`            | `./programs/fileio_asyncio.c`    |
|  32.5% | 1.26 MiB |     25 | `AIO_WritePool_create`           | `./programs/fileio_asyncio.c`    |
|  28.4% |  1.1 MiB |    129 | `FIO_compressFilename_srcFile`   | `./programs/fileio.c`            |
|  24.8% |  979 KiB |     65 | `FIO_compressFilename_dstFile`   | `./programs/fileio.c`            |
|  21.3% |  841 KiB |      2 | `ZSTD_customMalloc`              | `./lib/common/allocations.h`     |
|  21.2% |  836 KiB |      1 | `FIO_compressFilename_internal`  | `./programs/fileio.c`            |
|  21.2% |  836 KiB |      1 | `FIO_compressZstdFrame`          | `./programs/fileio.c`            |
|  21.2% |  836 KiB |      1 | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |
|  21.2% |  836 KiB |      1 | `ZSTD_compressBegin_internal`    | `./lib/compress/zstd_compress.c` |
|  21.2% |  836 KiB |      1 | `ZSTD_compressStream2`           | `./lib/compress/zstd_compress.c` |
|  21.2% |  836 KiB |      1 | `ZSTD_cwksp_create`              | `./lib/compress/zstd_cwksp.h`    |
|  21.2% |  836 KiB |      1 | `ZSTD_resetCCtx_internal`        | `./lib/compress/zstd_compress.c` |
|   3.6% |  143 KiB |     64 | `FIO_openDstFile`                | `./programs/fileio.c`            |
|   3.2% |  128 KiB |     32 | `AIO_IOPool_enqueueJob`          | `./programs/fileio_asyncio.c`    |
|   3.2% |  128 KiB |     32 | `AIO_ReadPool_enqueueRead`       | `./programs/fileio_asyncio.c`    |

##### Native

|     % |     Size | Blocks | Function                     | Location                     |
| ----: | -------: | -----: | ---------------------------- | ---------------------------- |
|  6.5% |  256 KiB |     64 | `_IO_file_doallocate`        | `libio/libio/filedoalloc.c`  |
|  3.2% |  128 KiB |     32 | `_IO_doallocbuf`             | `libio/libio/genops.c`       |
|  3.2% |  128 KiB |     32 | `_IO_file_xsgetn`            | `libio/libio/fileops.c`      |
|  3.2% |  128 KiB |     32 | `fread`                      | `libio/libio/iofread.c`      |
|  3.2% |  128 KiB |     32 | `setvbuf`                    | `libio/libio/iosetvbuf.c`    |
|  0.4% | 14.8 KiB |     32 | `__fopen_internal`           | `libio/libio/iofopen.c`      |
|  0.4% | 14.8 KiB |     32 | `fdopen@@GLIBC_2.17`         | `libio/libio/iofdopen.c`     |
| <0.1% |    544 B |      2 | `_dl_allocate_tls`           | `elf/elf/dl-tls.c`           |
| <0.1% |    544 B |      2 | `allocate_dtv`               | `elf/elf/dl-tls.c`           |
| <0.1% |    544 B |      2 | `allocate_stack`             | `nptl/nptl/allocatestack.c`  |
| <0.1% |    544 B |      2 | `calloc`                     | `include/rtld-malloc.h`      |
| <0.1% |    544 B |      2 | `pthread_create@@GLIBC_2.34` | `nptl/nptl/pthread_create.c` |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % |     Size | Blocks | Caller | Location               |
| -----: | -------: | -----: | ------ | ---------------------- |
| 100.0% | 3.86 MiB |    215 | `main` | `./programs/zstdcli.c` |

##### `FIO_createCResources` (`./programs/fileio.c`)

|      % |     Size | Blocks | Caller                          | Location              |
| -----: | -------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 2.76 MiB |     52 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|     % |     Size | Blocks | Caller                 | Location                      |
| ----: | -------: | -----: | ---------------------- | ----------------------------- |
| 50.1% | 1.26 MiB |     24 | `AIO_WritePool_create` | `./programs/fileio_asyncio.c` |
| 49.9% | 1.25 MiB |     24 | `AIO_ReadPool_create`  | `./programs/fileio_asyncio.c` |

##### `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`)

|      % |     Size | Blocks | Caller            | Location                      |
| -----: | -------: | -----: | ----------------- | ----------------------------- |
| 100.0% | 2.51 MiB |     40 | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|      % |    Size | Blocks | Caller                 | Location              |
| -----: | ------: | -----: | ---------------------- | --------------------- |
| 100.0% | 1.5 MiB |     26 | `FIO_createCResources` | `./programs/fileio.c` |

##### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|      % |     Size | Blocks | Caller                 | Location              |
| -----: | -------: | -----: | ---------------------- | --------------------- |
| 100.0% | 1.26 MiB |     25 | `FIO_createCResources` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % |    Size | Blocks | Caller                          | Location              |
| -----: | ------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 1.1 MiB |    129 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|      % |    Size | Blocks | Caller                         | Location              |
| -----: | ------: | -----: | ------------------------------ | --------------------- |
| 100.0% | 979 KiB |     65 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

|     % |     Size | Blocks | Caller                     | Location                         |
| ----: | -------: | -----: | -------------------------- | -------------------------------- |
| 99.4% |  836 KiB |      1 | `ZSTD_cwksp_create`        | `./lib/compress/zstd_cwksp.h`    |
|  0.6% | 5.16 KiB |      1 | `ZSTD_createCCtx_advanced` | `./lib/compress/zstd_compress.c` |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|      % |    Size | Blocks | Caller                         | Location              |
| -----: | ------: | -----: | ------------------------------ | --------------------- |
| 100.0% | 836 KiB |      1 | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|      % |    Size | Blocks | Caller                          | Location              |
| -----: | ------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 836 KiB |      1 | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Caller                 | Location                         |
| -----: | ------: | -----: | ---------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressBegin_internal` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Caller                           | Location                         |
| -----: | ------: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Caller                  | Location              |
| -----: | ------: | -----: | ----------------------- | --------------------- |
| 100.0% | 836 KiB |      1 | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `ZSTD_cwksp_create` (`./lib/compress/zstd_cwksp.h`)

|      % |    Size | Blocks | Caller                    | Location                         |
| -----: | ------: | -----: | ------------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_resetCCtx_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_resetCCtx_internal` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Caller                        | Location                         |
| -----: | ------: | -----: | ----------------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_compressBegin_internal` | `./lib/compress/zstd_compress.c` |

##### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|     % |    Size | Blocks | Caller           | Location                  |
| ----: | ------: | -----: | ---------------- | ------------------------- |
| 50.0% | 128 KiB |     32 | `_IO_doallocbuf` | `libio/libio/genops.c`    |
| 50.0% | 128 KiB |     32 | `setvbuf`        | `libio/libio/iosetvbuf.c` |

##### `FIO_openDstFile` (`./programs/fileio.c`)

|      % |    Size | Blocks | Caller                         | Location              |
| -----: | ------: | -----: | ------------------------------ | --------------------- |
| 100.0% | 143 KiB |     64 | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `AIO_IOPool_enqueueJob` (`./programs/fileio_asyncio.c`)

|      % |    Size | Blocks | Caller                     | Location                      |
| -----: | ------: | -----: | -------------------------- | ----------------------------- |
| 100.0% | 128 KiB |     32 | `AIO_ReadPool_enqueueRead` | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_enqueueRead` (`./programs/fileio_asyncio.c`)

|      % |    Size | Blocks | Caller                      | Location                      |
| -----: | ------: | -----: | --------------------------- | ----------------------------- |
| 100.0% | 128 KiB |     32 | `AIO_ReadPool_startReading` | `./programs/fileio_asyncio.c` |

##### `_IO_doallocbuf` (`libio/libio/genops.c`)

|      % |    Size | Blocks | Caller            | Location                |
| -----: | ------: | -----: | ----------------- | ----------------------- |
| 100.0% | 128 KiB |     32 | `_IO_doallocbuf`  | `libio/libio/genops.c`  |
| 100.0% | 128 KiB |     32 | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

##### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|      % |    Size | Blocks | Caller  | Location                |
| -----: | ------: | -----: | ------- | ----------------------- |
| 100.0% | 128 KiB |     32 | `fread` | `libio/libio/iofread.c` |

##### `fread` (`libio/libio/iofread.c`)

|      % |    Size | Blocks | Caller                        | Location                      |
| -----: | ------: | -----: | ----------------------------- | ----------------------------- |
| 100.0% | 128 KiB |     32 | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

##### `setvbuf` (`libio/libio/iosetvbuf.c`)

|      % |    Size | Blocks | Caller            | Location              |
| -----: | ------: | -----: | ----------------- | --------------------- |
| 100.0% | 128 KiB |     32 | `FIO_openDstFile` | `./programs/fileio.c` |

##### `__fopen_internal` (`libio/libio/iofopen.c`)

|      % |     Size | Blocks | Caller            | Location              |
| -----: | -------: | -----: | ----------------- | --------------------- |
| 100.0% | 14.8 KiB |     32 | `FIO_openSrcFile` | `./programs/fileio.c` |

##### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|      % |     Size | Blocks | Caller            | Location              |
| -----: | -------: | -----: | ----------------- | --------------------- |
| 100.0% | 14.8 KiB |     32 | `FIO_openDstFile` | `./programs/fileio.c` |

##### `_dl_allocate_tls` (`elf/elf/dl-tls.c`)

|      % |  Size | Blocks | Caller           | Location                    |
| -----: | ----: | -----: | ---------------- | --------------------------- |
| 100.0% | 544 B |      2 | `allocate_stack` | `nptl/nptl/allocatestack.c` |

##### `allocate_dtv` (`elf/elf/dl-tls.c`)

|      % |  Size | Blocks | Caller             | Location           |
| -----: | ----: | -----: | ------------------ | ------------------ |
| 100.0% | 544 B |      2 | `_dl_allocate_tls` | `elf/elf/dl-tls.c` |

##### `allocate_stack` (`nptl/nptl/allocatestack.c`)

|      % |  Size | Blocks | Caller                       | Location                     |
| -----: | ----: | -----: | ---------------------------- | ---------------------------- |
| 100.0% | 544 B |      2 | `pthread_create@@GLIBC_2.34` | `nptl/nptl/pthread_create.c` |

##### `calloc` (`include/rtld-malloc.h`)

|      % |  Size | Blocks | Caller         | Location           |
| -----: | ----: | -----: | -------------- | ------------------ |
| 100.0% | 544 B |      2 | `allocate_dtv` | `elf/elf/dl-tls.c` |

##### `pthread_create@@GLIBC_2.34` (`nptl/nptl/pthread_create.c`)

|      % |  Size | Blocks | Caller                 | Location              |
| -----: | ----: | -----: | ---------------------- | --------------------- |
| 100.0% | 544 B |      2 | `POOL_create_advanced` | `./lib/common/pool.c` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `main` (`./programs/zstdcli.c`)

|      % |     Size | Blocks | Callee                          | Location              |
| -----: | -------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 3.86 MiB |    215 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |
|  <0.1% |    688 B |      4 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`   |
|  <0.1% |    136 B |      1 | `FIO_createPreferences`         | `./programs/fileio.c` |
|  <0.1% |     40 B |      1 | `FIO_createContext`             | `./programs/fileio.c` |

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % |     Size | Blocks | Callee                         | Location              |
| ----: | -------: | -----: | ------------------------------ | --------------------- |
| 71.6% | 2.76 MiB |     52 | `FIO_createCResources`         | `./programs/fileio.c` |
| 28.4% |  1.1 MiB |    129 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
| <0.1% |    854 B |     33 | `FIO_determineCompressedName`  | `./programs/fileio.c` |
| <0.1% |    256 B |      1 | `FIO_checkFilenameCollisions`  | `./programs/fileio.c` |

##### `FIO_createCResources` (`./programs/fileio.c`)

|     % |     Size | Blocks | Callee                 | Location                         |
| ----: | -------: | -----: | ---------------------- | -------------------------------- |
| 54.3% |  1.5 MiB |     26 | `AIO_ReadPool_create`  | `./programs/fileio_asyncio.c`    |
| 45.5% | 1.26 MiB |     25 | `AIO_WritePool_create` | `./programs/fileio_asyncio.c`    |
|  0.2% | 5.16 KiB |      1 | `ZSTD_createCCtx`      | `./lib/compress/zstd_compress.c` |

##### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|     % |     Size | Blocks | Callee                        | Location                      |
| ----: | -------: | -----: | ----------------------------- | ----------------------------- |
| 99.9% | 2.51 MiB |     40 | `AIO_IOPool_createIoJob`      | `./programs/fileio_asyncio.c` |
|  0.1% | 1.31 KiB |      8 | `AIO_IOPool_createThreadPool` | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|     % |     Size | Blocks | Callee            | Location                      |
| ----: | -------: | -----: | ----------------- | ----------------------------- |
| 83.3% | 1.25 MiB |     24 | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

##### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|      % |     Size | Blocks | Callee            | Location                      |
| -----: | -------: | -----: | ----------------- | ----------------------------- |
| 100.0% | 1.26 MiB |     24 | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|     % |     Size | Blocks | Callee                         | Location                      |
| ----: | -------: | -----: | ------------------------------ | ----------------------------- |
| 87.3% |  979 KiB |     65 | `FIO_compressFilename_dstFile` | `./programs/fileio.c`         |
| 11.4% |  128 KiB |     32 | `AIO_ReadPool_setFile`         | `./programs/fileio_asyncio.c` |
|  1.3% | 14.8 KiB |     32 | `FIO_openSrcFile`              | `./programs/fileio.c`         |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|     % |    Size | Blocks | Callee                          | Location              |
| ----: | ------: | -----: | ------------------------------- | --------------------- |
| 85.4% | 836 KiB |      1 | `FIO_compressFilename_internal` | `./programs/fileio.c` |
| 14.6% | 143 KiB |     64 | `FIO_openDstFile`               | `./programs/fileio.c` |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|      % |    Size | Blocks | Callee                  | Location              |
| -----: | ------: | -----: | ----------------------- | --------------------- |
| 100.0% | 836 KiB |      1 | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|      % |    Size | Blocks | Callee                 | Location                         |
| -----: | ------: | -----: | ---------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Callee                        | Location                         |
| -----: | ------: | -----: | ----------------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_compressBegin_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressBegin_internal` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Callee                    | Location                         |
| -----: | ------: | -----: | ------------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_resetCCtx_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Callee                           | Location                         |
| -----: | ------: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_cwksp_create` (`./lib/compress/zstd_cwksp.h`)

|      % |    Size | Blocks | Callee              | Location                     |
| -----: | ------: | -----: | ------------------- | ---------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_customMalloc` | `./lib/common/allocations.h` |

##### `ZSTD_resetCCtx_internal` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Callee              | Location                      |
| -----: | ------: | -----: | ------------------- | ----------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_cwksp_create` | `./lib/compress/zstd_cwksp.h` |

##### `FIO_openDstFile` (`./programs/fileio.c`)

|     % |     Size | Blocks | Callee               | Location                  |
| ----: | -------: | -----: | -------------------- | ------------------------- |
| 89.7% |  128 KiB |     32 | `setvbuf`            | `libio/libio/iosetvbuf.c` |
| 10.3% | 14.8 KiB |     32 | `fdopen@@GLIBC_2.17` | `libio/libio/iofdopen.c`  |

##### `AIO_IOPool_enqueueJob` (`./programs/fileio_asyncio.c`)

|      % |    Size | Blocks | Callee                        | Location                      |
| -----: | ------: | -----: | ----------------------------- | ----------------------------- |
| 100.0% | 128 KiB |     32 | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_enqueueRead` (`./programs/fileio_asyncio.c`)

|      % |    Size | Blocks | Callee                  | Location                      |
| -----: | ------: | -----: | ----------------------- | ----------------------------- |
| 100.0% | 128 KiB |     32 | `AIO_IOPool_enqueueJob` | `./programs/fileio_asyncio.c` |

##### `_IO_doallocbuf` (`libio/libio/genops.c`)

|      % |    Size | Blocks | Callee                | Location                    |
| -----: | ------: | -----: | --------------------- | --------------------------- |
| 100.0% | 128 KiB |     32 | `_IO_doallocbuf`      | `libio/libio/genops.c`      |
| 100.0% | 128 KiB |     32 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

##### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|      % |    Size | Blocks | Callee           | Location               |
| -----: | ------: | -----: | ---------------- | ---------------------- |
| 100.0% | 128 KiB |     32 | `_IO_doallocbuf` | `libio/libio/genops.c` |

##### `fread` (`libio/libio/iofread.c`)

|      % |    Size | Blocks | Callee            | Location                |
| -----: | ------: | -----: | ----------------- | ----------------------- |
| 100.0% | 128 KiB |     32 | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

##### `setvbuf` (`libio/libio/iosetvbuf.c`)

|      % |    Size | Blocks | Callee                | Location                    |
| -----: | ------: | -----: | --------------------- | --------------------------- |
| 100.0% | 128 KiB |     32 | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

##### `_dl_allocate_tls` (`elf/elf/dl-tls.c`)

|      % |  Size | Blocks | Callee         | Location           |
| -----: | ----: | -----: | -------------- | ------------------ |
| 100.0% | 544 B |      2 | `allocate_dtv` | `elf/elf/dl-tls.c` |

##### `allocate_dtv` (`elf/elf/dl-tls.c`)

|      % |  Size | Blocks | Callee   | Location                |
| -----: | ----: | -----: | -------- | ----------------------- |
| 100.0% | 544 B |      2 | `calloc` | `include/rtld-malloc.h` |

##### `allocate_stack` (`nptl/nptl/allocatestack.c`)

|      % |  Size | Blocks | Callee             | Location           |
| -----: | ----: | -----: | ------------------ | ------------------ |
| 100.0% | 544 B |      2 | `_dl_allocate_tls` | `elf/elf/dl-tls.c` |

##### `pthread_create@@GLIBC_2.34` (`nptl/nptl/pthread_create.c`)

|      % |  Size | Blocks | Callee           | Location                    |
| -----: | ----: | -----: | ---------------- | --------------------------- |
| 100.0% | 544 B |      2 | `allocate_stack` | `nptl/nptl/allocatestack.c` |

## Hottest call stacks

Call stacks with the most bytes allocated in their leaf frame.

Common call stack: `main` (`./programs/zstdcli.c`)

|     % |     Size | Blocks | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----: | -------: | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 32.5% | 1.26 MiB |     20 | `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_WritePool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                      |
| 32.4% | 1.25 MiB |     20 | `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_ReadPool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                       |
| 21.2% |  836 KiB |      1 | `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTD_cwksp_create` (`./lib/compress/zstd_cwksp.h`) ← `ZSTD_resetCCtx_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressBegin_internal` ← `ZSTD_CCtx_init_compressStream2` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` ← `FIO_compressMultipleFilenames`                   |
|  6.5% |  256 KiB |      2 | `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`) ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                                                                      |
|  3.2% |  128 KiB |     32 | `_IO_file_doallocate` (`libio/libio/filedoalloc.c`) ← `_IO_doallocbuf` (`libio/libio/genops.c`) ← `_IO_doallocbuf` ← `_IO_file_xsgetn` (`libio/libio/fileops.c`) ← `fread` (`libio/libio/iofread.c`) ← `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_enqueueJob` ← `AIO_ReadPool_enqueueRead` ← `AIO_ReadPool_startReading` ← `AIO_ReadPool_setFile` ← `FIO_compressFilename_srcFile` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames` |
|  3.2% |  128 KiB |     32 | `_IO_file_doallocate` (`libio/libio/filedoalloc.c`) ← `setvbuf` (`libio/libio/iosetvbuf.c`) ← `FIO_openDstFile` (`./programs/fileio.c`) ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                   |
|  0.4% | 14.8 KiB |     32 | `__fopen_internal` (`libio/libio/iofopen.c`) ← `FIO_openSrcFile` (`./programs/fileio.c`) ← `FIO_compressFilename_srcFile` ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                                                   |
|  0.4% | 14.8 KiB |     32 | `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`) ← `FIO_openDstFile` (`./programs/fileio.c`) ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                               |
|  0.1% | 5.16 KiB |      1 | `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTD_createCCtx_advanced` (`./lib/compress/zstd_compress.c`) ← `ZSTD_createCCtx` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                     |
| <0.1% |    800 B |     32 | `FIO_createFilename_fromOutDir` (`./programs/fileio.c`) ← `FIO_determineCompressedName` ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                                                                                     |
| <0.1% |    624 B |      2 | `UTIL_allocateFileNamesTable` (`./programs/util.c`)                                                                                                                                                                                                                                                                                                                                                                                                                           |
| <0.1% |    400 B |      3 | `ZSTD_customCalloc` (`./lib/common/allocations.h`) ← `ZSTD_customCalloc` ← `POOL_create_advanced` (`./lib/common/pool.c`) ← `POOL_create` ← `AIO_IOPool_createThreadPool` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_ReadPool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                      |
| <0.1% |    400 B |      3 | `ZSTD_customCalloc` (`./lib/common/allocations.h`) ← `ZSTD_customCalloc` ← `POOL_create_advanced` (`./lib/common/pool.c`) ← `POOL_create` ← `AIO_IOPool_createThreadPool` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_WritePool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                     |
| <0.1% |    272 B |      1 | `calloc` (`include/rtld-malloc.h`) ← `allocate_dtv` (`elf/elf/dl-tls.c`) ← `_dl_allocate_tls` ← `allocate_stack` (`nptl/nptl/allocatestack.c`) ← `pthread_create@@GLIBC_2.34` (`nptl/nptl/pthread_create.c`) ← `POOL_create_advanced` (`./lib/common/pool.c`) ← `POOL_create` ← `AIO_IOPool_createThreadPool` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_ReadPool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`  |
| <0.1% |    272 B |      1 | `calloc` (`include/rtld-malloc.h`) ← `allocate_dtv` (`elf/elf/dl-tls.c`) ← `_dl_allocate_tls` ← `allocate_stack` (`nptl/nptl/allocatestack.c`) ← `pthread_create@@GLIBC_2.34` (`nptl/nptl/pthread_create.c`) ← `POOL_create_advanced` (`./lib/common/pool.c`) ← `POOL_create` ← `AIO_IOPool_createThreadPool` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_WritePool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames` |
| <0.1% |    256 B |      1 | `FIO_checkFilenameCollisions` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                                                                                                                       |
| <0.1% |    192 B |      1 | `AIO_WritePool_create` (`./programs/fileio_asyncio.c`) ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                                                                     |
| <0.1% |    136 B |      1 | `FIO_createPreferences` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                               |
| <0.1% |     64 B |      2 | `UTIL_assembleFileNamesTable2` (`./programs/util.c`) ← `UTIL_assembleFileNamesTable` ← `UTIL_allocateFileNamesTable`                                                                                                                                                                                                                                                                                                                                                          |
| <0.1% |     54 B |      1 | `FIO_determineCompressedName` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                                                                                                                       |

# Peak memory profile

Held 3.59 MiB over 64 blocks (57.4 KiB per block).

| Category |     % |     Size | Blocks |
| -------- | ----: | -------: | -----: |
| Ours     | 99.7% | 3.58 MiB |     58 |
| Native   |  0.3% | 9.45 KiB |      6 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 3.59 MiB (100.0%) main at ./programs/zstdcli.c
    └── 3.59 MiB (100.0%) FIO_compressMultipleFilenames at ./programs/fileio.c
        ├── 2.76 MiB (77.0%) FIO_createCResources
        │   ├── 1.5 MiB (41.8%, self 7.0%) AIO_ReadPool_create at ./programs/fileio_asyncio.c
        │   │   └── 1.25 MiB (34.9%) AIO_IOPool_init
        │   │       └── 1.25 MiB (34.8%) AIO_IOPool_createIoJob
        │   └── 1.26 MiB (35.0%) AIO_WritePool_create at ./programs/fileio_asyncio.c
        │       └── 1.26 MiB (35.0%) AIO_IOPool_init
        │           └── 1.26 MiB (35.0%, self 69.8% globally) AIO_IOPool_createIoJob
        └── 845 KiB (23.0%) FIO_compressFilename_srcFile
            ├── 841 KiB (22.9%) FIO_compressFilename_dstFile
            │   └── 836 KiB (22.8%) FIO_compressFilename_internal
            │       └── 836 KiB (22.8%) FIO_compressZstdFrame
            │           └── 836 KiB (22.8%) ZSTD_compressStream2 at ./lib/compress/zstd_compress.c
            │               └── 836 KiB (22.8%) ZSTD_CCtx_init_compressStream2
            │                   └── 836 KiB (22.8%) ZSTD_compressBegin_internal
            │                       └── 836 KiB (22.8%) ZSTD_resetCCtx_internal
            │                           └── 836 KiB (22.8%) ZSTD_cwksp_create at ./lib/compress/zstd_cwksp.h
            │                               └── 836 KiB (22.8%) ZSTD_customMalloc at ./lib/common/allocations.h
            └── 4 KiB (0.1%) AIO_ReadPool_setFile at ./programs/fileio_asyncio.c
                └── 4 KiB (0.1%) AIO_ReadPool_startReading
                    └── 4 KiB (0.1%) AIO_ReadPool_enqueueRead
                        └── 4 KiB (0.1%) AIO_IOPool_enqueueJob
                            └── 4 KiB (0.1%) AIO_ReadPool_executeReadJob
                                └── 4 KiB (0.1%) fread at libio/libio/iofread.c
                                    └── 4 KiB (0.1%) _IO_file_xsgetn at libio/libio/fileops.c
                                        └── 4 KiB (0.1%) _IO_doallocbuf at libio/libio/genops.c
                                            └── … 4 KiB (0.1%) _IO_file_doallocate at libio/libio/filedoalloc.c
```

## Hottest functions

### Self size

Functions with the most bytes held at peak memory within the function body, excluding callees.

|     % |     Size | Blocks | Function                       | Location                      |
| ----: | -------: | -----: | ------------------------------ | ----------------------------- |
| 69.8% | 2.51 MiB |     40 | `AIO_IOPool_createIoJob`       | `./programs/fileio_asyncio.c` |
| 22.9% |  841 KiB |      2 | `ZSTD_customMalloc`            | `./lib/common/allocations.h`  |
|  7.0% |  256 KiB |      2 | `AIO_ReadPool_create`          | `./programs/fileio_asyncio.c` |
|  0.2% |    8 KiB |      2 | `_IO_file_doallocate`          | `libio/libio/filedoalloc.c`   |
| <0.1% |    800 B |      6 | `ZSTD_customCalloc`            | `./lib/common/allocations.h`  |
| <0.1% |    624 B |      2 | `UTIL_allocateFileNamesTable`  | `./programs/util.c`           |
| <0.1% |    544 B |      2 | `calloc`                       | `include/rtld-malloc.h`       |
| <0.1% |    472 B |      1 | `__fopen_internal`             | `libio/libio/iofopen.c`       |
| <0.1% |    472 B |      1 | `fdopen@@GLIBC_2.17`           | `libio/libio/iofdopen.c`      |
| <0.1% |    192 B |      1 | `AIO_WritePool_create`         | `./programs/fileio_asyncio.c` |
| <0.1% |    136 B |      1 | `FIO_createPreferences`        | `./programs/fileio.c`         |
| <0.1% |     64 B |      2 | `UTIL_assembleFileNamesTable2` | `./programs/util.c`           |
| <0.1% |     54 B |      1 | `FIO_determineCompressedName`  | `./programs/fileio.c`         |
| <0.1% |     40 B |      1 | `FIO_createContext`            | `./programs/fileio.c`         |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Ours

|     % |     Size | Blocks | Function                       | Location                      |
| ----: | -------: | -----: | ------------------------------ | ----------------------------- |
| 69.8% | 2.51 MiB |     40 | `AIO_IOPool_createIoJob`       | `./programs/fileio_asyncio.c` |
| 22.9% |  841 KiB |      2 | `ZSTD_customMalloc`            | `./lib/common/allocations.h`  |
|  7.0% |  256 KiB |      2 | `AIO_ReadPool_create`          | `./programs/fileio_asyncio.c` |
| <0.1% |    800 B |      6 | `ZSTD_customCalloc`            | `./lib/common/allocations.h`  |
| <0.1% |    624 B |      2 | `UTIL_allocateFileNamesTable`  | `./programs/util.c`           |
| <0.1% |    192 B |      1 | `AIO_WritePool_create`         | `./programs/fileio_asyncio.c` |
| <0.1% |    136 B |      1 | `FIO_createPreferences`        | `./programs/fileio.c`         |
| <0.1% |     64 B |      2 | `UTIL_assembleFileNamesTable2` | `./programs/util.c`           |
| <0.1% |     54 B |      1 | `FIO_determineCompressedName`  | `./programs/fileio.c`         |
| <0.1% |     40 B |      1 | `FIO_createContext`            | `./programs/fileio.c`         |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`)

|      % |     Size | Blocks | Caller            | Location                      |
| -----: | -------: | -----: | ----------------- | ----------------------------- |
| 100.0% | 2.51 MiB |     40 | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

|     % |     Size | Blocks | Caller                     | Location                         |
| ----: | -------: | -----: | -------------------------- | -------------------------------- |
| 99.4% |  836 KiB |      1 | `ZSTD_cwksp_create`        | `./lib/compress/zstd_cwksp.h`    |
|  0.6% | 5.16 KiB |      1 | `ZSTD_createCCtx_advanced` | `./lib/compress/zstd_compress.c` |

##### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|      % |    Size | Blocks | Caller                 | Location              |
| -----: | ------: | -----: | ---------------------- | --------------------- |
| 100.0% | 256 KiB |      2 | `FIO_createCResources` | `./programs/fileio.c` |

##### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|     % |  Size | Blocks | Caller           | Location                  |
| ----: | ----: | -----: | ---------------- | ------------------------- |
| 50.0% | 4 KiB |      1 | `_IO_doallocbuf` | `libio/libio/genops.c`    |
| 50.0% | 4 KiB |      1 | `setvbuf`        | `libio/libio/iosetvbuf.c` |

##### `ZSTD_customCalloc` (`./lib/common/allocations.h`)

|      % |  Size | Blocks | Caller              | Location                     |
| -----: | ----: | -----: | ------------------- | ---------------------------- |
| 100.0% | 800 B |      6 | `ZSTD_customCalloc` | `./lib/common/allocations.h` |

##### `UTIL_allocateFileNamesTable` (`./programs/util.c`)

|      % |  Size | Blocks | Caller | Location               |
| -----: | ----: | -----: | ------ | ---------------------- |
| 100.0% | 624 B |      2 | `main` | `./programs/zstdcli.c` |

##### `calloc` (`include/rtld-malloc.h`)

|      % |  Size | Blocks | Caller         | Location           |
| -----: | ----: | -----: | -------------- | ------------------ |
| 100.0% | 544 B |      2 | `allocate_dtv` | `elf/elf/dl-tls.c` |

##### `__fopen_internal` (`libio/libio/iofopen.c`)

|      % |  Size | Blocks | Caller            | Location              |
| -----: | ----: | -----: | ----------------- | --------------------- |
| 100.0% | 472 B |      1 | `FIO_openSrcFile` | `./programs/fileio.c` |

##### `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`)

|      % |  Size | Blocks | Caller            | Location              |
| -----: | ----: | -----: | ----------------- | --------------------- |
| 100.0% | 472 B |      1 | `FIO_openDstFile` | `./programs/fileio.c` |

##### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|      % |  Size | Blocks | Caller                 | Location              |
| -----: | ----: | -----: | ---------------------- | --------------------- |
| 100.0% | 192 B |      1 | `FIO_createCResources` | `./programs/fileio.c` |

##### `FIO_createPreferences` (`./programs/fileio.c`)

|      % |  Size | Blocks | Caller | Location               |
| -----: | ----: | -----: | ------ | ---------------------- |
| 100.0% | 136 B |      1 | `main` | `./programs/zstdcli.c` |

##### `UTIL_assembleFileNamesTable2` (`./programs/util.c`)

|      % | Size | Blocks | Caller                        | Location            |
| -----: | ---: | -----: | ----------------------------- | ------------------- |
| 100.0% | 64 B |      2 | `UTIL_assembleFileNamesTable` | `./programs/util.c` |

##### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Size | Blocks | Caller                          | Location              |
| -----: | ---: | -----: | ------------------------------- | --------------------- |
| 100.0% | 54 B |      1 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `FIO_createContext` (`./programs/fileio.c`)

|      % | Size | Blocks | Caller | Location               |
| -----: | ---: | -----: | ------ | ---------------------- |
| 100.0% | 40 B |      1 | `main` | `./programs/zstdcli.c` |

### Total size

Functions with the most bytes held at peak memory within the function and its callees. Every value includes callees.

|      % |     Size | Blocks | Function                         | Location                         |
| -----: | -------: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 3.59 MiB |     64 | `main`                           | `./programs/zstdcli.c`           |
| 100.0% | 3.59 MiB |     58 | `FIO_compressMultipleFilenames`  | `./programs/fileio.c`            |
|  77.0% | 2.76 MiB |     52 | `FIO_createCResources`           | `./programs/fileio.c`            |
|  69.9% | 2.51 MiB |     48 | `AIO_IOPool_init`                | `./programs/fileio_asyncio.c`    |
|  69.8% | 2.51 MiB |     40 | `AIO_IOPool_createIoJob`         | `./programs/fileio_asyncio.c`    |
|  41.8% |  1.5 MiB |     26 | `AIO_ReadPool_create`            | `./programs/fileio_asyncio.c`    |
|  35.0% | 1.26 MiB |     25 | `AIO_WritePool_create`           | `./programs/fileio_asyncio.c`    |
|  23.0% |  845 KiB |      5 | `FIO_compressFilename_srcFile`   | `./programs/fileio.c`            |
|  22.9% |  841 KiB |      2 | `ZSTD_customMalloc`              | `./lib/common/allocations.h`     |
|  22.9% |  841 KiB |      3 | `FIO_compressFilename_dstFile`   | `./programs/fileio.c`            |
|  22.8% |  836 KiB |      1 | `FIO_compressFilename_internal`  | `./programs/fileio.c`            |
|  22.8% |  836 KiB |      1 | `FIO_compressZstdFrame`          | `./programs/fileio.c`            |
|  22.8% |  836 KiB |      1 | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |
|  22.8% |  836 KiB |      1 | `ZSTD_compressBegin_internal`    | `./lib/compress/zstd_compress.c` |
|  22.8% |  836 KiB |      1 | `ZSTD_compressStream2`           | `./lib/compress/zstd_compress.c` |
|  22.8% |  836 KiB |      1 | `ZSTD_cwksp_create`              | `./lib/compress/zstd_cwksp.h`    |
|  22.8% |  836 KiB |      1 | `ZSTD_resetCCtx_internal`        | `./lib/compress/zstd_compress.c` |
|   0.2% |    8 KiB |      2 | `_IO_file_doallocate`            | `libio/libio/filedoalloc.c`      |
|   0.1% | 5.16 KiB |      1 | `ZSTD_createCCtx`                | `./lib/compress/zstd_compress.c` |
|   0.1% | 5.16 KiB |      1 | `ZSTD_createCCtx_advanced`       | `./lib/compress/zstd_compress.c` |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Ours

|      % |     Size | Blocks | Function                         | Location                         |
| -----: | -------: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 3.59 MiB |     64 | `main`                           | `./programs/zstdcli.c`           |
| 100.0% | 3.59 MiB |     58 | `FIO_compressMultipleFilenames`  | `./programs/fileio.c`            |
|  77.0% | 2.76 MiB |     52 | `FIO_createCResources`           | `./programs/fileio.c`            |
|  69.9% | 2.51 MiB |     48 | `AIO_IOPool_init`                | `./programs/fileio_asyncio.c`    |
|  69.8% | 2.51 MiB |     40 | `AIO_IOPool_createIoJob`         | `./programs/fileio_asyncio.c`    |
|  41.8% |  1.5 MiB |     26 | `AIO_ReadPool_create`            | `./programs/fileio_asyncio.c`    |
|  35.0% | 1.26 MiB |     25 | `AIO_WritePool_create`           | `./programs/fileio_asyncio.c`    |
|  23.0% |  845 KiB |      5 | `FIO_compressFilename_srcFile`   | `./programs/fileio.c`            |
|  22.9% |  841 KiB |      2 | `ZSTD_customMalloc`              | `./lib/common/allocations.h`     |
|  22.9% |  841 KiB |      3 | `FIO_compressFilename_dstFile`   | `./programs/fileio.c`            |
|  22.8% |  836 KiB |      1 | `FIO_compressFilename_internal`  | `./programs/fileio.c`            |
|  22.8% |  836 KiB |      1 | `FIO_compressZstdFrame`          | `./programs/fileio.c`            |
|  22.8% |  836 KiB |      1 | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |
|  22.8% |  836 KiB |      1 | `ZSTD_compressBegin_internal`    | `./lib/compress/zstd_compress.c` |
|  22.8% |  836 KiB |      1 | `ZSTD_compressStream2`           | `./lib/compress/zstd_compress.c` |
|  22.8% |  836 KiB |      1 | `ZSTD_cwksp_create`              | `./lib/compress/zstd_cwksp.h`    |
|  22.8% |  836 KiB |      1 | `ZSTD_resetCCtx_internal`        | `./lib/compress/zstd_compress.c` |
|   0.1% | 5.16 KiB |      1 | `ZSTD_createCCtx`                | `./lib/compress/zstd_compress.c` |
|   0.1% | 5.16 KiB |      1 | `ZSTD_createCCtx_advanced`       | `./lib/compress/zstd_compress.c` |
|   0.1% | 4.46 KiB |      2 | `FIO_openDstFile`                | `./programs/fileio.c`            |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % |     Size | Blocks | Caller | Location               |
| -----: | -------: | -----: | ------ | ---------------------- |
| 100.0% | 3.59 MiB |     58 | `main` | `./programs/zstdcli.c` |

##### `FIO_createCResources` (`./programs/fileio.c`)

|      % |     Size | Blocks | Caller                          | Location              |
| -----: | -------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 2.76 MiB |     52 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|     % |     Size | Blocks | Caller                 | Location                      |
| ----: | -------: | -----: | ---------------------- | ----------------------------- |
| 50.1% | 1.26 MiB |     24 | `AIO_WritePool_create` | `./programs/fileio_asyncio.c` |
| 49.9% | 1.25 MiB |     24 | `AIO_ReadPool_create`  | `./programs/fileio_asyncio.c` |

##### `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`)

|      % |     Size | Blocks | Caller            | Location                      |
| -----: | -------: | -----: | ----------------- | ----------------------------- |
| 100.0% | 2.51 MiB |     40 | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|      % |    Size | Blocks | Caller                 | Location              |
| -----: | ------: | -----: | ---------------------- | --------------------- |
| 100.0% | 1.5 MiB |     26 | `FIO_createCResources` | `./programs/fileio.c` |

##### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|      % |     Size | Blocks | Caller                 | Location              |
| -----: | -------: | -----: | ---------------------- | --------------------- |
| 100.0% | 1.26 MiB |     25 | `FIO_createCResources` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % |    Size | Blocks | Caller                          | Location              |
| -----: | ------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 845 KiB |      5 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

|     % |     Size | Blocks | Caller                     | Location                         |
| ----: | -------: | -----: | -------------------------- | -------------------------------- |
| 99.4% |  836 KiB |      1 | `ZSTD_cwksp_create`        | `./lib/compress/zstd_cwksp.h`    |
|  0.6% | 5.16 KiB |      1 | `ZSTD_createCCtx_advanced` | `./lib/compress/zstd_compress.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|      % |    Size | Blocks | Caller                         | Location              |
| -----: | ------: | -----: | ------------------------------ | --------------------- |
| 100.0% | 841 KiB |      3 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|      % |    Size | Blocks | Caller                         | Location              |
| -----: | ------: | -----: | ------------------------------ | --------------------- |
| 100.0% | 836 KiB |      1 | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|      % |    Size | Blocks | Caller                          | Location              |
| -----: | ------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 836 KiB |      1 | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Caller                 | Location                         |
| -----: | ------: | -----: | ---------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressBegin_internal` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Caller                           | Location                         |
| -----: | ------: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Caller                  | Location              |
| -----: | ------: | -----: | ----------------------- | --------------------- |
| 100.0% | 836 KiB |      1 | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `ZSTD_cwksp_create` (`./lib/compress/zstd_cwksp.h`)

|      % |    Size | Blocks | Caller                    | Location                         |
| -----: | ------: | -----: | ------------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_resetCCtx_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_resetCCtx_internal` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Caller                        | Location                         |
| -----: | ------: | -----: | ----------------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_compressBegin_internal` | `./lib/compress/zstd_compress.c` |

##### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|     % |  Size | Blocks | Caller           | Location                  |
| ----: | ----: | -----: | ---------------- | ------------------------- |
| 50.0% | 4 KiB |      1 | `_IO_doallocbuf` | `libio/libio/genops.c`    |
| 50.0% | 4 KiB |      1 | `setvbuf`        | `libio/libio/iosetvbuf.c` |

##### `ZSTD_createCCtx` (`./lib/compress/zstd_compress.c`)

|      % |     Size | Blocks | Caller                 | Location              |
| -----: | -------: | -----: | ---------------------- | --------------------- |
| 100.0% | 5.16 KiB |      1 | `FIO_createCResources` | `./programs/fileio.c` |

##### `ZSTD_createCCtx_advanced` (`./lib/compress/zstd_compress.c`)

|      % |     Size | Blocks | Caller            | Location                         |
| -----: | -------: | -----: | ----------------- | -------------------------------- |
| 100.0% | 5.16 KiB |      1 | `ZSTD_createCCtx` | `./lib/compress/zstd_compress.c` |

##### `FIO_openDstFile` (`./programs/fileio.c`)

|      % |     Size | Blocks | Caller                         | Location              |
| -----: | -------: | -----: | ------------------------------ | --------------------- |
| 100.0% | 4.46 KiB |      2 | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `main` (`./programs/zstdcli.c`)

|      % |     Size | Blocks | Callee                          | Location              |
| -----: | -------: | -----: | ------------------------------- | --------------------- |
| 100.0% | 3.59 MiB |     58 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |
|  <0.1% |    688 B |      4 | `UTIL_allocateFileNamesTable`   | `./programs/util.c`   |
|  <0.1% |    136 B |      1 | `FIO_createPreferences`         | `./programs/fileio.c` |
|  <0.1% |     40 B |      1 | `FIO_createContext`             | `./programs/fileio.c` |

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|     % |     Size | Blocks | Callee                         | Location              |
| ----: | -------: | -----: | ------------------------------ | --------------------- |
| 77.0% | 2.76 MiB |     52 | `FIO_createCResources`         | `./programs/fileio.c` |
| 23.0% |  845 KiB |      5 | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
| <0.1% |     54 B |      1 | `FIO_determineCompressedName`  | `./programs/fileio.c` |

##### `FIO_createCResources` (`./programs/fileio.c`)

|     % |     Size | Blocks | Callee                 | Location                         |
| ----: | -------: | -----: | ---------------------- | -------------------------------- |
| 54.3% |  1.5 MiB |     26 | `AIO_ReadPool_create`  | `./programs/fileio_asyncio.c`    |
| 45.5% | 1.26 MiB |     25 | `AIO_WritePool_create` | `./programs/fileio_asyncio.c`    |
|  0.2% | 5.16 KiB |      1 | `ZSTD_createCCtx`      | `./lib/compress/zstd_compress.c` |

##### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|     % |     Size | Blocks | Callee                        | Location                      |
| ----: | -------: | -----: | ----------------------------- | ----------------------------- |
| 99.9% | 2.51 MiB |     40 | `AIO_IOPool_createIoJob`      | `./programs/fileio_asyncio.c` |
|  0.1% | 1.31 KiB |      8 | `AIO_IOPool_createThreadPool` | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|     % |     Size | Blocks | Callee            | Location                      |
| ----: | -------: | -----: | ----------------- | ----------------------------- |
| 83.3% | 1.25 MiB |     24 | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

##### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|      % |     Size | Blocks | Callee            | Location                      |
| -----: | -------: | -----: | ----------------- | ----------------------------- |
| 100.0% | 1.26 MiB |     24 | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|     % |    Size | Blocks | Callee                         | Location                      |
| ----: | ------: | -----: | ------------------------------ | ----------------------------- |
| 99.5% | 841 KiB |      3 | `FIO_compressFilename_dstFile` | `./programs/fileio.c`         |
|  0.5% |   4 KiB |      1 | `AIO_ReadPool_setFile`         | `./programs/fileio_asyncio.c` |
|  0.1% |   472 B |      1 | `FIO_openSrcFile`              | `./programs/fileio.c`         |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|     % |     Size | Blocks | Callee                          | Location              |
| ----: | -------: | -----: | ------------------------------- | --------------------- |
| 99.5% |  836 KiB |      1 | `FIO_compressFilename_internal` | `./programs/fileio.c` |
|  0.5% | 4.46 KiB |      2 | `FIO_openDstFile`               | `./programs/fileio.c` |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|      % |    Size | Blocks | Callee                  | Location              |
| -----: | ------: | -----: | ----------------------- | --------------------- |
| 100.0% | 836 KiB |      1 | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|      % |    Size | Blocks | Callee                 | Location                         |
| -----: | ------: | -----: | ---------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Callee                        | Location                         |
| -----: | ------: | -----: | ----------------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_compressBegin_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressBegin_internal` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Callee                    | Location                         |
| -----: | ------: | -----: | ------------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_resetCCtx_internal` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Callee                           | Location                         |
| -----: | ------: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_cwksp_create` (`./lib/compress/zstd_cwksp.h`)

|      % |    Size | Blocks | Callee              | Location                     |
| -----: | ------: | -----: | ------------------- | ---------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_customMalloc` | `./lib/common/allocations.h` |

##### `ZSTD_resetCCtx_internal` (`./lib/compress/zstd_compress.c`)

|      % |    Size | Blocks | Callee              | Location                      |
| -----: | ------: | -----: | ------------------- | ----------------------------- |
| 100.0% | 836 KiB |      1 | `ZSTD_cwksp_create` | `./lib/compress/zstd_cwksp.h` |

##### `ZSTD_createCCtx` (`./lib/compress/zstd_compress.c`)

|      % |     Size | Blocks | Callee                     | Location                         |
| -----: | -------: | -----: | -------------------------- | -------------------------------- |
| 100.0% | 5.16 KiB |      1 | `ZSTD_createCCtx_advanced` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_createCCtx_advanced` (`./lib/compress/zstd_compress.c`)

|      % |     Size | Blocks | Callee              | Location                     |
| -----: | -------: | -----: | ------------------- | ---------------------------- |
| 100.0% | 5.16 KiB |      1 | `ZSTD_customMalloc` | `./lib/common/allocations.h` |

##### `FIO_openDstFile` (`./programs/fileio.c`)

|     % |  Size | Blocks | Callee               | Location                  |
| ----: | ----: | -----: | -------------------- | ------------------------- |
| 89.7% | 4 KiB |      1 | `setvbuf`            | `libio/libio/iosetvbuf.c` |
| 10.3% | 472 B |      1 | `fdopen@@GLIBC_2.17` | `libio/libio/iofdopen.c`  |

## Hottest call stacks

Call stacks with the most bytes held at peak memory in their leaf frame.

Common call stack: `main` (`./programs/zstdcli.c`)

|     % |     Size | Blocks | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----: | -------: | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 35.0% | 1.26 MiB |     20 | `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_WritePool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                      |
| 34.8% | 1.25 MiB |     20 | `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_ReadPool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                       |
| 22.8% |  836 KiB |      1 | `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTD_cwksp_create` (`./lib/compress/zstd_cwksp.h`) ← `ZSTD_resetCCtx_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressBegin_internal` ← `ZSTD_CCtx_init_compressStream2` ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` ← `FIO_compressMultipleFilenames`                   |
|  7.0% |  256 KiB |      2 | `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`) ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                                                                      |
|  0.1% | 5.16 KiB |      1 | `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTD_createCCtx_advanced` (`./lib/compress/zstd_compress.c`) ← `ZSTD_createCCtx` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                     |
|  0.1% |    4 KiB |      1 | `_IO_file_doallocate` (`libio/libio/filedoalloc.c`) ← `_IO_doallocbuf` (`libio/libio/genops.c`) ← `_IO_doallocbuf` ← `_IO_file_xsgetn` (`libio/libio/fileops.c`) ← `fread` (`libio/libio/iofread.c`) ← `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_enqueueJob` ← `AIO_ReadPool_enqueueRead` ← `AIO_ReadPool_startReading` ← `AIO_ReadPool_setFile` ← `FIO_compressFilename_srcFile` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames` |
|  0.1% |    4 KiB |      1 | `_IO_file_doallocate` (`libio/libio/filedoalloc.c`) ← `setvbuf` (`libio/libio/iosetvbuf.c`) ← `FIO_openDstFile` (`./programs/fileio.c`) ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                   |
| <0.1% |    624 B |      2 | `UTIL_allocateFileNamesTable` (`./programs/util.c`)                                                                                                                                                                                                                                                                                                                                                                                                                           |
| <0.1% |    472 B |      1 | `__fopen_internal` (`libio/libio/iofopen.c`) ← `FIO_openSrcFile` (`./programs/fileio.c`) ← `FIO_compressFilename_srcFile` ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                                                   |
| <0.1% |    472 B |      1 | `fdopen@@GLIBC_2.17` (`libio/libio/iofdopen.c`) ← `FIO_openDstFile` (`./programs/fileio.c`) ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                               |
| <0.1% |    400 B |      3 | `ZSTD_customCalloc` (`./lib/common/allocations.h`) ← `ZSTD_customCalloc` ← `POOL_create_advanced` (`./lib/common/pool.c`) ← `POOL_create` ← `AIO_IOPool_createThreadPool` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_ReadPool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                      |
| <0.1% |    400 B |      3 | `ZSTD_customCalloc` (`./lib/common/allocations.h`) ← `ZSTD_customCalloc` ← `POOL_create_advanced` (`./lib/common/pool.c`) ← `POOL_create` ← `AIO_IOPool_createThreadPool` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_WritePool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                     |
| <0.1% |    272 B |      1 | `calloc` (`include/rtld-malloc.h`) ← `allocate_dtv` (`elf/elf/dl-tls.c`) ← `_dl_allocate_tls` ← `allocate_stack` (`nptl/nptl/allocatestack.c`) ← `pthread_create@@GLIBC_2.34` (`nptl/nptl/pthread_create.c`) ← `POOL_create_advanced` (`./lib/common/pool.c`) ← `POOL_create` ← `AIO_IOPool_createThreadPool` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_ReadPool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`  |
| <0.1% |    272 B |      1 | `calloc` (`include/rtld-malloc.h`) ← `allocate_dtv` (`elf/elf/dl-tls.c`) ← `_dl_allocate_tls` ← `allocate_stack` (`nptl/nptl/allocatestack.c`) ← `pthread_create@@GLIBC_2.34` (`nptl/nptl/pthread_create.c`) ← `POOL_create_advanced` (`./lib/common/pool.c`) ← `POOL_create` ← `AIO_IOPool_createThreadPool` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_WritePool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames` |
| <0.1% |    192 B |      1 | `AIO_WritePool_create` (`./programs/fileio_asyncio.c`) ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                                                                     |
| <0.1% |    136 B |      1 | `FIO_createPreferences` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                               |
| <0.1% |     64 B |      2 | `UTIL_assembleFileNamesTable2` (`./programs/util.c`) ← `UTIL_assembleFileNamesTable` ← `UTIL_allocateFileNamesTable`                                                                                                                                                                                                                                                                                                                                                          |
| <0.1% |     54 B |      1 | `FIO_determineCompressedName` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames`                                                                                                                                                                                                                                                                                                                                                                                       |
| <0.1% |     40 B |      1 | `FIO_createContext` (`./programs/fileio.c`)                                                                                                                                                                                                                                                                                                                                                                                                                                   |

# Leaked memory profile

Leaked 54 B over 1 block (54 B per block).

| Category |      % | Size | Blocks |
| -------- | -----: | ---: | -----: |
| Ours     | 100.0% | 54 B |      1 |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

## Call tree

Call paths to the hottest functions.

```
└── 54 B (100.0%) main at ./programs/zstdcli.c
    └── 54 B (100.0%) FIO_compressMultipleFilenames at ./programs/fileio.c
        └── 54 B (100.0%) FIO_determineCompressedName
```

## Hottest functions

### Self size

Functions with the most bytes never freed within the function body, excluding callees.

#### Categories

Categories accounting for at least 1.0% of self size.

##### Ours

|      % | Size | Blocks | Function                      | Location              |
| -----: | ---: | -----: | ----------------------------- | --------------------- |
| 100.0% | 54 B |      1 | `FIO_determineCompressedName` | `./programs/fileio.c` |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Size | Blocks | Caller                          | Location              |
| -----: | ---: | -----: | ------------------------------- | --------------------- |
| 100.0% | 54 B |      1 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

### Total size

Functions with the most bytes never freed within the function and its callees. Every value includes callees.

#### Categories

Categories accounting for at least 1.0% of self size.

##### Ours

|      % | Size | Blocks | Function                        | Location               |
| -----: | ---: | -----: | ------------------------------- | ---------------------- |
| 100.0% | 54 B |      1 | `FIO_compressMultipleFilenames` | `./programs/fileio.c`  |
| 100.0% | 54 B |      1 | `FIO_determineCompressedName`   | `./programs/fileio.c`  |
| 100.0% | 54 B |      1 | `main`                          | `./programs/zstdcli.c` |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % | Size | Blocks | Caller | Location               |
| -----: | ---: | -----: | ------ | ---------------------- |
| 100.0% | 54 B |      1 | `main` | `./programs/zstdcli.c` |

##### `FIO_determineCompressedName` (`./programs/fileio.c`)

|      % | Size | Blocks | Caller                          | Location              |
| -----: | ---: | -----: | ------------------------------- | --------------------- |
| 100.0% | 54 B |      1 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `FIO_compressMultipleFilenames` (`./programs/fileio.c`)

|      % | Size | Blocks | Callee                        | Location              |
| -----: | ---: | -----: | ----------------------------- | --------------------- |
| 100.0% | 54 B |      1 | `FIO_determineCompressedName` | `./programs/fileio.c` |

##### `main` (`./programs/zstdcli.c`)

|      % | Size | Blocks | Callee                          | Location              |
| -----: | ---: | -----: | ------------------------------- | --------------------- |
| 100.0% | 54 B |      1 | `FIO_compressMultipleFilenames` | `./programs/fileio.c` |

## Hottest call stacks

Call stacks with the most bytes never freed in their leaf frame.

|      % | Size | Blocks | Call stack                                                                                                                |
| -----: | ---: | -----: | ------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 54 B |      1 | `FIO_determineCompressedName` (`./programs/fileio.c`) ← `FIO_compressMultipleFilenames` ← `main` (`./programs/zstdcli.c`) |
