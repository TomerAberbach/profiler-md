# Retained heap profile

Retained 24 MiB.

| Category |     % |     Size |
| -------- | ----: | -------: |
| Ours     | 99.9% |   24 MiB |
| Unknown  |  0.1% | 28.1 KiB |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

`…` stands for omitted frames. `truncated` stands for missing outermost callers.

## Call tree

Call paths to the hottest functions.

```
├── 18.8 MiB (78.0%) main at ./programs/zstdcli.c
│   └── 18.8 MiB (78.0%) FIO_compressFilename at ./programs/fileio.c
│       ├── 16 MiB (66.6%) FIO_compressFilename_srcFile
│       │   └── 16 MiB (66.6%) FIO_compressFilename_dstFile
│       │       └── 16 MiB (66.6%) FIO_compressFilename_internal
│       │           └── 16 MiB (66.6%) FIO_compressZstdFrame
│       │               └── 16 MiB (66.6%) ZSTD_compressStream2 at ./lib/compress/zstd_compress.c
│       │                   └── 16 MiB (66.6%) ZSTD_CCtx_init_compressStream2
│       │                       └── 16 MiB (66.6%) ZSTDMT_initCStream_internal at ./lib/compress/zstdmt_compress.c
│       │                           └── 16 MiB (66.6%, self 88.4% globally) ZSTD_customMalloc at ./lib/common/allocations.h
│       └── 2.75 MiB (11.5%) FIO_createCResources
│           ├── 1.5 MiB (6.2%, self 1.0%) AIO_ReadPool_create at ./programs/fileio_asyncio.c
│           │   └── 1.25 MiB (5.2%) AIO_IOPool_init
│           │       └── 1.25 MiB (5.2%) AIO_IOPool_createIoJob
│           └── 1.25 MiB (5.2%) AIO_WritePool_create at ./programs/fileio_asyncio.c
│               └── 1.25 MiB (5.2%) AIO_IOPool_init
│                   └── 1.25 MiB (5.2%, self 10.4% globally) AIO_IOPool_createIoJob
├── 5.25 MiB (21.9%) thread_start at sysdeps/unix/sysv/linux/aarch64/clone.S
│   └── 5.25 MiB (21.9%) start_thread at nptl/nptl/pthread_create.c
│       └── 5.25 MiB (21.9%) POOL_thread at ./lib/common/pool.c
│           └── … 5.25 MiB (21.9%) ZSTDMT_compressionJob at ./lib/compress/zstdmt_compress.c
│               ├── 4.02 MiB (16.7%) ZSTDMT_getBuffer
│               │   └── 4.02 MiB (16.7%) ZSTD_customMalloc at ./lib/common/allocations.h
│               └── 1.24 MiB (5.2%) ZSTD_compressBegin_advanced_internal at ./lib/compress/zstd_compress.c
│                   └── … 1.24 MiB (5.2%) ZSTD_compressBegin_internal at ./lib/compress/zstd_compress.c
│                       └── 1.24 MiB (5.2%) ZSTD_resetCCtx_internal
│                           └── 1.24 MiB (5.2%) ZSTD_cwksp_create at ./lib/compress/zstd_cwksp.h
│                               └── 1.24 MiB (5.2%) ZSTD_customMalloc at ./lib/common/allocations.h
└── 28.1 KiB (0.1%) truncated
    └── 28.1 KiB (0.1%) (no call stack)
```

## Hottest functions

### Self size

Functions with the most bytes retained within the function body, excluding callees.

|     % |     Size | Function                 | Location                      |
| ----: | -------: | ------------------------ | ----------------------------- |
| 88.4% | 21.3 MiB | `ZSTD_customMalloc`      | `./lib/common/allocations.h`  |
| 10.4% |  2.5 MiB | `AIO_IOPool_createIoJob` | `./programs/fileio_asyncio.c` |
|  1.0% |  256 KiB | `AIO_ReadPool_create`    | `./programs/fileio_asyncio.c` |
|  0.1% | 28.1 KiB | `(no call stack)`        | `<unknown>`                   |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Ours

|     % |     Size | Function                 | Location                      |
| ----: | -------: | ------------------------ | ----------------------------- |
| 88.4% | 21.3 MiB | `ZSTD_customMalloc`      | `./lib/common/allocations.h`  |
| 10.4% |  2.5 MiB | `AIO_IOPool_createIoJob` | `./programs/fileio_asyncio.c` |
|  1.0% |  256 KiB | `AIO_ReadPool_create`    | `./programs/fileio_asyncio.c` |

#### Lines

Lines with the largest contribution to each function's self size.

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

|      % |     Size | Location                        |
| -----: | -------: | ------------------------------- |
| 100.0% | 21.3 MiB | `./lib/common/allocations.h:30` |

##### `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`)

|      % |    Size | Location                          |
| -----: | ------: | --------------------------------- |
| 100.0% | 2.5 MiB | `./programs/fileio_asyncio.c:148` |

##### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|      % |    Size | Location                          |
| -----: | ------: | --------------------------------- |
| 100.0% | 256 KiB | `./programs/fileio_asyncio.c:552` |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

|     % |     Size | Caller                        | Location                           |
| ----: | -------: | ----------------------------- | ---------------------------------- |
| 75.3% |   16 MiB | `ZSTDMT_initCStream_internal` | `./lib/compress/zstdmt_compress.c` |
| 18.9% | 4.02 MiB | `ZSTDMT_getBuffer`            | `./lib/compress/zstdmt_compress.c` |
|  5.8% | 1.24 MiB | `ZSTD_cwksp_create`           | `./lib/compress/zstd_cwksp.h`      |

##### `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`)

|      % |    Size | Caller            | Location                      |
| -----: | ------: | ----------------- | ----------------------------- |
| 100.0% | 2.5 MiB | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|      % |    Size | Caller                 | Location              |
| -----: | ------: | ---------------------- | --------------------- |
| 100.0% | 256 KiB | `FIO_createCResources` | `./programs/fileio.c` |

### Total size

Functions with the most bytes retained within the function and its callees.

|     % |     Size | Function                         | Location                                  |
| ----: | -------: | -------------------------------- | ----------------------------------------- |
| 88.4% | 21.3 MiB | `ZSTD_customMalloc`              | `./lib/common/allocations.h`              |
| 78.0% | 18.8 MiB | `FIO_compressFilename`           | `./programs/fileio.c`                     |
| 78.0% | 18.8 MiB | `main`                           | `./programs/zstdcli.c`                    |
| 66.6% |   16 MiB | `FIO_compressFilename_dstFile`   | `./programs/fileio.c`                     |
| 66.6% |   16 MiB | `FIO_compressFilename_internal`  | `./programs/fileio.c`                     |
| 66.6% |   16 MiB | `FIO_compressFilename_srcFile`   | `./programs/fileio.c`                     |
| 66.6% |   16 MiB | `FIO_compressZstdFrame`          | `./programs/fileio.c`                     |
| 66.6% |   16 MiB | `ZSTDMT_initCStream_internal`    | `./lib/compress/zstdmt_compress.c`        |
| 66.6% |   16 MiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c`          |
| 66.6% |   16 MiB | `ZSTD_compressStream2`           | `./lib/compress/zstd_compress.c`          |
| 21.9% | 5.25 MiB | `POOL_thread`                    | `./lib/common/pool.c`                     |
| 21.9% | 5.25 MiB | `ZSTDMT_compressionJob`          | `./lib/compress/zstdmt_compress.c`        |
| 21.9% | 5.25 MiB | `start_thread`                   | `nptl/nptl/pthread_create.c`              |
| 21.9% | 5.25 MiB | `thread_start`                   | `sysdeps/unix/sysv/linux/aarch64/clone.S` |
| 16.7% | 4.02 MiB | `ZSTDMT_getBuffer`               | `./lib/compress/zstdmt_compress.c`        |
| 11.5% | 2.75 MiB | `FIO_createCResources`           | `./programs/fileio.c`                     |
| 10.4% |  2.5 MiB | `AIO_IOPool_createIoJob`         | `./programs/fileio_asyncio.c`             |
| 10.4% |  2.5 MiB | `AIO_IOPool_init`                | `./programs/fileio_asyncio.c`             |
|  6.2% |  1.5 MiB | `AIO_ReadPool_create`            | `./programs/fileio_asyncio.c`             |
|  5.2% | 1.25 MiB | `AIO_WritePool_create`           | `./programs/fileio_asyncio.c`             |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Ours

|     % |     Size | Function                               | Location                           |
| ----: | -------: | -------------------------------------- | ---------------------------------- |
| 88.4% | 21.3 MiB | `ZSTD_customMalloc`                    | `./lib/common/allocations.h`       |
| 78.0% | 18.8 MiB | `FIO_compressFilename`                 | `./programs/fileio.c`              |
| 78.0% | 18.8 MiB | `main`                                 | `./programs/zstdcli.c`             |
| 66.6% |   16 MiB | `FIO_compressFilename_dstFile`         | `./programs/fileio.c`              |
| 66.6% |   16 MiB | `FIO_compressFilename_internal`        | `./programs/fileio.c`              |
| 66.6% |   16 MiB | `FIO_compressFilename_srcFile`         | `./programs/fileio.c`              |
| 66.6% |   16 MiB | `FIO_compressZstdFrame`                | `./programs/fileio.c`              |
| 66.6% |   16 MiB | `ZSTDMT_initCStream_internal`          | `./lib/compress/zstdmt_compress.c` |
| 66.6% |   16 MiB | `ZSTD_CCtx_init_compressStream2`       | `./lib/compress/zstd_compress.c`   |
| 66.6% |   16 MiB | `ZSTD_compressStream2`                 | `./lib/compress/zstd_compress.c`   |
| 21.9% | 5.25 MiB | `POOL_thread`                          | `./lib/common/pool.c`              |
| 21.9% | 5.25 MiB | `ZSTDMT_compressionJob`                | `./lib/compress/zstdmt_compress.c` |
| 16.7% | 4.02 MiB | `ZSTDMT_getBuffer`                     | `./lib/compress/zstdmt_compress.c` |
| 11.5% | 2.75 MiB | `FIO_createCResources`                 | `./programs/fileio.c`              |
| 10.4% |  2.5 MiB | `AIO_IOPool_createIoJob`               | `./programs/fileio_asyncio.c`      |
| 10.4% |  2.5 MiB | `AIO_IOPool_init`                      | `./programs/fileio_asyncio.c`      |
|  6.2% |  1.5 MiB | `AIO_ReadPool_create`                  | `./programs/fileio_asyncio.c`      |
|  5.2% | 1.25 MiB | `AIO_WritePool_create`                 | `./programs/fileio_asyncio.c`      |
|  5.2% | 1.24 MiB | `ZSTD_compressBegin_advanced_internal` | `./lib/compress/zstd_compress.c`   |
|  5.2% | 1.24 MiB | `ZSTD_compressBegin_internal`          | `./lib/compress/zstd_compress.c`   |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

|     % |     Size | Caller                        | Location                           |
| ----: | -------: | ----------------------------- | ---------------------------------- |
| 75.3% |   16 MiB | `ZSTDMT_initCStream_internal` | `./lib/compress/zstdmt_compress.c` |
| 18.9% | 4.02 MiB | `ZSTDMT_getBuffer`            | `./lib/compress/zstdmt_compress.c` |
|  5.8% | 1.24 MiB | `ZSTD_cwksp_create`           | `./lib/compress/zstd_cwksp.h`      |

##### `FIO_compressFilename` (`./programs/fileio.c`)

|      % |     Size | Caller | Location               |
| -----: | -------: | ------ | ---------------------- |
| 100.0% | 18.8 MiB | `main` | `./programs/zstdcli.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|      % |   Size | Caller                         | Location              |
| -----: | -----: | ------------------------------ | --------------------- |
| 100.0% | 16 MiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|      % |   Size | Caller                         | Location              |
| -----: | -----: | ------------------------------ | --------------------- |
| 100.0% | 16 MiB | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % |   Size | Caller                 | Location              |
| -----: | -----: | ---------------------- | --------------------- |
| 100.0% | 16 MiB | `FIO_compressFilename` | `./programs/fileio.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|      % |   Size | Caller                          | Location              |
| -----: | -----: | ------------------------------- | --------------------- |
| 100.0% | 16 MiB | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `ZSTDMT_initCStream_internal` (`./lib/compress/zstdmt_compress.c`)

|      % |   Size | Caller                           | Location                         |
| -----: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 16 MiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Caller                 | Location                         |
| -----: | -----: | ---------------------- | -------------------------------- |
| 100.0% | 16 MiB | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Caller                  | Location              |
| -----: | -----: | ----------------------- | --------------------- |
| 100.0% | 16 MiB | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `POOL_thread` (`./lib/common/pool.c`)

|      % |     Size | Caller         | Location                     |
| -----: | -------: | -------------- | ---------------------------- |
| 100.0% | 5.25 MiB | `POOL_thread`  | `./lib/common/pool.c`        |
| 100.0% | 5.25 MiB | `start_thread` | `nptl/nptl/pthread_create.c` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

|      % |     Size | Caller        | Location              |
| -----: | -------: | ------------- | --------------------- |
| 100.0% | 5.25 MiB | `POOL_thread` | `./lib/common/pool.c` |

##### `start_thread` (`nptl/nptl/pthread_create.c`)

|      % |     Size | Caller         | Location                                  |
| -----: | -------: | -------------- | ----------------------------------------- |
| 100.0% | 5.25 MiB | `thread_start` | `sysdeps/unix/sysv/linux/aarch64/clone.S` |

##### `ZSTDMT_getBuffer` (`./lib/compress/zstdmt_compress.c`)

|      % |     Size | Caller                  | Location                           |
| -----: | -------: | ----------------------- | ---------------------------------- |
| 100.0% | 4.02 MiB | `ZSTDMT_compressionJob` | `./lib/compress/zstdmt_compress.c` |

##### `FIO_createCResources` (`./programs/fileio.c`)

|      % |     Size | Caller                 | Location              |
| -----: | -------: | ---------------------- | --------------------- |
| 100.0% | 2.75 MiB | `FIO_compressFilename` | `./programs/fileio.c` |

##### `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`)

|      % |    Size | Caller            | Location                      |
| -----: | ------: | ----------------- | ----------------------------- |
| 100.0% | 2.5 MiB | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

##### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|     % |     Size | Caller                 | Location                      |
| ----: | -------: | ---------------------- | ----------------------------- |
| 50.1% | 1.25 MiB | `AIO_WritePool_create` | `./programs/fileio_asyncio.c` |
| 49.9% | 1.25 MiB | `AIO_ReadPool_create`  | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|      % |    Size | Caller                 | Location              |
| -----: | ------: | ---------------------- | --------------------- |
| 100.0% | 1.5 MiB | `FIO_createCResources` | `./programs/fileio.c` |

##### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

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

|     % |     Size | Callee                         | Location              |
| ----: | -------: | ------------------------------ | --------------------- |
| 85.3% |   16 MiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
| 14.7% | 2.75 MiB | `FIO_createCResources`         | `./programs/fileio.c` |

##### `main` (`./programs/zstdcli.c`)

|      % |     Size | Callee                 | Location              |
| -----: | -------: | ---------------------- | --------------------- |
| 100.0% | 18.8 MiB | `FIO_compressFilename` | `./programs/fileio.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|      % |   Size | Callee                          | Location              |
| -----: | -----: | ------------------------------- | --------------------- |
| 100.0% | 16 MiB | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|      % |   Size | Callee                  | Location              |
| -----: | -----: | ----------------------- | --------------------- |
| 100.0% | 16 MiB | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|      % |   Size | Callee                         | Location              |
| -----: | -----: | ------------------------------ | --------------------- |
| 100.0% | 16 MiB | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|      % |   Size | Callee                 | Location                         |
| -----: | -----: | ---------------------- | -------------------------------- |
| 100.0% | 16 MiB | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTDMT_initCStream_internal` (`./lib/compress/zstdmt_compress.c`)

|      % |   Size | Callee              | Location                     |
| -----: | -----: | ------------------- | ---------------------------- |
| 100.0% | 16 MiB | `ZSTD_customMalloc` | `./lib/common/allocations.h` |

##### `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Callee                        | Location                           |
| -----: | -----: | ----------------------------- | ---------------------------------- |
| 100.0% | 16 MiB | `ZSTDMT_initCStream_internal` | `./lib/compress/zstdmt_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|      % |   Size | Callee                           | Location                         |
| -----: | -----: | -------------------------------- | -------------------------------- |
| 100.0% | 16 MiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `POOL_thread` (`./lib/common/pool.c`)

|      % |     Size | Callee                  | Location                           |
| -----: | -------: | ----------------------- | ---------------------------------- |
| 100.0% | 5.25 MiB | `POOL_thread`           | `./lib/common/pool.c`              |
| 100.0% | 5.25 MiB | `ZSTDMT_compressionJob` | `./lib/compress/zstdmt_compress.c` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

|     % |     Size | Callee                                 | Location                           |
| ----: | -------: | -------------------------------------- | ---------------------------------- |
| 76.4% | 4.02 MiB | `ZSTDMT_getBuffer`                     | `./lib/compress/zstdmt_compress.c` |
| 23.6% | 1.24 MiB | `ZSTD_compressBegin_advanced_internal` | `./lib/compress/zstd_compress.c`   |

##### `start_thread` (`nptl/nptl/pthread_create.c`)

|      % |     Size | Callee        | Location              |
| -----: | -------: | ------------- | --------------------- |
| 100.0% | 5.25 MiB | `POOL_thread` | `./lib/common/pool.c` |

##### `thread_start` (`sysdeps/unix/sysv/linux/aarch64/clone.S`)

|      % |     Size | Callee         | Location                     |
| -----: | -------: | -------------- | ---------------------------- |
| 100.0% | 5.25 MiB | `start_thread` | `nptl/nptl/pthread_create.c` |

##### `ZSTDMT_getBuffer` (`./lib/compress/zstdmt_compress.c`)

|      % |     Size | Callee              | Location                     |
| -----: | -------: | ------------------- | ---------------------------- |
| 100.0% | 4.02 MiB | `ZSTD_customMalloc` | `./lib/common/allocations.h` |

##### `FIO_createCResources` (`./programs/fileio.c`)

|     % |     Size | Callee                 | Location                      |
| ----: | -------: | ---------------------- | ----------------------------- |
| 54.4% |  1.5 MiB | `AIO_ReadPool_create`  | `./programs/fileio_asyncio.c` |
| 45.6% | 1.25 MiB | `AIO_WritePool_create` | `./programs/fileio_asyncio.c` |

##### `AIO_IOPool_init` (`./programs/fileio_asyncio.c`)

|      % |    Size | Callee                   | Location                      |
| -----: | ------: | ------------------------ | ----------------------------- |
| 100.0% | 2.5 MiB | `AIO_IOPool_createIoJob` | `./programs/fileio_asyncio.c` |

##### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|     % |     Size | Callee            | Location                      |
| ----: | -------: | ----------------- | ----------------------------- |
| 83.3% | 1.25 MiB | `AIO_IOPool_init` | `./programs/fileio_asyncio.c` |

##### `AIO_WritePool_create` (`./programs/fileio_asyncio.c`)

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
| 66.6% |   16 MiB | `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTDMT_initCStream_internal` (`./lib/compress/zstdmt_compress.c`) ← `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`)                                                                                       |
| 16.7% | 4.02 MiB | `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTDMT_getBuffer` (`./lib/compress/zstdmt_compress.c`) ← `ZSTDMT_compressionJob` ← `POOL_thread` (`./lib/common/pool.c`) ← `POOL_thread` ← `start_thread` (`nptl/nptl/pthread_create.c`) ← `thread_start` (`sysdeps/unix/sysv/linux/aarch64/clone.S`)                                                                                                                                                                                                                   |
|  5.2% | 1.25 MiB | `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_WritePool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`)                                                                                                                                                                                                                                                                                                             |
|  5.2% | 1.25 MiB | `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_ReadPool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`)                                                                                                                                                                                                                                                                                                              |
|  5.2% | 1.24 MiB | `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTD_cwksp_create` (`./lib/compress/zstd_cwksp.h`) ← `ZSTD_resetCCtx_internal` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressBegin_internal` ← `ZSTD_compressBegin_advanced_internal` ← `ZSTD_compressBegin_advanced_internal` ← `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `POOL_thread` ← `start_thread` (`nptl/nptl/pthread_create.c`) ← `thread_start` (`sysdeps/unix/sysv/linux/aarch64/clone.S`) |
|  1.0% |  256 KiB | `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`) ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`)                                                                                                                                                                                                                                                                                                                                                             |
|  0.1% | 28.1 KiB | `(no call stack)` ← truncated                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

# Trace

Recorded 177 readings over 263.0ms.

Paths starting with `./` or `../` are relative to `/src/zstd/`.

## Gauges

Gauges with the most readings. Means are weighted by how long each level lasted.

| Gauge        | Readings |        Min |     Mean |                Max | First |     Last | Trend                  |
| ------------ | -------: | ---------: | -------: | -----------------: | ----: | -------: | ---------------------- |
| `extra heap` |       59 | 0 B at 0ms |  1.9 KiB | 8.7 KiB at 207.0ms |   0 B |     24 B | `▁▁▁▁▁▁▁▁▁▁▁▁▁▁▂█████` |
| `heap`       |       59 | 0 B at 0ms | 5.39 MiB |  24 MiB at 207.0ms |   0 B |    816 B | `▁▁▁▁▁▁▁▁▁▁▁▁▁▂▂█████` |
| `stacks`     |       59 | 0 B at 0ms |  4.4 KiB | 7.59 KiB at 13.0ms |   0 B | 1.61 KiB | `██▅▅▅▅▅▅▅▅▅▅▅▄▅▆▇▆▆▅` |
