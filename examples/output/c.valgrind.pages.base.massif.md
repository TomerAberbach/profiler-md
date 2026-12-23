# Mapped pages profile

Held 240 MiB.

| Category |     % |     Size |
| -------- | ----: | -------: |
| Native   | 99.5% |  239 MiB |
| Unknown  |  0.5% | 1.27 MiB |

Paths starting with `./` or `../` are relative to `/src/zstd/`.

Call stacks missing their outermost callers account for 3.3% of the bytes of mapped pages held.

`…` stands for omitted frames. `truncated` stands for missing outermost callers.

## Call tree

Call paths to the hottest functions.

```
├── 192 MiB (80.0%) thread_start at sysdeps/unix/sysv/linux/aarch64/clone.S
│   └── 192 MiB (80.0%) start_thread at nptl/nptl/pthread_create.c
│       └── 192 MiB (80.0%) POOL_thread at ./lib/common/pool.c
│           ├── … 128 MiB (53.3%) ZSTDMT_compressionJob at ./lib/compress/zstdmt_compress.c
│           │   └── 128 MiB (53.3%) ZSTDMT_getBuffer
│           │       └── 128 MiB (53.3%) ZSTD_customMalloc at ./lib/common/allocations.h
│           │           └── 128 MiB (53.3%) malloc at malloc/malloc/malloc.c
│           │               └── 128 MiB (53.3%) tcache_init
│           │                   └── 128 MiB (53.3%) tcache_init.part.0
│           │                       └── 128 MiB (53.3%) arena_get2 at malloc/malloc/arena.c
│           │                           └── … 128 MiB (53.3%) _int_new_arena at malloc/malloc/arena.c
│           │                               └── 128 MiB (53.3%) alloc_new_heap
│           │                                   └── 128 MiB (53.3%) mmap at sysdeps/unix/sysv/linux/mmap64.c
│           │                                       └── 128 MiB (53.3%, self 99.5% globally) __mmap64
│           └── … 64 MiB (26.7%) AIO_ReadPool_executeReadJob at ./programs/fileio_asyncio.c
│               └── 64 MiB (26.7%) fread at libio/libio/iofread.c
│                   └── 64 MiB (26.7%) _IO_file_xsgetn at libio/libio/fileops.c
│                       └── 64 MiB (26.7%) _IO_doallocbuf at libio/libio/genops.c
│                           └── … 64 MiB (26.7%) _IO_file_doallocate at libio/libio/filedoalloc.c
│                               └── 64 MiB (26.7%) malloc at malloc/malloc/malloc.c
│                                   └── 64 MiB (26.7%) tcache_init
│                                       └── 64 MiB (26.7%) tcache_init.part.0
│                                           └── 64 MiB (26.7%) arena_get2 at malloc/malloc/arena.c
│                                               └── … 64 MiB (26.7%) _int_new_arena at malloc/malloc/arena.c
│                                                   └── 64 MiB (26.7%) alloc_new_heap
│                                                       └── 64 MiB (26.7%) mmap at sysdeps/unix/sysv/linux/mmap64.c
│                                                           └── 64 MiB (26.7%) __mmap64
├── 40.2 MiB (16.7%) main at ./programs/zstdcli.c
│   └── 40.2 MiB (16.7%) FIO_compressFilename at ./programs/fileio.c
│       ├── … 24.1 MiB (10.0%) ZSTD_CCtx_init_compressStream2 at ./lib/compress/zstd_compress.c
│       │   ├── … 16 MiB (6.7%) __mmap64 at sysdeps/unix/sysv/linux/mmap64.c
│       │   └── … 8.06 MiB (3.4%) __mmap64 at sysdeps/unix/sysv/linux/mmap64.c
│       └── 16.1 MiB (6.7%) FIO_createCResources
│           ├── … 8.06 MiB (3.4%) __mmap64 at sysdeps/unix/sysv/linux/mmap64.c
│           └── … 8.06 MiB (3.4%) __mmap64 at sysdeps/unix/sysv/linux/mmap64.c
└── 7.82 MiB (3.3%) truncated
    ├── 3.72 MiB (1.6%) mmap at sysdeps/unix/sysv/linux/mmap64.c
    │   └── 3.72 MiB (1.6%) __mmap64
    ├── … 2.58 MiB (1.1%) __mmap64 at sysdeps/unix/sysv/linux/mmap64.c
    └── 1.27 MiB (0.5%) (no call stack)
```

## Hottest functions

### Self size

Functions with the most bytes of mapped pages held within the function body, excluding callees.

|     % |     Size | Function          | Location                           |
| ----: | -------: | ----------------- | ---------------------------------- |
| 99.5% |  239 MiB | `__mmap64`        | `sysdeps/unix/sysv/linux/mmap64.c` |
|  0.5% | 1.27 MiB | `(no call stack)` | `<unknown>`                        |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|     % |    Size | Function   | Location                           |
| ----: | ------: | ---------- | ---------------------------------- |
| 99.5% | 239 MiB | `__mmap64` | `sysdeps/unix/sysv/linux/mmap64.c` |

#### Lines

Lines with the largest contribution to each function's self size.

##### `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`)

|      % |    Size | Location                              |
| -----: | ------: | ------------------------------------- |
| 100.0% | 239 MiB | `sysdeps/unix/sysv/linux/mmap64.c:58` |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`)

|      % |    Size | Caller | Location                           |
| -----: | ------: | ------ | ---------------------------------- |
| 100.0% | 239 MiB | `mmap` | `sysdeps/unix/sysv/linux/mmap64.c` |

### Total size

Functions with the most bytes of mapped pages held within the function and its callees.

|     % |     Size | Function                      | Location                                  |
| ----: | -------: | ----------------------------- | ----------------------------------------- |
| 99.5% |  239 MiB | `__mmap64`                    | `sysdeps/unix/sysv/linux/mmap64.c`        |
| 99.5% |  239 MiB | `mmap`                        | `sysdeps/unix/sysv/linux/mmap64.c`        |
| 87.8% |  211 MiB | `malloc`                      | `malloc/malloc/malloc.c`                  |
| 80.0% |  192 MiB | `POOL_thread`                 | `./lib/common/pool.c`                     |
| 80.0% |  192 MiB | `_int_new_arena`              | `malloc/malloc/arena.c`                   |
| 80.0% |  192 MiB | `alloc_new_heap`              | `malloc/malloc/arena.c`                   |
| 80.0% |  192 MiB | `arena_get2`                  | `malloc/malloc/arena.c`                   |
| 80.0% |  192 MiB | `start_thread`                | `nptl/nptl/pthread_create.c`              |
| 80.0% |  192 MiB | `tcache_init`                 | `malloc/malloc/malloc.c`                  |
| 80.0% |  192 MiB | `tcache_init.part.0`          | `malloc/malloc/malloc.c`                  |
| 80.0% |  192 MiB | `thread_start`                | `sysdeps/unix/sysv/linux/aarch64/clone.S` |
| 60.0% |  144 MiB | `ZSTD_customMalloc`           | `./lib/common/allocations.h`              |
| 53.3% |  128 MiB | `ZSTDMT_compressionJob`       | `./lib/compress/zstdmt_compress.c`        |
| 53.3% |  128 MiB | `ZSTDMT_getBuffer`            | `./lib/compress/zstdmt_compress.c`        |
| 26.7% |   64 MiB | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c`             |
| 26.7% |   64 MiB | `_IO_doallocbuf`              | `libio/libio/genops.c`                    |
| 26.7% |   64 MiB | `_IO_file_doallocate`         | `libio/libio/filedoalloc.c`               |
| 26.7% |   64 MiB | `_IO_file_xsgetn`             | `libio/libio/fileops.c`                   |
| 26.7% |   64 MiB | `fread`                       | `libio/libio/iofread.c`                   |
| 16.7% | 40.2 MiB | `FIO_compressFilename`        | `./programs/fileio.c`                     |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|     % |     Size | Function                     | Location                                  |
| ----: | -------: | ---------------------------- | ----------------------------------------- |
| 99.5% |  239 MiB | `__mmap64`                   | `sysdeps/unix/sysv/linux/mmap64.c`        |
| 99.5% |  239 MiB | `mmap`                       | `sysdeps/unix/sysv/linux/mmap64.c`        |
| 87.8% |  211 MiB | `malloc`                     | `malloc/malloc/malloc.c`                  |
| 80.0% |  192 MiB | `_int_new_arena`             | `malloc/malloc/arena.c`                   |
| 80.0% |  192 MiB | `alloc_new_heap`             | `malloc/malloc/arena.c`                   |
| 80.0% |  192 MiB | `arena_get2`                 | `malloc/malloc/arena.c`                   |
| 80.0% |  192 MiB | `start_thread`               | `nptl/nptl/pthread_create.c`              |
| 80.0% |  192 MiB | `tcache_init`                | `malloc/malloc/malloc.c`                  |
| 80.0% |  192 MiB | `tcache_init.part.0`         | `malloc/malloc/malloc.c`                  |
| 80.0% |  192 MiB | `thread_start`               | `sysdeps/unix/sysv/linux/aarch64/clone.S` |
| 26.7% |   64 MiB | `_IO_doallocbuf`             | `libio/libio/genops.c`                    |
| 26.7% |   64 MiB | `_IO_file_doallocate`        | `libio/libio/filedoalloc.c`               |
| 26.7% |   64 MiB | `_IO_file_xsgetn`            | `libio/libio/fileops.c`                   |
| 26.7% |   64 MiB | `fread`                      | `libio/libio/iofread.c`                   |
| 10.1% | 24.2 MiB | `allocate_stack`             | `nptl/nptl/allocatestack.c`               |
| 10.1% | 24.2 MiB | `pthread_create@@GLIBC_2.34` | `nptl/nptl/pthread_create.c`              |
|  7.8% | 18.8 MiB | `_int_malloc`                | `malloc/malloc/malloc.c`                  |
|  7.8% | 18.8 MiB | `sysmalloc`                  | `malloc/malloc/malloc.c`                  |
|  7.8% | 18.8 MiB | `sysmalloc_mmap.constprop.0` | `malloc/malloc/malloc.c`                  |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`)

|      % |    Size | Caller | Location                           |
| -----: | ------: | ------ | ---------------------------------- |
| 100.0% | 239 MiB | `mmap` | `sysdeps/unix/sysv/linux/mmap64.c` |

##### `mmap` (`sysdeps/unix/sysv/linux/mmap64.c`)

|     % |     Size | Caller                       | Location                    |
| ----: | -------: | ---------------------------- | --------------------------- |
| 80.4% |  192 MiB | `alloc_new_heap`             | `malloc/malloc/arena.c`     |
| 10.1% | 24.2 MiB | `allocate_stack`             | `nptl/nptl/allocatestack.c` |
|  7.9% | 18.8 MiB | `sysmalloc_mmap.constprop.0` | `malloc/malloc/malloc.c`    |

##### `malloc` (`malloc/malloc/malloc.c`)

|     % |     Size | Caller                   | Location                      |
| ----: | -------: | ------------------------ | ----------------------------- |
| 68.3% |  144 MiB | `ZSTD_customMalloc`      | `./lib/common/allocations.h`  |
| 30.4% |   64 MiB | `_IO_file_doallocate`    | `libio/libio/filedoalloc.c`   |
|  1.2% | 2.58 MiB | `AIO_IOPool_createIoJob` | `./programs/fileio_asyncio.c` |

##### `POOL_thread` (`./lib/common/pool.c`)

|      % |    Size | Caller         | Location                     |
| -----: | ------: | -------------- | ---------------------------- |
| 100.0% | 192 MiB | `POOL_thread`  | `./lib/common/pool.c`        |
| 100.0% | 192 MiB | `start_thread` | `nptl/nptl/pthread_create.c` |

##### `_int_new_arena` (`malloc/malloc/arena.c`)

|      % |    Size | Caller       | Location                |
| -----: | ------: | ------------ | ----------------------- |
| 100.0% | 192 MiB | `arena_get2` | `malloc/malloc/arena.c` |

##### `alloc_new_heap` (`malloc/malloc/arena.c`)

|      % |    Size | Caller           | Location                |
| -----: | ------: | ---------------- | ----------------------- |
| 100.0% | 192 MiB | `_int_new_arena` | `malloc/malloc/arena.c` |

##### `arena_get2` (`malloc/malloc/arena.c`)

|      % |    Size | Caller               | Location                 |
| -----: | ------: | -------------------- | ------------------------ |
| 100.0% | 192 MiB | `arena_get2`         | `malloc/malloc/arena.c`  |
| 100.0% | 192 MiB | `tcache_init.part.0` | `malloc/malloc/malloc.c` |

##### `start_thread` (`nptl/nptl/pthread_create.c`)

|      % |    Size | Caller         | Location                                  |
| -----: | ------: | -------------- | ----------------------------------------- |
| 100.0% | 192 MiB | `thread_start` | `sysdeps/unix/sysv/linux/aarch64/clone.S` |

##### `tcache_init` (`malloc/malloc/malloc.c`)

|      % |    Size | Caller   | Location                 |
| -----: | ------: | -------- | ------------------------ |
| 100.0% | 192 MiB | `malloc` | `malloc/malloc/malloc.c` |

##### `tcache_init.part.0` (`malloc/malloc/malloc.c`)

|      % |    Size | Caller        | Location                 |
| -----: | ------: | ------------- | ------------------------ |
| 100.0% | 192 MiB | `tcache_init` | `malloc/malloc/malloc.c` |

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

|     % |    Size | Caller                        | Location                           |
| ----: | ------: | ----------------------------- | ---------------------------------- |
| 88.9% | 128 MiB | `ZSTDMT_getBuffer`            | `./lib/compress/zstdmt_compress.c` |
| 11.1% |  16 MiB | `ZSTDMT_initCStream_internal` | `./lib/compress/zstdmt_compress.c` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

|      % |    Size | Caller        | Location              |
| -----: | ------: | ------------- | --------------------- |
| 100.0% | 128 MiB | `POOL_thread` | `./lib/common/pool.c` |

##### `ZSTDMT_getBuffer` (`./lib/compress/zstdmt_compress.c`)

|      % |    Size | Caller                  | Location                           |
| -----: | ------: | ----------------------- | ---------------------------------- |
| 100.0% | 128 MiB | `ZSTDMT_compressionJob` | `./lib/compress/zstdmt_compress.c` |

##### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|      % |   Size | Caller        | Location              |
| -----: | -----: | ------------- | --------------------- |
| 100.0% | 64 MiB | `POOL_thread` | `./lib/common/pool.c` |

##### `_IO_doallocbuf` (`libio/libio/genops.c`)

|      % |   Size | Caller            | Location                |
| -----: | -----: | ----------------- | ----------------------- |
| 100.0% | 64 MiB | `_IO_doallocbuf`  | `libio/libio/genops.c`  |
| 100.0% | 64 MiB | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

##### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|      % |   Size | Caller           | Location               |
| -----: | -----: | ---------------- | ---------------------- |
| 100.0% | 64 MiB | `_IO_doallocbuf` | `libio/libio/genops.c` |

##### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|      % |   Size | Caller  | Location                |
| -----: | -----: | ------- | ----------------------- |
| 100.0% | 64 MiB | `fread` | `libio/libio/iofread.c` |

##### `fread` (`libio/libio/iofread.c`)

|      % |   Size | Caller                        | Location                      |
| -----: | -----: | ----------------------------- | ----------------------------- |
| 100.0% | 64 MiB | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c` |

##### `FIO_compressFilename` (`./programs/fileio.c`)

|      % |     Size | Caller | Location               |
| -----: | -------: | ------ | ---------------------- |
| 100.0% | 40.2 MiB | `main` | `./programs/zstdcli.c` |

##### `allocate_stack` (`nptl/nptl/allocatestack.c`)

|      % |     Size | Caller                       | Location                     |
| -----: | -------: | ---------------------------- | ---------------------------- |
| 100.0% | 24.2 MiB | `pthread_create@@GLIBC_2.34` | `nptl/nptl/pthread_create.c` |

##### `pthread_create@@GLIBC_2.34` (`nptl/nptl/pthread_create.c`)

|      % |     Size | Caller                 | Location              |
| -----: | -------: | ---------------------- | --------------------- |
| 100.0% | 24.2 MiB | `POOL_create_advanced` | `./lib/common/pool.c` |

##### `_int_malloc` (`malloc/malloc/malloc.c`)

|      % |     Size | Caller   | Location                 |
| -----: | -------: | -------- | ------------------------ |
| 100.0% | 18.8 MiB | `malloc` | `malloc/malloc/malloc.c` |

##### `sysmalloc` (`malloc/malloc/malloc.c`)

|      % |     Size | Caller        | Location                 |
| -----: | -------: | ------------- | ------------------------ |
| 100.0% | 18.8 MiB | `_int_malloc` | `malloc/malloc/malloc.c` |

##### `sysmalloc_mmap.constprop.0` (`malloc/malloc/malloc.c`)

|      % |     Size | Caller      | Location                 |
| -----: | -------: | ----------- | ------------------------ |
| 100.0% | 18.8 MiB | `sysmalloc` | `malloc/malloc/malloc.c` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `mmap` (`sysdeps/unix/sysv/linux/mmap64.c`)

|      % |    Size | Callee     | Location                           |
| -----: | ------: | ---------- | ---------------------------------- |
| 100.0% | 239 MiB | `__mmap64` | `sysdeps/unix/sysv/linux/mmap64.c` |

##### `malloc` (`malloc/malloc/malloc.c`)

|     % |     Size | Callee        | Location                 |
| ----: | -------: | ------------- | ------------------------ |
| 91.1% |  192 MiB | `tcache_init` | `malloc/malloc/malloc.c` |
|  8.9% | 18.8 MiB | `_int_malloc` | `malloc/malloc/malloc.c` |

##### `POOL_thread` (`./lib/common/pool.c`)

|      % |    Size | Callee                        | Location                           |
| -----: | ------: | ----------------------------- | ---------------------------------- |
| 100.0% | 192 MiB | `POOL_thread`                 | `./lib/common/pool.c`              |
|  66.7% | 128 MiB | `ZSTDMT_compressionJob`       | `./lib/compress/zstdmt_compress.c` |
|  33.3% |  64 MiB | `AIO_ReadPool_executeReadJob` | `./programs/fileio_asyncio.c`      |

##### `_int_new_arena` (`malloc/malloc/arena.c`)

|      % |    Size | Callee           | Location                |
| -----: | ------: | ---------------- | ----------------------- |
| 100.0% | 192 MiB | `alloc_new_heap` | `malloc/malloc/arena.c` |

##### `alloc_new_heap` (`malloc/malloc/arena.c`)

|      % |    Size | Callee | Location                           |
| -----: | ------: | ------ | ---------------------------------- |
| 100.0% | 192 MiB | `mmap` | `sysdeps/unix/sysv/linux/mmap64.c` |

##### `arena_get2` (`malloc/malloc/arena.c`)

|      % |    Size | Callee           | Location                |
| -----: | ------: | ---------------- | ----------------------- |
| 100.0% | 192 MiB | `_int_new_arena` | `malloc/malloc/arena.c` |
| 100.0% | 192 MiB | `arena_get2`     | `malloc/malloc/arena.c` |

##### `start_thread` (`nptl/nptl/pthread_create.c`)

|      % |    Size | Callee        | Location              |
| -----: | ------: | ------------- | --------------------- |
| 100.0% | 192 MiB | `POOL_thread` | `./lib/common/pool.c` |

##### `tcache_init` (`malloc/malloc/malloc.c`)

|      % |    Size | Callee               | Location                 |
| -----: | ------: | -------------------- | ------------------------ |
| 100.0% | 192 MiB | `tcache_init.part.0` | `malloc/malloc/malloc.c` |

##### `tcache_init.part.0` (`malloc/malloc/malloc.c`)

|      % |    Size | Callee       | Location                |
| -----: | ------: | ------------ | ----------------------- |
| 100.0% | 192 MiB | `arena_get2` | `malloc/malloc/arena.c` |

##### `thread_start` (`sysdeps/unix/sysv/linux/aarch64/clone.S`)

|      % |    Size | Callee         | Location                     |
| -----: | ------: | -------------- | ---------------------------- |
| 100.0% | 192 MiB | `start_thread` | `nptl/nptl/pthread_create.c` |

##### `ZSTD_customMalloc` (`./lib/common/allocations.h`)

|      % |    Size | Callee   | Location                 |
| -----: | ------: | -------- | ------------------------ |
| 100.0% | 144 MiB | `malloc` | `malloc/malloc/malloc.c` |

##### `ZSTDMT_compressionJob` (`./lib/compress/zstdmt_compress.c`)

|      % |    Size | Callee             | Location                           |
| -----: | ------: | ------------------ | ---------------------------------- |
| 100.0% | 128 MiB | `ZSTDMT_getBuffer` | `./lib/compress/zstdmt_compress.c` |

##### `ZSTDMT_getBuffer` (`./lib/compress/zstdmt_compress.c`)

|      % |    Size | Callee              | Location                     |
| -----: | ------: | ------------------- | ---------------------------- |
| 100.0% | 128 MiB | `ZSTD_customMalloc` | `./lib/common/allocations.h` |

##### `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`)

|      % |   Size | Callee  | Location                |
| -----: | -----: | ------- | ----------------------- |
| 100.0% | 64 MiB | `fread` | `libio/libio/iofread.c` |

##### `_IO_doallocbuf` (`libio/libio/genops.c`)

|      % |   Size | Callee                | Location                    |
| -----: | -----: | --------------------- | --------------------------- |
| 100.0% | 64 MiB | `_IO_doallocbuf`      | `libio/libio/genops.c`      |
| 100.0% | 64 MiB | `_IO_file_doallocate` | `libio/libio/filedoalloc.c` |

##### `_IO_file_doallocate` (`libio/libio/filedoalloc.c`)

|      % |   Size | Callee   | Location                 |
| -----: | -----: | -------- | ------------------------ |
| 100.0% | 64 MiB | `malloc` | `malloc/malloc/malloc.c` |

##### `_IO_file_xsgetn` (`libio/libio/fileops.c`)

|      % |   Size | Callee           | Location               |
| -----: | -----: | ---------------- | ---------------------- |
| 100.0% | 64 MiB | `_IO_doallocbuf` | `libio/libio/genops.c` |

##### `fread` (`libio/libio/iofread.c`)

|      % |   Size | Callee            | Location                |
| -----: | -----: | ----------------- | ----------------------- |
| 100.0% | 64 MiB | `_IO_file_xsgetn` | `libio/libio/fileops.c` |

##### `FIO_compressFilename` (`./programs/fileio.c`)

|     % |     Size | Callee                         | Location              |
| ----: | -------: | ------------------------------ | --------------------- |
| 59.9% | 24.1 MiB | `FIO_compressFilename_srcFile` | `./programs/fileio.c` |
| 40.1% | 16.1 MiB | `FIO_createCResources`         | `./programs/fileio.c` |

##### `allocate_stack` (`nptl/nptl/allocatestack.c`)

|      % |     Size | Callee | Location                           |
| -----: | -------: | ------ | ---------------------------------- |
| 100.0% | 24.2 MiB | `mmap` | `sysdeps/unix/sysv/linux/mmap64.c` |

##### `pthread_create@@GLIBC_2.34` (`nptl/nptl/pthread_create.c`)

|      % |     Size | Callee           | Location                    |
| -----: | -------: | ---------------- | --------------------------- |
| 100.0% | 24.2 MiB | `allocate_stack` | `nptl/nptl/allocatestack.c` |

##### `_int_malloc` (`malloc/malloc/malloc.c`)

|      % |     Size | Callee      | Location                 |
| -----: | -------: | ----------- | ------------------------ |
| 100.0% | 18.8 MiB | `sysmalloc` | `malloc/malloc/malloc.c` |

##### `sysmalloc` (`malloc/malloc/malloc.c`)

|      % |     Size | Callee                       | Location                 |
| -----: | -------: | ---------------------------- | ------------------------ |
| 100.0% | 18.8 MiB | `sysmalloc_mmap.constprop.0` | `malloc/malloc/malloc.c` |

##### `sysmalloc_mmap.constprop.0` (`malloc/malloc/malloc.c`)

|      % |     Size | Callee | Location                           |
| -----: | -------: | ------ | ---------------------------------- |
| 100.0% | 18.8 MiB | `mmap` | `sysdeps/unix/sysv/linux/mmap64.c` |

## Hottest call stacks

Call stacks with the most bytes of mapped pages held in their leaf frame.

|     % |     Size | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ----: | -------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 53.3% |  128 MiB | `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`) ← `mmap` ← `alloc_new_heap` (`malloc/malloc/arena.c`) ← `_int_new_arena` ← `arena_get2` ← `arena_get2` ← `tcache_init.part.0` (`malloc/malloc/malloc.c`) ← `tcache_init` ← `malloc` ← `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTDMT_getBuffer` (`./lib/compress/zstdmt_compress.c`) ← `ZSTDMT_compressionJob` ← `POOL_thread` (`./lib/common/pool.c`) ← `POOL_thread` ← `start_thread` (`nptl/nptl/pthread_create.c`) ← `thread_start` (`sysdeps/unix/sysv/linux/aarch64/clone.S`)                                                                                                                               |
| 26.7% |   64 MiB | `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`) ← `mmap` ← `alloc_new_heap` (`malloc/malloc/arena.c`) ← `_int_new_arena` ← `arena_get2` ← `arena_get2` ← `tcache_init.part.0` (`malloc/malloc/malloc.c`) ← `tcache_init` ← `malloc` ← `_IO_file_doallocate` (`libio/libio/filedoalloc.c`) ← `_IO_doallocbuf` (`libio/libio/genops.c`) ← `_IO_doallocbuf` ← `_IO_file_xsgetn` (`libio/libio/fileops.c`) ← `fread` (`libio/libio/iofread.c`) ← `AIO_ReadPool_executeReadJob` (`./programs/fileio_asyncio.c`) ← `POOL_thread` (`./lib/common/pool.c`) ← `POOL_thread` ← `start_thread` (`nptl/nptl/pthread_create.c`) ← `thread_start` (`sysdeps/unix/sysv/linux/aarch64/clone.S`) |
|  6.7% |   16 MiB | `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`) ← `mmap` ← `sysmalloc_mmap.constprop.0` (`malloc/malloc/malloc.c`) ← `sysmalloc` ← `_int_malloc` ← `malloc` ← `ZSTD_customMalloc` (`./lib/common/allocations.h`) ← `ZSTDMT_initCStream_internal` (`./lib/compress/zstdmt_compress.c`) ← `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`)                                                                           |
|  3.4% | 8.06 MiB | `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`) ← `mmap` ← `allocate_stack` (`nptl/nptl/allocatestack.c`) ← `pthread_create@@GLIBC_2.34` (`nptl/nptl/pthread_create.c`) ← `POOL_create_advanced` (`./lib/common/pool.c`) ← `POOL_create` ← `AIO_IOPool_createThreadPool` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_ReadPool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`)                                                                                                                                                                                                                |
|  3.4% | 8.06 MiB | `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`) ← `mmap` ← `allocate_stack` (`nptl/nptl/allocatestack.c`) ← `pthread_create@@GLIBC_2.34` (`nptl/nptl/pthread_create.c`) ← `POOL_create_advanced` (`./lib/common/pool.c`) ← `POOL_create` ← `AIO_IOPool_createThreadPool` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← `AIO_WritePool_create` ← `FIO_createCResources` (`./programs/fileio.c`) ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`)                                                                                                                                                                                                               |
|  3.4% | 8.06 MiB | `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`) ← `mmap` ← `allocate_stack` (`nptl/nptl/allocatestack.c`) ← `pthread_create@@GLIBC_2.34` (`nptl/nptl/pthread_create.c`) ← `POOL_create_advanced` (`./lib/common/pool.c`) ← `ZSTDMT_createCCtx_advanced_internal` (`./lib/compress/zstdmt_compress.c`) ← `ZSTDMT_createCCtx_advanced` ← `ZSTD_CCtx_init_compressStream2` (`./lib/compress/zstd_compress.c`) ← `ZSTD_compressStream2` ← `FIO_compressZstdFrame` (`./programs/fileio.c`) ← `FIO_compressFilename_internal` ← `FIO_compressFilename_dstFile` ← `FIO_compressFilename_srcFile` ← `FIO_compressFilename` ← `main` (`./programs/zstdcli.c`)                            |
|  1.6% | 3.72 MiB | `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`) ← `mmap` ← truncated                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  1.1% | 2.58 MiB | `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`) ← `mmap` ← `sysmalloc_mmap.constprop.0` (`malloc/malloc/malloc.c`) ← `sysmalloc` ← `_int_malloc` ← `malloc` ← `AIO_IOPool_createIoJob` (`./programs/fileio_asyncio.c`) ← `AIO_IOPool_init` ← truncated                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  0.5% | 1.27 MiB | `(no call stack)` ← truncated                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  0.1% |  260 KiB | `__mmap64` (`sysdeps/unix/sysv/linux/mmap64.c`) ← `mmap` ← `sysmalloc_mmap.constprop.0` (`malloc/malloc/malloc.c`) ← `sysmalloc` ← `_int_malloc` ← `malloc` ← truncated                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

# Trace

Recorded 92 readings.

Paths starting with `./` or `../` are relative to `/src/zstd/`.

## Gauges

Gauges with the most readings.

| Gauge          | Readings |     Min |     Max |   First |    Last | Trend                  |
| -------------- | -------: | ------: | ------: | ------: | ------: | ---------------------- |
| `mapped pages` |       92 | 964 KiB | 240 MiB | 964 KiB | 141 MiB | `▁▁▁▁▁▁▁▁▁▂▂▅▅█▆▆▆▆▆▆` |
