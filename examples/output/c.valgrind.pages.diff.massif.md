# Mapped pages profile diff

Held 240 MiB → 256 MiB (+16 MiB, +6.7%).

| Category | Change |   Delta |     % |              Size |
| -------- | -----: | ------: | ----: | ----------------: |
| Native   |  +6.7% | +16 MiB | 99.5% | 239 MiB → 255 MiB |
| Unknown  |   0.0% |     0 B |  0.5% |          1.27 MiB |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

Call stacks missing their outermost callers account for 3.3% → 3.1% of the bytes of mapped pages held.

`…` stands for omitted frames. `truncated` stands for missing outermost callers.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 192 MiB (80.0% → 75.0%) thread_start at sysdeps/unix/sysv/linux/aarch64/clone.S
│   └── 192 MiB (80.0% → 75.0%) start_thread at nptl/nptl/pthread_create.c
│       └── 192 MiB (80.0% → 75.0%) POOL_thread at ./lib/common/pool.c
│           ├── … 128 MiB (53.3% → 50.0%) ZSTDMT_compressionJob at ./lib/compress/zstdmt_compress.c
│           │   └── 128 MiB (53.3% → 50.0%) ZSTDMT_getBuffer
│           │       └── 128 MiB (53.3% → 50.0%) ZSTD_customMalloc at ./lib/common/allocations.h
│           │           └── 128 MiB (53.3% → 50.0%) malloc at malloc/malloc/malloc.c
│           │               └── 128 MiB (53.3% → 50.0%) tcache_init
│           │                   └── 128 MiB (53.3% → 50.0%) tcache_init.part.0
│           │                       └── 128 MiB (53.3% → 50.0%) arena_get2 at malloc/malloc/arena.c
│           │                           └── … 128 MiB (53.3% → 50.0%) _int_new_arena at malloc/malloc/arena.c
│           │                               └── 128 MiB (53.3% → 50.0%) alloc_new_heap
│           │                                   └── 128 MiB (53.3% → 50.0%) mmap at sysdeps/unix/sysv/linux/mmap64.c
│           │                                       └── 128 MiB (53.3% → 50.0%, self 99.5% globally) __mmap64
│           └── … 64 MiB (26.7% → 25.0%) AIO_ReadPool_executeReadJob at ./programs/fileio_asyncio.c
│               └── 64 MiB (26.7% → 25.0%) fread at libio/libio/iofread.c
│                   └── 64 MiB (26.7% → 25.0%) _IO_file_xsgetn at libio/libio/fileops.c
│                       └── 64 MiB (26.7% → 25.0%) _IO_doallocbuf at libio/libio/genops.c
│                           └── … 64 MiB (26.7% → 25.0%) _IO_file_doallocate at libio/libio/filedoalloc.c
│                               └── 64 MiB (26.7% → 25.0%) malloc at malloc/malloc/malloc.c
│                                   └── 64 MiB (26.7% → 25.0%) tcache_init
│                                       └── 64 MiB (26.7% → 25.0%) tcache_init.part.0
│                                           └── 64 MiB (26.7% → 25.0%) arena_get2 at malloc/malloc/arena.c
│                                               └── … 64 MiB (26.7% → 25.0%) _int_new_arena at malloc/malloc/arena.c
│                                                   └── 64 MiB (26.7% → 25.0%) alloc_new_heap
│                                                       └── 64 MiB (26.7% → 25.0%) mmap at sysdeps/unix/sysv/linux/mmap64.c
│                                                           └── 64 MiB (26.7% → 25.0%) __mmap64
├── 40.2 MiB → 56.2 MiB (16.7% → 21.9%) main at ./programs/zstdcli.c
│   └── 40.2 MiB → 56.2 MiB (16.7% → 21.9%) FIO_compressFilename at ./programs/fileio.c
│       ├── … 24.1 MiB → 40.1 MiB (10.0% → 15.7%) ZSTD_CCtx_init_compressStream2 at ./lib/compress/zstd_compress.c
│       │   ├── … 16 MiB → 32 MiB (6.7% → 12.5%) __mmap64 at sysdeps/unix/sysv/linux/mmap64.c
│       │   └── … 8.06 MiB (3.4% → 3.1%) __mmap64 at sysdeps/unix/sysv/linux/mmap64.c
│       └── 16.1 MiB (6.7% → 6.3%) FIO_createCResources
│           ├── … 8.06 MiB (3.4% → 3.1%) __mmap64 at sysdeps/unix/sysv/linux/mmap64.c
│           └── … 8.06 MiB (3.4% → 3.1%) __mmap64 at sysdeps/unix/sysv/linux/mmap64.c
└── 7.82 MiB (3.3% → 3.1%) truncated
    ├── 3.72 MiB (1.6% → 1.5%) mmap at sysdeps/unix/sysv/linux/mmap64.c
    │   └── 3.72 MiB (1.6% → 1.5%) __mmap64
    ├── … 2.58 MiB (1.1% → 1.0%) __mmap64 at sysdeps/unix/sysv/linux/mmap64.c
    └── 1.27 MiB (0.5%) (no call stack)
```

## Hottest functions

### Self size

#### Regressions

Functions with the largest increase in bytes of mapped pages held within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

##### Native

| Change |   Delta |     % |              Size | Function   | Location                           |
| -----: | ------: | ----: | ----------------: | ---------- | ---------------------------------- |
|  +6.7% | +16 MiB | 99.5% | 239 MiB → 255 MiB | `__mmap64` | `sysdeps/unix/sysv/linux/mmap64.c` |

#### Lines

Lines with the largest change in contribution to each function's self size.

##### `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`)

| Change |   Delta |      % |              Size | Location                              |
| -----: | ------: | -----: | ----------------: | ------------------------------------- |
|  +6.7% | +16 MiB | 100.0% | 239 MiB → 255 MiB | `sysdeps/unix/sysv/linux/mmap64.c:58` |

#### Callers

Callers with the largest change in contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`)

| Change |   Delta |      % |              Size | Caller | Location                           |
| -----: | ------: | -----: | ----------------: | ------ | ---------------------------------- |
|  +6.7% | +16 MiB | 100.0% | 239 MiB → 255 MiB | `mmap` | `sysdeps/unix/sysv/linux/mmap64.c` |

### Total size

#### Regressions

Functions with the largest increase in bytes of mapped pages held within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |   Delta |             % |                Size | Function                         | Location                           |
| ------: | ------: | ------------: | ------------------: | -------------------------------- | ---------------------------------- |
|  +39.8% | +16 MiB | 16.7% → 21.9% | 40.2 MiB → 56.2 MiB | `FIO_compressFilename`           | `./programs/fileio.c`              |
|  +66.5% | +16 MiB | 10.0% → 15.7% | 24.1 MiB → 40.1 MiB | `FIO_compressFilename_dstFile`   | `./programs/fileio.c`              |
|  +66.5% | +16 MiB | 10.0% → 15.7% | 24.1 MiB → 40.1 MiB | `FIO_compressFilename_internal`  | `./programs/fileio.c`              |
|  +66.5% | +16 MiB | 10.0% → 15.7% | 24.1 MiB → 40.1 MiB | `FIO_compressFilename_srcFile`   | `./programs/fileio.c`              |
|  +66.5% | +16 MiB | 10.0% → 15.7% | 24.1 MiB → 40.1 MiB | `FIO_compressZstdFrame`          | `./programs/fileio.c`              |
| +100.0% | +16 MiB |  6.7% → 12.5% |     16 MiB → 32 MiB | `ZSTDMT_initCStream_internal`    | `./lib/compress/zstdmt_compress.c` |
|  +66.5% | +16 MiB | 10.0% → 15.7% | 24.1 MiB → 40.1 MiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c`   |
|  +66.5% | +16 MiB | 10.0% → 15.7% | 24.1 MiB → 40.1 MiB | `ZSTD_compressStream2`           | `./lib/compress/zstd_compress.c`   |
|  +11.1% | +16 MiB | 60.0% → 62.5% |   144 MiB → 160 MiB | `ZSTD_customMalloc`              | `./lib/common/allocations.h`       |
|   +6.7% | +16 MiB |         99.5% |   239 MiB → 255 MiB | `__mmap64`                       | `sysdeps/unix/sysv/linux/mmap64.c` |
|  +84.9% | +16 MiB |  7.8% → 13.6% | 18.8 MiB → 34.8 MiB | `_int_malloc`                    | `malloc/malloc/malloc.c`           |
|  +39.8% | +16 MiB | 16.7% → 21.9% | 40.2 MiB → 56.2 MiB | `main`                           | `./programs/zstdcli.c`             |
|   +7.6% | +16 MiB | 87.8% → 88.6% |   211 MiB → 227 MiB | `malloc`                         | `malloc/malloc/malloc.c`           |
|   +6.7% | +16 MiB |         99.5% |   239 MiB → 255 MiB | `mmap`                           | `sysdeps/unix/sysv/linux/mmap64.c` |
|  +84.9% | +16 MiB |  7.8% → 13.6% | 18.8 MiB → 34.8 MiB | `sysmalloc`                      | `malloc/malloc/malloc.c`           |
|  +84.9% | +16 MiB |  7.8% → 13.6% | 18.8 MiB → 34.8 MiB | `sysmalloc_mmap.constprop.0`     | `malloc/malloc/malloc.c`           |

##### Native

| Change |   Delta |             % |                Size | Function                     | Location                           |
| -----: | ------: | ------------: | ------------------: | ---------------------------- | ---------------------------------- |
|  +6.7% | +16 MiB |         99.5% |   239 MiB → 255 MiB | `__mmap64`                   | `sysdeps/unix/sysv/linux/mmap64.c` |
| +84.9% | +16 MiB |  7.8% → 13.6% | 18.8 MiB → 34.8 MiB | `_int_malloc`                | `malloc/malloc/malloc.c`           |
|  +7.6% | +16 MiB | 87.8% → 88.6% |   211 MiB → 227 MiB | `malloc`                     | `malloc/malloc/malloc.c`           |
|  +6.7% | +16 MiB |         99.5% |   239 MiB → 255 MiB | `mmap`                       | `sysdeps/unix/sysv/linux/mmap64.c` |
| +84.9% | +16 MiB |  7.8% → 13.6% | 18.8 MiB → 34.8 MiB | `sysmalloc`                  | `malloc/malloc/malloc.c`           |
| +84.9% | +16 MiB |  7.8% → 13.6% | 18.8 MiB → 34.8 MiB | `sysmalloc_mmap.constprop.0` | `malloc/malloc/malloc.c`           |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `FIO_compressFilename` (`./programs/fileio.c`)

| Change |   Delta |      % |                Size | Caller | Location               |
| -----: | ------: | -----: | ------------------: | ------ | ---------------------- |
| +39.8% | +16 MiB | 100.0% | 40.2 MiB → 56.2 MiB | `main` | `./programs/zstdcli.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

| Change |   Delta |      % |                Size | Caller                         | Location              |
| -----: | ------: | -----: | ------------------: | ------------------------------ | --------------------- |
| +66.5% | +16 MiB | 100.0% | 24.1 MiB → 40.1 MiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

| Change |   Delta |      % |                Size | Caller                         | Location              |
| -----: | ------: | -----: | ------------------: | ------------------------------ | --------------------- |
| +66.5% | +16 MiB | 100.0% | 24.1 MiB → 40.1 MiB | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

| Change |   Delta |      % |                Size | Caller                 | Location              |
| -----: | ------: | -----: | ------------------: | ---------------------- | --------------------- |
| +66.5% | +16 MiB | 100.0% | 24.1 MiB → 40.1 MiB | `FIO_compressFilename` | `./programs/fileio.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

| Change |   Delta |      % |                Size | Caller                          | Location              |
| -----: | ------: | -----: | ------------------: | ------------------------------- | --------------------- |
| +66.5% | +16 MiB | 100.0% | 24.1 MiB → 40.1 MiB | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `ZSTDMT_initCStream_internal` (`./lib/compress/zstdmt_compress.c`)

|  Change |   Delta |      % |            Size | Caller                           | Location                         |
| ------: | ------: | -----: | --------------: | -------------------------------- | -------------------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`)

| Change |   Delta |      % |                Size | Caller                 | Location                         |
| -----: | ------: | -----: | ------------------: | ---------------------- | -------------------------------- |
| +66.5% | +16 MiB | 100.0% | 24.1 MiB → 40.1 MiB | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

| Change |   Delta |      % |                Size | Caller                  | Location              |
| -----: | ------: | -----: | ------------------: | ----------------------- | --------------------- |
| +66.5% | +16 MiB | 100.0% | 24.1 MiB → 40.1 MiB | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

|  Change |   Delta |             % |            Size | Caller                        | Location                           |
| ------: | ------: | ------------: | --------------: | ----------------------------- | ---------------------------------- |
| +100.0% | +16 MiB | 11.1% → 20.0% | 16 MiB → 32 MiB | `ZSTDMT_initCStream_internal` | `./lib/compress/zstdmt_compress.c` |

##### `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`)

| Change |   Delta |      % |              Size | Caller | Location                           |
| -----: | ------: | -----: | ----------------: | ------ | ---------------------------------- |
|  +6.7% | +16 MiB | 100.0% | 239 MiB → 255 MiB | `mmap` | `sysdeps/unix/sysv/linux/mmap64.c` |

##### `_int_malloc` (`malloc/malloc/malloc.c`)

| Change |   Delta |      % |                Size | Caller   | Location                 |
| -----: | ------: | -----: | ------------------: | -------- | ------------------------ |
| +84.9% | +16 MiB | 100.0% | 18.8 MiB → 34.8 MiB | `malloc` | `malloc/malloc/malloc.c` |

##### `malloc` (`malloc/malloc/malloc.c`)

| Change |   Delta |             % |              Size | Caller              | Location                     |
| -----: | ------: | ------------: | ----------------: | ------------------- | ---------------------------- |
| +11.1% | +16 MiB | 68.3% → 70.5% | 144 MiB → 160 MiB | `ZSTD_customMalloc` | `./lib/common/allocations.h` |

##### `mmap` (`sysdeps/unix/sysv/linux/mmap64.c`)

| Change |   Delta |            % |                Size | Caller                       | Location                 |
| -----: | ------: | -----------: | ------------------: | ---------------------------- | ------------------------ |
| +84.9% | +16 MiB | 7.9% → 13.7% | 18.8 MiB → 34.8 MiB | `sysmalloc_mmap.constprop.0` | `malloc/malloc/malloc.c` |

##### `sysmalloc` (`malloc/malloc/malloc.c`)

| Change |   Delta |      % |                Size | Caller        | Location                 |
| -----: | ------: | -----: | ------------------: | ------------- | ------------------------ |
| +84.9% | +16 MiB | 100.0% | 18.8 MiB → 34.8 MiB | `_int_malloc` | `malloc/malloc/malloc.c` |

##### `sysmalloc_mmap.constprop.0` (`malloc/malloc/malloc.c`)

| Change |   Delta |      % |                Size | Caller      | Location                 |
| -----: | ------: | -----: | ------------------: | ----------- | ------------------------ |
| +84.9% | +16 MiB | 100.0% | 18.8 MiB → 34.8 MiB | `sysmalloc` | `malloc/malloc/malloc.c` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `FIO_compressFilename` (`./programs/fileio.c`)

| Change |   Delta |             % |                Size | Callee                         | Location              |
| -----: | ------: | ------------: | ------------------: | ------------------------------ | --------------------- |
| +66.5% | +16 MiB | 59.9% → 71.3% | 24.1 MiB → 40.1 MiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |

##### `FIO_compressFilename_dstFile` (`./programs/fileio.c`)

| Change |   Delta |      % |                Size | Callee                          | Location              |
| -----: | ------: | -----: | ------------------: | ------------------------------- | --------------------- |
| +66.5% | +16 MiB | 100.0% | 24.1 MiB → 40.1 MiB | `FIO_compressFilename_internal` | `./programs/fileio.c` |

##### `FIO_compressFilename_internal` (`./programs/fileio.c`)

| Change |   Delta |      % |                Size | Callee                  | Location              |
| -----: | ------: | -----: | ------------------: | ----------------------- | --------------------- |
| +66.5% | +16 MiB | 100.0% | 24.1 MiB → 40.1 MiB | `FIO_compressZstdFrame` | `./programs/fileio.c` |

##### `FIO_compressFilename_srcFile` (`./programs/fileio.c`)

| Change |   Delta |      % |                Size | Callee                         | Location              |
| -----: | ------: | -----: | ------------------: | ------------------------------ | --------------------- |
| +66.5% | +16 MiB | 100.0% | 24.1 MiB → 40.1 MiB | `FIO_compressFilename_dstFile` | `./programs/fileio.c` |

##### `FIO_compressZstdFrame` (`./programs/fileio.c`)

| Change |   Delta |      % |                Size | Callee                 | Location                         |
| -----: | ------: | -----: | ------------------: | ---------------------- | -------------------------------- |
| +66.5% | +16 MiB | 100.0% | 24.1 MiB → 40.1 MiB | `ZSTD_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTDMT_initCStream_internal` (`./lib/compress/zstdmt_compress.c`)

|  Change |   Delta |      % |            Size | Callee              | Location                     |
| ------: | ------: | -----: | --------------: | ------------------- | ---------------------------- |
| +100.0% | +16 MiB | 100.0% | 16 MiB → 32 MiB | `ZSTD_customMalloc` | `./lib/common/allocations.h` |

##### `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`)

|  Change |   Delta |             % |            Size | Callee                        | Location                           |
| ------: | ------: | ------------: | --------------: | ----------------------------- | ---------------------------------- |
| +100.0% | +16 MiB | 66.5% → 79.9% | 16 MiB → 32 MiB | `ZSTDMT_initCStream_internal` | `./lib/compress/zstdmt_compress.c` |

##### `ZSTD_compressStream2` (`./lib/compress/zstd_compress.c`)

| Change |   Delta |      % |                Size | Callee                           | Location                         |
| -----: | ------: | -----: | ------------------: | -------------------------------- | -------------------------------- |
| +66.5% | +16 MiB | 100.0% | 24.1 MiB → 40.1 MiB | `ZSTD_CCtx_init_compressStream2` | `./lib/compress/zstd_compress.c` |

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

| Change |   Delta |      % |              Size | Callee   | Location                 |
| -----: | ------: | -----: | ----------------: | -------- | ------------------------ |
| +11.1% | +16 MiB | 100.0% | 144 MiB → 160 MiB | `malloc` | `malloc/malloc/malloc.c` |

##### `_int_malloc` (`malloc/malloc/malloc.c`)

| Change |   Delta |      % |                Size | Callee      | Location                 |
| -----: | ------: | -----: | ------------------: | ----------- | ------------------------ |
| +84.9% | +16 MiB | 100.0% | 18.8 MiB → 34.8 MiB | `sysmalloc` | `malloc/malloc/malloc.c` |

##### `main` (`./programs/zstdcli.c`)

| Change |   Delta |      % |                Size | Callee                 | Location              |
| -----: | ------: | -----: | ------------------: | ---------------------- | --------------------- |
| +39.8% | +16 MiB | 100.0% | 40.2 MiB → 56.2 MiB | `FIO_compressFilename` | `./programs/fileio.c` |

##### `malloc` (`malloc/malloc/malloc.c`)

| Change |   Delta |            % |                Size | Callee        | Location                 |
| -----: | ------: | -----------: | ------------------: | ------------- | ------------------------ |
| +84.9% | +16 MiB | 8.9% → 15.4% | 18.8 MiB → 34.8 MiB | `_int_malloc` | `malloc/malloc/malloc.c` |

##### `mmap` (`sysdeps/unix/sysv/linux/mmap64.c`)

| Change |   Delta |      % |              Size | Callee     | Location                           |
| -----: | ------: | -----: | ----------------: | ---------- | ---------------------------------- |
|  +6.7% | +16 MiB | 100.0% | 239 MiB → 255 MiB | `__mmap64` | `sysdeps/unix/sysv/linux/mmap64.c` |

##### `sysmalloc` (`malloc/malloc/malloc.c`)

| Change |   Delta |      % |                Size | Callee                       | Location                 |
| -----: | ------: | -----: | ------------------: | ---------------------------- | ------------------------ |
| +84.9% | +16 MiB | 100.0% | 18.8 MiB → 34.8 MiB | `sysmalloc_mmap.constprop.0` | `malloc/malloc/malloc.c` |

##### `sysmalloc_mmap.constprop.0` (`malloc/malloc/malloc.c`)

| Change |   Delta |      % |                Size | Callee | Location                           |
| -----: | ------: | -----: | ------------------: | ------ | ---------------------------------- |
| +84.9% | +16 MiB | 100.0% | 18.8 MiB → 34.8 MiB | `mmap` | `sysdeps/unix/sysv/linux/mmap64.c` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes of mapped pages held in their leaf frame.

|  Change |   Delta |            % |            Size | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------: | ------: | -----------: | --------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +100.0% | +16 MiB | 6.7% → 12.5% | 16 MiB → 32 MiB | `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`) ← `mmap` ← `sysmalloc_mmap.constprop.0` (`malloc/malloc/malloc.c`) ← `sysmalloc` ← `_int_malloc` ← `malloc` ← `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTDMT_initCStream_internal` (`./lib/compress/zstdmt_compress.c`) ← `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`) |

# Trace diff

Recorded 92 → 93 readings (+1, +1.1%).

Paths starting with `./` or `../` are relative to `/src/zstd/`.

## Gauges

Gauges with the largest relative change in their last reading.

| Gauge          | Change | Delta | Readings |     Min |               Max |   First |    Last | Trend                                         |
| -------------- | -----: | ----: | -------: | ------: | ----------------: | ------: | ------: | --------------------------------------------- |
| `mapped pages` |   0.0% |   0 B |  92 → 93 | 964 KiB | 240 MiB → 256 MiB | 964 KiB | 141 MiB | `▁▁▁▁▁▁▁▁▁▂▂▅▅█▆▆▆▆▆▆ → ▁▁▁▁▁▁▁▁▁▂▂▅██▆▆▆▆▆▆` |
