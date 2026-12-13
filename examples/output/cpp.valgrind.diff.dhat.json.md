# Allocated heap profile diff

Allocated 120 MiB over 1,998,002 blocks (62.9 B per block).

| Category         | Change | Delta |     % |    Size |    Blocks |
| ---------------- | -----: | ----: | ----: | ------: | --------: |
| Standard library |   0.0% |   0 B | 99.9% | 120 MiB | 1,998,001 |
| Native           |   0.0% |   0 B |  0.1% |  71 KiB |         1 |

Paths starting with `./` or `../` are relative to `/src/fmt/include/fmt/`.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 120 MiB (99.9%) main at /out/profile.cpp
    ├── 111 MiB (92.9%) format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > > at ./format.h
    │   ├── 111 MiB → 0 B (92.9% → 0.0%) fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>) at ./format-inl.h
    │   │   └── 111 MiB → 0 B (92.9% → 0.0%) std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&) at ./format.h
    │   │       └── 111 MiB → 0 B (92.9% → 0.0%) basic_string at /usr/include/c++/12/bits/basic_string.h
    │   │           └── 111 MiB → 0 B (92.9% → 0.0%, self 99.9% globally) _M_construct<char const*> at /usr/include/c++/12/bits/basic_string.tcc
    │   └── 0 B → 111 MiB (0.0% → 92.9%) fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>) at ./format-inl.h
    │       └── 0 B → 111 MiB (0.0% → 92.9%) std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&) at ./format.h
    │           └── 0 B → 111 MiB (0.0% → 92.9%) basic_string at /usr/include/c++/12/bits/basic_string.h
    │               └── 0 B → 111 MiB (0.0% → 92.9%) _M_construct<char const*> at /usr/include/c++/12/bits/basic_string.tcc
    └── 8.44 MiB (7.0%) format<char const* const&, int&> at ./format.h
        ├── 8.44 MiB → 0 B (7.0% → 0.0%) fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>) at ./format-inl.h
        │   └── 8.44 MiB → 0 B (7.0% → 0.0%) std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&) at ./format.h
        │       └── 8.44 MiB → 0 B (7.0% → 0.0%) basic_string at /usr/include/c++/12/bits/basic_string.h
        │           └── 8.44 MiB → 0 B (7.0% → 0.0%) _M_construct<char const*> at /usr/include/c++/12/bits/basic_string.tcc
        └── 0 B → 8.44 MiB (0.0% → 7.0%) fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>) at ./format-inl.h
            └── 0 B → 8.44 MiB (0.0% → 7.0%) std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&) at ./format.h
                └── 0 B → 8.44 MiB (0.0% → 7.0%) basic_string at /usr/include/c++/12/bits/basic_string.h
                    └── 0 B → 8.44 MiB (0.0% → 7.0%) _M_construct<char const*> at /usr/include/c++/12/bits/basic_string.tcc
```

## Hottest functions

### Self size

No function differed in bytes allocated within the function body, excluding callees.

### Total size

Every value includes callees.

#### Regressions

Functions with the largest increase in bytes allocated within the function and its callees.

| Change |        Delta |            % |          Size |        Blocks | Function                                                                                                                                                                                            | Location         |
| -----: | -----------: | -----------: | ------------: | ------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
|    new | +119.814 MiB | 0.0% → 99.9% | 0 B → 120 MiB | 0 → 1,998,000 | `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)`                                                                                   | `./format-inl.h` |
|    new | +119.814 MiB | 0.0% → 99.9% | 0 B → 120 MiB | 0 → 1,998,000 | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` | `./format.h`     |

#### Improvements

Functions with the largest decrease in bytes allocated within the function and its callees.

|  Change |        Delta |            % |          Size |        Blocks | Function                                                                                                                                                                                            | Location         |
| ------: | -----------: | -----------: | ------------: | ------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| removed | -119.814 MiB | 99.9% → 0.0% | 120 MiB → 0 B | 1,998,000 → 0 | `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)`                                                                                   | `./format-inl.h` |
| removed | -119.814 MiB | 99.9% → 0.0% | 120 MiB → 0 B | 1,998,000 → 0 | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` | `./format.h`     |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`)

| Change |        Delta |            % |           Size |        Blocks | Caller                                                                                                                                                  | Location     |
| -----: | -----------: | -----------: | -------------: | ------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
|    new | +111.378 MiB | 0.0% → 93.0% |  0 B → 111 MiB | 0 → 1,500,000 | `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` | `./format.h` |
|    new |   +8.436 MiB |  0.0% → 7.0% | 0 B → 8.44 MiB |   0 → 498,000 | `format<char const* const&, int&>`                                                                                                                      | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`)

| Change |        Delta |             % |          Size |        Blocks | Caller                                                                                                            | Location         |
| -----: | -----------: | ------------: | ------------: | ------------: | ----------------------------------------------------------------------------------------------------------------- | ---------------- |
|    new | +119.814 MiB | 0.0% → 100.0% | 0 B → 120 MiB | 0 → 1,998,000 | `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` | `./format-inl.h` |

##### `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`)

|  Change |        Delta |            % |           Size |        Blocks | Caller                                                                                                                                                  | Location     |
| ------: | -----------: | -----------: | -------------: | ------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| removed | -111.378 MiB | 93.0% → 0.0% |  111 MiB → 0 B | 1,500,000 → 0 | `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` | `./format.h` |
| removed |   -8.436 MiB |  7.0% → 0.0% | 8.44 MiB → 0 B |   498,000 → 0 | `format<char const* const&, int&>`                                                                                                                      | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`)

|  Change |        Delta |             % |          Size |        Blocks | Caller                                                                                                            | Location         |
| ------: | -----------: | ------------: | ------------: | ------------: | ----------------------------------------------------------------------------------------------------------------- | ---------------- |
| removed | -119.814 MiB | 100.0% → 0.0% | 120 MiB → 0 B | 1,998,000 → 0 | `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` | `./format-inl.h` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`)

| Change |        Delta |             % |          Size |        Blocks | Callee                                                                                                                                                                                              | Location     |
| -----: | -----------: | ------------: | ------------: | ------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
|    new | +119.814 MiB | 0.0% → 100.0% | 0 B → 120 MiB | 0 → 1,998,000 | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`)

| Change |        Delta |             % |          Size |        Blocks | Callee         | Location                                  |
| -----: | -----------: | ------------: | ------------: | ------------: | -------------- | ----------------------------------------- |
|    new | +119.814 MiB | 0.0% → 100.0% | 0 B → 120 MiB | 0 → 1,998,000 | `basic_string` | `/usr/include/c++/12/bits/basic_string.h` |

##### `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`)

|  Change |        Delta |             % |          Size |        Blocks | Callee                                                                                                                                                                                              | Location     |
| ------: | -----------: | ------------: | ------------: | ------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| removed | -119.814 MiB | 100.0% → 0.0% | 120 MiB → 0 B | 1,998,000 → 0 | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`)

|  Change |        Delta |             % |          Size |        Blocks | Callee         | Location                                  |
| ------: | -----------: | ------------: | ------------: | ------------: | -------------- | ----------------------------------------- |
| removed | -119.814 MiB | 100.0% → 0.0% | 120 MiB → 0 B | 1,998,000 → 0 | `basic_string` | `/usr/include/c++/12/bits/basic_string.h` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes allocated in their leaf frame.

Common call stack: `main` (`/out/profile.cpp`)

| Change |        Delta |            % |           Size |        Blocks | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -----: | -----------: | -----------: | -------------: | ------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    new | +111.378 MiB | 0.0% → 92.9% |  0 B → 111 MiB | 0 → 1,500,000 | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`) ← `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` (`./format.h`) |
|    new |   +8.436 MiB |  0.0% → 7.0% | 0 B → 8.44 MiB |   0 → 498,000 | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`) ← `format<char const* const&, int&>` (`./format.h`)                                                                                                                      |

### Improvements

Call stacks with the largest decrease in bytes allocated in their leaf frame.

Common call stack: `main` (`/out/profile.cpp`)

|  Change |        Delta |            % |           Size |        Blocks | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------: | -----------: | -----------: | -------------: | ------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -111.378 MiB | 92.9% → 0.0% |  111 MiB → 0 B | 1,500,000 → 0 | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`) ← `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` (`./format.h`) |
| removed |   -8.436 MiB |  7.0% → 0.0% | 8.44 MiB → 0 B |   498,000 → 0 | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`) ← `format<char const* const&, int&>` (`./format.h`)                                                                                                                      |

# Peak memory profile diff

Held 97 KiB over 254 blocks (391 B per block).

| Category         | Change | Delta |     % |   Size | Blocks |
| ---------------- | -----: | ----: | ----: | -----: | -----: |
| Native           |   0.0% |   0 B | 73.2% | 71 KiB |      1 |
| Standard library |   0.0% |   0 B | 26.8% | 26 KiB |    253 |

Paths starting with `./` or `../` are relative to `/src/fmt/include/fmt/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 71 KiB (73.2%) (below main) at sysdeps/aarch64/dl-start.S
│   └── 71 KiB (73.2%) _dl_init at elf/elf/dl-init.c
│       └── 71 KiB (73.2%) call_init
│           └── … 71 KiB (73.2%) (anonymous) at /usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30
└── 26 KiB (26.8%) main at /out/profile.cpp
    ├── 18 KiB (18.5%) format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > > at ./format.h
    │   ├── 18 KiB → 0 B (18.5% → 0.0%) fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>) at ./format-inl.h
    │   │   └── 18 KiB → 0 B (18.5% → 0.0%) std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&) at ./format.h
    │   │       └── 18 KiB → 0 B (18.5% → 0.0%) basic_string at /usr/include/c++/12/bits/basic_string.h
    │   │           └── 18 KiB → 0 B (18.5% → 0.0%, self 18.5% globally) _M_construct<char const*> at /usr/include/c++/12/bits/basic_string.tcc
    │   └── 0 B → 18 KiB (0.0% → 18.5%) fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>) at ./format-inl.h
    │       └── 0 B → 18 KiB (0.0% → 18.5%) std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&) at ./format.h
    │           └── 0 B → 18 KiB (0.0% → 18.5%) basic_string at /usr/include/c++/12/bits/basic_string.h
    │               └── 0 B → 18 KiB (0.0% → 18.5%) _M_construct<char const*> at /usr/include/c++/12/bits/basic_string.tcc
    └── 8 KiB (8.2%) reserve at /usr/include/c++/12/bits/vector.tcc
        └── 8 KiB (8.2%) _M_allocate at /usr/include/c++/12/bits/stl_vector.h
            └── 8 KiB (8.2%) allocate at /usr/include/c++/12/bits/alloc_traits.h
                └── 8 KiB (8.2%) allocate at /usr/include/c++/12/bits/new_allocator.h
```

## Hottest functions

### Self size

No function differed in bytes held at peak memory within the function body, excluding callees.

### Total size

Every value includes callees.

#### Regressions

Functions with the largest increase in bytes held at peak memory within the function and its callees.

| Change |       Delta |            % |         Size |  Blocks | Function                                                                                                                                                                                            | Location         |
| -----: | ----------: | -----------: | -----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
|    new | +17.975 KiB | 0.0% → 18.5% | 0 B → 18 KiB | 0 → 252 | `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)`                                                                                   | `./format-inl.h` |
|    new | +17.975 KiB | 0.0% → 18.5% | 0 B → 18 KiB | 0 → 252 | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` | `./format.h`     |

#### Improvements

Functions with the largest decrease in bytes held at peak memory within the function and its callees.

|  Change |       Delta |            % |         Size |  Blocks | Function                                                                                                                                                                                            | Location         |
| ------: | ----------: | -----------: | -----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| removed | -17.975 KiB | 18.5% → 0.0% | 18 KiB → 0 B | 252 → 0 | `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)`                                                                                   | `./format-inl.h` |
| removed | -17.975 KiB | 18.5% → 0.0% | 18 KiB → 0 B | 252 → 0 | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` | `./format.h`     |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`)

| Change |       Delta |            % |         Size |  Blocks | Caller                                                                                                                                                  | Location     |
| -----: | ----------: | -----------: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
|    new | +17.957 KiB | 0.0% → 99.9% | 0 B → 18 KiB | 0 → 251 | `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` | `./format.h` |
|    new |       +19 B |  0.0% → 0.1% |   0 B → 19 B |   0 → 1 | `format<char const* const&, int&>`                                                                                                                      | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`)

| Change |       Delta |             % |         Size |  Blocks | Caller                                                                                                            | Location         |
| -----: | ----------: | ------------: | -----------: | ------: | ----------------------------------------------------------------------------------------------------------------- | ---------------- |
|    new | +17.975 KiB | 0.0% → 100.0% | 0 B → 18 KiB | 0 → 252 | `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` | `./format-inl.h` |

##### `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`)

|  Change |       Delta |            % |         Size |  Blocks | Caller                                                                                                                                                  | Location     |
| ------: | ----------: | -----------: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| removed | -17.957 KiB | 99.9% → 0.0% | 18 KiB → 0 B | 251 → 0 | `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` | `./format.h` |
| removed |       -19 B |  0.1% → 0.0% |   19 B → 0 B |   1 → 0 | `format<char const* const&, int&>`                                                                                                                      | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`)

|  Change |       Delta |             % |         Size |  Blocks | Caller                                                                                                            | Location         |
| ------: | ----------: | ------------: | -----------: | ------: | ----------------------------------------------------------------------------------------------------------------- | ---------------- |
| removed | -17.975 KiB | 100.0% → 0.0% | 18 KiB → 0 B | 252 → 0 | `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` | `./format-inl.h` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`)

| Change |       Delta |             % |         Size |  Blocks | Callee                                                                                                                                                                                              | Location     |
| -----: | ----------: | ------------: | -----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
|    new | +17.975 KiB | 0.0% → 100.0% | 0 B → 18 KiB | 0 → 252 | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`)

| Change |       Delta |             % |         Size |  Blocks | Callee         | Location                                  |
| -----: | ----------: | ------------: | -----------: | ------: | -------------- | ----------------------------------------- |
|    new | +17.975 KiB | 0.0% → 100.0% | 0 B → 18 KiB | 0 → 252 | `basic_string` | `/usr/include/c++/12/bits/basic_string.h` |

##### `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`)

|  Change |       Delta |             % |         Size |  Blocks | Callee                                                                                                                                                                                              | Location     |
| ------: | ----------: | ------------: | -----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| removed | -17.975 KiB | 100.0% → 0.0% | 18 KiB → 0 B | 252 → 0 | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`)

|  Change |       Delta |             % |         Size |  Blocks | Callee         | Location                                  |
| ------: | ----------: | ------------: | -----------: | ------: | -------------- | ----------------------------------------- |
| removed | -17.975 KiB | 100.0% → 0.0% | 18 KiB → 0 B | 252 → 0 | `basic_string` | `/usr/include/c++/12/bits/basic_string.h` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes held at peak memory in their leaf frame.

Common call stack: `main` (`/out/profile.cpp`)

| Change |       Delta |            % |         Size |  Blocks | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -----: | ----------: | -----------: | -----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    new | +17.957 KiB | 0.0% → 18.5% | 0 B → 18 KiB | 0 → 251 | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`) ← `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` (`./format.h`) |
|    new |       +19 B | 0.0% → <0.1% |   0 B → 19 B |   0 → 1 | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`) ← `format<char const* const&, int&>` (`./format.h`)                                                                                                                      |

### Improvements

Call stacks with the largest decrease in bytes held at peak memory in their leaf frame.

Common call stack: `main` (`/out/profile.cpp`)

|  Change |       Delta |            % |         Size |  Blocks | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------: | ----------: | -----------: | -----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -17.957 KiB | 18.5% → 0.0% | 18 KiB → 0 B | 251 → 0 | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`) ← `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` (`./format.h`) |
| removed |       -19 B | <0.1% → 0.0% |   19 B → 0 B |   1 → 0 | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`) ← `format<char const* const&, int&>` (`./format.h`)                                                                                                                      |

# Leaked memory profile diff

Leaked 0 B over 0 blocks.

Paths starting with `./` or `../` are relative to `/src/fmt/include/fmt/`.

No bytes never freed in any block.
