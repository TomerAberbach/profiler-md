# Retained heap profile

Retained 44.1 MiB.

| Category |     % |     Size |
| -------- | ----: | -------: |
| Ours     | 99.4% | 43.8 MiB |
| Unknown  |  0.6% |  284 KiB |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

Call stacks missing their outermost callers account for 0.6% of the bytes retained.

`…` stands for omitted frames. `truncated` stands for missing outermost callers.

## Call tree

Call paths to the hottest functions.

```
├── 34.5 MiB (78.3%) main at ./programs/zstdcli.c
│   └── 34.5 MiB (78.3%) FIO_compressFilename at ./programs/fileio.c
│       ├── 32 MiB (72.6%) FIO_compressFilename_srcFile
│       │   └── 32 MiB (72.6%) FIO_compressFilename_dstFile
│       │       └── 32 MiB (72.6%) FIO_compressFilename_internal
│       │           └── 32 MiB (72.6%) FIO_compressZstdFrame
│       │               └── 32 MiB (72.6%) ZSTD_compressStream2 at ./lib/compress/zstd_compress.c
│       │                   └── 32 MiB (72.6%) ZSTD_CCtx_init_compressStream2
│       │                       └── 32 MiB (72.6%) ZSTDMT_initCStream_internal at ./lib/compress/zstdmt_compress.c
│       │                           └── 32 MiB (72.6%, self 93.7% globally) ZSTD_customMalloc at ./lib/common/allocations.h
│       └── 2.5 MiB (5.7%) FIO_createCResources
│           ├── 1.25 MiB (2.8%) AIO_WritePool_create at ./programs/fileio_asyncio.c
│           │   └── 1.25 MiB (2.8%) AIO_IOPool_init
│           │       └── 1.25 MiB (2.8%, self 5.7% globally) AIO_IOPool_createIoJob
│           └── 1.25 MiB (2.8%) AIO_ReadPool_create at ./programs/fileio_asyncio.c
│               └── 1.25 MiB (2.8%) AIO_IOPool_init
│                   └── 1.25 MiB (2.8%) AIO_IOPool_createIoJob
├── 9.27 MiB (21.0%) thread_start at sysdeps/unix/sysv/linux/aarch64/clone.S
│   └── 9.27 MiB (21.0%) start_thread at nptl/nptl/pthread_create.c
│       └── 9.27 MiB (21.0%) POOL_thread at ./lib/common/pool.c
│           └── … 9.27 MiB (21.0%) ZSTDMT_compressionJob at ./lib/compress/zstdmt_compress.c
│               ├── 8.03 MiB (18.2%) ZSTDMT_getBuffer
│               │   └── 8.03 MiB (18.2%) ZSTD_customMalloc at ./lib/common/allocations.h
│               └── 1.24 MiB (2.8%) ZSTD_compressBegin_advanced_internal at ./lib/compress/zstd_compress.c
│                   └── … 1.24 MiB (2.8%) ZSTD_compressBegin_internal at ./lib/compress/zstd_compress.c
│                       └── 1.24 MiB (2.8%) ZSTD_resetCCtx_internal
│                           └── 1.24 MiB (2.8%) ZSTD_cwksp_create at ./lib/compress/zstd_cwksp.h
│                               └── 1.24 MiB (2.8%) ZSTD_customMalloc at ./lib/common/allocations.h
└── 284 KiB (0.6%) truncated
    └── 284 KiB (0.6%) (no call stack)
```

## Hottest functions

### Self size

Functions with the most bytes retained within the function body, excluding callees.

|     % |     Size | Function                 | Location                      |
| ----: | -------: | ------------------------ | ----------------------------- |
| 93.7% | 41.3 MiB | `ZSTD_customMalloc`      | `./lib/common/allocations.h`  |
|  5.7% |  2.5 MiB | `AIO_IOPool_createIoJob` | `./programs/fileio_asyncio.c` |
|  0.6% |  284 KiB | `(no call stack)`        | `<unknown>`                   |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Ours

|     % |     Size | Function                 | Location                      |
| ----: | -------: | ------------------------ | ----------------------------- |
| 93.7% | 41.3 MiB | `ZSTD_customMalloc`      | `./lib/common/allocations.h`  |
|  5.7% |  2.5 MiB | `AIO_IOPool_createIoJob` | `./programs/fileio_asyncio.c` |

#### Lines

Lines with the largest contribution to each function's self size.

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

|      % |     Size | Location                        |
| -----: | -------: | ------------------------------- |
| 100.0% | 41.3 MiB | `./lib/common/allocations.h:30` |

##### `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`)

|      % |    Size | Location                          |
| -----: | ------: | --------------------------------- |
| 100.0% | 2.5 MiB | `./programs/fileio_asyncio.c:148` |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

|     % |     Size | Caller                        | Location                           |
| ----: | -------: | ----------------------------- | ---------------------------------- |
| 77.5% |   32 MiB | `ZSTDMT_initCStream_internal` | `./lib/compress/zstdmt_compress.c` |
| 19.5% | 8.03 MiB | `ZSTDMT_getBuffer`            | `./lib/compress/zstdmt_compress.c` |
|  3.0% | 1.24 MiB | `ZSTD_cwksp_create`           | `./lib/compress/zstd_cwksp.h`      |

##### `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`)

|      % |    Size | Caller            | Location                      |
| -----: | ------: | ----------------- | ----------------------------- |
| 100.0% | 2.5 MiB | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

### Total size

Functions with the most bytes retained within the function and its callees.

|     % |     Size | Function                         | Location                                  |
| ----: | -------: | -------------------------------- | ----------------------------------------- |
| 93.7% | 41.3 MiB | `ZSTD_customMalloc`              | `./lib/common/allocations.h`              |
| 78.3% | 34.5 MiB | `FIO_compressFilename`           | `./programs/fileio.c`                     |
| 78.3% | 34.5 MiB | `main`                           | `./programs/zstdcli.c`                    |
| 72.6% |   32 MiB | `FIO_compressFilename_dstFile`   | `./programs/fileio.c`                     |
| 72.6% |   32 MiB | `FIO_compressFilename_internal`  | `./programs/fileio.c`                     |
| 72.6% |   32 MiB | `FIO_compressFilename_srcFile`   | `./programs/fileio.c`                     |
| 72.6% |   32 MiB | `FIO_compressZstdFrame`          | `./programs/fileio.c`                     |
| 72.6% |   32 MiB | `ZSTDMT_initCStream_internal`    | `./lib/compress/zstdmt_compress.c`        |
| 72.6% |   32 MiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c`          |
| 72.6% |   32 MiB | `ZSTD_compressStream2`           | `./lib/compress/zstd_compress.c`          |
| 21.0% | 9.27 MiB | `POOL_thread`                    | `./lib/common/pool.c`                     |
| 21.0% | 9.27 MiB | `ZSTDMT_compressionJob`          | `./lib/compress/zstdmt_compress.c`        |
| 21.0% | 9.27 MiB | `start_thread`                   | `nptl/nptl/pthread_create.c`              |
| 21.0% | 9.27 MiB | `thread_start`                   | `sysdeps/unix/sysv/linux/aarch64/clone.S` |
| 18.2% | 8.03 MiB | `ZSTDMT_getBuffer`               | `./lib/compress/zstdmt_compress.c`        |
|  5.7% |  2.5 MiB | `AIO_IOPool_createIoJob`         | `./programs/fileio_asyncio.c`             |
|  5.7% |  2.5 MiB | `AIO_IOPool_init`                | `./programs/fileio_asyncio.c`             |
|  5.7% |  2.5 MiB | `FIO_createCResources`           | `./programs/fileio.c`                     |
|  2.8% | 1.25 MiB | `AIO_WritePool_create`           | `./programs/fileio_asyncio.c`             |
|  2.8% | 1.25 MiB | `AIO_ReadPool_create`            | `./programs/fileio_asyncio.c`             |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Ours

|     % |     Size | Function                               | Location                           |
| ----: | -------: | -------------------------------------- | ---------------------------------- |
| 93.7% | 41.3 MiB | `ZSTD_customMalloc`                    | `./lib/common/allocations.h`       |
| 78.3% | 34.5 MiB | `FIO_compressFilename`                 | `./programs/fileio.c`              |
| 78.3% | 34.5 MiB | `main`                                 | `./programs/zstdcli.c`             |
| 72.6% |   32 MiB | `FIO_compressFilename_dstFile`         | `./programs/fileio.c`              |
| 72.6% |   32 MiB | `FIO_compressFilename_internal`        | `./programs/fileio.c`              |
| 72.6% |   32 MiB | `FIO_compressFilename_srcFile`         | `./programs/fileio.c`              |
| 72.6% |   32 MiB | `FIO_compressZstdFrame`                | `./programs/fileio.c`              |
| 72.6% |   32 MiB | `ZSTDMT_initCStream_internal`          | `./lib/compress/zstdmt_compress.c` |
| 72.6% |   32 MiB | `ZSTD_CCtx_init_compressStream2`       | `./lib/compress/zstd_compress.c`   |
| 72.6% |   32 MiB | `ZSTD_compressStream2`                 | `./lib/compress/zstd_compress.c`   |
| 21.0% | 9.27 MiB | `POOL_thread`                          | `./lib/common/pool.c`              |
| 21.0% | 9.27 MiB | `ZSTDMT_compressionJob`                | `./lib/compress/zstdmt_compress.c` |
| 18.2% | 8.03 MiB | `ZSTDMT_getBuffer`                     | `./lib/compress/zstdmt_compress.c` |
|  5.7% |  2.5 MiB | `AIO_IOPool_createIoJob`               | `./programs/fileio_asyncio.c`      |
|  5.7% |  2.5 MiB | `AIO_IOPool_init`                      | `./programs/fileio_asyncio.c`      |
|  5.7% |  2.5 MiB | `FIO_createCResources`                 | `./programs/fileio.c`              |
|  2.8% | 1.25 MiB | `AIO_WritePool_create`                 | `./programs/fileio_asyncio.c`      |
|  2.8% | 1.25 MiB | `AIO_ReadPool_create`                  | `./programs/fileio_asyncio.c`      |
|  2.8% | 1.24 MiB | `ZSTD_compressBegin_advanced_internal` | `./lib/compress/zstd_compress.c`   |
|  2.8% | 1.24 MiB | `ZSTD_compressBegin_internal`          | `./lib/compress/zstd_compress.c`   |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

|     % |     Size | Caller                        | Location                           |
| ----: | -------: | ----------------------------- | ---------------------------------- |
| 77.5% |   32 MiB | `ZSTDMT_initCStream_internal` | `./lib/compress/zstdmt_compress.c` |
| 19.5% | 8.03 MiB | `ZSTDMT_getBuffer`            | `./lib/compress/zstdmt_compress.c` |
|  3.0% | 1.24 MiB | `ZSTD_cwksp_create`           | `./lib/compress/zstd_cwksp.h`      |

##### `FIO_compressFilename` (`./programs/fileio.c`)

|      % |     Size | Caller | Location               |
| -----: | -------: | ------ | ---------------------- |
| 100.0% | 34.5 MiB | `main` | `./programs/zstdcli.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|      % |   Size | Caller                         | Location              |
| -----: | -----: | ------------------------------ | --------------------- |
| 100.0% | 32 MiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|      % |   Size | Caller                         | Location              |
| -----: | -----: | ------------------------------ | --------------------- |
| 100.0% | 32 MiB | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % |   Size | Caller                 | Location              |
| -----: | -----: | ---------------------- | --------------------- |
| 100.0% | 32 MiB | `FIO_compressFilename` | `./programs/fileio.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|      % |   Size | Caller                          | Location              |
| -----: | -----: | ------------------------------- | --------------------- |
| 100.0% | 32 MiB | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `ZSTDMT_initCStream_internal` (`./lib/compress/zstdmt_compress.c`)

|      % |   Size | Caller                           | Location                         |
| -----: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 32 MiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Caller                 | Location                         |
| -----: | -----: | ---------------------- | -------------------------------- |
| 100.0% | 32 MiB | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Caller                  | Location              |
| -----: | -----: | ----------------------- | --------------------- |
| 100.0% | 32 MiB | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `POOL_thread` (`./lib/common/pool.c`)

|      % |     Size | Caller         | Location                     |
| -----: | -------: | -------------- | ---------------------------- |
| 100.0% | 9.27 MiB | `POOL_thread`  | `./lib/common/pool.c`        |
| 100.0% | 9.27 MiB | `start_thread` | `nptl/nptl/pthread_create.c` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

|      % |     Size | Caller        | Location              |
| -----: | -------: | ------------- | --------------------- |
| 100.0% | 9.27 MiB | `POOL_thread` | `./lib/common/pool.c` |

##### `start_thread` (`nptl/nptl/pthread_create.c`)

|      % |     Size | Caller         | Location                                  |
| -----: | -------: | -------------- | ----------------------------------------- |
| 100.0% | 9.27 MiB | `thread_start` | `sysdeps/unix/sysv/linux/aarch64/clone.S` |

##### `ZSTDMT_getBuffer` (`./lib/compress/zstdmt_compress.c`)

|      % |     Size | Caller                  | Location                           |
| -----: | -------: | ----------------------- | ---------------------------------- |
| 100.0% | 8.03 MiB | `ZSTDMT_compressionJob` | `./lib/compress/zstdmt_compress.c` |

##### `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`)

|      % |    Size | Caller            | Location                      |
| -----: | ------: | ----------------- | ----------------------------- |
| 100.0% | 2.5 MiB | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

##### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|     % |     Size | Caller                 | Location                      |
| ----: | -------: | ---------------------- | ----------------------------- |
| 50.1% | 1.25 MiB | `AIO_WritePool_create` | `./programs/fileio_asyncio.c` |
| 49.9% | 1.25 MiB | `AIO_ReadPool_create`  | `./programs/fileio_asyncio.c` |

##### `FIO_createCResources` (`./programs/fileio.c`)

|      % |    Size | Caller                 | Location              |
| -----: | ------: | ---------------------- | --------------------- |
| 100.0% | 2.5 MiB | `FIO_compressFilename` | `./programs/fileio.c` |

##### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|      % |     Size | Caller                 | Location              |
| -----: | -------: | ---------------------- | --------------------- |
| 100.0% | 1.25 MiB | `FIO_createCResources` | `./programs/fileio.c` |

##### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|      % |     Size | Caller                 | Location              |
| -----: | -------: | ---------------------- | --------------------- |
| 100.0% | 1.25 MiB | `FIO_createCResources` | `./programs/fileio.c` |

##### `ZSTD_compressBegin_advanced_internal` (`./lib/compress/zstd_compress.c`)

|      % |     Size | Caller                                 | Location                           |
| -----: | -------: | -------------------------------------- | ---------------------------------- |
| 100.0% | 1.24 MiB | `ZSTDMT_compressionJob`                | `./lib/compress/zstdmt_compress.c` |
| 100.0% | 1.24 MiB | `ZSTD_compressBegin_advanced_internal` | `./lib/compress/zstd_compress.c`   |

##### `ZSTD_compressBegin_internal` (`./lib/compress/zstd_compress.c`)

|      % |     Size | Caller                                 | Location                         |
| -----: | -------: | -------------------------------------- | -------------------------------- |
| 100.0% | 1.24 MiB | `ZSTD_compressBegin_advanced_internal` | `./lib/compress/zstd_compress.c` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `FIO_compressFilename` (`./programs/fileio.c`)

|     % |    Size | Callee                         | Location              |
| ----: | ------: | ------------------------------ | --------------------- |
| 92.7% |  32 MiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
|  7.3% | 2.5 MiB | `FIO_createCResources`         | `./programs/fileio.c` |

##### `main` (`./programs/zstdcli.c`)

|      % |     Size | Callee                 | Location              |
| -----: | -------: | ---------------------- | --------------------- |
| 100.0% | 34.5 MiB | `FIO_compressFilename` | `./programs/fileio.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|      % |   Size | Callee                          | Location              |
| -----: | -----: | ------------------------------- | --------------------- |
| 100.0% | 32 MiB | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|      % |   Size | Callee                  | Location              |
| -----: | -----: | ----------------------- | --------------------- |
| 100.0% | 32 MiB | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % |   Size | Callee                         | Location              |
| -----: | -----: | ------------------------------ | --------------------- |
| 100.0% | 32 MiB | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|      % |   Size | Callee                 | Location                         |
| -----: | -----: | ---------------------- | -------------------------------- |
| 100.0% | 32 MiB | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTDMT_initCStream_internal` (`./lib/compress/zstdmt_compress.c`)

|      % |   Size | Callee              | Location                     |
| -----: | -----: | ------------------- | ---------------------------- |
| 100.0% | 32 MiB | `ZSTD_customMalloc` | `./lib/common/allocations.h` |

##### `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Callee                        | Location                           |
| -----: | -----: | ----------------------------- | ---------------------------------- |
| 100.0% | 32 MiB | `ZSTDMT_initCStream_internal` | `./lib/compress/zstdmt_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Callee                           | Location                         |
| -----: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 32 MiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `POOL_thread` (`./lib/common/pool.c`)

|      % |     Size | Callee                  | Location                           |
| -----: | -------: | ----------------------- | ---------------------------------- |
| 100.0% | 9.27 MiB | `POOL_thread`           | `./lib/common/pool.c`              |
| 100.0% | 9.27 MiB | `ZSTDMT_compressionJob` | `./lib/compress/zstdmt_compress.c` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

|     % |     Size | Callee                                 | Location                           |
| ----: | -------: | -------------------------------------- | ---------------------------------- |
| 86.6% | 8.03 MiB | `ZSTDMT_getBuffer`                     | `./lib/compress/zstdmt_compress.c` |
| 13.4% | 1.24 MiB | `ZSTD_compressBegin_advanced_internal` | `./lib/compress/zstd_compress.c`   |

##### `start_thread` (`nptl/nptl/pthread_create.c`)

|      % |     Size | Callee        | Location              |
| -----: | -------: | ------------- | --------------------- |
| 100.0% | 9.27 MiB | `POOL_thread` | `./lib/common/pool.c` |

##### `thread_start` (`sysdeps/unix/sysv/linux/aarch64/clone.S`)

|      % |     Size | Callee         | Location                     |
| -----: | -------: | -------------- | ---------------------------- |
| 100.0% | 9.27 MiB | `start_thread` | `nptl/nptl/pthread_create.c` |

##### `ZSTDMT_getBuffer` (`./lib/compress/zstdmt_compress.c`)

|      % |     Size | Callee              | Location                     |
| -----: | -------: | ------------------- | ---------------------------- |
| 100.0% | 8.03 MiB | `ZSTD_customMalloc` | `./lib/common/allocations.h` |

##### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|      % |    Size | Callee                   | Location                      |
| -----: | ------: | ------------------------ | ----------------------------- |
| 100.0% | 2.5 MiB | `AIO_IOPool_createIoJob` | `./programs/fileio_asyncio.c` |

##### `FIO_createCResources` (`./programs/fileio.c`)

|     % |     Size | Callee                 | Location                      |
| ----: | -------: | ---------------------- | ----------------------------- |
| 50.1% | 1.25 MiB | `AIO_WritePool_create` | `./programs/fileio_asyncio.c` |
| 49.9% | 1.25 MiB | `AIO_ReadPool_create`  | `./programs/fileio_asyncio.c` |

##### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

|      % |     Size | Callee            | Location                      |
| -----: | -------: | ----------------- | ----------------------------- |
| 100.0% | 1.25 MiB | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|      % |     Size | Callee            | Location                      |
| -----: | -------: | ----------------- | ----------------------------- |
| 100.0% | 1.25 MiB | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

##### `ZSTD_compressBegin_advanced_internal` (`./lib/compress/zstd_compress.c`)

|      % |     Size | Callee                                 | Location                         |
| -----: | -------: | -------------------------------------- | -------------------------------- |
| 100.0% | 1.24 MiB | `ZSTD_compressBegin_advanced_internal` | `./lib/compress/zstd_compress.c` |
| 100.0% | 1.24 MiB | `ZSTD_compressBegin_internal`          | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressBegin_internal` (`./lib/compress/zstd_compress.c`)

|      % |     Size | Callee                    | Location                         |
| -----: | -------: | ------------------------- | -------------------------------- |
| 100.0% | 1.24 MiB | `ZSTD_resetCCtx_internal` | `./lib/compress/zstd_compress.c` |

## Hottest call stacks

Call stacks with the most bytes retained in their leaf frame.

|     % |     Size | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----: | -------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 72.6% |   32 MiB | `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTDMT_initCStream_internal` (`./lib/compress/zstdmt_compress.c`) ← `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`)                                                                                       |
| 18.2% | 8.03 MiB | `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTDMT_getBuffer` (`./lib/compress/zstdmt_compress.c`) ← `ZSTDMT_compressionJob` ← `POOL_thread` (`./lib/common/pool.c`) ← `POOL_thread` ← `start_thread` (`nptl/nptl/pthread_create.c`) ← `thread_start` (`sysdeps/unix/sysv/linux/aarch64/clone.S`)                                                                                                                                                                                                                   |
|  2.8% | 1.25 MiB | `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_WritePool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`)                                                                                                                                                                                                                                                                                                             |
|  2.8% | 1.25 MiB | `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_ReadPool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`)                                                                                                                                                                                                                                                                                                              |
|  2.8% | 1.24 MiB | `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTD_cwksp_create` (`./lib/compress/zstd_cwksp.h`) ← `ZSTD_resetCCtx_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressBegin_internal` ← `ZSTD_compressBegin_advanced_internal` ← `ZSTD_compressBegin_advanced_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `POOL_thread` ← `start_thread` (`nptl/nptl/pthread_create.c`) ← `thread_start` (`sysdeps/unix/sysv/linux/aarch64/clone.S`) |
|  0.6% |  284 KiB | `(no call stack)` ← truncated                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

# Trace

Recorded 219 readings over 302.0ms.

Paths starting with `./` or `../` are relative to `/src/zstd/`.

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge        | Readings |        Min |     Mean |                 Max | First |     Last | Trend                  |
| ------------ | -------: | ---------: | -------: | ------------------: | ----: | -------: | ---------------------- |
| `extra heap` |       73 | 0 B at 0ms | 2.76 KiB |  8.7 KiB at 211.0ms |   0 B |     24 B | `▁▁▁▁▁▁▁▁▁▁▁▁▂███████` |
| `heap`       |       73 | 0 B at 0ms | 14.4 MiB | 44.1 MiB at 211.0ms |   0 B |    816 B | `▁▁▁▁▁▁▁▁▁▁▁▁▁███████` |
| `stacks`     |       73 | 0 B at 0ms | 4.57 KiB |  7.59 KiB at 13.0ms |   0 B | 1.58 KiB | `██▅▅▅▅▅▅▅▅▅▄▆▆▇▇▆▆▆▅` |
