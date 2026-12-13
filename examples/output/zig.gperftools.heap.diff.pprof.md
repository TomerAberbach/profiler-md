# Allocated heap profile diff

Allocated 809 MiB → 1.56 GiB (+791.943 MiB, +97.8%) over 242,715 → 240,915 objects (3.41 KiB → 6.81 KiB per object).

| Category         | Change |        Delta |      % |               Size |           Objects |
| ---------------- | -----: | -----------: | -----: | -----------------: | ----------------: |
| Standard library | +97.8% | +791.943 MiB | 100.0% | 809 MiB → 1.56 GiB | 242,715 → 240,915 |

Paths starting with `./` or `../` are relative to `/out/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── … 774 MiB → 1.55 GiB (95.6% → 98.8%) profile.main at ./profile.zig:12 → 11
│   ├── … 500 MiB → 355 MiB (61.8% → 22.1%) zig.Ast.Render.renderMembers at /opt/zig/lib/std/zig/Ast/Render.zig:122
│   │   ├── 412 MiB → 321 MiB (50.9% → 20.0%) zig.Ast.Render.renderMember at 141
│   │   │   ├── … 188 MiB → 213 MiB (23.2% → 13.3%) zig.Ast.Render.renderExpression at /opt/zig/lib/std/zig/Ast/Render.zig:314
│   │   │   │   ├── … 37.1 MiB → 45 MiB (4.6% → 2.8%) zig.Ast.Render.AutoIndentingStream.writeAll at /opt/zig/lib/std/zig/Ast/Render.zig:3496 → 3353
│   │   │   │   │   └── … 33.6 MiB → 38.2 MiB (4.1% → 2.4%) Io.Writer.Allocating.drain at /opt/zig/lib/std/Io/Writer.zig:2625 → 2698
│   │   │   │   │       ├── 33.6 MiB → 0 B (4.1% → 0.0%) array_list.Aligned(u8,null).ensureUnusedCapacity at /opt/zig/lib/std/array_list.zig:1241 → 1245 …
│   │   │   │   │       └── … 0 B → 38 MiB (0.0% → 2.4%, self 0.0% → 25.5% globally) heap.c_allocator_impl.remap at /opt/zig/lib/std/heap.zig:291
│   │   │   │   ├── … 24.1 MiB → 37.3 MiB (3.0% → 2.3%) zig.Ast.Render.renderToken at /opt/zig/lib/std/zig/Ast/Render.zig:2844 → 2720
│   │   │   │   │   └── 24.1 MiB → 37.3 MiB (3.0% → 2.3%) 2 more callees, led by (2.6% → 2.2%) zig.Ast.Render.AutoIndentingStream.writeAll at 3496 → 3353
│   │   │   │   └── 125 MiB → 127 MiB (15.5% → 7.9%) 22 more callees, led by (4.4% → 0.0%) zig.Ast.Render.finishRenderBlock at /opt/zig/lib/std/zig/Ast/Render.zig:1967 → 2023
│   │   │   ├── … 103 MiB → 68.3 MiB (12.8% → 4.3%) zig.Ast.Render.renderVarDecl at /opt/zig/lib/std/zig/Ast/Render.zig:1122 → 1235
│   │   │   │   └── 103 MiB → 68.3 MiB (12.8% → 4.3%) zig.Ast.Render.renderVarDeclWithoutFixups at 1140 → 1253
│   │   │   │       ├── 81.8 MiB → 61.7 MiB (10.1% → 3.9%) zig.Ast.Render.renderExpression at 314
│   │   │   │       │   ├── … 46.2 MiB → 8.28 MiB (5.7% → 0.5%) zig.Ast.Render.renderArrayInit at /opt/zig/lib/std/zig/Ast/Render.zig:2067 → 2110
│   │   │   │       │   │   └── 46.2 MiB → 8.28 MiB (5.7% → 0.5%) 11 more callees, led by (3.1% → 0.0%) mem.Allocator.alloc__anon_24457 at /opt/zig/lib/std/mem/Allocator.zig:180
│   │   │   │       │   └── 35.6 MiB → 53.5 MiB (4.4% → 3.3%) 17 more callees, led by (1.7% → 0.4%) zig.Ast.Render.renderStructInit at /opt/zig/lib/std/zig/Ast/Render.zig:1995 → 2051
│   │   │   │       └── 21.6 MiB → 6.52 MiB (2.7% → 0.4%) 4 more callees, led by (1.8% → 0.4%) zig.Ast.Render.renderToken at 2844 → 2720
│   │   │   ├── … 76.8 MiB → 6.13 MiB (9.5% → 0.4%) zig.Ast.Render.AutoIndentingStream.writeAll at /opt/zig/lib/std/zig/Ast/Render.zig:3496 → 3353
│   │   │   │   ├── … 71.4 MiB → 0 B (8.8% → 0.0%) heap.CAllocator.alignedAlloc at /opt/zig/lib/std/heap.zig:157
│   │   │   │   └── 5.44 MiB → 2.37 MiB (0.7% → 0.1%) zig.Ast.Render.AutoIndentingStream.applyIndent at 3671 → 3516 …
│   │   │   └── … 42.5 MiB → 27.6 MiB (5.3% → 1.7%) zig.Ast.Render.renderContainerField at /opt/zig/lib/std/zig/Ast/Render.zig:1473 → 1577
│   │   │       └── 42.5 MiB → 27.6 MiB (5.3% → 1.7%) 9 more callees, led by (3.6% → 1.0%) zig.Ast.Render.renderIdentifier at 2926 → 2812
│   │   └── 88.1 MiB → 33.3 MiB (10.9% → 2.1%) zig.Ast.Render.renderExpression at 314
│   │       └── 88.1 MiB → 33.3 MiB (10.9% → 2.1%) 19 more callees, led by (3.8% → 0.1%) zig.Ast.Render.renderArrayInit at /opt/zig/lib/std/zig/Ast/Render.zig:2067 → 2110
│   ├── 67.2 MiB → 873 MiB (8.3% → 54.5%) zig.Ast.parse at /opt/zig/lib/std/zig/Ast.zig:145
│   │   ├── 0 B → 561 MiB (0.0% → 35.1%) zig.Ast.parseTokens at 168
│   │   │   ├── … 0 B → 512 MiB (0.0% → 31.9%, self 0.0% → 74.5% globally) heap.c_allocator_impl.alloc at /opt/zig/lib/std/heap.zig:208
│   │   │   └── 0 B → 49.8 MiB (0.0% → 3.1%) zig.Parse.parseRoot at /opt/zig/lib/std/zig/Parse.zig:192 …
│   │   ├── … 0 B → 221 MiB (0.0% → 13.8%) heap.c_allocator_impl.alloc at /opt/zig/lib/std/heap.zig:208
│   │   ├── 67.2 MiB → 0 B (8.3% → 0.0%) zig.Parse.parseRoot at /opt/zig/lib/std/zig/Parse.zig:192
│   │   │   └── 67.2 MiB → 0 B (8.3% → 0.0%) zig.Parse.parseContainerMembers at 235
│   │   │       ├── … 42.3 MiB → 0 B (5.2% → 0.0%) zig.Parse.expectTopLevelDeclRecoverable at /opt/zig/lib/std/zig/Parse.zig:658 → 669
│   │   │       │   └── 42.3 MiB → 0 B (5.2% → 0.0%) zig.Parse.expectTopLevelDecl at 593 → 604
│   │   │       │       └── 42.3 MiB → 0 B (5.2% → 0.0%) 3 more callees, led by (3.6% → 0.0%) zig.Parse.parseBlock at 2079 → 2094
│   │   │       └── 24.9 MiB → 0 B (3.1% → 0.0%) 5 more callees, led by (2.6% → 0.0%) zig.Parse.expectTestDeclRecoverable at 578 → 588
│   │   └── … 0 B → 90 MiB (0.0% → 5.6%) heap.c_allocator_impl.alloc at /opt/zig/lib/std/heap.zig:208
│   ├── … 206 MiB → 0 B (25.4% → 0.0%, self 100.0% → 0.0% globally) heap.CAllocator.alignedAlloc at /opt/zig/lib/std/heap.zig:157
│   └── … 0 B → 353 MiB (0.0% → 22.1%) heap.c_allocator_impl.alloc at /opt/zig/lib/std/heap.zig:208
└── 35.5 MiB → 18.6 MiB (4.4% → 1.2%) 30 more root frames, led by (1.4% → 0.1%) 0x27743 at /usr/lib/aarch64-linux-gnu/libc.so.6
```

## Hottest functions

### Self size

#### Regressions

Functions with the largest increase in bytes allocated within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

##### Standard library

| Change |        Delta |            % |           Size |     Objects | Function                      | Location                        |
| -----: | -----------: | -----------: | -------------: | ----------: | ----------------------------- | ------------------------------- |
|    new |   +1.165 GiB | 0.0% → 74.5% | 0 B → 1.17 GiB | 0 → 190,395 | `heap.c_allocator_impl.alloc` | `/opt/zig/lib/std/heap.zig:208` |
|    new | +408.375 MiB | 0.0% → 25.5% |  0 B → 408 MiB |  0 → 50,520 | `heap.c_allocator_impl.remap` | `/opt/zig/lib/std/heap.zig:291` |

#### Improvements

Functions with the largest decrease in bytes allocated within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

##### Standard library

|  Change |        Delta |             % |          Size |     Objects | Function                       | Location                        |
| ------: | -----------: | ------------: | ------------: | ----------: | ------------------------------ | ------------------------------- |
| removed | -809.401 MiB | 100.0% → 0.0% | 809 MiB → 0 B | 242,715 → 0 | `heap.CAllocator.alignedAlloc` | `/opt/zig/lib/std/heap.zig:157` |

#### Lines

Lines with the largest change in contribution to each function's self size.

##### `heap.c_allocator_impl.alloc` (`/opt/zig/lib/std/heap.zig:208`)

| Change |      Delta |             % |           Size |     Objects | Location                        |
| -----: | ---------: | ------------: | -------------: | ----------: | ------------------------------- |
|    new | +1.165 GiB | 0.0% → 100.0% | 0 B → 1.17 GiB | 0 → 190,395 | `/opt/zig/lib/std/heap.zig:232` |

##### `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`)

| Change |        Delta |             % |          Size |    Objects | Location                        |
| -----: | -----------: | ------------: | ------------: | ---------: | ------------------------------- |
|    new | +408.375 MiB | 0.0% → 100.0% | 0 B → 408 MiB | 0 → 50,520 | `/opt/zig/lib/std/heap.zig:309` |

##### `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`)

|  Change |        Delta |             % |          Size |     Objects | Location                        |
| ------: | -----------: | ------------: | ------------: | ----------: | ------------------------------- |
| removed | -809.401 MiB | 100.0% → 0.0% | 809 MiB → 0 B | 242,715 → 0 | `/opt/zig/lib/std/heap.zig:165` |

#### Callers

Callers with the largest change in contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `heap.c_allocator_impl.alloc` (`/opt/zig/lib/std/heap.zig:208`)

| Change |      Delta |             % |           Size |     Objects | Caller                   | Location                                 |
| -----: | ---------: | ------------: | -------------: | ----------: | ------------------------ | ---------------------------------------- |
|    new | +1.165 GiB | 0.0% → 100.0% | 0 B → 1.17 GiB | 0 → 190,395 | `mem.Allocator.rawAlloc` | `/opt/zig/lib/std/mem/Allocator.zig:141` |

##### `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`)

| Change |        Delta |             % |          Size |    Objects | Caller                   | Location                                 |
| -----: | -----------: | ------------: | ------------: | ---------: | ------------------------ | ---------------------------------------- |
|    new | +408.375 MiB | 0.0% → 100.0% | 0 B → 408 MiB | 0 → 50,520 | `mem.Allocator.rawRemap` | `/opt/zig/lib/std/mem/Allocator.zig:153` |

##### `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`)

|  Change |        Delta |             % |          Size |     Objects | Caller                  | Location                        |
| ------: | -----------: | ------------: | ------------: | ----------: | ----------------------- | ------------------------------- |
| removed | -809.401 MiB | 100.0% → 0.0% | 809 MiB → 0 B | 242,715 → 0 | `heap.CAllocator.alloc` | `/opt/zig/lib/std/heap.zig:202` |

### Total size

Every value includes callees.

#### Regressions

Functions with the largest increase in bytes allocated within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|   Change |        Delta |             % |               Size |           Objects | Function                                                            | Location                                          |
| -------: | -----------: | ------------: | -----------------: | ----------------: | ------------------------------------------------------------------- | ------------------------------------------------- |
|      new |   +1.165 GiB |  0.0% → 74.5% |     0 B → 1.17 GiB |       0 → 190,395 | `heap.c_allocator_impl.alloc`                                       | `/opt/zig/lib/std/heap.zig:208`                   |
|      new | +824.183 MiB |  0.0% → 51.5% |      0 B → 824 MiB |        0 → 25,485 | `mem.Allocator.allocBytesWithAlignment__anon_10001`                 | `/opt/zig/lib/std/mem/Allocator.zig:289`          |
|      new | +822.882 MiB |  0.0% → 51.4% |      0 B → 823 MiB |        0 → 20,115 | `mem.Allocator.alignedAlloc__anon_9848`                             | `/opt/zig/lib/std/mem/Allocator.zig:255`          |
|      new | +822.882 MiB |  0.0% → 51.4% |      0 B → 823 MiB |        0 → 20,115 | `mem.Allocator.allocWithSizeAndAlignment__anon_9851`                | `/opt/zig/lib/std/mem/Allocator.zig:278`          |
|  +104.5% | +810.235 MiB | 95.8% → 99.0% | 776 MiB → 1.55 GiB | 235,065 → 233,580 | `__libc_start_main`                                                 | `<unknown>`                                       |
|  +104.5% | +808.803 MiB | 95.6% → 98.8% | 774 MiB → 1.55 GiB | 233,760 → 232,380 | `_start`                                                            | `/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S` |
| +1131.8% | +803.565 MiB |  8.8% → 54.6% |   71 MiB → 875 MiB |   35,295 → 45,885 | `zig.Ast.parse`                                                     | `/opt/zig/lib/std/zig/Ast.zig:145`                |
|  +101.7% | +801.373 MiB | 97.3% → 99.2% | 788 MiB → 1.55 GiB | 237,255 → 236,160 | `main`                                                              | `/opt/zig/lib/std/start.zig:590 → 641`            |
|  +101.7% | +801.373 MiB | 97.3% → 99.2% | 788 MiB → 1.55 GiB | 237,255 → 236,160 | `start.callMain`                                                    | `/opt/zig/lib/std/start.zig:613 → 696`            |
|  +101.7% | +801.373 MiB | 97.3% → 99.2% | 788 MiB → 1.55 GiB | 237,255 → 236,160 | `start.callMainWithArgs`                                            | `/opt/zig/lib/std/start.zig:580 → 629`            |
|  +101.2% | +800.088 MiB | 97.7% → 99.3% | 791 MiB → 1.55 GiB | 238,110 → 236,835 | `profile.main`                                                      | `./profile.zig:12 → 11`                           |
|  +101.6% | +799.735 MiB | 97.3% → 99.1% | 787 MiB → 1.55 GiB | 236,565 → 235,245 | `0x27743`                                                           | `/usr/lib/aarch64-linux-gnu/libc.so.6`            |
|      new | +715.154 MiB |  0.0% → 44.7% |      0 B → 715 MiB |        0 → 86,100 | `Io.Writer.Allocating.ensureTotalCapacity`                          | `/opt/zig/lib/std/Io/Writer.zig:2620`             |
|      new | +715.154 MiB |  0.0% → 44.7% |      0 B → 715 MiB |        0 → 86,100 | `Io.Writer.Allocating.ensureTotalCapacityPrecise`                   | `/opt/zig/lib/std/Io/Writer.zig:2627`             |
|      new | +715.154 MiB |  0.0% → 44.7% |      0 B → 715 MiB |        0 → 86,100 | `Io.Writer.Allocating.ensureUnusedCapacity`                         | `/opt/zig/lib/std/Io/Writer.zig:2615`             |
|      new | +563.266 MiB |  0.0% → 35.2% |      0 B → 563 MiB |        0 → 34,020 | `zig.Ast.parseTokens`                                               | `/opt/zig/lib/std/zig/Ast.zig:168`                |
| +4281.5% | +499.911 MiB |  1.4% → 31.9% | 11.7 MiB → 512 MiB |       225 → 8,250 | `multi_array_list.MultiArrayList(zig.Ast.Node).ensureTotalCapacity` | `/opt/zig/lib/std/multi_array_list.zig:458 → 514` |
| +4281.5% | +499.911 MiB |  1.4% → 31.9% | 11.7 MiB → 512 MiB |       225 → 8,250 | `multi_array_list.MultiArrayList(zig.Ast.Node).setCapacity`         | `/opt/zig/lib/std/multi_array_list.zig:489 → 540` |
|      new | +408.375 MiB |  0.0% → 25.5% |      0 B → 408 MiB |        0 → 50,520 | `heap.c_allocator_impl.remap`                                       | `/opt/zig/lib/std/heap.zig:291`                   |
|      new | +408.375 MiB |  0.0% → 25.5% |      0 B → 408 MiB |        0 → 50,520 | `mem.Allocator.rawRemap`                                            | `/opt/zig/lib/std/mem/Allocator.zig:153`          |

##### Standard library

|   Change |        Delta |              % |               Size |           Objects | Function                                                            | Location                                          |
| -------: | -----------: | -------------: | -----------------: | ----------------: | ------------------------------------------------------------------- | ------------------------------------------------- |
|      new |   +1.165 GiB |   0.0% → 74.5% |     0 B → 1.17 GiB |       0 → 190,395 | `heap.c_allocator_impl.alloc`                                       | `/opt/zig/lib/std/heap.zig:208`                   |
|      new | +824.183 MiB |   0.0% → 51.5% |      0 B → 824 MiB |        0 → 25,485 | `mem.Allocator.allocBytesWithAlignment__anon_10001`                 | `/opt/zig/lib/std/mem/Allocator.zig:289`          |
|      new | +822.882 MiB |   0.0% → 51.4% |      0 B → 823 MiB |        0 → 20,115 | `mem.Allocator.alignedAlloc__anon_9848`                             | `/opt/zig/lib/std/mem/Allocator.zig:255`          |
|      new | +822.882 MiB |   0.0% → 51.4% |      0 B → 823 MiB |        0 → 20,115 | `mem.Allocator.allocWithSizeAndAlignment__anon_9851`                | `/opt/zig/lib/std/mem/Allocator.zig:278`          |
|  +104.5% | +808.803 MiB |  95.6% → 98.8% | 774 MiB → 1.55 GiB | 233,760 → 232,380 | `_start`                                                            | `/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S` |
| +1131.8% | +803.565 MiB |   8.8% → 54.6% |   71 MiB → 875 MiB |   35,295 → 45,885 | `zig.Ast.parse`                                                     | `/opt/zig/lib/std/zig/Ast.zig:145`                |
|  +101.7% | +801.373 MiB |  97.3% → 99.2% | 788 MiB → 1.55 GiB | 237,255 → 236,160 | `main`                                                              | `/opt/zig/lib/std/start.zig:590 → 641`            |
|  +101.7% | +801.373 MiB |  97.3% → 99.2% | 788 MiB → 1.55 GiB | 237,255 → 236,160 | `start.callMain`                                                    | `/opt/zig/lib/std/start.zig:613 → 696`            |
|  +101.7% | +801.373 MiB |  97.3% → 99.2% | 788 MiB → 1.55 GiB | 237,255 → 236,160 | `start.callMainWithArgs`                                            | `/opt/zig/lib/std/start.zig:580 → 629`            |
|      new | +715.154 MiB |   0.0% → 44.7% |      0 B → 715 MiB |        0 → 86,100 | `Io.Writer.Allocating.ensureTotalCapacity`                          | `/opt/zig/lib/std/Io/Writer.zig:2620`             |
|      new | +715.154 MiB |   0.0% → 44.7% |      0 B → 715 MiB |        0 → 86,100 | `Io.Writer.Allocating.ensureTotalCapacityPrecise`                   | `/opt/zig/lib/std/Io/Writer.zig:2627`             |
|      new | +715.154 MiB |   0.0% → 44.7% |      0 B → 715 MiB |        0 → 86,100 | `Io.Writer.Allocating.ensureUnusedCapacity`                         | `/opt/zig/lib/std/Io/Writer.zig:2615`             |
|      new | +563.266 MiB |   0.0% → 35.2% |      0 B → 563 MiB |        0 → 34,020 | `zig.Ast.parseTokens`                                               | `/opt/zig/lib/std/zig/Ast.zig:168`                |
| +4281.5% | +499.911 MiB |   1.4% → 31.9% | 11.7 MiB → 512 MiB |       225 → 8,250 | `multi_array_list.MultiArrayList(zig.Ast.Node).ensureTotalCapacity` | `/opt/zig/lib/std/multi_array_list.zig:458 → 514` |
| +4281.5% | +499.911 MiB |   1.4% → 31.9% | 11.7 MiB → 512 MiB |       225 → 8,250 | `multi_array_list.MultiArrayList(zig.Ast.Node).setCapacity`         | `/opt/zig/lib/std/multi_array_list.zig:489 → 540` |
|      new | +408.375 MiB |   0.0% → 25.5% |      0 B → 408 MiB |        0 → 50,520 | `heap.c_allocator_impl.remap`                                       | `/opt/zig/lib/std/heap.zig:291`                   |
|      new | +408.375 MiB |   0.0% → 25.5% |      0 B → 408 MiB |        0 → 50,520 | `mem.Allocator.rawRemap`                                            | `/opt/zig/lib/std/mem/Allocator.zig:153`          |
|   +47.4% | +383.568 MiB | 100.0% → 74.5% | 809 MiB → 1.17 GiB | 242,715 → 190,395 | `mem.Allocator.rawAlloc`                                            | `/opt/zig/lib/std/mem/Allocator.zig:128 → 141`    |
|      new | +353.224 MiB |   0.0% → 22.1% |      0 B → 353 MiB |         0 → 8,250 | `Io.Dir.readFileAllocOptions__anon_2739`                            | `/opt/zig/lib/std/Io/Dir.zig:1346`                |
|      new | +353.224 MiB |   0.0% → 22.1% |      0 B → 353 MiB |         0 → 8,250 | `Io.Reader.allocRemainingAlignedSentinel__anon_35655`               | `/opt/zig/lib/std/Io/Reader.zig:299`              |

#### Improvements

Functions with the largest decrease in bytes allocated within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

##### Standard library

|  Change |        Delta |             % |               Size |           Objects | Function                                                        | Location                                          |
| ------: | -----------: | ------------: | -----------------: | ----------------: | --------------------------------------------------------------- | ------------------------------------------------- |
| removed | -809.401 MiB | 100.0% → 0.0% |      809 MiB → 0 B |       242,715 → 0 | `heap.CAllocator.alignedAlloc`                                  | `/opt/zig/lib/std/heap.zig:157`                   |
| removed | -809.401 MiB | 100.0% → 0.0% |      809 MiB → 0 B |       242,715 → 0 | `heap.CAllocator.alloc`                                         | `/opt/zig/lib/std/heap.zig:202`                   |
| removed | -706.539 MiB |  87.3% → 0.0% |      707 MiB → 0 B |       166,320 → 0 | `mem.Allocator.allocBytesWithAlignment__anon_14770`             | `/opt/zig/lib/std/mem/Allocator.zig:272`          |
| removed | -704.303 MiB |  87.0% → 0.0% |      704 MiB → 0 B |       148,005 → 0 | `mem.Allocator.allocWithSizeAndAlignment__anon_9289`            | `/opt/zig/lib/std/mem/Allocator.zig:261`          |
| removed | -703.735 MiB |  86.9% → 0.0% |      704 MiB → 0 B |       114,030 → 0 | `mem.Allocator.alignedAlloc__anon_6559`                         | `/opt/zig/lib/std/mem/Allocator.zig:238`          |
| -100.0% | -498.089 MiB | 61.5% → <0.1% | 498 MiB → 2.07 KiB |      105,930 → 15 | `array_list.Aligned(u8,null).ensureTotalCapacity`               | `/opt/zig/lib/std/array_list.zig:1205 → 1209`     |
| -100.0% | -498.089 MiB | 61.5% → <0.1% | 498 MiB → 2.07 KiB |      105,930 → 15 | `array_list.Aligned(u8,null).ensureUnusedCapacity`              | `/opt/zig/lib/std/array_list.zig:1241 → 1245`     |
| -100.0% | -498.083 MiB | 61.5% → <0.1% | 498 MiB → 7.92 KiB |     105,930 → 390 | `array_list.Aligned(u8,null).ensureTotalCapacityPrecise`        | `/opt/zig/lib/std/array_list.zig:1213 → 1217`     |
| removed | -205.644 MiB |  25.4% → 0.0% |      206 MiB → 0 B |         8,100 → 0 | `array_list.AlignedManaged(u8,null).ensureTotalCapacityPrecise` | `/opt/zig/lib/std/array_list.zig:450`             |
| removed | -205.644 MiB |  25.4% → 0.0% |      206 MiB → 0 B |         8,100 → 0 | `array_list.AlignedManaged(u8,null).initCapacity`               | `/opt/zig/lib/std/array_list.zig:55`              |
| removed | -205.644 MiB |  25.4% → 0.0% |      206 MiB → 0 B |         8,100 → 0 | `fs.Dir.readFileAllocOptions__anon_2384`                        | `/opt/zig/lib/std/fs/Dir.zig:1997`                |
| removed | -205.644 MiB |  25.4% → 0.0% |      206 MiB → 0 B |         8,100 → 0 | `fs.File.readToEndAllocOptions__anon_2451`                      | `/opt/zig/lib/std/fs/File.zig:814`                |
|  -29.7% | -152.175 MiB | 63.4% → 22.5% |  513 MiB → 361 MiB | 193,215 → 179,235 | `zig.Ast.Render.renderMembers`                                  | `/opt/zig/lib/std/zig/Ast/Render.zig:122`         |
|  -29.4% | -150.861 MiB | 63.5% → 22.7% |  514 MiB → 363 MiB | 194,655 → 182,685 | `zig.Ast.Render.renderTree`                                     | `/opt/zig/lib/std/zig/Ast/Render.zig:86`          |
|  -29.4% | -150.861 MiB | 63.5% → 22.7% |  514 MiB → 363 MiB | 194,655 → 182,685 | `zig.Ast.render`                                                | `/opt/zig/lib/std/zig/Ast.zig:217 → 228`          |
|  -29.4% | -150.861 MiB | 63.5% → 22.7% |  514 MiB → 363 MiB | 194,655 → 182,685 | `zig.Ast.renderAlloc`                                           | `/opt/zig/lib/std/zig/Ast.zig:206 → 217`          |
|  -27.3% | -136.153 MiB | 61.5% → 22.6% |  498 MiB → 362 MiB |  105,915 → 78,225 | `Io.Writer.Allocating.drain`                                    | `/opt/zig/lib/std/Io/Writer.zig:2625 → 2698`      |
|  -30.1% | -132.097 MiB | 54.3% → 19.2% |  440 MiB → 307 MiB |   98,250 → 73,545 | `zig.Ast.Render.AutoIndentingStream.writeAll`                   | `/opt/zig/lib/std/zig/Ast/Render.zig:3496 → 3353` |
|  -31.7% | -120.675 MiB | 47.0% → 16.2% |  381 MiB → 260 MiB |   95,970 → 70,620 | `Io.Writer.write`                                               | `/opt/zig/lib/std/Io/Writer.zig:518 → 532`        |
|  -31.7% | -120.675 MiB | 47.0% → 16.2% |  381 MiB → 260 MiB |   95,970 → 70,620 | `Io.Writer.writeAll`                                            | `/opt/zig/lib/std/Io/Writer.zig:530 → 549`        |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `heap.c_allocator_impl.alloc` (`/opt/zig/lib/std/heap.zig:208`)

| Change |      Delta |             % |           Size |     Objects | Caller                   | Location                                 |
| -----: | ---------: | ------------: | -------------: | ----------: | ------------------------ | ---------------------------------------- |
|    new | +1.165 GiB | 0.0% → 100.0% | 0 B → 1.17 GiB | 0 → 190,395 | `mem.Allocator.rawAlloc` | `/opt/zig/lib/std/mem/Allocator.zig:141` |

##### `mem.Allocator.allocBytesWithAlignment__anon_10001` (`/opt/zig/lib/std/mem/Allocator.zig:289`)

| Change |        Delta |            % |          Size |    Objects | Caller                                                | Location                                 |
| -----: | -----------: | -----------: | ------------: | ---------: | ----------------------------------------------------- | ---------------------------------------- |
|    new | +822.882 MiB | 0.0% → 99.8% | 0 B → 823 MiB | 0 → 20,115 | `mem.Allocator.allocWithSizeAndAlignment__anon_9851`  | `/opt/zig/lib/std/mem/Allocator.zig:278` |
|    new |   +1.301 MiB |  0.0% → 0.2% | 0 B → 1.3 MiB |  0 → 5,370 | `mem.Allocator.allocWithSizeAndAlignment__anon_32916` | `/opt/zig/lib/std/mem/Allocator.zig:278` |

##### `mem.Allocator.alignedAlloc__anon_9848` (`/opt/zig/lib/std/mem/Allocator.zig:255`)

| Change |        Delta |            % |          Size |    Objects | Caller                                                                        | Location                                    |
| -----: | -----------: | -----------: | ------------: | ---------: | ----------------------------------------------------------------------------- | ------------------------------------------- |
|    new | +511.587 MiB | 0.0% → 62.2% | 0 B → 512 MiB |  0 → 8,250 | `multi_array_list.MultiArrayList(zig.Ast.Node).setCapacity`                   | `/opt/zig/lib/std/multi_array_list.zig:540` |
|    new | +311.294 MiB | 0.0% → 37.8% | 0 B → 311 MiB | 0 → 11,865 | `multi_array_list.MultiArrayList(zig.Ast.TokenList__struct_2754).setCapacity` | `/opt/zig/lib/std/multi_array_list.zig:540` |

##### `mem.Allocator.allocWithSizeAndAlignment__anon_9851` (`/opt/zig/lib/std/mem/Allocator.zig:278`)

| Change |        Delta |             % |          Size |    Objects | Caller                                   | Location                                 |
| -----: | -----------: | ------------: | ------------: | ---------: | ---------------------------------------- | ---------------------------------------- |
|    new | +822.882 MiB | 0.0% → 100.0% | 0 B → 823 MiB | 0 → 20,115 | `mem.Allocator.allocAdvancedWithRetAddr` | `/opt/zig/lib/std/mem/Allocator.zig:265` |

##### `__libc_start_main` (`<unknown>`)

|  Change |        Delta |     % |               Size |           Objects | Caller   | Location                                          |
| ------: | -----------: | ----: | -----------------: | ----------------: | -------- | ------------------------------------------------- |
| +104.5% | +808.803 MiB | 99.8% | 774 MiB → 1.55 GiB | 233,760 → 232,380 | `_start` | `/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S` |

##### `zig.Ast.parse` (`/opt/zig/lib/std/zig/Ast.zig:145`)

|   Change |        Delta |      % |             Size |         Objects | Caller         | Location                |
| -------: | -----------: | -----: | ---------------: | --------------: | -------------- | ----------------------- |
| +1131.8% | +803.565 MiB | 100.0% | 71 MiB → 875 MiB | 35,295 → 45,885 | `profile.main` | `./profile.zig:12 → 11` |

##### `main` (`/opt/zig/lib/std/start.zig:641`)

|  Change |        Delta |     % |               Size |           Objects | Caller    | Location                               |
| ------: | -----------: | ----: | -----------------: | ----------------: | --------- | -------------------------------------- |
| +101.6% | +799.735 MiB | 99.9% | 787 MiB → 1.55 GiB | 236,565 → 235,245 | `0x27743` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `start.callMain` (`/opt/zig/lib/std/start.zig:696`)

|  Change |        Delta |      % |               Size |           Objects | Caller                   | Location                               |
| ------: | -----------: | -----: | -----------------: | ----------------: | ------------------------ | -------------------------------------- |
| +101.7% | +801.373 MiB | 100.0% | 788 MiB → 1.55 GiB | 237,255 → 236,160 | `start.callMainWithArgs` | `/opt/zig/lib/std/start.zig:580 → 629` |

##### `start.callMainWithArgs` (`/opt/zig/lib/std/start.zig:629`)

|  Change |        Delta |      % |               Size |           Objects | Caller | Location                               |
| ------: | -----------: | -----: | -----------------: | ----------------: | ------ | -------------------------------------- |
| +101.7% | +801.373 MiB | 100.0% | 788 MiB → 1.55 GiB | 237,255 → 236,160 | `main` | `/opt/zig/lib/std/start.zig:590 → 641` |

##### `profile.main` (`./profile.zig:11`)

|  Change |        Delta |             % |               Size |           Objects | Caller           | Location                               |
| ------: | -----------: | ------------: | -----------------: | ----------------: | ---------------- | -------------------------------------- |
| +101.7% | +801.373 MiB | 99.6% → 99.9% | 788 MiB → 1.55 GiB | 237,255 → 236,160 | `start.callMain` | `/opt/zig/lib/std/start.zig:613 → 696` |

##### `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |        Delta |             % |               Size |           Objects | Caller              | Location    |
| ------: | -----------: | ------------: | -----------------: | ----------------: | ------------------- | ----------- |
| +104.5% | +810.235 MiB | 98.5% → 99.9% | 776 MiB → 1.55 GiB | 235,065 → 233,580 | `__libc_start_main` | `<unknown>` |

##### `Io.Writer.Allocating.ensureTotalCapacity` (`/opt/zig/lib/std/Io/Writer.zig:2620`)

| Change |        Delta |             % |          Size |    Objects | Caller                                      | Location                              |
| -----: | -----------: | ------------: | ------------: | ---------: | ------------------------------------------- | ------------------------------------- |
|    new | +715.154 MiB | 0.0% → 100.0% | 0 B → 715 MiB | 0 → 86,100 | `Io.Writer.Allocating.ensureUnusedCapacity` | `/opt/zig/lib/std/Io/Writer.zig:2615` |

##### `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`)

| Change |        Delta |             % |          Size |    Objects | Caller                                     | Location                              |
| -----: | -----------: | ------------: | ------------: | ---------: | ------------------------------------------ | ------------------------------------- |
|    new | +715.154 MiB | 0.0% → 100.0% | 0 B → 715 MiB | 0 → 86,100 | `Io.Writer.Allocating.ensureTotalCapacity` | `/opt/zig/lib/std/Io/Writer.zig:2620` |

##### `Io.Writer.Allocating.ensureUnusedCapacity` (`/opt/zig/lib/std/Io/Writer.zig:2615`)

| Change |        Delta |            % |          Size |    Objects | Caller                          | Location                              |
| -----: | -----------: | -----------: | ------------: | ---------: | ------------------------------- | ------------------------------------- |
|    new | +361.935 MiB | 0.0% → 50.6% | 0 B → 362 MiB | 0 → 78,225 | `Io.Writer.Allocating.drain`    | `/opt/zig/lib/std/Io/Writer.zig:2698` |
|    new | +353.219 MiB | 0.0% → 49.4% | 0 B → 353 MiB |  0 → 7,875 | `Io.Writer.Allocating.sendFile` | `/opt/zig/lib/std/Io/Writer.zig:2725` |

##### `zig.Ast.parseTokens` (`/opt/zig/lib/std/zig/Ast.zig:168`)

| Change |        Delta |             % |          Size |    Objects | Caller          | Location                           |
| -----: | -----------: | ------------: | ------------: | ---------: | --------------- | ---------------------------------- |
|    new | +563.266 MiB | 0.0% → 100.0% | 0 B → 563 MiB | 0 → 34,020 | `zig.Ast.parse` | `/opt/zig/lib/std/zig/Ast.zig:145` |

##### `multi_array_list.MultiArrayList(zig.Ast.Node).ensureTotalCapacity` (`/opt/zig/lib/std/multi_array_list.zig:514`)

|  Change |        Delta |             % |           Size |   Objects | Caller                                                               | Location                                    |
| ------: | -----------: | ------------: | -------------: | --------: | -------------------------------------------------------------------- | ------------------------------------------- |
|     new | +511.587 MiB | 0.0% → 100.0% |  0 B → 512 MiB | 0 → 8,250 | `zig.Ast.parseTokens`                                                | `/opt/zig/lib/std/zig/Ast.zig:168`          |
| removed |  -11.675 MiB | 100.0% → 0.0% | 11.7 MiB → 0 B |   225 → 0 | `multi_array_list.MultiArrayList(zig.Ast.Node).ensureUnusedCapacity` | `/opt/zig/lib/std/multi_array_list.zig:482` |

##### `multi_array_list.MultiArrayList(zig.Ast.Node).setCapacity` (`/opt/zig/lib/std/multi_array_list.zig:540`)

|   Change |        Delta |      % |               Size |     Objects | Caller                                                              | Location                                          |
| -------: | -----------: | -----: | -----------------: | ----------: | ------------------------------------------------------------------- | ------------------------------------------------- |
| +4281.5% | +499.911 MiB | 100.0% | 11.7 MiB → 512 MiB | 225 → 8,250 | `multi_array_list.MultiArrayList(zig.Ast.Node).ensureTotalCapacity` | `/opt/zig/lib/std/multi_array_list.zig:458 → 514` |

##### `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`)

| Change |        Delta |             % |          Size |    Objects | Caller                   | Location                                 |
| -----: | -----------: | ------------: | ------------: | ---------: | ------------------------ | ---------------------------------------- |
|    new | +408.375 MiB | 0.0% → 100.0% | 0 B → 408 MiB | 0 → 50,520 | `mem.Allocator.rawRemap` | `/opt/zig/lib/std/mem/Allocator.zig:153` |

##### `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`)

| Change |        Delta |            % |           Size |    Objects | Caller                                            | Location                                 |
| -----: | -----------: | -----------: | -------------: | ---------: | ------------------------------------------------- | ---------------------------------------- |
|    new | +355.025 MiB | 0.0% → 86.9% |  0 B → 355 MiB | 0 → 29,460 | `Io.Writer.Allocating.ensureTotalCapacityPrecise` | `/opt/zig/lib/std/Io/Writer.zig:2627`    |
|    new |  +49.079 MiB | 0.0% → 12.0% | 0 B → 49.1 MiB | 0 → 15,270 | `mem.Allocator.remap__anon_32898`                 | `/opt/zig/lib/std/mem/Allocator.zig:354` |
|    new |   +4.244 MiB |  0.0% → 1.0% | 0 B → 4.24 MiB |  0 → 5,715 | `mem.Allocator.remap__anon_35520`                 | `/opt/zig/lib/std/mem/Allocator.zig:354` |
|    new |  +26.953 KiB | 0.0% → <0.1% |   0 B → 27 KiB |     0 → 75 | `mem.Allocator.remap__anon_31450`                 | `/opt/zig/lib/std/mem/Allocator.zig:354` |

##### `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:141`)

|  Change |        Delta |            % |           Size |     Objects | Caller                                              | Location                                 |
| ------: | -----------: | -----------: | -------------: | ----------: | --------------------------------------------------- | ---------------------------------------- |
|     new | +824.183 MiB | 0.0% → 69.1% |  0 B → 824 MiB |  0 → 25,485 | `mem.Allocator.allocBytesWithAlignment__anon_10001` | `/opt/zig/lib/std/mem/Allocator.zig:289` |
| removed | -706.539 MiB | 87.3% → 0.0% |  707 MiB → 0 B | 166,320 → 0 | `mem.Allocator.allocBytesWithAlignment__anon_14770` | `/opt/zig/lib/std/mem/Allocator.zig:272` |
|     new | +360.129 MiB | 0.0% → 30.2% |  0 B → 360 MiB |  0 → 56,640 | `Io.Writer.Allocating.ensureTotalCapacityPrecise`   | `/opt/zig/lib/std/Io/Writer.zig:2627`    |
| removed |  -74.054 MiB |  9.1% → 0.0% | 74.1 MiB → 0 B |  36,660 → 0 | `mem.Allocator.allocBytesWithAlignment__anon_14962` | `/opt/zig/lib/std/mem/Allocator.zig:272` |
| removed |  -28.807 MiB |  3.6% → 0.0% | 28.8 MiB → 0 B |  39,735 → 0 | `mem.Allocator.allocBytesWithAlignment__anon_8052`  | `/opt/zig/lib/std/mem/Allocator.zig:272` |

##### `Io.Dir.readFileAllocOptions__anon_2739` (`/opt/zig/lib/std/Io/Dir.zig:1346`)

| Change |        Delta |             % |          Size |   Objects | Caller         | Location           |
| -----: | -----------: | ------------: | ------------: | --------: | -------------- | ------------------ |
|    new | +353.224 MiB | 0.0% → 100.0% | 0 B → 353 MiB | 0 → 8,250 | `profile.main` | `./profile.zig:11` |

##### `Io.Reader.allocRemainingAlignedSentinel__anon_35655` (`/opt/zig/lib/std/Io/Reader.zig:299`)

| Change |        Delta |             % |          Size |   Objects | Caller                                   | Location                           |
| -----: | -----------: | ------------: | ------------: | --------: | ---------------------------------------- | ---------------------------------- |
|    new | +353.224 MiB | 0.0% → 100.0% | 0 B → 353 MiB | 0 → 8,250 | `Io.Dir.readFileAllocOptions__anon_2739` | `/opt/zig/lib/std/Io/Dir.zig:1346` |

##### `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`)

|  Change |        Delta |             % |          Size |     Objects | Caller                  | Location                        |
| ------: | -----------: | ------------: | ------------: | ----------: | ----------------------- | ------------------------------- |
| removed | -809.401 MiB | 100.0% → 0.0% | 809 MiB → 0 B | 242,715 → 0 | `heap.CAllocator.alloc` | `/opt/zig/lib/std/heap.zig:202` |

##### `heap.CAllocator.alloc` (`/opt/zig/lib/std/heap.zig:202`)

|  Change |        Delta |             % |          Size |     Objects | Caller                   | Location                                 |
| ------: | -----------: | ------------: | ------------: | ----------: | ------------------------ | ---------------------------------------- |
| removed | -809.401 MiB | 100.0% → 0.0% | 809 MiB → 0 B | 242,715 → 0 | `mem.Allocator.rawAlloc` | `/opt/zig/lib/std/mem/Allocator.zig:128` |

##### `mem.Allocator.allocBytesWithAlignment__anon_14770` (`/opt/zig/lib/std/mem/Allocator.zig:272`)

|  Change |        Delta |            % |           Size |     Objects | Caller                                                | Location                                 |
| ------: | -----------: | -----------: | -------------: | ----------: | ----------------------------------------------------- | ---------------------------------------- |
| removed | -704.303 MiB | 99.7% → 0.0% |  704 MiB → 0 B | 148,005 → 0 | `mem.Allocator.allocWithSizeAndAlignment__anon_9289`  | `/opt/zig/lib/std/mem/Allocator.zig:261` |
| removed |   -2.235 MiB |  0.3% → 0.0% | 2.24 MiB → 0 B |  18,315 → 0 | `mem.Allocator.allocWithSizeAndAlignment__anon_28172` | `/opt/zig/lib/std/mem/Allocator.zig:261` |

##### `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (`/opt/zig/lib/std/mem/Allocator.zig:261`)

|  Change |        Delta |             % |          Size |     Objects | Caller                                   | Location                                 |
| ------: | -----------: | ------------: | ------------: | ----------: | ---------------------------------------- | ---------------------------------------- |
| removed | -704.303 MiB | 100.0% → 0.0% | 704 MiB → 0 B | 148,005 → 0 | `mem.Allocator.allocAdvancedWithRetAddr` | `/opt/zig/lib/std/mem/Allocator.zig:248` |

##### `mem.Allocator.alignedAlloc__anon_6559` (`/opt/zig/lib/std/mem/Allocator.zig:238`)

|  Change |        Delta |            % |          Size |     Objects | Caller                                                          | Location                               |
| ------: | -----------: | -----------: | ------------: | ----------: | --------------------------------------------------------------- | -------------------------------------- |
| removed | -498.091 MiB | 70.8% → 0.0% | 498 MiB → 0 B | 105,930 → 0 | `array_list.Aligned(u8,null).ensureTotalCapacityPrecise`        | `/opt/zig/lib/std/array_list.zig:1213` |
| removed | -205.644 MiB | 29.2% → 0.0% | 206 MiB → 0 B |   8,100 → 0 | `array_list.AlignedManaged(u8,null).ensureTotalCapacityPrecise` | `/opt/zig/lib/std/array_list.zig:450`  |

##### `array_list.Aligned(u8,null).ensureTotalCapacity` (`/opt/zig/lib/std/array_list.zig:1209`)

|  Change |        Delta |      % |               Size |      Objects | Caller                                             | Location                                      |
| ------: | -----------: | -----: | -----------------: | -----------: | -------------------------------------------------- | --------------------------------------------- |
| -100.0% | -498.089 MiB | 100.0% | 498 MiB → 2.07 KiB | 105,930 → 15 | `array_list.Aligned(u8,null).ensureUnusedCapacity` | `/opt/zig/lib/std/array_list.zig:1241 → 1245` |

##### `array_list.Aligned(u8,null).ensureUnusedCapacity` (`/opt/zig/lib/std/array_list.zig:1245`)

|  Change |        Delta |             % |           Size |     Objects | Caller                        | Location                              |
| ------: | -----------: | ------------: | -------------: | ----------: | ----------------------------- | ------------------------------------- |
| removed | -498.089 MiB | 100.0% → 0.0% |  498 MiB → 0 B | 105,915 → 0 | `Io.Writer.Allocating.drain`  | `/opt/zig/lib/std/Io/Writer.zig:2625` |
|     new |   +2.065 KiB | 0.0% → 100.0% | 0 B → 2.07 KiB |      0 → 15 | `Io.Dir.SelectiveWalker.next` | `/opt/zig/lib/std/Io/Dir.zig:237`     |
| removed |   -1.875 KiB |  <0.1% → 0.0% | 1.88 KiB → 0 B |      15 → 0 | `fs.Dir.Walker.next`          | `/opt/zig/lib/std/fs/Dir.zig:689`     |

##### `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1217`)

|  Change |        Delta |              % |               Size |      Objects | Caller                                                         | Location                                      |
| ------: | -----------: | -------------: | -----------------: | -----------: | -------------------------------------------------------------- | --------------------------------------------- |
| -100.0% | -498.089 MiB | 100.0% → 26.1% | 498 MiB → 2.07 KiB | 105,930 → 15 | `array_list.Aligned(u8,null).ensureTotalCapacity`              | `/opt/zig/lib/std/array_list.zig:1205 → 1209` |
|     new |   +5.859 KiB |   0.0% → 73.9% |     0 B → 5.86 KiB |      0 → 375 | `array_list.Aligned(u8,null).toOwnedSliceSentinel__anon_35687` | `/opt/zig/lib/std/array_list.zig:668`         |

##### `array_list.AlignedManaged(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:450`)

|  Change |        Delta |             % |          Size |   Objects | Caller                                            | Location                             |
| ------: | -----------: | ------------: | ------------: | --------: | ------------------------------------------------- | ------------------------------------ |
| removed | -205.644 MiB | 100.0% → 0.0% | 206 MiB → 0 B | 8,100 → 0 | `array_list.AlignedManaged(u8,null).initCapacity` | `/opt/zig/lib/std/array_list.zig:55` |

##### `array_list.AlignedManaged(u8,null).initCapacity` (`/opt/zig/lib/std/array_list.zig:55`)

|  Change |        Delta |             % |          Size |   Objects | Caller                                     | Location                           |
| ------: | -----------: | ------------: | ------------: | --------: | ------------------------------------------ | ---------------------------------- |
| removed | -205.644 MiB | 100.0% → 0.0% | 206 MiB → 0 B | 8,100 → 0 | `fs.File.readToEndAllocOptions__anon_2451` | `/opt/zig/lib/std/fs/File.zig:814` |

##### `fs.Dir.readFileAllocOptions__anon_2384` (`/opt/zig/lib/std/fs/Dir.zig:1997`)

|  Change |        Delta |             % |          Size |   Objects | Caller         | Location           |
| ------: | -----------: | ------------: | ------------: | --------: | -------------- | ------------------ |
| removed | -205.644 MiB | 100.0% → 0.0% | 206 MiB → 0 B | 8,100 → 0 | `profile.main` | `./profile.zig:12` |

##### `fs.File.readToEndAllocOptions__anon_2451` (`/opt/zig/lib/std/fs/File.zig:814`)

|  Change |        Delta |             % |          Size |   Objects | Caller                                   | Location                           |
| ------: | -----------: | ------------: | ------------: | --------: | ---------------------------------------- | ---------------------------------- |
| removed | -205.644 MiB | 100.0% → 0.0% | 206 MiB → 0 B | 8,100 → 0 | `fs.Dir.readFileAllocOptions__anon_2384` | `/opt/zig/lib/std/fs/Dir.zig:1997` |

##### `zig.Ast.Render.renderMembers` (`/opt/zig/lib/std/zig/Ast/Render.zig:122`)

| Change |        Delta |      % |              Size |           Objects | Caller                      | Location                                 |
| -----: | -----------: | -----: | ----------------: | ----------------: | --------------------------- | ---------------------------------------- |
| -29.7% | -152.175 MiB | 100.0% | 513 MiB → 361 MiB | 193,215 → 179,235 | `zig.Ast.Render.renderTree` | `/opt/zig/lib/std/zig/Ast/Render.zig:86` |

##### `zig.Ast.Render.renderTree` (`/opt/zig/lib/std/zig/Ast/Render.zig:86`)

| Change |        Delta |      % |              Size |           Objects | Caller           | Location                                 |
| -----: | -----------: | -----: | ----------------: | ----------------: | ---------------- | ---------------------------------------- |
| -29.4% | -150.861 MiB | 100.0% | 514 MiB → 363 MiB | 194,655 → 182,685 | `zig.Ast.render` | `/opt/zig/lib/std/zig/Ast.zig:217 → 228` |

##### `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`)

| Change |        Delta |      % |              Size |           Objects | Caller                | Location                                 |
| -----: | -----------: | -----: | ----------------: | ----------------: | --------------------- | ---------------------------------------- |
| -29.4% | -150.861 MiB | 100.0% | 514 MiB → 363 MiB | 194,655 → 182,685 | `zig.Ast.renderAlloc` | `/opt/zig/lib/std/zig/Ast.zig:206 → 217` |

##### `zig.Ast.renderAlloc` (`/opt/zig/lib/std/zig/Ast.zig:217`)

| Change |        Delta |      % |              Size |           Objects | Caller         | Location                |
| -----: | -----------: | -----: | ----------------: | ----------------: | -------------- | ----------------------- |
| -29.4% | -150.861 MiB | 100.0% | 514 MiB → 363 MiB | 194,655 → 182,685 | `profile.main` | `./profile.zig:12 → 11` |

##### `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2698`)

| Change |        Delta |             % |                Size |         Objects | Caller                 | Location                                   |
| -----: | -----------: | ------------: | ------------------: | --------------: | ---------------------- | ------------------------------------------ |
| -31.7% | -120.675 MiB | 76.4% → 71.9% |   381 MiB → 260 MiB | 95,970 → 70,620 | `Io.Writer.write`      | `/opt/zig/lib/std/Io/Writer.zig:518 → 532` |
| -12.5% |  -10.878 MiB | 17.5% → 21.0% |   87 MiB → 76.1 MiB |   5,940 → 4,380 | `Io.Writer.writeSplat` | `/opt/zig/lib/std/Io/Writer.zig:179 → 181` |
| -15.2% |     -4.6 MiB |   6.1% → 7.1% | 30.3 MiB → 25.7 MiB |   4,005 → 3,225 | `Io.Writer.writeByte`  | `/opt/zig/lib/std/Io/Writer.zig:724 → 743` |

##### `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3353`)

|   Change |        Delta |             % |                Size |         Objects | Caller                                              | Location                                          |
| -------: | -----------: | ------------: | ------------------: | --------------: | --------------------------------------------------- | ------------------------------------------------- |
|   -27.9% | -108.098 MiB | 88.2% → 90.9% |   388 MiB → 280 MiB | 96,345 → 65,085 | `zig.Ast.Render.renderToken`                        | `/opt/zig/lib/std/zig/Ast/Render.zig:2844 → 2720` |
|  removed |   -51.88 MiB |  11.8% → 0.0% |      51.9 MiB → 0 B |       1,875 → 0 | `zig.Ast.Render.renderArrayInit`                    | `/opt/zig/lib/std/zig/Ast/Render.zig:2067`        |
|      new |  +26.622 MiB |   0.0% → 8.7% |      0 B → 26.6 MiB |       0 → 8,445 | `zig.Ast.Render.renderExpression`                   | `/opt/zig/lib/std/zig/Ast/Render.zig:314`         |
| +2607.0% |   +1.259 MiB |  <0.1% → 0.4% | 49.5 KiB → 1.31 MiB |         30 → 15 | `zig.Ast.Render.renderQuotedIdentifier__anon_31669` | `/opt/zig/lib/std/zig/Ast/Render.zig:3034 → 2920` |

##### `Io.Writer.write` (`/opt/zig/lib/std/Io/Writer.zig:532`)

| Change |        Delta |      % |              Size |         Objects | Caller               | Location                                   |
| -----: | -----------: | -----: | ----------------: | --------------: | -------------------- | ------------------------------------------ |
| -31.7% | -120.675 MiB | 100.0% | 381 MiB → 260 MiB | 95,970 → 70,620 | `Io.Writer.writeAll` | `/opt/zig/lib/std/Io/Writer.zig:530 → 549` |

##### `Io.Writer.writeAll` (`/opt/zig/lib/std/Io/Writer.zig:549`)

| Change |        Delta |             % |                Size |         Objects | Caller                                        | Location                                          |
| -----: | -----------: | ------------: | ------------------: | --------------: | --------------------------------------------- | ------------------------------------------------- |
| -34.3% | -121.947 MiB | 93.4% → 89.8% |   356 MiB → 234 MiB | 92,535 → 69,255 | `zig.Ast.Render.AutoIndentingStream.writeAll` | `/opt/zig/lib/std/zig/Ast/Render.zig:3496 → 3353` |
|  +5.0% |   +1.267 MiB |  6.6% → 10.2% | 25.3 MiB → 26.5 MiB |   3,435 → 1,350 | `Io.Writer.alignBufferOptions`                | `/opt/zig/lib/std/Io/Writer.zig:1006 → 1039`      |
|    new |   +5.097 KiB |  0.0% → <0.1% |       0 B → 5.1 KiB |          0 → 15 | `Io.Writer.print__anon_4594`                  | `/opt/zig/lib/std/Io/Writer.zig:612`              |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `mem.Allocator.allocBytesWithAlignment__anon_10001` (`/opt/zig/lib/std/mem/Allocator.zig:289`)

| Change |        Delta |             % |          Size |    Objects | Callee                   | Location                                 |
| -----: | -----------: | ------------: | ------------: | ---------: | ------------------------ | ---------------------------------------- |
|    new | +824.183 MiB | 0.0% → 100.0% | 0 B → 824 MiB | 0 → 25,485 | `mem.Allocator.rawAlloc` | `/opt/zig/lib/std/mem/Allocator.zig:141` |

##### `mem.Allocator.alignedAlloc__anon_9848` (`/opt/zig/lib/std/mem/Allocator.zig:255`)

| Change |        Delta |             % |          Size |    Objects | Callee                                   | Location                                 |
| -----: | -----------: | ------------: | ------------: | ---------: | ---------------------------------------- | ---------------------------------------- |
|    new | +822.882 MiB | 0.0% → 100.0% | 0 B → 823 MiB | 0 → 20,115 | `mem.Allocator.allocAdvancedWithRetAddr` | `/opt/zig/lib/std/mem/Allocator.zig:265` |

##### `mem.Allocator.allocWithSizeAndAlignment__anon_9851` (`/opt/zig/lib/std/mem/Allocator.zig:278`)

| Change |        Delta |             % |          Size |    Objects | Callee                                              | Location                                 |
| -----: | -----------: | ------------: | ------------: | ---------: | --------------------------------------------------- | ---------------------------------------- |
|    new | +822.882 MiB | 0.0% → 100.0% | 0 B → 823 MiB | 0 → 20,115 | `mem.Allocator.allocBytesWithAlignment__anon_10001` | `/opt/zig/lib/std/mem/Allocator.zig:289` |

##### `__libc_start_main` (`<unknown>`)

|  Change |        Delta |      % |               Size |           Objects | Callee    | Location                               |
| ------: | -----------: | -----: | -----------------: | ----------------: | --------- | -------------------------------------- |
| +104.5% | +810.235 MiB | 100.0% | 776 MiB → 1.55 GiB | 235,065 → 233,580 | `0x27743` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)

|  Change |        Delta |      % |               Size |           Objects | Callee              | Location    |
| ------: | -----------: | -----: | -----------------: | ----------------: | ------------------- | ----------- |
| +104.5% | +808.803 MiB | 100.0% | 774 MiB → 1.55 GiB | 233,760 → 232,380 | `__libc_start_main` | `<unknown>` |

##### `zig.Ast.parse` (`/opt/zig/lib/std/zig/Ast.zig:145`)

|  Change |        Delta |             % |          Size |    Objects | Callee                                                                                | Location                                    |
| ------: | -----------: | ------------: | ------------: | ---------: | ------------------------------------------------------------------------------------- | ------------------------------------------- |
|     new | +563.266 MiB |  0.0% → 64.4% | 0 B → 563 MiB | 0 → 34,020 | `zig.Ast.parseTokens`                                                                 | `/opt/zig/lib/std/zig/Ast.zig:168`          |
|     new | +221.331 MiB |  0.0% → 25.3% | 0 B → 221 MiB |  0 → 7,875 | `multi_array_list.MultiArrayList(zig.Ast.TokenList__struct_2754).ensureTotalCapacity` | `/opt/zig/lib/std/multi_array_list.zig:514` |
|     new |  +89.963 MiB |  0.0% → 10.3% |  0 B → 90 MiB |  0 → 3,990 | `multi_array_list.MultiArrayList(zig.Ast.TokenList__struct_2754).append`              | `/opt/zig/lib/std/multi_array_list.zig:273` |
| removed |  -70.996 MiB | 100.0% → 0.0% |  71 MiB → 0 B | 35,295 → 0 | `zig.Parse.parseRoot`                                                                 | `/opt/zig/lib/std/zig/Parse.zig:192`        |

##### `main` (`/opt/zig/lib/std/start.zig:641`)

|  Change |        Delta |      % |               Size |           Objects | Callee                   | Location                               |
| ------: | -----------: | -----: | -----------------: | ----------------: | ------------------------ | -------------------------------------- |
| +101.7% | +801.373 MiB | 100.0% | 788 MiB → 1.55 GiB | 237,255 → 236,160 | `start.callMainWithArgs` | `/opt/zig/lib/std/start.zig:580 → 629` |

##### `start.callMain` (`/opt/zig/lib/std/start.zig:696`)

|  Change |        Delta |      % |               Size |           Objects | Callee         | Location                |
| ------: | -----------: | -----: | -----------------: | ----------------: | -------------- | ----------------------- |
| +101.7% | +801.373 MiB | 100.0% | 788 MiB → 1.55 GiB | 237,255 → 236,160 | `profile.main` | `./profile.zig:12 → 11` |

##### `start.callMainWithArgs` (`/opt/zig/lib/std/start.zig:629`)

|  Change |        Delta |      % |               Size |           Objects | Callee           | Location                               |
| ------: | -----------: | -----: | -----------------: | ----------------: | ---------------- | -------------------------------------- |
| +101.7% | +801.373 MiB | 100.0% | 788 MiB → 1.55 GiB | 237,255 → 236,160 | `start.callMain` | `/opt/zig/lib/std/start.zig:613 → 696` |

##### `profile.main` (`./profile.zig:11`)

|   Change |        Delta |             % |              Size |           Objects | Callee                                   | Location                                 |
| -------: | -----------: | ------------: | ----------------: | ----------------: | ---------------------------------------- | ---------------------------------------- |
| +1131.8% | +803.565 MiB |  9.0% → 55.0% |  71 MiB → 875 MiB |   35,295 → 45,885 | `zig.Ast.parse`                          | `/opt/zig/lib/std/zig/Ast.zig:145`       |
|      new | +353.224 MiB |  0.0% → 22.2% |     0 B → 353 MiB |         0 → 8,250 | `Io.Dir.readFileAllocOptions__anon_2739` | `/opt/zig/lib/std/Io/Dir.zig:1346`       |
|  removed | -205.644 MiB |  26.0% → 0.0% |     206 MiB → 0 B |         8,100 → 0 | `fs.Dir.readFileAllocOptions__anon_2384` | `/opt/zig/lib/std/fs/Dir.zig:1997`       |
|   -29.4% | -150.861 MiB | 65.0% → 22.8% | 514 MiB → 363 MiB | 194,655 → 182,685 | `zig.Ast.renderAlloc`                    | `/opt/zig/lib/std/zig/Ast.zig:206 → 217` |
|  removed | -202.968 KiB |  <0.1% → 0.0% |     203 KiB → 0 B |            60 → 0 | `fs.Dir.Walker.next`                     | `/opt/zig/lib/std/fs/Dir.zig:689`        |

##### `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|  Change |        Delta |      % |               Size |           Objects | Callee | Location                               |
| ------: | -----------: | -----: | -----------------: | ----------------: | ------ | -------------------------------------- |
| +101.6% | +799.735 MiB | 100.0% | 787 MiB → 1.55 GiB | 236,565 → 235,245 | `main` | `/opt/zig/lib/std/start.zig:590 → 641` |

##### `Io.Writer.Allocating.ensureTotalCapacity` (`/opt/zig/lib/std/Io/Writer.zig:2620`)

| Change |        Delta |             % |          Size |    Objects | Callee                                            | Location                              |
| -----: | -----------: | ------------: | ------------: | ---------: | ------------------------------------------------- | ------------------------------------- |
|    new | +715.154 MiB | 0.0% → 100.0% | 0 B → 715 MiB | 0 → 86,100 | `Io.Writer.Allocating.ensureTotalCapacityPrecise` | `/opt/zig/lib/std/Io/Writer.zig:2627` |

##### `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`)

| Change |        Delta |            % |          Size |    Objects | Callee                   | Location                                 |
| -----: | -----------: | -----------: | ------------: | ---------: | ------------------------ | ---------------------------------------- |
|    new | +360.129 MiB | 0.0% → 50.4% | 0 B → 360 MiB | 0 → 56,640 | `mem.Allocator.rawAlloc` | `/opt/zig/lib/std/mem/Allocator.zig:141` |
|    new | +355.025 MiB | 0.0% → 49.6% | 0 B → 355 MiB | 0 → 29,460 | `mem.Allocator.rawRemap` | `/opt/zig/lib/std/mem/Allocator.zig:153` |

##### `Io.Writer.Allocating.ensureUnusedCapacity` (`/opt/zig/lib/std/Io/Writer.zig:2615`)

| Change |        Delta |             % |          Size |    Objects | Callee                                     | Location                              |
| -----: | -----------: | ------------: | ------------: | ---------: | ------------------------------------------ | ------------------------------------- |
|    new | +715.154 MiB | 0.0% → 100.0% | 0 B → 715 MiB | 0 → 86,100 | `Io.Writer.Allocating.ensureTotalCapacity` | `/opt/zig/lib/std/Io/Writer.zig:2620` |

##### `zig.Ast.parseTokens` (`/opt/zig/lib/std/zig/Ast.zig:168`)

| Change |        Delta |            % |           Size |    Objects | Callee                                                              | Location                                    |
| -----: | -----------: | -----------: | -------------: | ---------: | ------------------------------------------------------------------- | ------------------------------------------- |
|    new | +511.587 MiB | 0.0% → 90.8% |  0 B → 512 MiB |  0 → 8,250 | `multi_array_list.MultiArrayList(zig.Ast.Node).ensureTotalCapacity` | `/opt/zig/lib/std/multi_array_list.zig:514` |
|    new |  +51.679 MiB |  0.0% → 9.2% | 0 B → 51.7 MiB | 0 → 25,770 | `zig.Parse.parseRoot`                                               | `/opt/zig/lib/std/zig/Parse.zig:192`        |

##### `multi_array_list.MultiArrayList(zig.Ast.Node).ensureTotalCapacity` (`/opt/zig/lib/std/multi_array_list.zig:514`)

|   Change |        Delta |      % |               Size |     Objects | Callee                                                      | Location                                          |
| -------: | -----------: | -----: | -----------------: | ----------: | ----------------------------------------------------------- | ------------------------------------------------- |
| +4281.5% | +499.911 MiB | 100.0% | 11.7 MiB → 512 MiB | 225 → 8,250 | `multi_array_list.MultiArrayList(zig.Ast.Node).setCapacity` | `/opt/zig/lib/std/multi_array_list.zig:489 → 540` |

##### `multi_array_list.MultiArrayList(zig.Ast.Node).setCapacity` (`/opt/zig/lib/std/multi_array_list.zig:540`)

|  Change |        Delta |             % |           Size |   Objects | Callee                                  | Location                                 |
| ------: | -----------: | ------------: | -------------: | --------: | --------------------------------------- | ---------------------------------------- |
|     new | +511.587 MiB | 0.0% → 100.0% |  0 B → 512 MiB | 0 → 8,250 | `mem.Allocator.alignedAlloc__anon_9848` | `/opt/zig/lib/std/mem/Allocator.zig:255` |
| removed |  -11.675 MiB | 100.0% → 0.0% | 11.7 MiB → 0 B |   225 → 0 | `mem.Allocator.alignedAlloc__anon_6613` | `/opt/zig/lib/std/mem/Allocator.zig:238` |

##### `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`)

| Change |        Delta |             % |          Size |    Objects | Callee                        | Location                        |
| -----: | -----------: | ------------: | ------------: | ---------: | ----------------------------- | ------------------------------- |
|    new | +408.375 MiB | 0.0% → 100.0% | 0 B → 408 MiB | 0 → 50,520 | `heap.c_allocator_impl.remap` | `/opt/zig/lib/std/heap.zig:291` |

##### `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:141`)

|  Change |        Delta |             % |           Size |     Objects | Callee                        | Location                        |
| ------: | -----------: | ------------: | -------------: | ----------: | ----------------------------- | ------------------------------- |
|     new |   +1.165 GiB | 0.0% → 100.0% | 0 B → 1.17 GiB | 0 → 190,395 | `heap.c_allocator_impl.alloc` | `/opt/zig/lib/std/heap.zig:208` |
| removed | -809.401 MiB | 100.0% → 0.0% |  809 MiB → 0 B | 242,715 → 0 | `heap.CAllocator.alloc`       | `/opt/zig/lib/std/heap.zig:202` |

##### `Io.Dir.readFileAllocOptions__anon_2739` (`/opt/zig/lib/std/Io/Dir.zig:1346`)

| Change |        Delta |             % |          Size |   Objects | Callee                                                | Location                             |
| -----: | -----------: | ------------: | ------------: | --------: | ----------------------------------------------------- | ------------------------------------ |
|    new | +353.224 MiB | 0.0% → 100.0% | 0 B → 353 MiB | 0 → 8,250 | `Io.Reader.allocRemainingAlignedSentinel__anon_35655` | `/opt/zig/lib/std/Io/Reader.zig:299` |

##### `Io.Reader.allocRemainingAlignedSentinel__anon_35655` (`/opt/zig/lib/std/Io/Reader.zig:299`)

| Change |        Delta |             % |           Size |   Objects | Callee                                                         | Location                              |
| -----: | -----------: | ------------: | -------------: | --------: | -------------------------------------------------------------- | ------------------------------------- |
|    new | +353.219 MiB | 0.0% → 100.0% |  0 B → 353 MiB | 0 → 7,875 | `Io.Reader.appendRemainingAligned__anon_35672`                 | `/opt/zig/lib/std/Io/Reader.zig:367`  |
|    new |   +5.859 KiB |  0.0% → <0.1% | 0 B → 5.86 KiB |   0 → 375 | `array_list.Aligned(u8,null).toOwnedSliceSentinel__anon_35687` | `/opt/zig/lib/std/array_list.zig:668` |

##### `heap.CAllocator.alloc` (`/opt/zig/lib/std/heap.zig:202`)

|  Change |        Delta |             % |          Size |     Objects | Callee                         | Location                        |
| ------: | -----------: | ------------: | ------------: | ----------: | ------------------------------ | ------------------------------- |
| removed | -809.401 MiB | 100.0% → 0.0% | 809 MiB → 0 B | 242,715 → 0 | `heap.CAllocator.alignedAlloc` | `/opt/zig/lib/std/heap.zig:157` |

##### `mem.Allocator.allocBytesWithAlignment__anon_14770` (`/opt/zig/lib/std/mem/Allocator.zig:272`)

|  Change |        Delta |             % |          Size |     Objects | Callee                   | Location                                 |
| ------: | -----------: | ------------: | ------------: | ----------: | ------------------------ | ---------------------------------------- |
| removed | -706.539 MiB | 100.0% → 0.0% | 707 MiB → 0 B | 166,320 → 0 | `mem.Allocator.rawAlloc` | `/opt/zig/lib/std/mem/Allocator.zig:128` |

##### `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (`/opt/zig/lib/std/mem/Allocator.zig:261`)

|  Change |        Delta |             % |          Size |     Objects | Callee                                              | Location                                 |
| ------: | -----------: | ------------: | ------------: | ----------: | --------------------------------------------------- | ---------------------------------------- |
| removed | -704.303 MiB | 100.0% → 0.0% | 704 MiB → 0 B | 148,005 → 0 | `mem.Allocator.allocBytesWithAlignment__anon_14770` | `/opt/zig/lib/std/mem/Allocator.zig:272` |

##### `mem.Allocator.alignedAlloc__anon_6559` (`/opt/zig/lib/std/mem/Allocator.zig:238`)

|  Change |        Delta |             % |          Size |     Objects | Callee                                   | Location                                 |
| ------: | -----------: | ------------: | ------------: | ----------: | ---------------------------------------- | ---------------------------------------- |
| removed | -703.735 MiB | 100.0% → 0.0% | 704 MiB → 0 B | 114,030 → 0 | `mem.Allocator.allocAdvancedWithRetAddr` | `/opt/zig/lib/std/mem/Allocator.zig:248` |

##### `array_list.Aligned(u8,null).ensureTotalCapacity` (`/opt/zig/lib/std/array_list.zig:1209`)

|  Change |        Delta |      % |               Size |      Objects | Callee                                                   | Location                                      |
| ------: | -----------: | -----: | -----------------: | -----------: | -------------------------------------------------------- | --------------------------------------------- |
| -100.0% | -498.089 MiB | 100.0% | 498 MiB → 2.07 KiB | 105,930 → 15 | `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` | `/opt/zig/lib/std/array_list.zig:1213 → 1217` |

##### `array_list.Aligned(u8,null).ensureUnusedCapacity` (`/opt/zig/lib/std/array_list.zig:1245`)

|  Change |        Delta |      % |               Size |      Objects | Callee                                            | Location                                      |
| ------: | -----------: | -----: | -----------------: | -----------: | ------------------------------------------------- | --------------------------------------------- |
| -100.0% | -498.089 MiB | 100.0% | 498 MiB → 2.07 KiB | 105,930 → 15 | `array_list.Aligned(u8,null).ensureTotalCapacity` | `/opt/zig/lib/std/array_list.zig:1205 → 1209` |

##### `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1217`)

|  Change |        Delta |             % |           Size |     Objects | Callee                                   | Location                                 |
| ------: | -----------: | ------------: | -------------: | ----------: | ---------------------------------------- | ---------------------------------------- |
| removed | -498.091 MiB | 100.0% → 0.0% |  498 MiB → 0 B | 105,930 → 0 | `mem.Allocator.alignedAlloc__anon_6559`  | `/opt/zig/lib/std/mem/Allocator.zig:238` |
|     new |   +7.924 KiB | 0.0% → 100.0% | 0 B → 7.92 KiB |     0 → 390 | `mem.Allocator.alignedAlloc__anon_29194` | `/opt/zig/lib/std/mem/Allocator.zig:255` |

##### `array_list.AlignedManaged(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:450`)

|  Change |        Delta |             % |          Size |   Objects | Callee                                  | Location                                 |
| ------: | -----------: | ------------: | ------------: | --------: | --------------------------------------- | ---------------------------------------- |
| removed | -205.644 MiB | 100.0% → 0.0% | 206 MiB → 0 B | 8,100 → 0 | `mem.Allocator.alignedAlloc__anon_6559` | `/opt/zig/lib/std/mem/Allocator.zig:238` |

##### `array_list.AlignedManaged(u8,null).initCapacity` (`/opt/zig/lib/std/array_list.zig:55`)

|  Change |        Delta |             % |          Size |   Objects | Callee                                                          | Location                              |
| ------: | -----------: | ------------: | ------------: | --------: | --------------------------------------------------------------- | ------------------------------------- |
| removed | -205.644 MiB | 100.0% → 0.0% | 206 MiB → 0 B | 8,100 → 0 | `array_list.AlignedManaged(u8,null).ensureTotalCapacityPrecise` | `/opt/zig/lib/std/array_list.zig:450` |

##### `fs.Dir.readFileAllocOptions__anon_2384` (`/opt/zig/lib/std/fs/Dir.zig:1997`)

|  Change |        Delta |             % |          Size |   Objects | Callee                                     | Location                           |
| ------: | -----------: | ------------: | ------------: | --------: | ------------------------------------------ | ---------------------------------- |
| removed | -205.644 MiB | 100.0% → 0.0% | 206 MiB → 0 B | 8,100 → 0 | `fs.File.readToEndAllocOptions__anon_2451` | `/opt/zig/lib/std/fs/File.zig:814` |

##### `fs.File.readToEndAllocOptions__anon_2451` (`/opt/zig/lib/std/fs/File.zig:814`)

|  Change |        Delta |             % |          Size |   Objects | Callee                                            | Location                             |
| ------: | -----------: | ------------: | ------------: | --------: | ------------------------------------------------- | ------------------------------------ |
| removed | -205.644 MiB | 100.0% → 0.0% | 206 MiB → 0 B | 8,100 → 0 | `array_list.AlignedManaged(u8,null).initCapacity` | `/opt/zig/lib/std/array_list.zig:55` |

##### `zig.Ast.Render.renderMembers` (`/opt/zig/lib/std/zig/Ast/Render.zig:122`)

| Change |        Delta |             % |                Size |           Objects | Callee                              | Location                                   |
| -----: | -----------: | ------------: | ------------------: | ----------------: | ----------------------------------- | ------------------------------------------ |
| -23.0% |  -97.531 MiB | 82.7% → 90.6% |   425 MiB → 327 MiB | 173,610 → 165,600 | `zig.Ast.Render.renderMember`       | `/opt/zig/lib/std/zig/Ast/Render.zig:141`  |
| -62.4% |  -55.232 MiB |  17.3% → 9.2% | 88.6 MiB → 33.3 MiB |   19,605 → 13,530 | `zig.Ast.Render.renderExpression`   | `/opt/zig/lib/std/zig/Ast/Render.zig:314`  |
|    new | +602.871 KiB |   0.0% → 0.2% |       0 B → 603 KiB |           0 → 105 | `zig.Ast.Render.renderExtraNewline` | `/opt/zig/lib/std/zig/Ast/Render.zig:3075` |

##### `zig.Ast.Render.renderTree` (`/opt/zig/lib/std/zig/Ast/Render.zig:86`)

|   Change |        Delta |             % |               Size |           Objects | Callee                                             | Location                                          |
| -------: | -----------: | ------------: | -----------------: | ----------------: | -------------------------------------------------- | ------------------------------------------------- |
|   -29.7% | -152.175 MiB | 99.8% → 99.4% |  513 MiB → 361 MiB | 193,215 → 179,235 | `zig.Ast.Render.renderMembers`                     | `/opt/zig/lib/std/zig/Ast/Render.zig:122`         |
| +1490.4% |   +2.056 MiB |  <0.1% → 0.6% | 141 KiB → 2.19 MiB |        60 → 3,450 | `zig.Ast.Render.renderContainerDocComments`        | `/opt/zig/lib/std/zig/Ast/Render.zig:3239 → 3139` |
|  removed | -756.093 KiB |   0.1% → 0.0% |      756 KiB → 0 B |         1,365 → 0 | `zig.Ast.Render.renderComments`                    | `/opt/zig/lib/std/zig/Ast/Render.zig:3112`        |
|  removed |   -4.687 KiB |  <0.1% → 0.0% |     4.69 KiB → 0 B |            15 → 0 | `zig.Ast.Render.AutoIndentingStream.insertNewline` | `/opt/zig/lib/std/zig/Ast/Render.zig:3538`        |

##### `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`)

| Change |        Delta |      % |              Size |           Objects | Callee                      | Location                                 |
| -----: | -----------: | -----: | ----------------: | ----------------: | --------------------------- | ---------------------------------------- |
| -29.4% | -150.861 MiB | 100.0% | 514 MiB → 363 MiB | 194,655 → 182,685 | `zig.Ast.Render.renderTree` | `/opt/zig/lib/std/zig/Ast/Render.zig:86` |

##### `zig.Ast.renderAlloc` (`/opt/zig/lib/std/zig/Ast.zig:217`)

| Change |        Delta |      % |              Size |           Objects | Callee           | Location                                 |
| -----: | -----------: | -----: | ----------------: | ----------------: | ---------------- | ---------------------------------------- |
| -29.4% | -150.861 MiB | 100.0% | 514 MiB → 363 MiB | 194,655 → 182,685 | `zig.Ast.render` | `/opt/zig/lib/std/zig/Ast.zig:217 → 228` |

##### `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2698`)

|  Change |        Delta |             % |          Size |     Objects | Callee                                             | Location                               |
| ------: | -----------: | ------------: | ------------: | ----------: | -------------------------------------------------- | -------------------------------------- |
| removed | -498.089 MiB | 100.0% → 0.0% | 498 MiB → 0 B | 105,915 → 0 | `array_list.Aligned(u8,null).ensureUnusedCapacity` | `/opt/zig/lib/std/array_list.zig:1241` |
|     new | +361.935 MiB | 0.0% → 100.0% | 0 B → 362 MiB |  0 → 78,225 | `Io.Writer.Allocating.ensureUnusedCapacity`        | `/opt/zig/lib/std/Io/Writer.zig:2615`  |

##### `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3353`)

| Change |        Delta |             % |              Size |         Objects | Callee                                           | Location                                          |
| -----: | -----------: | ------------: | ----------------: | --------------: | ------------------------------------------------ | ------------------------------------------------- |
| -34.3% | -121.947 MiB | 80.9% → 76.0% | 356 MiB → 234 MiB | 92,535 → 69,255 | `Io.Writer.writeAll`                             | `/opt/zig/lib/std/Io/Writer.zig:530 → 549`        |
| -12.1% |   -10.15 MiB | 19.1% → 24.0% | 84 MiB → 73.9 MiB |   5,715 → 4,290 | `zig.Ast.Render.AutoIndentingStream.applyIndent` | `/opt/zig/lib/std/zig/Ast/Render.zig:3671 → 3516` |

##### `Io.Writer.write` (`/opt/zig/lib/std/Io/Writer.zig:532`)

| Change |        Delta |      % |              Size |         Objects | Callee                       | Location                                     |
| -----: | -----------: | -----: | ----------------: | --------------: | ---------------------------- | -------------------------------------------- |
| -31.7% | -120.675 MiB | 100.0% | 381 MiB → 260 MiB | 95,970 → 70,620 | `Io.Writer.Allocating.drain` | `/opt/zig/lib/std/Io/Writer.zig:2625 → 2698` |

##### `Io.Writer.writeAll` (`/opt/zig/lib/std/Io/Writer.zig:549`)

| Change |        Delta |      % |              Size |         Objects | Callee            | Location                                   |
| -----: | -----------: | -----: | ----------------: | --------------: | ----------------- | ------------------------------------------ |
| -31.7% | -120.675 MiB | 100.0% | 381 MiB → 260 MiB | 95,970 → 70,620 | `Io.Writer.write` | `/opt/zig/lib/std/Io/Writer.zig:518 → 532` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes allocated in their leaf frame.

Common call stack: `profile.main` (`./profile.zig:11`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:696`) ← `start.callMainWithArgs` (629) ← `main` (641) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)

| Change |        Delta |            % |           Size |   Objects | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -----: | -----------: | -----------: | -------------: | --------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    new | +511.587 MiB | 0.0% → 31.9% |  0 B → 512 MiB | 0 → 8,250 | `heap.c_allocator_impl.alloc` (`/opt/zig/lib/std/heap.zig:208`) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:141`) ← `mem.Allocator.allocBytesWithAlignment__anon_10001` (289) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9851` (278) ← `mem.Allocator.allocAdvancedWithRetAddr` (265) ← `mem.Allocator.alignedAlloc__anon_9848` (255) ← `multi_array_list.MultiArrayList(zig.Ast.Node).setCapacity` (`/opt/zig/lib/std/multi_array_list.zig:540`) ← `multi_array_list.MultiArrayList(zig.Ast.Node).ensureTotalCapacity` (514) ← `zig.Ast.parseTokens` (`/opt/zig/lib/std/zig/Ast.zig:168`) ← `zig.Ast.parse` (145)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|    new | +353.219 MiB | 0.0% → 22.1% |  0 B → 353 MiB | 0 → 7,875 | `heap.c_allocator_impl.alloc` (`/opt/zig/lib/std/heap.zig:208`) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:141`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.sendFile` (2725) ← `Io.Writer.sendFile` (919) ← `Io.File.Reader.streamMode` (`/opt/zig/lib/std/Io/File/Reader.zig:205`) ← `Io.File.Reader.stream` (200) ← `Io.Reader.stream` (`/opt/zig/lib/std/Io/Reader.zig:168`) ← `Io.Reader.appendRemainingAligned__anon_35672` (367) ← `Io.Reader.allocRemainingAlignedSentinel__anon_35655` (299) ← `Io.Dir.readFileAllocOptions__anon_2739` (`/opt/zig/lib/std/Io/Dir.zig:1346`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|    new | +221.331 MiB | 0.0% → 13.8% |  0 B → 221 MiB | 0 → 7,875 | `heap.c_allocator_impl.alloc` (`/opt/zig/lib/std/heap.zig:208`) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:141`) ← `mem.Allocator.allocBytesWithAlignment__anon_10001` (289) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9851` (278) ← `mem.Allocator.allocAdvancedWithRetAddr` (265) ← `mem.Allocator.alignedAlloc__anon_9848` (255) ← `multi_array_list.MultiArrayList(zig.Ast.TokenList__struct_2754).setCapacity` (`/opt/zig/lib/std/multi_array_list.zig:540`) ← `multi_array_list.MultiArrayList(zig.Ast.TokenList__struct_2754).ensureTotalCapacity` (514) ← `zig.Ast.parse` (`/opt/zig/lib/std/zig/Ast.zig:145`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|    new |  +89.963 MiB |  0.0% → 5.6% |   0 B → 90 MiB | 0 → 3,990 | `heap.c_allocator_impl.alloc` (`/opt/zig/lib/std/heap.zig:208`) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:141`) ← `mem.Allocator.allocBytesWithAlignment__anon_10001` (289) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9851` (278) ← `mem.Allocator.allocAdvancedWithRetAddr` (265) ← `mem.Allocator.alignedAlloc__anon_9848` (255) ← `multi_array_list.MultiArrayList(zig.Ast.TokenList__struct_2754).setCapacity` (`/opt/zig/lib/std/multi_array_list.zig:540`) ← `multi_array_list.MultiArrayList(zig.Ast.TokenList__struct_2754).ensureTotalCapacity` (514) ← `multi_array_list.MultiArrayList(zig.Ast.TokenList__struct_2754).ensureUnusedCapacity` (533) ← `multi_array_list.MultiArrayList(zig.Ast.TokenList__struct_2754).append` (273) ← `zig.Ast.parse` (`/opt/zig/lib/std/zig/Ast.zig:145`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|    new |   +8.476 MiB |  0.0% → 0.5% | 0 B → 8.48 MiB |    0 → 15 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.write` (532) ← `Io.Writer.writeAll` (549) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3353`) ← `zig.Ast.Render.renderToken` (2720) ← `zig.Ast.Render.renderIdentifier` (2812) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderCall` (2591) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpressionFixup` (948) ← `zig.Ast.Render.renderStructInit` (2051) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderParamList` (2600) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1253) ← `zig.Ast.Render.renderVarDecl` (1235) ← `zig.Ast.Render.finishRenderBlock` (2023) ← `zig.Ast.Render.renderBlock` (1998) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpressions` (305) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.finishRenderBlock` (2023) ← `zig.Ast.Render.renderBlock` (1998) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217)                                                                       |
|    new |   +8.334 MiB |  0.0% → 0.5% | 0 B → 8.33 MiB |    0 → 45 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.write` (532) ← `Io.Writer.writeAll` (549) ← `Io.Writer.alignBufferOptions` (1039) ← `Io.Writer.printValue__anon_6784` (1065) ← `Io.Writer.print__anon_4594` (612) ← `zig.Ast.Render.AutoIndentingStream.print__anon_32570` (`/opt/zig/lib/std/zig/Ast/Render.zig:3362`) ← `zig.Ast.Render.renderComments` (3011) ← `zig.Ast.Render.renderSpace` (2738) ← `zig.Ast.Render.renderToken` (2720) ← `zig.Ast.Render.renderSpace` (2738) ← `zig.Ast.Render.renderToken` (2720) ← `zig.Ast.Render.renderContainerDecl` (2344) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1253) ← `zig.Ast.Render.renderVarDecl` (1235) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|    new |   +6.362 MiB |  0.0% → 0.4% | 0 B → 6.36 MiB |   0 → 240 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.write` (532) ← `Io.Writer.writeAll` (549) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3353`) ← `zig.Ast.Render.renderToken` (2720) ← `zig.Ast.Render.renderIdentifier` (2812) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1253) ← `zig.Ast.Render.renderVarDecl` (1235) ← `zig.Ast.Render.finishRenderBlock` (2023) ← `zig.Ast.Render.renderBlock` (1998) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|    new |   +6.016 MiB |  0.0% → 0.4% | 0 B → 6.02 MiB |   0 → 390 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.write` (532) ← `Io.Writer.writeAll` (549) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3353`) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpressionFixup` (948) ← `zig.Ast.Render.renderStructInit` (2051) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.finishRenderBlock` (2023) ← `zig.Ast.Render.renderBlock` (1998) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1253) ← `zig.Ast.Render.renderVarDecl` (1235) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|    new |   +5.989 MiB |  0.0% → 0.4% | 0 B → 5.99 MiB |   0 → 135 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.write` (532) ← `Io.Writer.writeAll` (549) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3353`) ← `zig.Ast.Render.renderToken` (2720) ← `zig.Ast.Render.renderIdentifier` (2812) ← `zig.Ast.Render.renderParamList` (2600) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.finishRenderBlock` (2023) ← `zig.Ast.Render.renderBlock` (1998) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|    new |   +5.649 MiB |  0.0% → 0.4% | 0 B → 5.65 MiB |    0 → 15 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.write` (532) ← `Io.Writer.writeAll` (549) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3353`) ← `zig.Ast.Render.renderToken` (2720) ← `zig.Ast.Render.renderIdentifier` (2812) ← `zig.Ast.Render.renderWhile` (1393) ← `zig.Ast.Render.renderIf` (1374) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1253) ← `zig.Ast.Render.renderVarDecl` (1235) ← `zig.Ast.Render.finishRenderBlock` (2023) ← `zig.Ast.Render.renderBlock` (1998) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|    new |   +5.579 MiB |  0.0% → 0.3% | 0 B → 5.58 MiB |   0 → 180 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.write` (532) ← `Io.Writer.writeAll` (549) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3353`) ← `zig.Ast.Render.renderToken` (2720) ← `zig.Ast.Render.renderIdentifier` (2812) ← `zig.Ast.Render.renderContainerField` (1577) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderContainerDecl` (2344) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1253) ← `zig.Ast.Render.renderVarDecl` (1235) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|    new |   +5.268 MiB |  0.0% → 0.3% | 0 B → 5.27 MiB |   0 → 525 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.write` (532) ← `Io.Writer.writeAll` (549) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3353`) ← `zig.Ast.Render.renderToken` (2720) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.finishRenderBlock` (2023) ← `zig.Ast.Render.renderBlock` (1998) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|    new |   +4.795 MiB |  0.0% → 0.3% |  0 B → 4.8 MiB |    0 → 45 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.write` (532) ← `Io.Writer.writeAll` (549) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3353`) ← `zig.Ast.Render.renderToken` (2720) ← `zig.Ast.Render.renderIdentifier` (2812) ← `zig.Ast.Render.renderArrayInit` (2110) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderParamList` (2600) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpressionFixup` (948) ← `zig.Ast.Render.renderStructInit` (2051) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1253) ← `zig.Ast.Render.renderVarDecl` (1235) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderContainerDecl` (2344) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1253) ← `zig.Ast.Render.renderVarDecl` (1235) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217)                                                                                                                                                                                                                                                                        |
|    new |   +4.491 MiB |  0.0% → 0.3% | 0 B → 4.49 MiB |   0 → 420 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.write` (532) ← `Io.Writer.writeAll` (549) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3353`) ← `zig.Ast.Render.renderToken` (2720) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|    new |   +4.199 MiB |  0.0% → 0.3% |  0 B → 4.2 MiB |   0 → 675 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.write` (532) ← `Io.Writer.writeAll` (549) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3353`) ← `zig.Ast.Render.renderToken` (2720) ← `zig.Ast.Render.renderIdentifier` (2812) ← `zig.Ast.Render.renderFnProto` (1766) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|    new |   +4.159 MiB |  0.0% → 0.3% | 0 B → 4.16 MiB |    0 → 15 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.writeSplat` (181) ← `Io.Writer.splatByte` (812) ← `Io.Writer.splatByteAll` (770) ← `zig.Ast.Render.AutoIndentingStream.applyIndent` (`/opt/zig/lib/std/zig/Ast/Render.zig:3516`) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (3353) ← `zig.Ast.Render.renderToken` (2720) ← `zig.Ast.Render.renderStructInit` (2051) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderParamList` (2600) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpressionFixup` (948) ← `zig.Ast.Render.renderStructInit` (2051) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderParamList` (2600) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1253) ← `zig.Ast.Render.renderVarDecl` (1235) ← `zig.Ast.Render.finishRenderBlock` (2023) ← `zig.Ast.Render.renderBlock` (1998) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderContainerDecl` (2344) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1253) ← `zig.Ast.Render.renderVarDecl` (1235) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217) |
|    new |   +4.089 MiB |  0.0% → 0.3% | 0 B → 4.09 MiB |    0 → 45 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.writeSplat` (181) ← `Io.Writer.splatByte` (812) ← `Io.Writer.splatByteAll` (770) ← `zig.Ast.Render.AutoIndentingStream.applyIndent` (`/opt/zig/lib/std/zig/Ast/Render.zig:3516`) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (3353) ← `zig.Ast.Render.renderToken` (2720) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderSwitchCase` (1944) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpressions` (305) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.finishRenderBlock` (2023) ← `zig.Ast.Render.renderBlock` (1998) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderThenElse` (1455) ← `zig.Ast.Render.renderWhile` (1393) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.finishRenderBlock` (2023) ← `zig.Ast.Render.renderBlock` (1998) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217)                                                                                                                                                                                                                                                 |
|    new |   +3.857 MiB |  0.0% → 0.2% | 0 B → 3.86 MiB |    0 → 75 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.write` (532) ← `Io.Writer.writeAll` (549) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3353`) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderParamList` (2600) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.finishRenderBlock` (2023) ← `zig.Ast.Render.renderBlock` (1998) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|    new |   +3.808 MiB |  0.0% → 0.2% | 0 B → 3.81 MiB |   0 → 120 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.writeSplat` (181) ← `Io.Writer.splatByte` (812) ← `Io.Writer.splatByteAll` (770) ← `zig.Ast.Render.AutoIndentingStream.applyIndent` (`/opt/zig/lib/std/zig/Ast/Render.zig:3516`) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (3353) ← `zig.Ast.Render.renderToken` (2720) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderArrayInit` (2110) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderParamList` (2600) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpressionFixup` (948) ← `zig.Ast.Render.renderStructInit` (2051) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1253) ← `zig.Ast.Render.renderVarDecl` (1235) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderContainerDecl` (2344) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1253) ← `zig.Ast.Render.renderVarDecl` (1235) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217)                                                                                                                                                                        |
|    new |   +3.295 MiB |  0.0% → 0.2% |  0 B → 3.3 MiB |    0 → 15 | `heap.c_allocator_impl.remap` (`/opt/zig/lib/std/heap.zig:291`) ← `mem.Allocator.rawRemap` (`/opt/zig/lib/std/mem/Allocator.zig:153`) ← `Io.Writer.Allocating.ensureTotalCapacityPrecise` (`/opt/zig/lib/std/Io/Writer.zig:2627`) ← `Io.Writer.Allocating.ensureTotalCapacity` (2620) ← `Io.Writer.Allocating.ensureUnusedCapacity` (2615) ← `Io.Writer.Allocating.drain` (2698) ← `Io.Writer.writeByte` (743) ← `zig.Ast.Render.AutoIndentingStream.insertNewline` (`/opt/zig/lib/std/zig/Ast/Render.zig:3395`) ← `zig.Ast.Render.renderSpace` (2738) ← `zig.Ast.Render.renderToken` (2720) ← `zig.Ast.Render.renderContainerDecl` (2344) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1253) ← `zig.Ast.Render.renderVarDecl` (1235) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderContainerDecl` (2344) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1253) ← `zig.Ast.Render.renderVarDecl` (1235) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:228`) ← `zig.Ast.renderAlloc` (217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

### Improvements

Call stacks with the largest decrease in bytes allocated in their leaf frame.

|  Change |        Delta |            % |           Size |    Objects | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------: | -----------: | -----------: | -------------: | ---------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -205.644 MiB | 25.4% → 0.0% |  206 MiB → 0 B |  8,100 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.AlignedManaged(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:450`) ← `array_list.AlignedManaged(u8,null).initCapacity` (55) ← `fs.File.readToEndAllocOptions__anon_2451` (`/opt/zig/lib/std/fs/File.zig:814`) ← `fs.Dir.readFileAllocOptions__anon_2384` (`/opt/zig/lib/std/fs/Dir.zig:1997`) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| removed |  -45.421 MiB |  5.6% → 0.0% | 45.4 MiB → 0 B |  4,620 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.write` (518) ← `Io.Writer.writeAll` (530) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3496`) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderDocComments` (3208) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed |  -24.946 MiB |  3.1% → 0.0% | 24.9 MiB → 0 B | 10,635 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_8052` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_26398` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alloc__anon_24457` (180) ← `zig.Ast.Render.renderArrayInit` (`/opt/zig/lib/std/zig/Ast/Render.zig:2067`) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |  -24.394 MiB |  3.0% → 0.0% | 24.4 MiB → 0 B |    330 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.write` (518) ← `Io.Writer.writeAll` (530) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3496`) ← `zig.Ast.Render.renderArrayInit` (2067) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.finishRenderBlock` (1967) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |  -18.981 MiB |  2.3% → 0.0% |   19 MiB → 0 B |    855 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.write` (518) ← `Io.Writer.writeAll` (530) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3496`) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderDocComments` (3208) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderContainerDecl` (2295) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |  -17.176 MiB |  2.1% → 0.0% | 17.2 MiB → 0 B |    525 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.write` (518) ← `Io.Writer.writeAll` (530) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3496`) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderExpressionFixup` (924) ← `zig.Ast.Render.renderStructInit` (1995) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderArrayInit` (2067) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.finishRenderBlock` (1967) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                                                            |
| removed |  -10.476 MiB |  1.3% → 0.0% | 10.5 MiB → 0 B |    630 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.write` (518) ← `Io.Writer.writeAll` (530) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3496`) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderIdentifier` (2926) ← `zig.Ast.Render.renderContainerField` (1473) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderContainerDecl` (2295) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |   -8.113 MiB |  1.0% → 0.0% | 8.11 MiB → 0 B |     15 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.writeSplat` (179) ← `Io.Writer.splatByte` (793) ← `Io.Writer.splatByteAll` (751) ← `zig.Ast.Render.AutoIndentingStream.applyIndent` (`/opt/zig/lib/std/zig/Ast/Render.zig:3671`) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (3496) ← `zig.Ast.Render.renderArrayInit` (2067) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderParamList` (2728) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpressions` (305) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.finishRenderBlock` (1967) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpressions` (305) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.finishRenderBlock` (1967) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderThenElse` (1340) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.finishRenderBlock` (1967) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderThenElse` (1340) ← `zig.Ast.Render.renderWhile` (1278) ← `zig.Ast.Render.renderIf` (1259) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.finishRenderBlock` (1967) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderThenElse` (1340) ← `zig.Ast.Render.renderExpression` (314)                                                  |
| removed |   -7.606 MiB |  0.9% → 0.0% | 7.61 MiB → 0 B |    795 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.write` (518) ← `Io.Writer.writeAll` (530) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3496`) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderIdentifier` (2926) ← `zig.Ast.Render.renderFnProto` (1660) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed |    -6.42 MiB |  0.8% → 0.0% | 6.42 MiB → 0 B |    270 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.write` (518) ← `Io.Writer.writeAll` (530) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3496`) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.finishRenderBlock` (1967) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| removed |   -6.262 MiB |  0.8% → 0.0% | 6.26 MiB → 0 B |  1,890 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14962` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_12056` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_7235` (238) ← `array_list.Aligned(u32,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u32,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u32,null).ensureUnusedCapacity` (1241) ← `array_list.Aligned(u32,null).appendSlice` (974) ← `zig.Parse.listToSpan` (`/opt/zig/lib/std/zig/Parse.zig:55`) ← `zig.Parse.parseBlock` (2079) ← `zig.Parse.expectTopLevelDecl` (593) ← `zig.Parse.expectTopLevelDeclRecoverable` (658) ← `zig.Parse.parseContainerMembers` (235) ← `zig.Parse.parseRoot` (192) ← `zig.Ast.parse` (`/opt/zig/lib/std/zig/Ast.zig:145`) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |   -5.941 MiB |  0.7% → 0.0% | 5.94 MiB → 0 B |    210 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.write` (518) ← `Io.Writer.writeAll` (530) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3496`) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderDocComments` (3208) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderContainerDecl` (2295) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderContainerDecl` (2295) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                               |
| removed |   -5.626 MiB |  0.7% → 0.0% | 5.63 MiB → 0 B |     60 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.write` (518) ← `Io.Writer.writeAll` (530) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3496`) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderContainerDecl` (2295) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderContainerDecl` (2295) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                 |
| removed |   -5.407 MiB |  0.7% → 0.0% | 5.41 MiB → 0 B |     15 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.write` (518) ← `Io.Writer.writeAll` (530) ← `Io.Writer.alignBufferOptions` (1006) ← `Io.Writer.printValue__anon_7753` (1032) ← `Io.Writer.print__anon_4254` (593) ← `zig.Ast.Render.AutoIndentingStream.print__anon_18468` (`/opt/zig/lib/std/zig/Ast/Render.zig:3505`) ← `zig.Ast.Render.renderComments` (3112) ← `zig.Ast.Render.renderSpace` (2862) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderSpace` (2862) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderIdentifier` (2926) ← `zig.Ast.Render.renderContainerField` (1473) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderContainerDecl` (2295) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpressions` (305) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`) |
| removed |   -5.407 MiB |  0.7% → 0.0% | 5.41 MiB → 0 B |     15 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.write` (518) ← `Io.Writer.writeAll` (530) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3496`) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderSpace` (2862) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderIdentifier` (2926) ← `zig.Ast.Render.renderSwitchCase` (1881) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpressions` (305) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.finishRenderBlock` (1967) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                                          |
| removed |   -4.954 MiB |  0.6% → 0.0% | 4.95 MiB → 0 B |    525 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.writeSplat` (179) ← `Io.Writer.splatByte` (793) ← `Io.Writer.splatByteAll` (751) ← `zig.Ast.Render.AutoIndentingStream.applyIndent` (`/opt/zig/lib/std/zig/Ast/Render.zig:3671`) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (3496) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderIdentifier` (2926) ← `zig.Ast.Render.renderContainerField` (1473) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderContainerDecl` (2295) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                           |
| removed |   -4.655 MiB |  0.6% → 0.0% | 4.66 MiB → 0 B |    135 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.write` (518) ← `Io.Writer.writeAll` (530) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3496`) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderContainerDecl` (2295) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |   -4.455 MiB |  0.6% → 0.0% | 4.46 MiB → 0 B |    240 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.write` (518) ← `Io.Writer.writeAll` (530) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3496`) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderIdentifier` (2926) ← `zig.Ast.Render.renderStructInit` (1995) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.finishRenderBlock` (1967) ← `zig.Ast.Render.renderExpression` (314) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                                                                    |
| removed |   -4.288 MiB |  0.5% → 0.0% | 4.29 MiB → 0 B |  6,585 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14770` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_9289` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_6559` (238) ← `array_list.Aligned(u8,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u8,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u8,null).ensureUnusedCapacity` (1241) ← `Io.Writer.Allocating.drain` (`/opt/zig/lib/std/Io/Writer.zig:2625`) ← `Io.Writer.write` (518) ← `Io.Writer.writeAll` (530) ← `zig.Ast.Render.AutoIndentingStream.writeAll` (`/opt/zig/lib/std/zig/Ast/Render.zig:3496`) ← `zig.Ast.Render.renderToken` (2844) ← `zig.Ast.Render.renderVarDeclWithoutFixups` (1140) ← `zig.Ast.Render.renderVarDecl` (1122) ← `zig.Ast.Render.renderMember` (141) ← `zig.Ast.Render.renderMembers` (122) ← `zig.Ast.Render.renderTree` (86) ← `zig.Ast.render` (`/opt/zig/lib/std/zig/Ast.zig:217`) ← `zig.Ast.renderAlloc` (206) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed |   -4.174 MiB |  0.5% → 0.0% | 4.17 MiB → 0 B |    975 → 0 | `heap.CAllocator.alignedAlloc` (`/opt/zig/lib/std/heap.zig:157`) ← `heap.CAllocator.alloc` (202) ← `mem.Allocator.rawAlloc` (`/opt/zig/lib/std/mem/Allocator.zig:128`) ← `mem.Allocator.allocBytesWithAlignment__anon_14962` (272) ← `mem.Allocator.allocWithSizeAndAlignment__anon_12056` (261) ← `mem.Allocator.allocAdvancedWithRetAddr` (248) ← `mem.Allocator.alignedAlloc__anon_7235` (238) ← `array_list.Aligned(u32,null).ensureTotalCapacityPrecise` (`/opt/zig/lib/std/array_list.zig:1213`) ← `array_list.Aligned(u32,null).ensureTotalCapacity` (1205) ← `array_list.Aligned(u32,null).ensureUnusedCapacity` (1241) ← `array_list.Aligned(u32,null).appendSlice` (974) ← `zig.Parse.listToSpan` (`/opt/zig/lib/std/zig/Parse.zig:55`) ← `zig.Parse.parseBlock` (2079) ← `zig.Parse.expectTestDecl` (561) ← `zig.Parse.expectTestDeclRecoverable` (578) ← `zig.Parse.parseContainerMembers` (235) ← `zig.Parse.parseRoot` (192) ← `zig.Ast.parse` (`/opt/zig/lib/std/zig/Ast.zig:145`) ← `profile.main` (`./profile.zig:12`) ← `start.callMain` (`/opt/zig/lib/std/start.zig:613`) ← `start.callMainWithArgs` (580) ← `main` (590) ← `0x27743` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `__libc_start_main` ← `_start` (`/opt/zig/lib/libc/glibc/sysdeps/aarch64/start.S`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |

# Retained heap profile diff

Retained 0 B over 0 objects.

Paths starting with `./` or `../` are relative to `/out/`.

No bytes retained in any object.
