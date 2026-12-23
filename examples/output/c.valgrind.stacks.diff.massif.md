# Retained heap profile diff

Retained 24 MiB → 44.1 MiB (+20.015 MiB, +83.3%).

| Category |  Change |        Delta |             % |               Size |
| -------- | ------: | -----------: | ------------: | -----------------: |
| Ours     |  +82.3% |  +19.765 MiB | 99.9% → 99.4% |  24 MiB → 43.8 MiB |
| Unknown  | +911.9% | +256.109 KiB |   0.1% → 0.6% | 28.1 KiB → 284 KiB |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

Call stacks missing their outermost callers account for 0.1% → 0.6% of the bytes retained.

`…` stands for omitted frames. `truncated` stands for missing outermost callers.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 18.8 MiB → 34.5 MiB (78.0% → 78.3%) main at ./programs/zstdcli.c
│   └── 18.8 MiB → 34.5 MiB (78.0% → 78.3%) FIO_compressFilename at ./programs/fileio.c
│       ├── 16 MiB → 32 MiB (66.6% → 72.6%) FIO_compressFilename_srcFile
│       │   └── 16 MiB → 32 MiB (66.6% → 72.6%) FIO_compressFilename_dstFile
│       │       └── 16 MiB → 32 MiB (66.6% → 72.6%) FIO_compressFilename_internal
│       │           └── 16 MiB → 32 MiB (66.6% → 72.6%) FIO_compressZstdFrame
│       │               └── 16 MiB → 32 MiB (66.6% → 72.6%) ZSTD_compressStream2 at ./lib/compress/zstd_compress.c
│       │                   └── 16 MiB → 32 MiB (66.6% → 72.6%) ZSTD_CCtx_init_compressStream2
│       │                       └── 16 MiB → 32 MiB (66.6% → 72.6%) ZSTDMT_initCStream_internal at ./lib/compress/zstdmt_compress.c
│       │                           └── 16 MiB → 32 MiB (66.6% → 72.6%, self 88.4% → 93.7% globally) ZSTD_customMalloc at ./lib/common/allocations.h
│       └── 2.75 MiB → 2.5 MiB (11.5% → 5.7%) FIO_createCResources
│           ├── 1.5 MiB → 1.25 MiB (6.2% → 2.8%, self 1.0% → 0.0%) AIO_ReadPool_create at ./programs/fileio_asyncio.c
│           │   └── 1.25 MiB (5.2% → 2.8%) AIO_IOPool_init
│           │       └── 1.25 MiB (5.2% → 2.8%) AIO_IOPool_createIoJob
│           └── 1.25 MiB (5.2% → 2.8%) AIO_WritePool_create at ./programs/fileio_asyncio.c
│               └── 1.25 MiB (5.2% → 2.8%) AIO_IOPool_init
│                   └── 1.25 MiB (5.2% → 2.8%, self 10.4% → 5.7% globally) AIO_IOPool_createIoJob
├── 5.25 MiB → 9.27 MiB (21.9% → 21.0%) thread_start at sysdeps/unix/sysv/linux/aarch64/clone.S
│   └── 5.25 MiB → 9.27 MiB (21.9% → 21.0%) start_thread at nptl/nptl/pthread_create.c
│       └── 5.25 MiB → 9.27 MiB (21.9% → 21.0%) POOL_thread at ./lib/common/pool.c
│           └── … 5.25 MiB → 9.27 MiB (21.9% → 21.0%) ZSTDMT_compressionJob at ./lib/compress/zstdmt_compress.c
│               ├── 4.02 MiB → 8.03 MiB (16.7% → 18.2%) ZSTDMT_getBuffer
│               │   └── 4.02 MiB → 8.03 MiB (16.7% → 18.2%) ZSTD_customMalloc at ./lib/common/allocations.h
│               └── 1.24 MiB (5.2% → 2.8%) ZSTD_compressBegin_advanced_internal at ./lib/compress/zstd_compress.c
│                   └── … 1.24 MiB (5.2% → 2.8%) ZSTD_compressBegin_internal at ./lib/compress/zstd_compress.c
│                       └── 1.24 MiB (5.2% → 2.8%) ZSTD_resetCCtx_internal
│                           └── 1.24 MiB (5.2% → 2.8%) ZSTD_cwksp_create at ./lib/compress/zstd_cwksp.h
│                               └── 1.24 MiB (5.2% → 2.8%) ZSTD_customMalloc at ./lib/common/allocations.h
└── 28.1 KiB → 284 KiB (0.1% → 0.6%) truncated
    └── 28.1 KiB → 284 KiB (0.1% → 0.6%) (no call stack)
```

## Hottest functions

### Self size

#### Regressions

Functions with the largest increase in bytes retained within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |        Delta |             % |                Size | Function            | Location                     |
| ------: | -----------: | ------------: | ------------------: | ------------------- | ---------------------------- |
|  +94.2% |  +20.015 MiB | 88.4% → 93.7% | 21.3 MiB → 41.3 MiB | `ZSTD_customMalloc` | `./lib/common/allocations.h` |
| +911.9% | +256.109 KiB |   0.1% → 0.6% |  28.1 KiB → 284 KiB | `(no call stack)`   | `<unknown>`                  |

##### Ours

| Change |       Delta |             % |                Size | Function            | Location                     |
| -----: | ----------: | ------------: | ------------------: | ------------------- | ---------------------------- |
| +94.2% | +20.015 MiB | 88.4% → 93.7% | 21.3 MiB → 41.3 MiB | `ZSTD_customMalloc` | `./lib/common/allocations.h` |

#### Improvements

Functions with the largest decrease in bytes retained within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

##### Ours

|  Change |    Delta |           % |          Size | Function              | Location                      |
| ------: | -------: | ----------: | ------------: | --------------------- | ----------------------------- |
| removed | -256 KiB | 1.0% → 0.0% | 256 KiB → 0 B | `AIO_ReadPool_create` | `./programs/fileio_asyncio.c` |

#### Lines

Lines with the largest change in contribution to each function's self size.

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

| Change |       Delta |      % |                Size | Location                        |
| -----: | ----------: | -----: | ------------------: | ------------------------------- |
| +94.2% | +20.015 MiB | 100.0% | 21.3 MiB → 41.3 MiB | `./lib/common/allocations.h:30` |

##### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|  Change |    Delta |             % |          Size | Location                          |
| ------: | -------: | ------------: | ------------: | --------------------------------- |
| removed | -256 KiB | 100.0% → 0.0% | 256 KiB → 0 B | `./programs/fileio_asyncio.c:552` |

#### Callers

Callers with the largest change in contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

|  Change |      Delta |             % |                Size | Caller                        | Location                           |
| ------: | ---------: | ------------: | ------------------: | ----------------------------- | ---------------------------------- |
| +100.0% |    +16 MiB | 75.3% → 77.5% |     16 MiB → 32 MiB | `ZSTDMT_initCStream_internal` | `./lib/compress/zstdmt_compress.c` |
| +100.0% | +4.015 MiB | 18.9% → 19.5% | 4.02 MiB → 8.03 MiB | `ZSTDMT_getBuffer`            | `./lib/compress/zstdmt_compress.c` |

##### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

|  Change |    Delta |             % |          Size | Caller                 | Location              |
| ------: | -------: | ------------: | ------------: | ---------------------- | --------------------- |
| removed | -256 KiB | 100.0% → 0.0% | 256 KiB → 0 B | `FIO_createCResources` | `./programs/fileio.c` |

### Total size

#### Regressions

Functions with the largest increase in bytes retained within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |        Delta |             % |                Size | Function                         | Location                                  |
| ------: | -----------: | ------------: | ------------------: | -------------------------------- | ----------------------------------------- |
|  +94.2% |  +20.015 MiB | 88.4% → 93.7% | 21.3 MiB → 41.3 MiB | `ZSTD_customMalloc`              | `./lib/common/allocations.h`              |
| +100.0% |      +16 MiB | 66.6% → 72.6% |     16 MiB → 32 MiB | `FIO_compressFilename_dstFile`   | `./programs/fileio.c`                     |
| +100.0% |      +16 MiB | 66.6% → 72.6% |     16 MiB → 32 MiB | `FIO_compressFilename_internal`  | `./programs/fileio.c`                     |
| +100.0% |      +16 MiB | 66.6% → 72.6% |     16 MiB → 32 MiB | `FIO_compressFilename_srcFile`   | `./programs/fileio.c`                     |
| +100.0% |      +16 MiB | 66.6% → 72.6% |     16 MiB → 32 MiB | `FIO_compressZstdFrame`          | `./programs/fileio.c`                     |
| +100.0% |      +16 MiB | 66.6% → 72.6% |     16 MiB → 32 MiB | `ZSTDMT_initCStream_internal`    | `./lib/compress/zstdmt_compress.c`        |
| +100.0% |      +16 MiB | 66.6% → 72.6% |     16 MiB → 32 MiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c`          |
| +100.0% |      +16 MiB | 66.6% → 72.6% |     16 MiB → 32 MiB | `ZSTD_compressStream2`           | `./lib/compress/zstd_compress.c`          |
|  +84.0% |   +15.75 MiB | 78.0% → 78.3% | 18.8 MiB → 34.5 MiB | `FIO_compressFilename`           | `./programs/fileio.c`                     |
|  +84.0% |   +15.75 MiB | 78.0% → 78.3% | 18.8 MiB → 34.5 MiB | `main`                           | `./programs/zstdcli.c`                    |
|  +76.4% |   +4.015 MiB | 21.9% → 21.0% | 5.25 MiB → 9.27 MiB | `POOL_thread`                    | `./lib/common/pool.c`                     |
|  +76.4% |   +4.015 MiB | 21.9% → 21.0% | 5.25 MiB → 9.27 MiB | `ZSTDMT_compressionJob`          | `./lib/compress/zstdmt_compress.c`        |
| +100.0% |   +4.015 MiB | 16.7% → 18.2% | 4.02 MiB → 8.03 MiB | `ZSTDMT_getBuffer`               | `./lib/compress/zstdmt_compress.c`        |
|  +76.4% |   +4.015 MiB | 21.9% → 21.0% | 5.25 MiB → 9.27 MiB | `start_thread`                   | `nptl/nptl/pthread_create.c`              |
|  +76.4% |   +4.015 MiB | 21.9% → 21.0% | 5.25 MiB → 9.27 MiB | `thread_start`                   | `sysdeps/unix/sysv/linux/aarch64/clone.S` |
| +911.9% | +256.109 KiB |   0.1% → 0.6% |  28.1 KiB → 284 KiB | `(no call stack)`                | `<unknown>`                               |

##### Ours

|  Change |       Delta |             % |                Size | Function                         | Location                           |
| ------: | ----------: | ------------: | ------------------: | -------------------------------- | ---------------------------------- |
|  +94.2% | +20.015 MiB | 88.4% → 93.7% | 21.3 MiB → 41.3 MiB | `ZSTD_customMalloc`              | `./lib/common/allocations.h`       |
| +100.0% |     +16 MiB | 66.6% → 72.6% |     16 MiB → 32 MiB | `FIO_compressFilename_dstFile`   | `./programs/fileio.c`              |
| +100.0% |     +16 MiB | 66.6% → 72.6% |     16 MiB → 32 MiB | `FIO_compressFilename_internal`  | `./programs/fileio.c`              |
| +100.0% |     +16 MiB | 66.6% → 72.6% |     16 MiB → 32 MiB | `FIO_compressFilename_srcFile`   | `./programs/fileio.c`              |
| +100.0% |     +16 MiB | 66.6% → 72.6% |     16 MiB → 32 MiB | `FIO_compressZstdFrame`          | `./programs/fileio.c`              |
| +100.0% |     +16 MiB | 66.6% → 72.6% |     16 MiB → 32 MiB | `ZSTDMT_initCStream_internal`    | `./lib/compress/zstdmt_compress.c` |
| +100.0% |     +16 MiB | 66.6% → 72.6% |     16 MiB → 32 MiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c`   |
| +100.0% |     +16 MiB | 66.6% → 72.6% |     16 MiB → 32 MiB | `ZSTD_compressStream2`           | `./lib/compress/zstd_compress.c`   |
|  +84.0% |  +15.75 MiB | 78.0% → 78.3% | 18.8 MiB → 34.5 MiB | `FIO_compressFilename`           | `./programs/fileio.c`              |
|  +84.0% |  +15.75 MiB | 78.0% → 78.3% | 18.8 MiB → 34.5 MiB | `main`                           | `./programs/zstdcli.c`             |
|  +76.4% |  +4.015 MiB | 21.9% → 21.0% | 5.25 MiB → 9.27 MiB | `POOL_thread`                    | `./lib/common/pool.c`              |
|  +76.4% |  +4.015 MiB | 21.9% → 21.0% | 5.25 MiB → 9.27 MiB | `ZSTDMT_compressionJob`          | `./lib/compress/zstdmt_compress.c` |
| +100.0% |  +4.015 MiB | 16.7% → 18.2% | 4.02 MiB → 8.03 MiB | `ZSTDMT_getBuffer`               | `./lib/compress/zstdmt_compress.c` |

#### Improvements

Functions with the largest decrease in bytes retained within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

##### Ours

| Change |    Delta |            % |               Size | Function               | Location                      |
| -----: | -------: | -----------: | -----------------: | ---------------------- | ----------------------------- |
| -16.7% | -256 KiB |  6.2% → 2.8% | 1.5 MiB → 1.25 MiB | `AIO_ReadPool_create`  | `./programs/fileio_asyncio.c` |
|  -9.1% | -256 KiB | 11.5% → 5.7% | 2.75 MiB → 2.5 MiB | `FIO_createCResources` | `./programs/fileio.c`         |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

|  Change |      Delta |             % |                Size | Caller                        | Location                           |
| ------: | ---------: | ------------: | ------------------: | ----------------------------- | ---------------------------------- |
| +100.0% |    +16 MiB | 75.3% → 77.5% |     16 MiB → 32 MiB | `ZSTDMT_initCStream_internal` | `./lib/compress/zstdmt_compress.c` |
| +100.0% | +4.015 MiB | 18.9% → 19.5% | 4.02 MiB → 8.03 MiB | `ZSTDMT_getBuffer`            | `./lib/compress/zstdmt_compress.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|  Change |   Delta |      % |            Size | Caller                         | Location              |
| ------: | ------: | -----: | --------------: | ------------------------------ | --------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|  Change |   Delta |      % |            Size | Caller                         | Location              |
| ------: | ------: | -----: | --------------: | ------------------------------ | --------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|  Change |   Delta |      % |            Size | Caller                 | Location              |
| ------: | ------: | -----: | --------------: | ---------------------- | --------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `FIO_compressFilename` | `./programs/fileio.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|  Change |   Delta |      % |            Size | Caller                          | Location              |
| ------: | ------: | -----: | --------------: | ------------------------------- | --------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `ZSTDMT_initCStream_internal` (`./lib/compress/zstdmt_compress.c`)

|  Change |   Delta |      % |            Size | Caller                           | Location                         |
| ------: | ------: | -----: | --------------: | -------------------------------- | -------------------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`)

|  Change |   Delta |      % |            Size | Caller                 | Location                         |
| ------: | ------: | -----: | --------------: | ---------------------- | -------------------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|  Change |   Delta |      % |            Size | Caller                  | Location              |
| ------: | ------: | -----: | --------------: | ----------------------- | --------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `FIO_compressFilename` (`./programs/fileio.c`)

| Change |      Delta |      % |                Size | Caller | Location               |
| -----: | ---------: | -----: | ------------------: | ------ | ---------------------- |
| +84.0% | +15.75 MiB | 100.0% | 18.8 MiB → 34.5 MiB | `main` | `./programs/zstdcli.c` |

##### `POOL_thread` (`./lib/common/pool.c`)

| Change |      Delta |      % |                Size | Caller         | Location                     |
| -----: | ---------: | -----: | ------------------: | -------------- | ---------------------------- |
| +76.4% | +4.015 MiB | 100.0% | 5.25 MiB → 9.27 MiB | `POOL_thread`  | `./lib/common/pool.c`        |
| +76.4% | +4.015 MiB | 100.0% | 5.25 MiB → 9.27 MiB | `start_thread` | `nptl/nptl/pthread_create.c` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

| Change |      Delta |      % |                Size | Caller        | Location              |
| -----: | ---------: | -----: | ------------------: | ------------- | --------------------- |
| +76.4% | +4.015 MiB | 100.0% | 5.25 MiB → 9.27 MiB | `POOL_thread` | `./lib/common/pool.c` |

##### `ZSTDMT_getBuffer` (`./lib/compress/zstdmt_compress.c`)

|  Change |      Delta |      % |                Size | Caller                  | Location                           |
| ------: | ---------: | -----: | ------------------: | ----------------------- | ---------------------------------- |
| +100.0% | +4.015 MiB | 100.0% | 4.02 MiB → 8.03 MiB | `ZSTDMT_compressionJob` | `./lib/compress/zstdmt_compress.c` |

##### `start_thread` (`nptl/nptl/pthread_create.c`)

| Change |      Delta |      % |                Size | Caller         | Location                                  |
| -----: | ---------: | -----: | ------------------: | -------------- | ----------------------------------------- |
| +76.4% | +4.015 MiB | 100.0% | 5.25 MiB → 9.27 MiB | `thread_start` | `sysdeps/unix/sysv/linux/aarch64/clone.S` |

##### `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`)

| Change |    Delta |      % |               Size | Caller                 | Location              |
| -----: | -------: | -----: | -----------------: | ---------------------- | --------------------- |
| -16.7% | -256 KiB | 100.0% | 1.5 MiB → 1.25 MiB | `FIO_createCResources` | `./programs/fileio.c` |

##### `FIO_createCResources` (`./programs/fileio.c`)

| Change |    Delta |      % |               Size | Caller                 | Location              |
| -----: | -------: | -----: | -----------------: | ---------------------- | --------------------- |
|  -9.1% | -256 KiB | 100.0% | 2.75 MiB → 2.5 MiB | `FIO_compressFilename` | `./programs/fileio.c` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

|  Change |   Delta |      % |            Size | Callee                          | Location              |
| ------: | ------: | -----: | --------------: | ------------------------------- | --------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

|  Change |   Delta |      % |            Size | Callee                  | Location              |
| ------: | ------: | -----: | --------------: | ----------------------- | --------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

|  Change |   Delta |      % |            Size | Callee                         | Location              |
| ------: | ------: | -----: | --------------: | ------------------------------ | --------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

|  Change |   Delta |      % |            Size | Callee                 | Location                         |
| ------: | ------: | -----: | --------------: | ---------------------- | -------------------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTDMT_initCStream_internal` (`./lib/compress/zstdmt_compress.c`)

|  Change |   Delta |      % |            Size | Callee              | Location                     |
| ------: | ------: | -----: | --------------: | ------------------- | ---------------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `ZSTD_customMalloc` | `./lib/common/allocations.h` |

##### `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`)

|  Change |   Delta |      % |            Size | Callee                        | Location                           |
| ------: | ------: | -----: | --------------: | ----------------------------- | ---------------------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `ZSTDMT_initCStream_internal` | `./lib/compress/zstdmt_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

|  Change |   Delta |      % |            Size | Callee                           | Location                         |
| ------: | ------: | -----: | --------------: | -------------------------------- | -------------------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `FIO_compressFilename` (`./programs/fileio.c`)

|  Change |    Delta |             % |               Size | Callee                         | Location              |
| ------: | -------: | ------------: | -----------------: | ------------------------------ | --------------------- |
| +100.0% |  +16 MiB | 85.3% → 92.7% |    16 MiB → 32 MiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
|   -9.1% | -256 KiB |  14.7% → 7.3% | 2.75 MiB → 2.5 MiB | `FIO_createCResources`         | `./programs/fileio.c` |

##### `main` (`./programs/zstdcli.c`)

| Change |      Delta |      % |                Size | Callee                 | Location              |
| -----: | ---------: | -----: | ------------------: | ---------------------- | --------------------- |
| +84.0% | +15.75 MiB | 100.0% | 18.8 MiB → 34.5 MiB | `FIO_compressFilename` | `./programs/fileio.c` |

##### `POOL_thread` (`./lib/common/pool.c`)

| Change |      Delta |      % |                Size | Callee                  | Location                           |
| -----: | ---------: | -----: | ------------------: | ----------------------- | ---------------------------------- |
| +76.4% | +4.015 MiB | 100.0% | 5.25 MiB → 9.27 MiB | `POOL_thread`           | `./lib/common/pool.c`              |
| +76.4% | +4.015 MiB | 100.0% | 5.25 MiB → 9.27 MiB | `ZSTDMT_compressionJob` | `./lib/compress/zstdmt_compress.c` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

|  Change |      Delta |             % |                Size | Callee             | Location                           |
| ------: | ---------: | ------------: | ------------------: | ------------------ | ---------------------------------- |
| +100.0% | +4.015 MiB | 76.4% → 86.6% | 4.02 MiB → 8.03 MiB | `ZSTDMT_getBuffer` | `./lib/compress/zstdmt_compress.c` |

##### `ZSTDMT_getBuffer` (`./lib/compress/zstdmt_compress.c`)

|  Change |      Delta |      % |                Size | Callee              | Location                     |
| ------: | ---------: | -----: | ------------------: | ------------------- | ---------------------------- |
| +100.0% | +4.015 MiB | 100.0% | 4.02 MiB → 8.03 MiB | `ZSTD_customMalloc` | `./lib/common/allocations.h` |

##### `start_thread` (`nptl/nptl/pthread_create.c`)

| Change |      Delta |      % |                Size | Callee        | Location              |
| -----: | ---------: | -----: | ------------------: | ------------- | --------------------- |
| +76.4% | +4.015 MiB | 100.0% | 5.25 MiB → 9.27 MiB | `POOL_thread` | `./lib/common/pool.c` |

##### `thread_start` (`sysdeps/unix/sysv/linux/aarch64/clone.S`)

| Change |      Delta |      % |                Size | Callee         | Location                     |
| -----: | ---------: | -----: | ------------------: | -------------- | ---------------------------- |
| +76.4% | +4.015 MiB | 100.0% | 5.25 MiB → 9.27 MiB | `start_thread` | `nptl/nptl/pthread_create.c` |

##### `FIO_createCResources` (`./programs/fileio.c`)

| Change |    Delta |             % |               Size | Callee                | Location                      |
| -----: | -------: | ------------: | -----------------: | --------------------- | ----------------------------- |
| -16.7% | -256 KiB | 54.4% → 49.9% | 1.5 MiB → 1.25 MiB | `AIO_ReadPool_create` | `./programs/fileio_asyncio.c` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes retained in their leaf frame.

|  Change |        Delta |             % |                Size | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------: | -----------: | ------------: | ------------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +100.0% |      +16 MiB | 66.6% → 72.6% |     16 MiB → 32 MiB | `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTDMT_initCStream_internal` (`./lib/compress/zstdmt_compress.c`) ← `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`) |
| +100.0% |   +4.015 MiB | 16.7% → 18.2% | 4.02 MiB → 8.03 MiB | `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTDMT_getBuffer` (`./lib/compress/zstdmt_compress.c`) ← `ZSTDMT_compressionJob` ← `POOL_thread` (`./lib/common/pool.c`) ← `POOL_thread` ← `start_thread` (`nptl/nptl/pthread_create.c`) ← `thread_start` (`sysdeps/unix/sysv/linux/aarch64/clone.S`)                                                                                                                             |
| +911.9% | +256.109 KiB |   0.1% → 0.6% |  28.1 KiB → 284 KiB | `(no call stack)` ← truncated                                                                                                                                                                                                                                                                                                                                                                                                           |

### Improvements

Call stacks with the largest decrease in bytes retained in their leaf frame.

|  Change |    Delta |           % |          Size | Call stack                                                                                                                                                        |
| ------: | -------: | ----------: | ------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -256 KiB | 1.0% → 0.0% | 256 KiB → 0 B | `AIO_ReadPool_create` (`./programs/fileio_asyncio.c`) ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`) |

# Trace diff

Recorded 177 → 219 readings (+42, +23.7%) over 263.0ms → 302.0ms (+39.00ms, +14.8%).

Paths starting with `./` or `../` are relative to `/src/zstd/`.

## Gauges

Gauges with the largest relative change in their last reading. Means are weighted by how long each level lasted.

| Gauge        | Change | Delta | Readings |        Min |                Mean |                                     Max | First |                Last | Trend                                         |
| ------------ | -----: | ----: | -------: | ---------: | ------------------: | --------------------------------------: | ----: | ------------------: | --------------------------------------------- |
| `stacks`     |  -1.9% | -32 B |  59 → 73 | 0 B at 0ms |  4.4 KiB → 4.57 KiB |                      7.59 KiB at 13.0ms |   0 B | 1.61 KiB → 1.58 KiB | `██▅▅▅▅▅▅▅▅▅▅▅▄▅▆▇▆▆▅ → ██▅▅▅▅▅▅▅▅▅▄▆▆▇▇▆▆▆▅` |
| `extra heap` |   0.0% |   0 B |  59 → 73 | 0 B at 0ms |  1.9 KiB → 2.76 KiB | 8.7 KiB at 207.0ms → 8.7 KiB at 211.0ms |   0 B |                24 B | `▁▁▁▁▁▁▁▁▁▁▁▁▁▁▂█████ → ▁▁▁▁▁▁▁▁▁▁▁▁▂███████` |
| `heap`       |   0.0% |   0 B |  59 → 73 | 0 B at 0ms | 5.39 MiB → 14.4 MiB | 24 MiB at 207.0ms → 44.1 MiB at 211.0ms |   0 B |               816 B | `▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▅▅▅▅▅ → ▁▁▁▁▁▁▁▁▁▁▁▁▁███████` |
