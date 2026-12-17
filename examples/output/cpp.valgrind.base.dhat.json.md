# Allocated heap profile

Allocated 120 MiB over 1,998,002 blocks (62.9 B per block).

| Category         |     % |    Size |    Blocks |
| ---------------- | ----: | ------: | --------: |
| Standard library | 99.9% | 120 MiB | 1,998,001 |
| Native           |  0.1% |  71 KiB |         1 |

Paths starting with `./` or `../` are relative to `/src/fmt/include/fmt/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 120 MiB (99.9%) main at /out/profile.cpp
│   ├── 111 MiB (92.9%) format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > > at ./format.h
│   │   └── 111 MiB (92.9%) fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>) at ./format-inl.h
│   │       └── 111 MiB (92.9%) std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&) at ./format.h
│   │           └── 111 MiB (92.9%) basic_string at /usr/include/c++/12/bits/basic_string.h
│   │               └── 111 MiB (92.9%, self 99.9% globally) _M_construct<char const*> at /usr/include/c++/12/bits/basic_string.tcc
│   └── 8.44 MiB (7.0%) format<char const* const&, int&> at ./format.h
│       └── 8.44 MiB (7.0%) fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>) at ./format-inl.h
│           └── 8.44 MiB (7.0%) std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&) at ./format.h
│               └── 8.44 MiB (7.0%) basic_string at /usr/include/c++/12/bits/basic_string.h
│                   └── 8.44 MiB (7.0%) _M_construct<char const*> at /usr/include/c++/12/bits/basic_string.tcc
└── 71 KiB (0.1%) (below main) at sysdeps/aarch64/dl-start.S
    └── 71 KiB (0.1%) _dl_init at elf/elf/dl-init.c
        └── 71 KiB (0.1%) call_init
            └── … 71 KiB (0.1%) (anonymous) at /usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30
```

## Hottest functions

### Self size

Functions with the most bytes allocated within the function body, excluding callees.

|     % |    Size |    Blocks | Function                    | Location                                         |
| ----: | ------: | --------: | --------------------------- | ------------------------------------------------ |
| 99.9% | 120 MiB | 1,998,000 | `_M_construct<char const*>` | `/usr/include/c++/12/bits/basic_string.tcc`      |
|  0.1% |  71 KiB |         1 | `(anonymous)`               | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| <0.1% |   8 KiB |         1 | `allocate`                  | `/usr/include/c++/12/bits/new_allocator.h`       |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Standard library

|     % |    Size |    Blocks | Function                    | Location                                    |
| ----: | ------: | --------: | --------------------------- | ------------------------------------------- |
| 99.9% | 120 MiB | 1,998,000 | `_M_construct<char const*>` | `/usr/include/c++/12/bits/basic_string.tcc` |
| <0.1% |   8 KiB |         1 | `allocate`                  | `/usr/include/c++/12/bits/new_allocator.h`  |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`)

|      % |    Size |    Blocks | Caller         | Location                                  |
| -----: | ------: | --------: | -------------- | ----------------------------------------- |
| 100.0% | 120 MiB | 1,998,000 | `basic_string` | `/usr/include/c++/12/bits/basic_string.h` |

##### `(anonymous)` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|      % |   Size | Blocks | Caller      | Location            |
| -----: | -----: | -----: | ----------- | ------------------- |
| 100.0% | 71 KiB |      1 | `call_init` | `elf/elf/dl-init.c` |

##### `allocate` (`/usr/include/c++/12/bits/new_allocator.h`)

|      % |  Size | Blocks | Caller     | Location                                  |
| -----: | ----: | -----: | ---------- | ----------------------------------------- |
| 100.0% | 8 KiB |      1 | `allocate` | `/usr/include/c++/12/bits/alloc_traits.h` |

### Total size

Functions with the most bytes allocated within the function and its callees. Every value includes callees.

|     % |     Size |    Blocks | Function                                                                                                                                                                                            | Location                                         |
| ----: | -------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| 99.9% |  120 MiB | 1,998,001 | `main`                                                                                                                                                                                              | `/out/profile.cpp`                               |
| 99.9% |  120 MiB | 1,998,000 | `_M_construct<char const*>`                                                                                                                                                                         | `/usr/include/c++/12/bits/basic_string.tcc`      |
| 99.9% |  120 MiB | 1,998,000 | `basic_string`                                                                                                                                                                                      | `/usr/include/c++/12/bits/basic_string.h`        |
| 99.9% |  120 MiB | 1,998,000 | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` | `./format.h`                                     |
| 99.9% |  120 MiB | 1,998,000 | `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)`                                                                                   | `./format-inl.h`                                 |
| 92.9% |  111 MiB | 1,500,000 | `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >`                                             | `./format.h`                                     |
|  7.0% | 8.44 MiB |   498,000 | `format<char const* const&, int&>`                                                                                                                                                                  | `./format.h`                                     |
|  0.1% |   71 KiB |         1 | `(anonymous)`                                                                                                                                                                                       | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
|  0.1% |   71 KiB |         1 | `call_init`                                                                                                                                                                                         | `elf/elf/dl-init.c`                              |
|  0.1% |   71 KiB |         1 | `_dl_init`                                                                                                                                                                                          | `elf/elf/dl-init.c`                              |
|  0.1% |   71 KiB |         1 | `(below main)`                                                                                                                                                                                      | `sysdeps/aarch64/dl-start.S`                     |
| <0.1% |    8 KiB |         1 | `allocate`                                                                                                                                                                                          | `/usr/include/c++/12/bits/new_allocator.h`       |
| <0.1% |    8 KiB |         1 | `allocate`                                                                                                                                                                                          | `/usr/include/c++/12/bits/alloc_traits.h`        |
| <0.1% |    8 KiB |         1 | `_M_allocate`                                                                                                                                                                                       | `/usr/include/c++/12/bits/stl_vector.h`          |
| <0.1% |    8 KiB |         1 | `reserve`                                                                                                                                                                                           | `/usr/include/c++/12/bits/vector.tcc`            |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Standard library

|     % |    Size |    Blocks | Function                    | Location                                    |
| ----: | ------: | --------: | --------------------------- | ------------------------------------------- |
| 99.9% | 120 MiB | 1,998,000 | `_M_construct<char const*>` | `/usr/include/c++/12/bits/basic_string.tcc` |
| 99.9% | 120 MiB | 1,998,000 | `basic_string`              | `/usr/include/c++/12/bits/basic_string.h`   |
| <0.1% |   8 KiB |         1 | `allocate`                  | `/usr/include/c++/12/bits/new_allocator.h`  |
| <0.1% |   8 KiB |         1 | `allocate`                  | `/usr/include/c++/12/bits/alloc_traits.h`   |
| <0.1% |   8 KiB |         1 | `_M_allocate`               | `/usr/include/c++/12/bits/stl_vector.h`     |
| <0.1% |   8 KiB |         1 | `reserve`                   | `/usr/include/c++/12/bits/vector.tcc`       |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`)

|      % |    Size |    Blocks | Caller         | Location                                  |
| -----: | ------: | --------: | -------------- | ----------------------------------------- |
| 100.0% | 120 MiB | 1,998,000 | `basic_string` | `/usr/include/c++/12/bits/basic_string.h` |

##### `basic_string` (`/usr/include/c++/12/bits/basic_string.h`)

|      % |    Size |    Blocks | Caller                                                                                                                                                                                              | Location     |
| -----: | ------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| 100.0% | 120 MiB | 1,998,000 | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`)

|      % |    Size |    Blocks | Caller                                                                                                            | Location         |
| -----: | ------: | --------: | ----------------------------------------------------------------------------------------------------------------- | ---------------- |
| 100.0% | 120 MiB | 1,998,000 | `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` | `./format-inl.h` |

##### `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`)

|     % |     Size |    Blocks | Caller                                                                                                                                                  | Location     |
| ----: | -------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| 93.0% |  111 MiB | 1,500,000 | `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` | `./format.h` |
|  7.0% | 8.44 MiB |   498,000 | `format<char const* const&, int&>`                                                                                                                      | `./format.h` |

##### `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` (`./format.h`)

|      % |    Size |    Blocks | Caller | Location           |
| -----: | ------: | --------: | ------ | ------------------ |
| 100.0% | 111 MiB | 1,500,000 | `main` | `/out/profile.cpp` |

##### `format<char const* const&, int&>` (`./format.h`)

|      % |     Size |  Blocks | Caller | Location           |
| -----: | -------: | ------: | ------ | ------------------ |
| 100.0% | 8.44 MiB | 498,000 | `main` | `/out/profile.cpp` |

##### `(anonymous)` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|      % |   Size | Blocks | Caller      | Location            |
| -----: | -----: | -----: | ----------- | ------------------- |
| 100.0% | 71 KiB |      1 | `call_init` | `elf/elf/dl-init.c` |

##### `call_init` (`elf/elf/dl-init.c`)

|      % |   Size | Blocks | Caller      | Location            |
| -----: | -----: | -----: | ----------- | ------------------- |
| 100.0% | 71 KiB |      1 | `call_init` | `elf/elf/dl-init.c` |
| 100.0% | 71 KiB |      1 | `_dl_init`  | `elf/elf/dl-init.c` |

##### `_dl_init` (`elf/elf/dl-init.c`)

|      % |   Size | Blocks | Caller         | Location                     |
| -----: | -----: | -----: | -------------- | ---------------------------- |
| 100.0% | 71 KiB |      1 | `(below main)` | `sysdeps/aarch64/dl-start.S` |

##### `allocate` (`/usr/include/c++/12/bits/new_allocator.h`)

|      % |  Size | Blocks | Caller     | Location                                  |
| -----: | ----: | -----: | ---------- | ----------------------------------------- |
| 100.0% | 8 KiB |      1 | `allocate` | `/usr/include/c++/12/bits/alloc_traits.h` |

##### `allocate` (`/usr/include/c++/12/bits/alloc_traits.h`)

|      % |  Size | Blocks | Caller        | Location                                |
| -----: | ----: | -----: | ------------- | --------------------------------------- |
| 100.0% | 8 KiB |      1 | `_M_allocate` | `/usr/include/c++/12/bits/stl_vector.h` |

##### `_M_allocate` (`/usr/include/c++/12/bits/stl_vector.h`)

|      % |  Size | Blocks | Caller    | Location                              |
| -----: | ----: | -----: | --------- | ------------------------------------- |
| 100.0% | 8 KiB |      1 | `reserve` | `/usr/include/c++/12/bits/vector.tcc` |

##### `reserve` (`/usr/include/c++/12/bits/vector.tcc`)

|      % |  Size | Blocks | Caller | Location           |
| -----: | ----: | -----: | ------ | ------------------ |
| 100.0% | 8 KiB |      1 | `main` | `/out/profile.cpp` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `main` (`/out/profile.cpp`)

|     % |     Size |    Blocks | Callee                                                                                                                                                  | Location                              |
| ----: | -------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| 93.0% |  111 MiB | 1,500,000 | `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` | `./format.h`                          |
|  7.0% | 8.44 MiB |   498,000 | `format<char const* const&, int&>`                                                                                                                      | `./format.h`                          |
| <0.1% |    8 KiB |         1 | `reserve`                                                                                                                                               | `/usr/include/c++/12/bits/vector.tcc` |

##### `basic_string` (`/usr/include/c++/12/bits/basic_string.h`)

|      % |    Size |    Blocks | Callee                      | Location                                    |
| -----: | ------: | --------: | --------------------------- | ------------------------------------------- |
| 100.0% | 120 MiB | 1,998,000 | `_M_construct<char const*>` | `/usr/include/c++/12/bits/basic_string.tcc` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`)

|      % |    Size |    Blocks | Callee         | Location                                  |
| -----: | ------: | --------: | -------------- | ----------------------------------------- |
| 100.0% | 120 MiB | 1,998,000 | `basic_string` | `/usr/include/c++/12/bits/basic_string.h` |

##### `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`)

|      % |    Size |    Blocks | Callee                                                                                                                                                                                              | Location     |
| -----: | ------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| 100.0% | 120 MiB | 1,998,000 | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` | `./format.h` |

##### `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` (`./format.h`)

|      % |    Size |    Blocks | Callee                                                                                                            | Location         |
| -----: | ------: | --------: | ----------------------------------------------------------------------------------------------------------------- | ---------------- |
| 100.0% | 111 MiB | 1,500,000 | `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` | `./format-inl.h` |

##### `format<char const* const&, int&>` (`./format.h`)

|      % |     Size |  Blocks | Callee                                                                                                            | Location         |
| -----: | -------: | ------: | ----------------------------------------------------------------------------------------------------------------- | ---------------- |
| 100.0% | 8.44 MiB | 498,000 | `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` | `./format-inl.h` |

##### `call_init` (`elf/elf/dl-init.c`)

|      % |   Size | Blocks | Callee        | Location                                         |
| -----: | -----: | -----: | ------------- | ------------------------------------------------ |
| 100.0% | 71 KiB |      1 | `(anonymous)` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| 100.0% | 71 KiB |      1 | `call_init`   | `elf/elf/dl-init.c`                              |

##### `_dl_init` (`elf/elf/dl-init.c`)

|      % |   Size | Blocks | Callee      | Location            |
| -----: | -----: | -----: | ----------- | ------------------- |
| 100.0% | 71 KiB |      1 | `call_init` | `elf/elf/dl-init.c` |

##### `(below main)` (`sysdeps/aarch64/dl-start.S`)

|      % |   Size | Blocks | Callee     | Location            |
| -----: | -----: | -----: | ---------- | ------------------- |
| 100.0% | 71 KiB |      1 | `_dl_init` | `elf/elf/dl-init.c` |

##### `allocate` (`/usr/include/c++/12/bits/alloc_traits.h`)

|      % |  Size | Blocks | Callee     | Location                                   |
| -----: | ----: | -----: | ---------- | ------------------------------------------ |
| 100.0% | 8 KiB |      1 | `allocate` | `/usr/include/c++/12/bits/new_allocator.h` |

##### `_M_allocate` (`/usr/include/c++/12/bits/stl_vector.h`)

|      % |  Size | Blocks | Callee     | Location                                  |
| -----: | ----: | -----: | ---------- | ----------------------------------------- |
| 100.0% | 8 KiB |      1 | `allocate` | `/usr/include/c++/12/bits/alloc_traits.h` |

##### `reserve` (`/usr/include/c++/12/bits/vector.tcc`)

|      % |  Size | Blocks | Callee        | Location                                |
| -----: | ----: | -----: | ------------- | --------------------------------------- |
| 100.0% | 8 KiB |      1 | `_M_allocate` | `/usr/include/c++/12/bits/stl_vector.h` |

## Hottest call stacks

Call stacks with the most bytes allocated in their leaf frame.

|     % |     Size |    Blocks | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ----: | -------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 92.9% |  111 MiB | 1,500,000 | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`) ← `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` (`./format.h`) ← `main` (`/out/profile.cpp`) |
|  7.0% | 8.44 MiB |   498,000 | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`) ← `format<char const* const&, int&>` (`./format.h`) ← `main` (`/out/profile.cpp`)                                                                                                                      |
|  0.1% |   71 KiB |         1 | `(anonymous)` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`) ← `call_init` (`elf/elf/dl-init.c`) ← `call_init` ← `_dl_init` ← `(below main)` (`sysdeps/aarch64/dl-start.S`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| <0.1% |    8 KiB |         1 | `allocate` (`/usr/include/c++/12/bits/new_allocator.h`) ← `allocate` (`/usr/include/c++/12/bits/alloc_traits.h`) ← `_M_allocate` (`/usr/include/c++/12/bits/stl_vector.h`) ← `reserve` (`/usr/include/c++/12/bits/vector.tcc`) ← `main` (`/out/profile.cpp`)                                                                                                                                                                                                                                                                                                                                                                                                                                              |

# Peak memory profile

Held 97 KiB over 254 blocks (391 B per block).

| Category         |     % |   Size | Blocks |
| ---------------- | ----: | -----: | -----: |
| Native           | 73.2% | 71 KiB |      1 |
| Standard library | 26.8% | 26 KiB |    253 |

Paths starting with `./` or `../` are relative to `/src/fmt/include/fmt/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 71 KiB (73.2%) (below main) at sysdeps/aarch64/dl-start.S
│   └── 71 KiB (73.2%) _dl_init at elf/elf/dl-init.c
│       └── 71 KiB (73.2%) call_init
│           └── … 71 KiB (73.2%) (anonymous) at /usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30
└── 26 KiB (26.8%) main at /out/profile.cpp
    ├── 18 KiB (18.5%) format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > > at ./format.h
    │   └── 18 KiB (18.5%) fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>) at ./format-inl.h
    │       └── 18 KiB (18.5%) std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&) at ./format.h
    │           └── 18 KiB (18.5%) basic_string at /usr/include/c++/12/bits/basic_string.h
    │               └── 18 KiB (18.5%) _M_construct<char const*> at /usr/include/c++/12/bits/basic_string.tcc
    └── 8 KiB (8.2%) reserve at /usr/include/c++/12/bits/vector.tcc
        └── 8 KiB (8.2%) _M_allocate at /usr/include/c++/12/bits/stl_vector.h
            └── 8 KiB (8.2%) allocate at /usr/include/c++/12/bits/alloc_traits.h
                └── 8 KiB (8.2%) allocate at /usr/include/c++/12/bits/new_allocator.h
```

## Hottest functions

### Self size

Functions with the most bytes held at peak memory within the function body, excluding callees.

|     % |   Size | Blocks | Function                    | Location                                         |
| ----: | -----: | -----: | --------------------------- | ------------------------------------------------ |
| 73.2% | 71 KiB |      1 | `(anonymous)`               | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| 18.5% | 18 KiB |    252 | `_M_construct<char const*>` | `/usr/include/c++/12/bits/basic_string.tcc`      |
|  8.2% |  8 KiB |      1 | `allocate`                  | `/usr/include/c++/12/bits/new_allocator.h`       |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|     % |   Size | Blocks | Function      | Location                                         |
| ----: | -----: | -----: | ------------- | ------------------------------------------------ |
| 73.2% | 71 KiB |      1 | `(anonymous)` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |

##### Standard library

|     % |   Size | Blocks | Function                    | Location                                    |
| ----: | -----: | -----: | --------------------------- | ------------------------------------------- |
| 18.5% | 18 KiB |    252 | `_M_construct<char const*>` | `/usr/include/c++/12/bits/basic_string.tcc` |
|  8.2% |  8 KiB |      1 | `allocate`                  | `/usr/include/c++/12/bits/new_allocator.h`  |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `(anonymous)` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|      % |   Size | Blocks | Caller      | Location            |
| -----: | -----: | -----: | ----------- | ------------------- |
| 100.0% | 71 KiB |      1 | `call_init` | `elf/elf/dl-init.c` |

##### `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`)

|      % |   Size | Blocks | Caller         | Location                                  |
| -----: | -----: | -----: | -------------- | ----------------------------------------- |
| 100.0% | 18 KiB |    252 | `basic_string` | `/usr/include/c++/12/bits/basic_string.h` |

##### `allocate` (`/usr/include/c++/12/bits/new_allocator.h`)

|      % |  Size | Blocks | Caller     | Location                                  |
| -----: | ----: | -----: | ---------- | ----------------------------------------- |
| 100.0% | 8 KiB |      1 | `allocate` | `/usr/include/c++/12/bits/alloc_traits.h` |

### Total size

Functions with the most bytes held at peak memory within the function and its callees. Every value includes callees.

|     % |   Size | Blocks | Function                                                                                                                                                                                            | Location                                         |
| ----: | -----: | -----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| 73.2% | 71 KiB |      1 | `(anonymous)`                                                                                                                                                                                       | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| 73.2% | 71 KiB |      1 | `call_init`                                                                                                                                                                                         | `elf/elf/dl-init.c`                              |
| 73.2% | 71 KiB |      1 | `_dl_init`                                                                                                                                                                                          | `elf/elf/dl-init.c`                              |
| 73.2% | 71 KiB |      1 | `(below main)`                                                                                                                                                                                      | `sysdeps/aarch64/dl-start.S`                     |
| 26.8% | 26 KiB |    253 | `main`                                                                                                                                                                                              | `/out/profile.cpp`                               |
| 18.5% | 18 KiB |    252 | `_M_construct<char const*>`                                                                                                                                                                         | `/usr/include/c++/12/bits/basic_string.tcc`      |
| 18.5% | 18 KiB |    252 | `basic_string`                                                                                                                                                                                      | `/usr/include/c++/12/bits/basic_string.h`        |
| 18.5% | 18 KiB |    252 | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` | `./format.h`                                     |
| 18.5% | 18 KiB |    252 | `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)`                                                                                   | `./format-inl.h`                                 |
| 18.5% | 18 KiB |    251 | `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >`                                             | `./format.h`                                     |
|  8.2% |  8 KiB |      1 | `allocate`                                                                                                                                                                                          | `/usr/include/c++/12/bits/new_allocator.h`       |
|  8.2% |  8 KiB |      1 | `allocate`                                                                                                                                                                                          | `/usr/include/c++/12/bits/alloc_traits.h`        |
|  8.2% |  8 KiB |      1 | `_M_allocate`                                                                                                                                                                                       | `/usr/include/c++/12/bits/stl_vector.h`          |
|  8.2% |  8 KiB |      1 | `reserve`                                                                                                                                                                                           | `/usr/include/c++/12/bits/vector.tcc`            |
| <0.1% |   19 B |      1 | `format<char const* const&, int&>`                                                                                                                                                                  | `./format.h`                                     |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|     % |   Size | Blocks | Function       | Location                                         |
| ----: | -----: | -----: | -------------- | ------------------------------------------------ |
| 73.2% | 71 KiB |      1 | `(anonymous)`  | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| 73.2% | 71 KiB |      1 | `call_init`    | `elf/elf/dl-init.c`                              |
| 73.2% | 71 KiB |      1 | `_dl_init`     | `elf/elf/dl-init.c`                              |
| 73.2% | 71 KiB |      1 | `(below main)` | `sysdeps/aarch64/dl-start.S`                     |

##### Standard library

|     % |   Size | Blocks | Function                    | Location                                    |
| ----: | -----: | -----: | --------------------------- | ------------------------------------------- |
| 18.5% | 18 KiB |    252 | `_M_construct<char const*>` | `/usr/include/c++/12/bits/basic_string.tcc` |
| 18.5% | 18 KiB |    252 | `basic_string`              | `/usr/include/c++/12/bits/basic_string.h`   |
|  8.2% |  8 KiB |      1 | `allocate`                  | `/usr/include/c++/12/bits/new_allocator.h`  |
|  8.2% |  8 KiB |      1 | `allocate`                  | `/usr/include/c++/12/bits/alloc_traits.h`   |
|  8.2% |  8 KiB |      1 | `_M_allocate`               | `/usr/include/c++/12/bits/stl_vector.h`     |
|  8.2% |  8 KiB |      1 | `reserve`                   | `/usr/include/c++/12/bits/vector.tcc`       |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `(anonymous)` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|      % |   Size | Blocks | Caller      | Location            |
| -----: | -----: | -----: | ----------- | ------------------- |
| 100.0% | 71 KiB |      1 | `call_init` | `elf/elf/dl-init.c` |

##### `call_init` (`elf/elf/dl-init.c`)

|      % |   Size | Blocks | Caller      | Location            |
| -----: | -----: | -----: | ----------- | ------------------- |
| 100.0% | 71 KiB |      1 | `call_init` | `elf/elf/dl-init.c` |
| 100.0% | 71 KiB |      1 | `_dl_init`  | `elf/elf/dl-init.c` |

##### `_dl_init` (`elf/elf/dl-init.c`)

|      % |   Size | Blocks | Caller         | Location                     |
| -----: | -----: | -----: | -------------- | ---------------------------- |
| 100.0% | 71 KiB |      1 | `(below main)` | `sysdeps/aarch64/dl-start.S` |

##### `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`)

|      % |   Size | Blocks | Caller         | Location                                  |
| -----: | -----: | -----: | -------------- | ----------------------------------------- |
| 100.0% | 18 KiB |    252 | `basic_string` | `/usr/include/c++/12/bits/basic_string.h` |

##### `basic_string` (`/usr/include/c++/12/bits/basic_string.h`)

|      % |   Size | Blocks | Caller                                                                                                                                                                                              | Location     |
| -----: | -----: | -----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| 100.0% | 18 KiB |    252 | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`)

|      % |   Size | Blocks | Caller                                                                                                            | Location         |
| -----: | -----: | -----: | ----------------------------------------------------------------------------------------------------------------- | ---------------- |
| 100.0% | 18 KiB |    252 | `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` | `./format-inl.h` |

##### `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`)

|     % |   Size | Blocks | Caller                                                                                                                                                  | Location     |
| ----: | -----: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| 99.9% | 18 KiB |    251 | `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` | `./format.h` |
|  0.1% |   19 B |      1 | `format<char const* const&, int&>`                                                                                                                      | `./format.h` |

##### `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` (`./format.h`)

|      % |   Size | Blocks | Caller | Location           |
| -----: | -----: | -----: | ------ | ------------------ |
| 100.0% | 18 KiB |    251 | `main` | `/out/profile.cpp` |

##### `allocate` (`/usr/include/c++/12/bits/new_allocator.h`)

|      % |  Size | Blocks | Caller     | Location                                  |
| -----: | ----: | -----: | ---------- | ----------------------------------------- |
| 100.0% | 8 KiB |      1 | `allocate` | `/usr/include/c++/12/bits/alloc_traits.h` |

##### `allocate` (`/usr/include/c++/12/bits/alloc_traits.h`)

|      % |  Size | Blocks | Caller        | Location                                |
| -----: | ----: | -----: | ------------- | --------------------------------------- |
| 100.0% | 8 KiB |      1 | `_M_allocate` | `/usr/include/c++/12/bits/stl_vector.h` |

##### `_M_allocate` (`/usr/include/c++/12/bits/stl_vector.h`)

|      % |  Size | Blocks | Caller    | Location                              |
| -----: | ----: | -----: | --------- | ------------------------------------- |
| 100.0% | 8 KiB |      1 | `reserve` | `/usr/include/c++/12/bits/vector.tcc` |

##### `reserve` (`/usr/include/c++/12/bits/vector.tcc`)

|      % |  Size | Blocks | Caller | Location           |
| -----: | ----: | -----: | ------ | ------------------ |
| 100.0% | 8 KiB |      1 | `main` | `/out/profile.cpp` |

##### `format<char const* const&, int&>` (`./format.h`)

|      % | Size | Blocks | Caller | Location           |
| -----: | ---: | -----: | ------ | ------------------ |
| 100.0% | 19 B |      1 | `main` | `/out/profile.cpp` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `call_init` (`elf/elf/dl-init.c`)

|      % |   Size | Blocks | Callee        | Location                                         |
| -----: | -----: | -----: | ------------- | ------------------------------------------------ |
| 100.0% | 71 KiB |      1 | `(anonymous)` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| 100.0% | 71 KiB |      1 | `call_init`   | `elf/elf/dl-init.c`                              |

##### `_dl_init` (`elf/elf/dl-init.c`)

|      % |   Size | Blocks | Callee      | Location            |
| -----: | -----: | -----: | ----------- | ------------------- |
| 100.0% | 71 KiB |      1 | `call_init` | `elf/elf/dl-init.c` |

##### `(below main)` (`sysdeps/aarch64/dl-start.S`)

|      % |   Size | Blocks | Callee     | Location            |
| -----: | -----: | -----: | ---------- | ------------------- |
| 100.0% | 71 KiB |      1 | `_dl_init` | `elf/elf/dl-init.c` |

##### `main` (`/out/profile.cpp`)

|     % |   Size | Blocks | Callee                                                                                                                                                  | Location                              |
| ----: | -----: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| 69.1% | 18 KiB |    251 | `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` | `./format.h`                          |
| 30.8% |  8 KiB |      1 | `reserve`                                                                                                                                               | `/usr/include/c++/12/bits/vector.tcc` |
|  0.1% |   19 B |      1 | `format<char const* const&, int&>`                                                                                                                      | `./format.h`                          |

##### `basic_string` (`/usr/include/c++/12/bits/basic_string.h`)

|      % |   Size | Blocks | Callee                      | Location                                    |
| -----: | -----: | -----: | --------------------------- | ------------------------------------------- |
| 100.0% | 18 KiB |    252 | `_M_construct<char const*>` | `/usr/include/c++/12/bits/basic_string.tcc` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`)

|      % |   Size | Blocks | Callee         | Location                                  |
| -----: | -----: | -----: | -------------- | ----------------------------------------- |
| 100.0% | 18 KiB |    252 | `basic_string` | `/usr/include/c++/12/bits/basic_string.h` |

##### `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`)

|      % |   Size | Blocks | Callee                                                                                                                                                                                              | Location     |
| -----: | -----: | -----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| 100.0% | 18 KiB |    252 | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` | `./format.h` |

##### `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` (`./format.h`)

|      % |   Size | Blocks | Callee                                                                                                            | Location         |
| -----: | -----: | -----: | ----------------------------------------------------------------------------------------------------------------- | ---------------- |
| 100.0% | 18 KiB |    251 | `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` | `./format-inl.h` |

##### `allocate` (`/usr/include/c++/12/bits/alloc_traits.h`)

|      % |  Size | Blocks | Callee     | Location                                   |
| -----: | ----: | -----: | ---------- | ------------------------------------------ |
| 100.0% | 8 KiB |      1 | `allocate` | `/usr/include/c++/12/bits/new_allocator.h` |

##### `_M_allocate` (`/usr/include/c++/12/bits/stl_vector.h`)

|      % |  Size | Blocks | Callee     | Location                                  |
| -----: | ----: | -----: | ---------- | ----------------------------------------- |
| 100.0% | 8 KiB |      1 | `allocate` | `/usr/include/c++/12/bits/alloc_traits.h` |

##### `reserve` (`/usr/include/c++/12/bits/vector.tcc`)

|      % |  Size | Blocks | Callee        | Location                                |
| -----: | ----: | -----: | ------------- | --------------------------------------- |
| 100.0% | 8 KiB |      1 | `_M_allocate` | `/usr/include/c++/12/bits/stl_vector.h` |

##### `format<char const* const&, int&>` (`./format.h`)

|      % | Size | Blocks | Callee                                                                                                            | Location         |
| -----: | ---: | -----: | ----------------------------------------------------------------------------------------------------------------- | ---------------- |
| 100.0% | 19 B |      1 | `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` | `./format-inl.h` |

## Hottest call stacks

Call stacks with the most bytes held at peak memory in their leaf frame.

|     % |   Size | Blocks | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ----: | -----: | -----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 73.2% | 71 KiB |      1 | `(anonymous)` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`) ← `call_init` (`elf/elf/dl-init.c`) ← `call_init` ← `_dl_init` ← `(below main)` (`sysdeps/aarch64/dl-start.S`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 18.5% | 18 KiB |    251 | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`) ← `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` (`./format.h`) ← `main` (`/out/profile.cpp`) |
|  8.2% |  8 KiB |      1 | `allocate` (`/usr/include/c++/12/bits/new_allocator.h`) ← `allocate` (`/usr/include/c++/12/bits/alloc_traits.h`) ← `_M_allocate` (`/usr/include/c++/12/bits/stl_vector.h`) ← `reserve` (`/usr/include/c++/12/bits/vector.tcc`) ← `main` (`/out/profile.cpp`)                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| <0.1% |   19 B |      1 | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`) ← `format<char const* const&, int&>` (`./format.h`) ← `main` (`/out/profile.cpp`)                                                                                                                      |

# Leaked memory profile

Leaked 0 B over 0 blocks.

Paths starting with `./` or `../` are relative to `/src/fmt/include/fmt/`.

No bytes never freed in any block.
