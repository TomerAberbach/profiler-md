# Retained heap profile diff

Retained 96.6 KiB.

| Category         | Change | Delta |     % |     Size |
| ---------------- | -----: | ----: | ----: | -------: |
| Native           |   0.0% |   0 B | 73.5% |   71 KiB |
| Standard library |   0.0% |   0 B | 26.5% | 25.6 KiB |

Paths starting with `./` or `../` are relative to `/src/fmt/include/fmt/`.

`…` stands for omitted frames. `truncated` stands for missing outermost callers.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 71 KiB (73.5%) (below main) at sysdeps/aarch64/dl-start.S
│   └── 71 KiB (73.5%) _dl_init at elf/elf/dl-init.c
│       └── 71 KiB (73.5%) call_init
│           └── … 71 KiB (73.5%) (anonymous) at /usr/lib/aarch64-linux-gnu/libstdc++.so.6.0.30
└── 25.6 KiB (26.5%) main at /out/profile.cpp
    ├── 17.6 KiB (18.2%) format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > > at ./format.h
    │   ├── 17.6 KiB → 0 B (18.2% → 0.0%) fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>) at ./format-inl.h
    │   │   └── 17.6 KiB → 0 B (18.2% → 0.0%) std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&) at ./format.h
    │   │       └── 17.6 KiB → 0 B (18.2% → 0.0%) basic_string at /usr/include/c++/12/bits/basic_string.h
    │   │           └── 17.6 KiB → 0 B (18.2% → 0.0%, self 18.2% globally) _M_construct<char const*> at /usr/include/c++/12/bits/basic_string.tcc
    │   └── 0 B → 17.6 KiB (0.0% → 18.2%) fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>) at ./format-inl.h
    │       └── 0 B → 17.6 KiB (0.0% → 18.2%) std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&) at ./format.h
    │           └── 0 B → 17.6 KiB (0.0% → 18.2%) basic_string at /usr/include/c++/12/bits/basic_string.h
    │               └── 0 B → 17.6 KiB (0.0% → 18.2%) _M_construct<char const*> at /usr/include/c++/12/bits/basic_string.tcc
    └── 8 KiB (8.3%) reserve at /usr/include/c++/12/bits/vector.tcc
        └── 8 KiB (8.3%) _M_allocate at /usr/include/c++/12/bits/stl_vector.h
            └── 8 KiB (8.3%) allocate at /usr/include/c++/12/bits/alloc_traits.h
                └── 8 KiB (8.3%) allocate at /usr/include/c++/12/bits/new_allocator.h
```

## Hottest functions

### Self size

No function differed in bytes retained within the function body, excluding callees.

### Total size

#### Regressions

Functions with the largest increase in bytes retained within the function and its callees.

| Change |      Delta |            % |           Size | Function                                                                                                                                                                                            | Location         |
| -----: | ---------: | -----------: | -------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
|    new | +17.61 KiB | 0.0% → 18.2% | 0 B → 17.6 KiB | `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)`                                                                                   | `./format-inl.h` |
|    new | +17.61 KiB | 0.0% → 18.2% | 0 B → 17.6 KiB | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` | `./format.h`     |

#### Improvements

Functions with the largest decrease in bytes retained within the function and its callees.

|  Change |      Delta |            % |           Size | Function                                                                                                                                                                                            | Location         |
| ------: | ---------: | -----------: | -------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| removed | -17.61 KiB | 18.2% → 0.0% | 17.6 KiB → 0 B | `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)`                                                                                   | `./format-inl.h` |
| removed | -17.61 KiB | 18.2% → 0.0% | 17.6 KiB → 0 B | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` | `./format.h`     |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`)

| Change |       Delta |            % |           Size | Caller                                                                                                                                                  | Location     |
| -----: | ----------: | -----------: | -------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
|    new | +17.593 KiB | 0.0% → 99.9% | 0 B → 17.6 KiB | `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`)

| Change |      Delta |             % |           Size | Caller                                                                                                            | Location         |
| -----: | ---------: | ------------: | -------------: | ----------------------------------------------------------------------------------------------------------------- | ---------------- |
|    new | +17.61 KiB | 0.0% → 100.0% | 0 B → 17.6 KiB | `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` | `./format-inl.h` |

##### `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`)

|  Change |       Delta |            % |           Size | Caller                                                                                                                                                  | Location     |
| ------: | ----------: | -----------: | -------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| removed | -17.593 KiB | 99.9% → 0.0% | 17.6 KiB → 0 B | `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`)

|  Change |      Delta |             % |           Size | Caller                                                                                                            | Location         |
| ------: | ---------: | ------------: | -------------: | ----------------------------------------------------------------------------------------------------------------- | ---------------- |
| removed | -17.61 KiB | 100.0% → 0.0% | 17.6 KiB → 0 B | `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` | `./format-inl.h` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`)

| Change |      Delta |             % |           Size | Callee                                                                                                                                                                                              | Location     |
| -----: | ---------: | ------------: | -------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
|    new | +17.61 KiB | 0.0% → 100.0% | 0 B → 17.6 KiB | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`)

| Change |      Delta |             % |           Size | Callee         | Location                                  |
| -----: | ---------: | ------------: | -------------: | -------------- | ----------------------------------------- |
|    new | +17.61 KiB | 0.0% → 100.0% | 0 B → 17.6 KiB | `basic_string` | `/usr/include/c++/12/bits/basic_string.h` |

##### `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`)

|  Change |      Delta |             % |           Size | Callee                                                                                                                                                                                              | Location     |
| ------: | ---------: | ------------: | -------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| removed | -17.61 KiB | 100.0% → 0.0% | 17.6 KiB → 0 B | `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` | `./format.h` |

##### `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`)

|  Change |      Delta |             % |           Size | Callee         | Location                                  |
| ------: | ---------: | ------------: | -------------: | -------------- | ----------------------------------------- |
| removed | -17.61 KiB | 100.0% → 0.0% | 17.6 KiB → 0 B | `basic_string` | `/usr/include/c++/12/bits/basic_string.h` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes retained in their leaf frame.

| Change |       Delta |            % |           Size | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| -----: | ----------: | -----------: | -------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    new | +17.593 KiB | 0.0% → 18.2% | 0 B → 17.6 KiB | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`) ← `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` (`./format.h`) ← `main` (`/out/profile.cpp`) |
|    new |       +17 B | 0.0% → <0.1% |     0 B → 17 B | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v12::to_string<500ul>(fmt::v12::basic_memory_buffer<char, 500ul, fmt::v12::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v12::vformat[abi:cxx11](fmt::v12::basic_string_view<char>, fmt::v12::basic_format_args<fmt::v12::context>)` (`./format-inl.h`) ← truncated                                                                                                                                                                                            |

### Improvements

Call stacks with the largest decrease in bytes retained in their leaf frame.

|  Change |       Delta |            % |           Size | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------: | ----------: | -----------: | -------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -17.593 KiB | 18.2% → 0.0% | 17.6 KiB → 0 B | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`) ← `format<char const* const&, int&, int const&, double const&, double, std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > >` (`./format.h`) ← `main` (`/out/profile.cpp`) |
| removed |       -17 B | <0.1% → 0.0% |     17 B → 0 B | `_M_construct<char const*>` (`/usr/include/c++/12/bits/basic_string.tcc`) ← `basic_string` (`/usr/include/c++/12/bits/basic_string.h`) ← `std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > fmt::v11::to_string<500ul>(fmt::v11::basic_memory_buffer<char, 500ul, fmt::v11::detail::allocator<char> > const&)` (`./format.h`) ← `fmt::v11::vformat[abi:cxx11](fmt::v11::basic_string_view<char>, fmt::v11::basic_format_args<fmt::v11::context>)` (`./format-inl.h`) ← truncated                                                                                                                                                                                            |

# Trace diff

Recorded 128 → 144 readings (+16, +12.5%).

Paths starting with `./` or `../` are relative to `/src/fmt/include/fmt/`.

## Gauges

Gauges with the largest relative change in their last reading.

| Gauge        | Change | Delta | Readings | Min |                 Max | First |                Last | Trend                                         |
| ------------ | -----: | ----: | -------: | --: | ------------------: | ----: | ------------------: | --------------------------------------------- |
| `extra heap` |  +0.6% | +22 B |  64 → 72 | 0 B | 3.63 KiB → 3.65 KiB |   0 B | 3.63 KiB → 3.65 KiB | `▁▂▂▃▃▄▄▄▅▅▅▆▆▆▇▇▇███ → ▂▂▂▃▃▃▄▄▅▅▆▆▆▇▇▇▇███` |
| `heap`       |    ~0% | +18 B |  64 → 72 | 0 B |              97 KiB |   0 B |              97 KiB | `▇▇▇▇▇▇▇▇▇▇██████████`                        |
