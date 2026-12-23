# Retained heap profile

Retained 96.6 KiB.

| Category         |     % |     Size |
| ---------------- | ----: | -------: |
| Native           | 73.5% |   71 KiB |
| Standard library | 26.5% | 25.6 KiB |

Paths starting with `./` or `../` are relative to `/src/fmt/include/fmt/`.

`…` stands for omitted frames. `truncated` stands for missing outermost callers.

## Call tree

Call paths to the hottest functions.

```
├── 71 KiB (73.5%) (below main) at sysdeps/aarch64/dl-start.S
│   └── 71 KiB (73.5%) _dl_init at elf/elf/dl-init.c
│       └── 71 KiB (73.5%) call_init
│           └── … 71 KiB (73.5%) (anonymous) at /usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30
└── 25.6 KiB (26.5%) main at /out/profile.cpp
    ├── 17.6 KiB (18.2%) format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > > at ./format.h
    │   └── 17.6 KiB (18.2%) fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>) at ./format-inl.h
    │       └── 17.6 KiB (18.2%) std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&) at ./format.h
    │           └── 17.6 KiB (18.2%) basic_string at /usr/include/c++/12/bits/basic_string.h
    │               └── 17.6 KiB (18.2%) _M_construct<char const*> at /usr/include/c++/12/bits/basic_string.tcc
    └── 8 KiB (8.3%) reserve at /usr/include/c++/12/bits/vector.tcc
        └── 8 KiB (8.3%) _M_allocate at /usr/include/c++/12/bits/stl_vector.h
            └── 8 KiB (8.3%) allocate at /usr/include/c++/12/bits/alloc_traits.h
                └── 8 KiB (8.3%) allocate at /usr/include/c++/12/bits/new_allocator.h
```

## Hottest functions

### Self size

Functions with the most bytes retained within the function body, excluding callees.

|     % |     Size | Function                    | Location                                         |
| ----: | -------: | --------------------------- | ------------------------------------------------ |
| 73.5% |   71 KiB | `(anonymous)`               | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| 18.2% | 17.6 KiB | `_M_construct<char const*>` | `/usr/include/c++/12/bits/basic_string.tcc`      |
|  8.3% |    8 KiB | `allocate`                  | `/usr/include/c++/12/bits/new_allocator.h`       |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|     % |   Size | Function      | Location                                         |
| ----: | -----: | ------------- | ------------------------------------------------ |
| 73.5% | 71 KiB | `(anonymous)` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |

##### Standard library

|     % |     Size | Function                    | Location                                    |
| ----: | -------: | --------------------------- | ------------------------------------------- |
| 18.2% | 17.6 KiB | `_M_construct<char const*>` | `/usr/include/c++/12/bits/basic_string.tcc` |
|  8.3% |    8 KiB | `allocate`                  | `/usr/include/c++/12/bits/new_allocator.h`  |

#### Lines

Lines with the largest contribution to each function's self size.

##### `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`)

|      % |     Size | Location                                        |
| -----: | -------: | ----------------------------------------------- |
| 100.0% | 17.6 KiB | `/usr/include/c++/12/bits/basic_string.tcc:225` |

##### `allocate` (`/usr/include/c++/12/bits/new_allocator.h`)

|      % |  Size | Location                                       |
| -----: | ----: | ---------------------------------------------- |
| 100.0% | 8 KiB | `/usr/include/c++/12/bits/new_allocator.h:137` |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `(anonymous)` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|      % |   Size | Caller      | Location            |
| -----: | -----: | ----------- | ------------------- |
| 100.0% | 71 KiB | `call_init` | `elf/elf/dl-init.c` |

##### `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`)

|      % |     Size | Caller         | Location                                  |
| -----: | -------: | -------------- | ----------------------------------------- |
| 100.0% | 17.6 KiB | `basic_string` | `/usr/include/c++/12/bits/basic_string.h` |

##### `allocate` (`/usr/include/c++/12/bits/new_allocator.h`)

|      % |  Size | Caller     | Location                                  |
| -----: | ----: | ---------- | ----------------------------------------- |
| 100.0% | 8 KiB | `allocate` | `/usr/include/c++/12/bits/alloc_traits.h` |

### Total size

Functions with the most bytes retained within the function and its callees.

|     % |     Size | Function                                                                                                                                                                                            | Location                                         |
| ----: | -------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| 73.5% |   71 KiB | `(anonymous)`                                                                                                                                                                                       | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| 73.5% |   71 KiB | `(below main)`                                                                                                                                                                                      | `sysdeps/aarch64/dl-start.S`                     |
| 73.5% |   71 KiB | `_dl_init`                                                                                                                                                                                          | `elf/elf/dl-init.c`                              |
| 73.5% |   71 KiB | `call_init`                                                                                                                                                                                         | `elf/elf/dl-init.c`                              |
| 26.5% | 25.6 KiB | `main`                                                                                                                                                                                              | `/out/profile.cpp`                               |
| 18.2% | 17.6 KiB | `_M_construct<char const*>`                                                                                                                                                                         | `/usr/include/c++/12/bits/basic_string.tcc`      |
| 18.2% | 17.6 KiB | `basic_string`                                                                                                                                                                                      | `/usr/include/c++/12/bits/basic_string.h`        |
| 18.2% | 17.6 KiB | `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)`                                                                                   | `./format-inl.h`                                 |
| 18.2% | 17.6 KiB | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` | `./format.h`                                     |
| 18.2% | 17.6 KiB | `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >`                                             | `./format.h`                                     |
|  8.3% |    8 KiB | `_M_allocate`                                                                                                                                                                                       | `/usr/include/c++/12/bits/stl_vector.h`          |
|  8.3% |    8 KiB | `allocate`                                                                                                                                                                                          | `/usr/include/c++/12/bits/alloc_traits.h`        |
|  8.3% |    8 KiB | `allocate`                                                                                                                                                                                          | `/usr/include/c++/12/bits/new_allocator.h`       |
|  8.3% |    8 KiB | `reserve`                                                                                                                                                                                           | `/usr/include/c++/12/bits/vector.tcc`            |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|     % |   Size | Function       | Location                                         |
| ----: | -----: | -------------- | ------------------------------------------------ |
| 73.5% | 71 KiB | `(anonymous)`  | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| 73.5% | 71 KiB | `(below main)` | `sysdeps/aarch64/dl-start.S`                     |
| 73.5% | 71 KiB | `_dl_init`     | `elf/elf/dl-init.c`                              |
| 73.5% | 71 KiB | `call_init`    | `elf/elf/dl-init.c`                              |

##### Standard library

|     % |     Size | Function                    | Location                                    |
| ----: | -------: | --------------------------- | ------------------------------------------- |
| 18.2% | 17.6 KiB | `_M_construct<char const*>` | `/usr/include/c++/12/bits/basic_string.tcc` |
| 18.2% | 17.6 KiB | `basic_string`              | `/usr/include/c++/12/bits/basic_string.h`   |
|  8.3% |    8 KiB | `_M_allocate`               | `/usr/include/c++/12/bits/stl_vector.h`     |
|  8.3% |    8 KiB | `allocate`                  | `/usr/include/c++/12/bits/alloc_traits.h`   |
|  8.3% |    8 KiB | `allocate`                  | `/usr/include/c++/12/bits/new_allocator.h`  |
|  8.3% |    8 KiB | `reserve`                   | `/usr/include/c++/12/bits/vector.tcc`       |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `(anonymous)` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`)

|      % |   Size | Caller      | Location            |
| -----: | -----: | ----------- | ------------------- |
| 100.0% | 71 KiB | `call_init` | `elf/elf/dl-init.c` |

##### `_dl_init` (`elf/elf/dl-init.c`)

|      % |   Size | Caller         | Location                     |
| -----: | -----: | -------------- | ---------------------------- |
| 100.0% | 71 KiB | `(below main)` | `sysdeps/aarch64/dl-start.S` |

##### `call_init` (`elf/elf/dl-init.c`)

|      % |   Size | Caller      | Location            |
| -----: | -----: | ----------- | ------------------- |
| 100.0% | 71 KiB | `_dl_init`  | `elf/elf/dl-init.c` |
| 100.0% | 71 KiB | `call_init` | `elf/elf/dl-init.c` |

##### `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`)

|      % |     Size | Caller         | Location                                  |
| -----: | -------: | -------------- | ----------------------------------------- |
| 100.0% | 17.6 KiB | `basic_string` | `/usr/include/c++/12/bits/basic_string.h` |

##### `basic_string` (`/usr/include/c++/12/bits/basic_string.h`)

|      % |     Size | Caller                                                                                                                                                                                              | Location     |
| -----: | -------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| 100.0% | 17.6 KiB | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` | `./format.h` |

##### `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`)

|     % |     Size | Caller                                                                                                                                                  | Location     |
| ----: | -------: | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| 99.9% | 17.6 KiB | `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`)

|      % |     Size | Caller                                                                                                            | Location         |
| -----: | -------: | ----------------------------------------------------------------------------------------------------------------- | ---------------- |
| 100.0% | 17.6 KiB | `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` | `./format-inl.h` |

##### `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` (`./format.h`)

|      % |     Size | Caller | Location           |
| -----: | -------: | ------ | ------------------ |
| 100.0% | 17.6 KiB | `main` | `/out/profile.cpp` |

##### `_M_allocate` (`/usr/include/c++/12/bits/stl_vector.h`)

|      % |  Size | Caller    | Location                              |
| -----: | ----: | --------- | ------------------------------------- |
| 100.0% | 8 KiB | `reserve` | `/usr/include/c++/12/bits/vector.tcc` |

##### `allocate` (`/usr/include/c++/12/bits/alloc_traits.h`)

|      % |  Size | Caller        | Location                                |
| -----: | ----: | ------------- | --------------------------------------- |
| 100.0% | 8 KiB | `_M_allocate` | `/usr/include/c++/12/bits/stl_vector.h` |

##### `allocate` (`/usr/include/c++/12/bits/new_allocator.h`)

|      % |  Size | Caller     | Location                                  |
| -----: | ----: | ---------- | ----------------------------------------- |
| 100.0% | 8 KiB | `allocate` | `/usr/include/c++/12/bits/alloc_traits.h` |

##### `reserve` (`/usr/include/c++/12/bits/vector.tcc`)

|      % |  Size | Caller | Location           |
| -----: | ----: | ------ | ------------------ |
| 100.0% | 8 KiB | `main` | `/out/profile.cpp` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `(below main)` (`sysdeps/aarch64/dl-start.S`)

|      % |   Size | Callee     | Location            |
| -----: | -----: | ---------- | ------------------- |
| 100.0% | 71 KiB | `_dl_init` | `elf/elf/dl-init.c` |

##### `_dl_init` (`elf/elf/dl-init.c`)

|      % |   Size | Callee      | Location            |
| -----: | -----: | ----------- | ------------------- |
| 100.0% | 71 KiB | `call_init` | `elf/elf/dl-init.c` |

##### `call_init` (`elf/elf/dl-init.c`)

|      % |   Size | Callee        | Location                                         |
| -----: | -----: | ------------- | ------------------------------------------------ |
| 100.0% | 71 KiB | `(anonymous)` | `/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30` |
| 100.0% | 71 KiB | `call_init`   | `elf/elf/dl-init.c`                              |

##### `main` (`/out/profile.cpp`)

|     % |     Size | Callee                                                                                                                                                  | Location                              |
| ----: | -------: | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| 68.7% | 17.6 KiB | `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` | `./format.h`                          |
| 31.3% |    8 KiB | `reserve`                                                                                                                                               | `/usr/include/c++/12/bits/vector.tcc` |

##### `basic_string` (`/usr/include/c++/12/bits/basic_string.h`)

|      % |     Size | Callee                      | Location                                    |
| -----: | -------: | --------------------------- | ------------------------------------------- |
| 100.0% | 17.6 KiB | `_M_construct<char const*>` | `/usr/include/c++/12/bits/basic_string.tcc` |

##### `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`)

|      % |     Size | Callee                                                                                                                                                                                              | Location     |
| -----: | -------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| 100.0% | 17.6 KiB | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`)

|      % |     Size | Callee         | Location                                  |
| -----: | -------: | -------------- | ----------------------------------------- |
| 100.0% | 17.6 KiB | `basic_string` | `/usr/include/c++/12/bits/basic_string.h` |

##### `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` (`./format.h`)

|      % |     Size | Callee                                                                                                            | Location         |
| -----: | -------: | ----------------------------------------------------------------------------------------------------------------- | ---------------- |
| 100.0% | 17.6 KiB | `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` | `./format-inl.h` |

##### `_M_allocate` (`/usr/include/c++/12/bits/stl_vector.h`)

|      % |  Size | Callee     | Location                                  |
| -----: | ----: | ---------- | ----------------------------------------- |
| 100.0% | 8 KiB | `allocate` | `/usr/include/c++/12/bits/alloc_traits.h` |

##### `allocate` (`/usr/include/c++/12/bits/alloc_traits.h`)

|      % |  Size | Callee     | Location                                   |
| -----: | ----: | ---------- | ------------------------------------------ |
| 100.0% | 8 KiB | `allocate` | `/usr/include/c++/12/bits/new_allocator.h` |

##### `reserve` (`/usr/include/c++/12/bits/vector.tcc`)

|      % |  Size | Callee        | Location                                |
| -----: | ----: | ------------- | --------------------------------------- |
| 100.0% | 8 KiB | `_M_allocate` | `/usr/include/c++/12/bits/stl_vector.h` |

## Hottest call stacks

Call stacks with the most bytes retained in their leaf frame.

|     % |     Size | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ----: | -------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 73.5% |   71 KiB | `(anonymous)` (`/usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30`) ← `call_init` (`elf/elf/dl-init.c`) ← `call_init` ← `_dl_init` ← `(below main)` (`sysdeps/aarch64/dl-start.S`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 18.2% | 17.6 KiB | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`) ← `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` (`./format.h`) ← `main` (`/out/profile.cpp`) |
|  8.3% |    8 KiB | `allocate` (`/usr/include/c++/12/bits/new_allocator.h`) ← `allocate` (`/usr/include/c++/12/bits/alloc_traits.h`) ← `_M_allocate` (`/usr/include/c++/12/bits/stl_vector.h`) ← `reserve` (`/usr/include/c++/12/bits/vector.tcc`) ← `main` (`/out/profile.cpp`)                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| <0.1% |     17 B | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`) ← truncated                                                                                                                                                                                            |

# Trace

Recorded 144 readings.

Paths starting with `./` or `../` are relative to `/src/fmt/include/fmt/`.

## Gauges

Gauges with the most readings.

| Gauge        | Readings | Min |      Max | First |     Last | Trend                  |
| ------------ | -------: | --: | -------: | ----: | -------: | ---------------------- |
| `extra heap` |       72 | 0 B | 3.65 KiB |   0 B | 3.65 KiB | `▂▂▂▃▃▃▄▄▅▅▆▆▆▇▇▇▇███` |
| `heap`       |       72 | 0 B |   97 KiB |   0 B |   97 KiB | `▇▇▇▇▇▇▇▇▇▇██████████` |
