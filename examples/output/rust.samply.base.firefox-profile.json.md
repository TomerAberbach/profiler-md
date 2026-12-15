# CPU and sampling profile

Spent 5.69s and collected 4,543 samples in a 1.45s recording (3.93 cores busy on average).

| Category         |     % |    Time | Samples |
| ---------------- | ----: | ------: | ------: |
| Third-party      | 87.3% |   4.97s |   3,944 |
| Standard library |  7.4% | 421.9ms |     376 |
| Native           |  5.0% | 282.4ms |     213 |
| Ours             |  0.3% |  16.8ms |      10 |

Paths starting with `./` or `../` are relative to `/src/ripgrep/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── … 5.67s (99.8%) rg::search_parallel::{{closure}}::{{closure}} at ./crates/core/main.rs
│   ├── 5.67s (99.7%) rg::search::SearchWorker<W>::search at ./crates/core/search.rs
│   │   └── 5.67s (99.7%) rg::search::search_path
│   │       └── 5.67s (99.7%) grep_searcher::searcher::Searcher::search_path at ./crates/searcher/src/searcher/mod.rs
│   │           ├── 5.66s (99.6%) grep_searcher::searcher::Searcher::search_file_maybe_path
│   │           │   └── 5.66s (99.6%) grep_searcher::searcher::Searcher::search_reader
│   │           │       └── 5.66s (99.5%) grep_searcher::searcher::glue::ReadByLine<M,R,S>::run at ./crates/searcher/src/searcher/glue.rs
│   │           │           ├── 4.76s (83.8%) grep_searcher::searcher::core::Core<M,S>::match_by_line at ./crates/searcher/src/searcher/core.rs
│   │           │           │   └── 4.76s (83.7%) grep_searcher::searcher::core::Core<M,S>::match_by_line_fast
│   │           │           │       ├── 4.73s (83.2%) grep_searcher::searcher::core::Core<M,S>::find_by_line_fast
│   │           │           │       │   └── 4.73s (83.2%) <&M as grep_matcher::Matcher>::find_candidate_line at ./crates/matcher/src/lib.rs
│   │           │           │       │       └── … 4.73s (83.2%) <grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::find_candidate_line at ./crates/regex/src/matcher.rs
│   │           │           │       │           └── 4.73s (83.2%) grep_matcher::Matcher::shortest_match at ./crates/matcher/src/lib.rs
│   │           │           │       │               └── 4.73s (83.2%) <grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at at ./crates/regex/src/matcher.rs
│   │           │           │       │                   └── 4.73s (83.2%) regex_automata::meta::regex::Regex::search_half at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs
│   │           │           │       │                       └── 4.73s (83.1%) <regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs
│   │           │           │       │                           └── … 4.73s (83.1%, self 48.8%) regex_automata::hybrid::search::find_fwd_imp at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs
│   │           │           │       │                               └── 1.95s (34.3%) regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs
│   │           │           │       └── … 8.4ms (0.1%) grep_printer::standard::PreludeWriter<M,W>::write_separator at ./crates/printer/src/standard.rs
│   │           │           └── 897.9ms (15.8%) grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill
│   │           │               ├── 582.0ms (10.2%) grep_searcher::line_buffer::LineBufferReader<R>::fill at ./crates/searcher/src/line_buffer.rs
│   │           │               │   └── 582.0ms (10.2%) grep_searcher::line_buffer::LineBuffer::fill
│   │           │               │       ├── … 310.0ms (5.5%) memchr::arch::generic::memchr::One<V>::find_raw at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs
│   │           │               │       │   ├── 139.4ms (2.5%) memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs
│   │           │               │       │   │   ├── 112.0ms (2.0%) core::core_arch::arm_shared::neon::generated::vgetq_lane_u64 at git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588
│   │           │               │       │   │   └── 27.4ms (0.5%) core::core_arch::aarch64::neon::generated::vpmaxq_u8 at git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588
│   │           │               │       │   ├── 91.5ms (1.6%) memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs
│   │           │               │       │   │   └── 91.5ms (1.6%) core::core_arch::arm_shared::neon::generated::vorrq_u8 at git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588
│   │           │               │       │   └── 53.6ms (0.9%) memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs
│   │           │               │       │       └── 53.6ms (0.9%) memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned
│   │           │               │       └── … 263.1ms (4.6%) std::sys::fd::unix::FileDesc::read at git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588
│   │           │               │           └── 262.1ms (4.6%, self 4.5%) read at /usr/lib/aarch64-linux-gnu/libc.so.6
│   │           │               └── … 314.7ms (5.5%, self 2.1%) memchr::arch::generic::memchr::One<V>::count_raw at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs
│   │           │                   ├── 102.5ms (1.8%) <memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs
│   │           │                   │   └── 102.5ms (1.8%) core::num::<impl u64>::count_ones at git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588
│   │           │                   └── 82.2ms (1.4%) memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs
│   │           │                       └── 65.4ms (1.1%) core::core_arch::arm_shared::neon::generated::vshrn_n_u16 at git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588
│   │           └── … 5.4ms (0.1%) _open64 at /usr/lib/aarch64-linux-gnu/libc.so.6
│   └── … 4.0ms (0.1%) std::io::stdio::Stderr::lock at git:github.com/rust-lang/rust:library/std/src/io/stdio.rs:1159e78c4747b02ef996e55082b704c09b970588
└── … 6.0ms (0.1%) regex_automata::nfa::thompson::compiler::Compiler::c_unicode_class at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs
```

## CPU

### Hottest functions

#### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function                                                                                                                       | Location                                                                                                                                                  |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 48.8% |   2.77s | `regex_automata::hybrid::search::find_fwd_imp`                                                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`                                               |
| 34.3% |   1.95s | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked`                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`                                                  |
|  4.5% | 258.1ms | `read`                                                                                                                         | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
|  2.3% | 128.3ms | `memchr::arch::generic::memchr::One<V>::count_raw`                                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`                                                  |
|  2.0% | 112.0ms | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64`                                                                 | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                    |
|  1.9% | 106.5ms | `core::num::<impl u64>::count_ones`                                                                                            | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
|  1.6% |  91.5ms | `core::core_arch::arm_shared::neon::generated::vorrq_u8`                                                                       | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  1.3% |  75.5ms | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16`                                                                    | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  1.1% |  63.9ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                                                               |
|  0.5% |  27.4ms | `core::core_arch::aarch64::neon::generated::vpmaxq_u8`                                                                         | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`    |
|  0.4% |  24.3ms | `memchr::arch::generic::memchr::One<V>::find_raw`                                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`                                                  |
|  0.3% |  16.9ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask`       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                                                               |
|  0.1% |   8.4ms | `grep_printer::standard::PreludeWriter<M,W>::write_separator`                                                                  | `./crates/printer/src/standard.rs`                                                                                                                        |
|  0.1% |   5.4ms | `_open64`                                                                                                                      | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
|  0.1% |   4.0ms | `std::io::stdio::Stderr::lock`                                                                                                 | `git:github.com/rust-lang/rust:library/std/src/io/stdio.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                      |
|  0.1% |   3.0ms | `fun_9d100`                                                                                                                    | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
| <0.1% |   2.2ms | `_munmap`                                                                                                                      | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
| <0.1% |   2.1ms | `fun_9d240`                                                                                                                    | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
| <0.1% |   2.0ms | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half`                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`                                               |
| <0.1% |   2.0ms | `_close`                                                                                                                       | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Third-party

|     % |    Time | Function                                                                                                                       | Location                                                                                                            |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| 48.8% |   2.77s | `regex_automata::hybrid::search::find_fwd_imp`                                                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`         |
| 34.3% |   1.95s | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked`                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`            |
|  2.3% | 128.3ms | `memchr::arch::generic::memchr::One<V>::count_raw`                                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`            |
|  1.1% |  63.9ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                         |
|  0.4% |  24.3ms | `memchr::arch::generic::memchr::One<V>::find_raw`                                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`            |
|  0.3% |  16.9ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask`       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                         |
| <0.1% |   2.0ms | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half`                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`         |
| <0.1% |   1.1ms | `regex_automata::meta::regex::Regex::search_half`                                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`            |
| <0.1% |   1.0ms | `encoding_rs_io::DecodeReaderBytesBuilder::build_with_buffer`                                                                  | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs`                    |
| <0.1% |   1.0ms | `regex_automata::nfa::thompson::compiler::Compiler::c_unicode_class`                                                           | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs` |
| <0.1% |   1.0ms | `regex_automata::nfa::thompson::builder::Builder::patch`                                                                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/builder.rs`  |
| <0.1% |   1.0ms | `regex_syntax::utf8::Utf8Sequence::as_slice`                                                                                   | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/utf8.rs`                     |
| <0.1% |   1.0ms | `memchr::arch::generic::memchr::One<V>::rfind_raw`                                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`            |

###### Standard library

|     % |    Time | Function                                                           | Location                                                                                                                                                  |
| ----: | ------: | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  2.0% | 112.0ms | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64`     | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                    |
|  1.9% | 106.5ms | `core::num::<impl u64>::count_ones`                                | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
|  1.6% |  91.5ms | `core::core_arch::arm_shared::neon::generated::vorrq_u8`           | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  1.3% |  75.5ms | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16`        | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.5% |  27.4ms | `core::core_arch::aarch64::neon::generated::vpmaxq_u8`             | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`    |
|  0.1% |   4.0ms | `std::io::stdio::Stderr::lock`                                     | `git:github.com/rust-lang/rust:library/std/src/io/stdio.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                      |
| <0.1% |   1.1ms | `core::core_arch::arm_shared::neon::generated::vceqq_u8`           | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
| <0.1% |   1.0ms | `core::mem::replace`                                               | `git:github.com/rust-lang/rust:library/core/src/mem/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                      |
| <0.1% |   1.0ms | `core::intrinsics::unlikely`                                       | `git:github.com/rust-lang/rust:library/core/src/intrinsics/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                               |
| <0.1% |   1.0ms | `std::sys::fd::unix::FileDesc::read`                               | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                   |
| <0.1% |   0.7ms | `<core::result::Result<T,E> as core::ops::try_trait::Try>::branch` | `git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                       |
| <0.1% |   0.2ms | `core::slice::memchr::memchr`                                      | `git:github.com/rust-lang/rust:library/core/src/slice/memchr.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                 |

###### Native

|     % |    Time | Function           | Location                               |
| ----: | ------: | ------------------ | -------------------------------------- |
|  4.5% | 258.1ms | `read`             | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |   5.4ms | `_open64`          | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |   3.0ms | `fun_9d100`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   2.2ms | `_munmap`          | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   2.1ms | `fun_9d240`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   2.0ms | `_close`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   2.0ms | `fun_7e380`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `fun_8e950`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `fun_1363d0`       | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `readlink`         | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `clock_gettime`    | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `fun_903f0`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `fun_7e424`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `clock_nanosleep`  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   0.5ms | `_open64_nocancel` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### Lines

Lines with the largest contribution to each function's self time.

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|     % |    Time | Location                                                                                                        |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------- |
| 49.1% |   1.36s | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:195` |
| 27.3% | 756.8ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:67`  |
| 20.8% | 575.8ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:197` |
|  2.3% |  63.8ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:217` |
|  0.4% |  10.2ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:210` |

###### `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % |  Time | Location                                                                                                      |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.95s | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs:1424` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % |    Time | Location                                                                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ |
| 98.5% | 126.4ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs:385` |
|  0.8% |   1.0ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs:382` |

###### `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Location                                                                                                                                   |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 100.0% | 112.0ms | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588:163` |

###### `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Location                                                                                                        |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------- |
| 100.0% | 106.5ms | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588:79` |

###### `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Location                                                                                                                                                        |
| -----: | -----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 91.5ms | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588:35117` |

###### `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Location                                                                                                                                                        |
| -----: | -----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 75.5ms | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588:62653` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|      % |   Time | Location                                                                                        |
| -----: | -----: | ----------------------------------------------------------------------------------------------- |
| 100.0% | 63.9ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs:318` |

###### `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Location                                                                                                                                                     |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 100.0% | 27.4ms | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588:16041` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % |   Time | Location                                                                                                     |
| ----: | -----: | ------------------------------------------------------------------------------------------------------------ |
| 95.9% | 23.3ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs:172` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|      % |   Time | Location                                                                                        |
| -----: | -----: | ----------------------------------------------------------------------------------------------- |
| 100.0% | 16.9ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs:327` |

###### `std::io::stdio::Stderr::lock` (`git:github.com/rust-lang/rust:library/std/src/io/stdio.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                 |
| -----: | ----: | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.0ms | `git:github.com/rust-lang/rust:library/std/src/io/stdio.rs:1159e78c4747b02ef996e55082b704c09b970588:997` |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|     % |  Time | Location                                                                                                        |
| ----: | ----: | --------------------------------------------------------------------------------------------------------------- |
| 50.5% | 1.0ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs:762` |
| 49.5% | 1.0ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs:733` |

###### `core::core_arch::arm_shared::neon::generated::vceqq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                                                                       |
| -----: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.1ms | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588:5034` |

###### `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`)

|      % |  Time | Location                                                                                                     |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------ |
| 100.0% | 1.1ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs:986` |

###### `encoding_rs_io::DecodeReaderBytesBuilder::build_with_buffer` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs`)

|      % |  Time | Location                                                                                             |
| -----: | ----: | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs:149` |

###### `core::mem::replace` (`git:github.com/rust-lang/rust:library/core/src/mem/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                 |
| -----: | ----: | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `git:github.com/rust-lang/rust:library/core/src/mem/mod.rs:1159e78c4747b02ef996e55082b704c09b970588:890` |

###### `regex_automata::nfa::thompson::compiler::Compiler::c_unicode_class` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs`)

|      % |  Time | Location                                                                                                                 |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------------------ |
| 100.0% | 1.0ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs:1464` |

###### `regex_automata::nfa::thompson::builder::Builder::patch` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/builder.rs`)

|      % |  Time | Location                                                                                                                |
| -----: | ----: | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/builder.rs:1149` |

###### `regex_syntax::utf8::Utf8Sequence::as_slice` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/utf8.rs`)

|      % |  Time | Location                                                                                            |
| -----: | ----: | --------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/utf8.rs:138` |

###### `core::intrinsics::unlikely` (`git:github.com/rust-lang/rust:library/core/src/intrinsics/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                        |
| -----: | ----: | --------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `git:github.com/rust-lang/rust:library/core/src/intrinsics/mod.rs:1159e78c4747b02ef996e55082b704c09b970588:444` |

###### `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                   |
| -----: | ----: | ---------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588:98` |

###### `<core::result::Result<T,E> as core::ops::try_trait::Try>::branch` (`git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                 |
| -----: | ----: | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 0.7ms | `git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588:2071` |

###### `core::slice::memchr::memchr` (`git:github.com/rust-lang/rust:library/core/src/slice/memchr.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                     |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------ |
| 100.0% | 0.2ms | `git:github.com/rust-lang/rust:library/core/src/slice/memchr.rs:1159e78c4747b02ef996e55082b704c09b970588:27` |

##### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % |  Time | Caller                                     | Location                                                                                                    |
| -----: | ----: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.77s | `regex_automata::hybrid::search::find_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % |  Time | Caller                                         | Location                                                                                                    |
| -----: | ----: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.95s | `regex_automata::hybrid::search::find_fwd_imp` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `read` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |    Time | Caller                               | Location                                                                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 258.1ms | `std::sys::fd::unix::FileDesc::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % |    Time | Caller                                                     | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 128.3ms | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Caller                                                                                                                                      | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 112.0ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Caller                                                                                | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 106.5ms | `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                                             | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% | 91.5ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                                                   | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% | 75.5ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|     % |   Time | Caller                                                                                                                       | Location                                                                                                 |
| ----: | -----: | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 98.4% | 62.9ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`              |
|  1.6% |  1.0ms | `memchr::arch::generic::memchr::One<V>::count_raw`                                                                           | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                                                                      | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 27.4ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % |   Time | Caller                                                    | Location                                                                                                      |
| -----: | -----: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 24.3ms | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|      % |   Time | Caller                                             | Location                                                                                                 |
| -----: | -----: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 16.9ms | `memchr::arch::generic::memchr::One<V>::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `grep_printer::standard::PreludeWriter<M,W>::write_separator` (`./crates/printer/src/standard.rs`)

|      % |  Time | Caller                                            | Location                           |
| -----: | ----: | ------------------------------------------------- | ---------------------------------- |
| 100.0% | 8.4ms | `grep_printer::standard::PreludeWriter<M,W>::end` | `./crates/printer/src/standard.rs` |

###### `_open64` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                                          | Location                                                                                                |
| -----: | ----: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.4ms | `std::sys::fs::unix::File::open_c::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::io::stdio::Stderr::lock` (`git:github.com/rust-lang/rust:library/std/src/io/stdio.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                              | Location                                                                                    |
| -----: | ----: | ----------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 4.0ms | `termcolor::IoStandardStream::lock` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/termcolor-1.4.1/src/lib.rs` |

###### `fun_9d100` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Caller            | Location                                                                                             |
| ----: | ----: | ----------------- | ---------------------------------------------------------------------------------------------------- |
| 66.7% | 2.0ms | `fun_91a90`       | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                               |
| 33.3% | 1.0ms | `core::ptr::copy` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `_munmap` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller       | Location                               |
| -----: | ----: | ------------ | -------------------------------------- |
| 100.0% | 2.2ms | `_libc_free` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_9d240` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller            | Location                                                                                             |
| -----: | ----: | ----------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `core::ptr::copy` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|      % |  Time | Caller                                            | Location                                                                                                 |
| -----: | ----: | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.0ms | `regex_automata::meta::regex::Regex::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs` |

###### `_close` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                                                         | Location                                                                                                |
| -----: | ----: | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.0ms | `<std::os::fd::owned::OwnedFd as core::ops::drop::Drop>::drop` | `git:github.com/rust-lang/rust:library/std/src/os/fd/owned.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_7e380` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller | Location                               |
| -----: | ----: | ------ | -------------------------------------- |
| 100.0% | 2.0ms | `read` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `core::core_arch::arm_shared::neon::generated::vceqq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                                                                                                | Location                                                                                    |
| -----: | ----: | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 1.1ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::cmpeq` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`)

|      % |  Time | Caller                                                                            | Location                        |
| -----: | ----: | --------------------------------------------------------------------------------- | ------------------------------- |
| 100.0% | 1.1ms | `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` | `./crates/regex/src/matcher.rs` |

###### `encoding_rs_io::DecodeReaderBytesBuilder::build_with_buffer` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs`)

|      % |  Time | Caller                                             | Location                                |
| -----: | ----: | -------------------------------------------------- | --------------------------------------- |
| 100.0% | 1.0ms | `grep_searcher::searcher::Searcher::search_reader` | `./crates/searcher/src/searcher/mod.rs` |

###### `fun_8e950` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 1.0ms | `fun_8ea20` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `core::mem::replace` (`git:github.com/rust-lang/rust:library/core/src/mem/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                          | Location                                                                                            |
| -----: | ----: | ------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `core::option::Option<T>::take` | `git:github.com/rust-lang/rust:library/core/src/option.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_1363d0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 1.0ms | `fun_7e424` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `readlink` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller     | Location                               |
| -----: | ----: | ---------- | -------------------------------------- |
| 100.0% | 1.0ms | `realpath` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `regex_automata::nfa::thompson::compiler::Compiler::c_unicode_class` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs`)

|      % |  Time | Caller                                                 | Location                                                                                                            |
| -----: | ----: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `regex_automata::nfa::thompson::compiler::Compiler::c` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs` |

###### `regex_automata::nfa::thompson::builder::Builder::patch` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/builder.rs`)

|      % |  Time | Caller                                                     | Location                                                                                                            |
| -----: | ----: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `regex_automata::nfa::thompson::compiler::Compiler::patch` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs` |

###### `regex_syntax::utf8::Utf8Sequence::as_slice` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/utf8.rs`)

|      % |  Time | Caller                                                                                   | Location                                                                                                            |
| -----: | ----: | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `regex_automata::nfa::thompson::compiler::Compiler::c_unicode_class_reverse_with_suffix` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs` |

###### `core::intrinsics::unlikely` (`git:github.com/rust-lang/rust:library/core/src/intrinsics/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                 | Location                                                                                                     |
| -----: | ----: | -------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 100.0% | 1.0ms | `core::num::<impl usize>::checked_mul` | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                           | Location                                                                                                |
| -----: | ----: | -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `std::sys::fs::unix::File::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `clock_gettime` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                                     | Location                                                                                                      |
| -----: | ----: | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `std::sys::pal::unix::time::Timespec::now` | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/time.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `memchr::arch::generic::memchr::One<V>::rfind_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % |  Time | Caller                                                     | Location                                                                                                      |
| -----: | ----: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `memchr::arch::aarch64::neon::memchr::One::rfind_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `fun_903f0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 1.0ms | `fun_90b50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_7e424` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller | Location                               |
| -----: | ----: | ------ | -------------------------------------- |
| 100.0% | 1.0ms | `read` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `clock_nanosleep` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 1.0ms | `nanosleep` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `<core::result::Result<T,E> as core::ops::try_trait::Try>::branch` (`git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                             | Location                                                                                                 |
| -----: | ----: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 0.7ms | `regex_automata::hybrid::dfa::DFA::try_search_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `_open64_nocancel` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller    | Location                               |
| -----: | ----: | --------- | -------------------------------------- |
| 100.0% | 0.5ms | `opendir` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `core::slice::memchr::memchr` (`git:github.com/rust-lang/rust:library/core/src/slice/memchr.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                        | Location                                                                                               |
| -----: | ----: | --------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 100.0% | 0.2ms | `core::ffi::c_str::CStr::from_bytes_with_nul` | `git:github.com/rust-lang/rust:library/core/src/ffi/c_str.rs:1159e78c4747b02ef996e55082b704c09b970588` |

#### Total time

Functions with the most time spent within the function and its callees.

|     % |  Time | Function                                                                                        | Location                                                                                                        |
| ----: | ----: | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 99.9% | 5.68s | `std::sys::backtrace::__rust_begin_short_backtrace`                                             | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`       |
| 99.9% | 5.68s | `std::panicking::catch_unwind::do_call`                                                         | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`           |
| 99.9% | 5.68s | `std::panicking::catch_unwind`                                                                  | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`           |
| 99.9% | 5.68s | `std::panic::catch_unwind`                                                                      | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`               |
| 99.8% | 5.68s | `std::sys::pal::unix::thread::Thread::new::thread_start`                                        | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588` |
| 99.8% | 5.68s | `fun_81d50`                                                                                     | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                          |
| 99.8% | 5.68s | `ignore::walk::Worker::run`                                                                     | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.8% | 5.68s | `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}`                      | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.8% | 5.68s | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}`                              | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`          |
| 99.8% | 5.68s | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`  |
| 99.8% | 5.68s | `std::thread::Builder::spawn_unchecked_::{{closure}}`                                           | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`          |
| 99.8% | 5.68s | `core::ops::function::FnOnce::call_once{{vtable.shim}}`                                         | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`       |
| 99.8% | 5.68s | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once`                      | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`             |
| 99.8% | 5.68s | `ignore::walk::Worker::run_one`                                                                 | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.8% | 5.67s | `rg::search_parallel::{{closure}}::{{closure}}`                                                 | `./crates/core/main.rs`                                                                                         |
| 99.8% | 5.67s | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut`                        | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`             |
| 99.8% | 5.67s | `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit`                          | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.7% | 5.67s | `rg::search::search_path`                                                                       | `./crates/core/search.rs`                                                                                       |
| 99.7% | 5.67s | `rg::search::SearchWorker<W>::search`                                                           | `./crates/core/search.rs`                                                                                       |
| 99.7% | 5.67s | `grep_searcher::searcher::Searcher::search_path`                                                | `./crates/searcher/src/searcher/mod.rs`                                                                         |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Third-party

|     % |    Time | Function                                                                                          | Location                                                                                                      |
| ----: | ------: | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 83.2% |   4.73s | `regex_automata::meta::regex::Regex::search_half`                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`      |
| 83.1% |   4.73s | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`   |
| 83.1% |   4.73s | `regex_automata::hybrid::dfa::DFA::try_search_fwd`                                                | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`      |
| 83.1% |   4.73s | `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd`                               | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`   |
| 83.1% |   4.73s | `regex_automata::hybrid::search::find_fwd_imp`                                                    | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`   |
| 83.1% |   4.73s | `regex_automata::hybrid::search::find_fwd`                                                        | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`   |
| 34.3% |   1.95s | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked`                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`      |
|  5.9% | 336.5ms | `memchr::arch::generic::memchr::One<V>::count_raw`                                                | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`      |
|  5.9% | 336.5ms | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl`                                        | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  5.9% | 336.5ms | `memchr::arch::aarch64::neon::memchr::One::count_raw`                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  5.9% | 336.5ms | `memchr::arch::aarch64::memchr::count_raw`                                                        | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`      |
|  5.9% | 336.5ms | `memchr::memchr::count_raw`                                                                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`                   |
|  5.9% | 336.5ms | `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}`          | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`                   |
|  5.9% | 336.5ms | `memchr::arch::generic::memchr::Iter::count`                                                      | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`      |
|  5.9% | 336.5ms | `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count`                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`                   |
|  5.5% | 312.0ms | `memchr::arch::generic::memchr::search_slice_with_raw`                                            | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`      |
|  5.5% | 310.0ms | `memchr::arch::generic::memchr::One<V>::find_raw`                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`      |
|  5.5% | 310.0ms | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl`                                         | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  5.5% | 310.0ms | `memchr::arch::aarch64::neon::memchr::One::find_raw`                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  5.5% | 310.0ms | `memchr::arch::aarch64::memchr::memchr_raw`                                                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`      |

###### Standard library

|     % |    Time | Function                                                                                        | Location                                                                                                                                                  |
| ----: | ------: | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 99.9% |   5.68s | `std::sys::backtrace::__rust_begin_short_backtrace`                                             | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                 |
| 99.9% |   5.68s | `std::panicking::catch_unwind::do_call`                                                         | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                     |
| 99.9% |   5.68s | `std::panicking::catch_unwind`                                                                  | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                     |
| 99.9% |   5.68s | `std::panic::catch_unwind`                                                                      | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                         |
| 99.8% |   5.68s | `std::sys::pal::unix::thread::Thread::new::thread_start`                                        | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`                                           |
| 99.8% |   5.68s | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}`                              | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                    |
| 99.8% |   5.68s | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`                                            |
| 99.8% |   5.68s | `std::thread::Builder::spawn_unchecked_::{{closure}}`                                           | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                    |
| 99.8% |   5.68s | `core::ops::function::FnOnce::call_once{{vtable.shim}}`                                         | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                 |
| 99.8% |   5.68s | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once`                      | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                       |
| 99.8% |   5.67s | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut`                        | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                       |
|  4.6% | 263.1ms | `std::sys::fd::unix::FileDesc::read`                                                            | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                   |
|  4.6% | 263.1ms | `std::sys::fs::unix::File::read`                                                                | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                   |
|  4.6% | 263.1ms | `<&std::fs::File as std::io::Read>::read`                                                       | `git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                            |
|  4.6% | 263.1ms | `std::io::impls::<impl std::io::Read for &mut R>::read`                                         | `git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                      |
|  2.0% | 112.0ms | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64`                                  | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                    |
|  1.9% | 106.5ms | `core::num::<impl u64>::count_ones`                                                             | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
|  1.6% |  91.5ms | `core::core_arch::arm_shared::neon::generated::vorrq_u8`                                        | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  1.3% |  75.5ms | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16`                                     | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.5% |  27.4ms | `core::core_arch::aarch64::neon::generated::vpmaxq_u8`                                          | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`    |

###### Native

|     % |    Time | Function           | Location                               |
| ----: | ------: | ------------------ | -------------------------------------- |
| 99.8% |   5.68s | `fun_81d50`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  4.6% | 262.1ms | `read`             | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |   5.4ms | `_open64`          | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |   4.2ms | `_libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |   4.2ms | `fun_276d0`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |   3.0ms | `fun_9d100`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |   3.0ms | `fun_91a90`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |   3.0ms | `realloc`          | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   2.2ms | `_munmap`          | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   2.2ms | `_libc_free`       | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   2.1ms | `fun_9d240`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   2.0ms | `fun_90b50`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   2.0ms | `fun_7e424`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   2.0ms | `_close`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   2.0ms | `fun_7e380`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `fun_8e950`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `fun_8ea20`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `malloc`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `fun_1363d0`       | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `readlink`         | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % |  Time | Caller                                                             | Location                                                                                               |
| ----: | ----: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| 99.9% | 5.68s | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.1% | 4.2ms | `std::rt::lang_start::{{closure}}`                                 | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`         |

###### `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                         | Location                                                                                              |
| -----: | ----: | ------------------------------ | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 5.68s | `std::panicking::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panicking::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                     | Location                                                                                          |
| -----: | ----: | -------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% | 5.68s | `std::panic::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % |  Time | Caller                                                | Location                                                                                               |
| ----: | ----: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 99.9% | 5.68s | `std::thread::Builder::spawn_unchecked_::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.1% | 4.2ms | `std::rt::lang_start_internal::{{closure}}`           | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`         |
|  0.1% | 4.2ms | `std::rt::lang_start_internal`                        | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`         |

###### `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 5.68s | `fun_81d50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `ignore::walk::Worker::run` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Caller                                                                     | Location                      |
| -----: | ----: | -------------------------------------------------------------------------- | ----------------------------- |
| 100.0% | 5.68s | `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` | `./crates/ignore/src/walk.rs` |

###### `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Caller                                              | Location                                                                                                  |
| -----: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.68s | `std::sys::backtrace::__rust_begin_short_backtrace` | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                                                                          | Location                                                                                                       |
| -----: | ----: | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.68s | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                  | Location                                                                                              |
| -----: | ----: | --------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 5.68s | `std::panicking::catch_unwind::do_call` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                                  | Location                                                                                                  |
| -----: | ----: | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.68s | `core::ops::function::FnOnce::call_once{{vtable.shim}}` | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                                                     | Location                                                                                            |
| -----: | ----: | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% | 5.68s | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                                   | Location                                                                                                        |
| -----: | ----: | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.68s | `std::sys::pal::unix::thread::Thread::new::thread_start` | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `ignore::walk::Worker::run_one` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Caller                      | Location                      |
| -----: | ----: | --------------------------- | ----------------------------- |
| 100.0% | 5.68s | `ignore::walk::Worker::run` | `./crates/ignore/src/walk.rs` |

###### `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`)

|      % |  Time | Caller                                                                   | Location                                                                                            |
| -----: | ----: | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| 100.0% | 5.67s | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                                                 | Location                      |
| -----: | ----: | ---------------------------------------------------------------------- | ----------------------------- |
| 100.0% | 5.67s | `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` | `./crates/ignore/src/walk.rs` |

###### `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Caller                          | Location                      |
| -----: | ----: | ------------------------------- | ----------------------------- |
| 100.0% | 5.67s | `ignore::walk::Worker::run_one` | `./crates/ignore/src/walk.rs` |

###### `rg::search::search_path` (`./crates/core/search.rs`)

|      % |  Time | Caller                                | Location                  |
| -----: | ----: | ------------------------------------- | ------------------------- |
| 100.0% | 5.67s | `rg::search::SearchWorker<W>::search` | `./crates/core/search.rs` |

###### `rg::search::SearchWorker<W>::search` (`./crates/core/search.rs`)

|      % |  Time | Caller                                          | Location                |
| -----: | ----: | ----------------------------------------------- | ----------------------- |
| 100.0% | 5.67s | `rg::search_parallel::{{closure}}::{{closure}}` | `./crates/core/main.rs` |

###### `grep_searcher::searcher::Searcher::search_path` (`./crates/searcher/src/searcher/mod.rs`)

|      % |  Time | Caller                    | Location                  |
| -----: | ----: | ------------------------- | ------------------------- |
| 100.0% | 5.67s | `rg::search::search_path` | `./crates/core/search.rs` |

###### `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`)

|      % |  Time | Caller                                                                            | Location                        |
| -----: | ----: | --------------------------------------------------------------------------------- | ------------------------------- |
| 100.0% | 4.73s | `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` | `./crates/regex/src/matcher.rs` |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|      % |  Time | Caller                                            | Location                                                                                                 |
| -----: | ----: | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.73s | `regex_automata::meta::regex::Regex::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs` |

###### `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % |  Time | Caller                                                              | Location                                                                                                    |
| -----: | ----: | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.73s | `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs` |

###### `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`)

|      % |  Time | Caller                                                                                            | Location                                                                                                    |
| -----: | ----: | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.73s | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs` |

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % |  Time | Caller                                     | Location                                                                                                    |
| -----: | ----: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.73s | `regex_automata::hybrid::search::find_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `regex_automata::hybrid::search::find_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % |  Time | Caller                                             | Location                                                                                                 |
| -----: | ----: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.73s | `regex_automata::hybrid::dfa::DFA::try_search_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % |  Time | Caller                                         | Location                                                                                                    |
| -----: | ----: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.95s | `regex_automata::hybrid::search::find_fwd_imp` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % |    Time | Caller                                                     | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 336.5ms | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Caller                                                | Location                                                                                                      |
| -----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 336.5ms | `memchr::arch::aarch64::neon::memchr::One::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Caller                                     | Location                                                                                                 |
| -----: | ------: | ------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 336.5ms | `memchr::arch::aarch64::memchr::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs` |

###### `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % |    Time | Caller                      | Location                                                                                    |
| -----: | ------: | --------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 336.5ms | `memchr::memchr::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % |    Time | Caller                                                                                   | Location                                                                                    |
| -----: | ------: | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 336.5ms | `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % |    Time | Caller                                       | Location                                                                                                 |
| -----: | ------: | -------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 336.5ms | `memchr::arch::generic::memchr::Iter::count` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % |    Time | Caller                                                                      | Location                                                                                    |
| -----: | ------: | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 336.5ms | `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % |    Time | Caller                        | Location                         |
| -----: | ------: | ----------------------------- | -------------------------------- |
| 100.0% | 336.5ms | `grep_searcher::lines::count` | `./crates/searcher/src/lines.rs` |

###### `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % |    Time | Caller                    | Location                                                                                    |
| ----: | ------: | ------------------------- | ------------------------------------------------------------------------------------------- |
| 99.4% | 310.0ms | `memchr::memchr::memchr`  | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |
|  0.6% |   2.0ms | `memchr::memchr::memrchr` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % |    Time | Caller                                                    | Location                                                                                                      |
| -----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 310.0ms | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Caller                                               | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 310.0ms | `memchr::arch::aarch64::neon::memchr::One::find_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Caller                                      | Location                                                                                                 |
| -----: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 310.0ms | `memchr::arch::aarch64::memchr::memchr_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs` |

###### `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % |    Time | Caller                       | Location                                                                                    |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 310.0ms | `memchr::memchr::memchr_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Caller                           | Location                                                                                                |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 263.1ms | `std::sys::fs::unix::File::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::sys::fs::unix::File::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Caller                                    | Location                                                                                       |
| -----: | ------: | ----------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% | 263.1ms | `<&std::fs::File as std::io::Read>::read` | `git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<&std::fs::File as std::io::Read>::read` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Caller                                                        | Location                                                                                          |
| -----: | ------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% | 263.1ms | `<encoding_rs_io::util::BomPeeker<R> as std::io::Read>::read` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs` |

###### `std::io::impls::<impl std::io::Read for &mut R>::read` (`git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Caller                                         | Location                               |
| -----: | ------: | ---------------------------------------------- | -------------------------------------- |
| 100.0% | 263.1ms | `grep_searcher::line_buffer::LineBuffer::fill` | `./crates/searcher/src/line_buffer.rs` |

###### `read` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |    Time | Caller                               | Location                                                                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 262.1ms | `std::sys::fd::unix::FileDesc::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Caller                                                                                                                                      | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 112.0ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Caller                                                                                | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 106.5ms | `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                                             | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% | 91.5ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                                                   | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% | 75.5ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                                                                      | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 27.4ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `_open64` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                                          | Location                                                                                                |
| -----: | ----: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.4ms | `std::sys::fs::unix::File::open_c::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `_libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller  | Location              |
| -----: | ----: | ------- | --------------------- |
| 100.0% | 4.2ms | `start` | `./target/release/rg` |

###### `fun_276d0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller             | Location                               |
| -----: | ----: | ------------------ | -------------------------------------- |
| 100.0% | 4.2ms | `_libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_9d100` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Caller            | Location                                                                                             |
| ----: | ----: | ----------------- | ---------------------------------------------------------------------------------------------------- |
| 66.7% | 2.0ms | `fun_91a90`       | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                               |
| 33.3% | 1.0ms | `core::ptr::copy` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_91a90` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller    | Location                               |
| -----: | ----: | --------- | -------------------------------------- |
| 100.0% | 3.0ms | `realloc` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `realloc` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                  | Location                                                                                            |
| -----: | ----: | ----------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% | 3.0ms | `alloc::alloc::realloc` | `git:github.com/rust-lang/rust:library/alloc/src/alloc.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `_munmap` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller       | Location                               |
| -----: | ----: | ------------ | -------------------------------------- |
| 100.0% | 2.2ms | `_libc_free` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_libc_free` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                  | Location                                                                                            |
| -----: | ----: | ----------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% | 2.2ms | `alloc::alloc::dealloc` | `git:github.com/rust-lang/rust:library/alloc/src/alloc.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_9d240` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller            | Location                                                                                             |
| -----: | ----: | ----------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `core::ptr::copy` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_90b50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Caller      | Location                               |
| ----: | ----: | ----------- | -------------------------------------- |
| 50.1% | 1.0ms | `malloc`    | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 49.9% | 1.0ms | `fun_91a90` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_7e424` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller | Location                               |
| -----: | ----: | ------ | -------------------------------------- |
| 100.0% | 2.0ms | `read` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_close` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                                                         | Location                                                                                                |
| -----: | ----: | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.0ms | `<std::os::fd::owned::OwnedFd as core::ops::drop::Drop>::drop` | `git:github.com/rust-lang/rust:library/std/src/os/fd/owned.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_7e380` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller | Location                               |
| -----: | ----: | ------ | -------------------------------------- |
| 100.0% | 2.0ms | `read` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_8e950` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 1.0ms | `fun_8ea20` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_8ea20` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 1.0ms | `fun_90b50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `malloc` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                | Location                                                                                            |
| -----: | ----: | --------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `alloc::alloc::alloc` | `git:github.com/rust-lang/rust:library/alloc/src/alloc.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_1363d0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 1.0ms | `fun_7e424` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `readlink` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller     | Location                               |
| -----: | ----: | ---------- | -------------------------------------- |
| 100.0% | 1.0ms | `realpath` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % |  Time | Callee                                                                     | Location                                                                                                  |
| ----: | ----: | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 99.9% | 5.68s | `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` | `./crates/ignore/src/walk.rs`                                                                             |
|  0.1% | 4.2ms | `core::ops::function::FnOnce::call_once`                                   | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % |  Time | Callee                                                                                          | Location                                                                                                       |
| ----: | ----: | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 99.9% | 5.68s | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.1% | 4.2ms | `core::ops::function::impls::<impl core::ops::function::FnOnce<A> for &F>::call_once`           | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`      |
|  0.1% | 4.2ms | `std::rt::lang_start_internal::{{closure}}`                                                     | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`                 |

###### `std::panicking::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                                  | Location                                                                                              |
| -----: | ----: | --------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 5.68s | `std::panicking::catch_unwind::do_call` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                         | Location                                                                                              |
| -----: | ----: | ------------------------------ | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 5.68s | `std::panicking::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                                                                     | Location                                                                                            |
| -----: | ----: | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% | 5.68s | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee                                                   | Location                                                                                                        |
| -----: | ----: | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.68s | `std::sys::pal::unix::thread::Thread::new::thread_start` | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `ignore::walk::Worker::run` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Callee                           | Location                      |
| -----: | ----: | -------------------------------- | ----------------------------- |
| 100.0% | 5.68s | `ignore::walk::Worker::run_one`  | `./crates/ignore/src/walk.rs` |
|  <0.1% | 1.0ms | `ignore::walk::Worker::get_work` | `./crates/ignore/src/walk.rs` |

###### `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Callee                      | Location                      |
| -----: | ----: | --------------------------- | ----------------------------- |
| 100.0% | 5.68s | `ignore::walk::Worker::run` | `./crates/ignore/src/walk.rs` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                                              | Location                                                                                                  |
| -----: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.68s | `std::sys::backtrace::__rust_begin_short_backtrace` | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                                                             | Location                                                                                               |
| -----: | ----: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| 100.0% | 5.68s | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                     | Location                                                                                          |
| -----: | ----: | -------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% | 5.68s | `std::panic::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                                                | Location                                                                                               |
| -----: | ----: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 100.0% | 5.68s | `std::thread::Builder::spawn_unchecked_::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                                                  | Location                                                                                                  |
| -----: | ----: | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.68s | `core::ops::function::FnOnce::call_once{{vtable.shim}}` | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `ignore::walk::Worker::run_one` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Callee                                                                 | Location                      |
| -----: | ----: | ---------------------------------------------------------------------- | ----------------------------- |
| 100.0% | 5.67s | `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` | `./crates/ignore/src/walk.rs` |
|  <0.1% | 0.5ms | `ignore::walk::Work::read_dir`                                         | `./crates/ignore/src/walk.rs` |

###### `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`)

|     % |  Time | Callee                                | Location                                                                                    |
| ----: | ----: | ------------------------------------- | ------------------------------------------------------------------------------------------- |
| 99.9% | 5.67s | `rg::search::SearchWorker<W>::search` | `./crates/core/search.rs`                                                                   |
|  0.1% | 4.0ms | `termcolor::BufferWriter::print`      | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/termcolor-1.4.1/src/lib.rs` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                                          | Location                |
| -----: | ----: | ----------------------------------------------- | ----------------------- |
| 100.0% | 5.67s | `rg::search_parallel::{{closure}}::{{closure}}` | `./crates/core/main.rs` |

###### `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Callee                                                                   | Location                                                                                            |
| -----: | ----: | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| 100.0% | 5.67s | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `rg::search::search_path` (`./crates/core/search.rs`)

|      % |  Time | Callee                                                | Location                                |
| -----: | ----: | ----------------------------------------------------- | --------------------------------------- |
| 100.0% | 5.67s | `grep_searcher::searcher::Searcher::search_path`      | `./crates/searcher/src/searcher/mod.rs` |
|  <0.1% | 1.0ms | `grep_printer::standard::Standard<W>::sink_with_path` | `./crates/printer/src/standard.rs`      |

###### `rg::search::SearchWorker<W>::search` (`./crates/core/search.rs`)

|      % |  Time | Callee                    | Location                  |
| -----: | ----: | ------------------------- | ------------------------- |
| 100.0% | 5.67s | `rg::search::search_path` | `./crates/core/search.rs` |

###### `grep_searcher::searcher::Searcher::search_path` (`./crates/searcher/src/searcher/mod.rs`)

|     % |  Time | Callee                                                      | Location                                                                                             |
| ----: | ----: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 99.9% | 5.66s | `grep_searcher::searcher::Searcher::search_file_maybe_path` | `./crates/searcher/src/searcher/mod.rs`                                                              |
|  0.1% | 5.4ms | `std::fs::File::open`                                       | `git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`       |
| <0.1% | 2.0ms | `core::ptr::drop_in_place<std::fs::File>`                   | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`)

|      % |  Time | Callee                                                                                            | Location                                                                                                    |
| -----: | ----: | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.73s | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs` |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|      % |  Time | Callee                                                              | Location                                                                                                    |
| -----: | ----: | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.73s | `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs` |

###### `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % |  Time | Callee                                                             | Location                                                                                                    |
| -----: | ----: | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.73s | `regex_automata::hybrid::search::find_fwd`                         | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |
|  <0.1% | 0.7ms | `<core::result::Result<T,E> as core::ops::try_trait::Try>::branch` | `git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588`         |

###### `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`)

|      % |  Time | Callee                                             | Location                                                                                                 |
| -----: | ----: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.73s | `regex_automata::hybrid::dfa::DFA::try_search_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|     % |  Time | Callee                                                            | Location                                                                                                 |
| ----: | ----: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 41.3% | 1.95s | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |
| <0.1% | 1.0ms | `regex_automata::hybrid::dfa::Cache::search_finish`               | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `regex_automata::hybrid::search::find_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % |  Time | Callee                                         | Location                                                                                                    |
| -----: | ----: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.73s | `regex_automata::hybrid::search::find_fwd_imp` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % |    Time | Callee                                                                                                                         | Location                                                                                    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 31.7% | 106.5ms | `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones`                                          | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
| 27.2% |  91.4ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask`       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
|  2.7% |   9.3ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned`   | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
|  0.3% |   1.0ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Callee                                             | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 336.5ms | `memchr::arch::generic::memchr::One<V>::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Callee                                                     | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 336.5ms | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % |    Time | Callee                                                | Location                                                                                                      |
| -----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 336.5ms | `memchr::arch::aarch64::neon::memchr::One::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % |    Time | Callee                                     | Location                                                                                                 |
| -----: | ------: | ------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 336.5ms | `memchr::arch::aarch64::memchr::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs` |

###### `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % |    Time | Callee                      | Location                                                                                    |
| -----: | ------: | --------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 336.5ms | `memchr::memchr::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % |    Time | Callee                                                                                   | Location                                                                                    |
| -----: | ------: | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 336.5ms | `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % |    Time | Callee                                       | Location                                                                                                 |
| -----: | ------: | -------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 336.5ms | `memchr::arch::generic::memchr::Iter::count` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % |    Time | Callee                                 | Location                                                                                    |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------------------------------------- |
| 99.4% | 310.0ms | `memchr::memchr::memchr::{{closure}}`  | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |
|  0.6% |   2.0ms | `memchr::memchr::memrchr::{{closure}}` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % |    Time | Callee                                                                                                                                      | Location                                                                                    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 45.0% | 139.4ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
| 29.5% |  91.5ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or`                          | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
| 17.3% |  53.6ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned`                | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
|  0.4% |   1.1ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::cmpeq`                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Callee                                            | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 310.0ms | `memchr::arch::generic::memchr::One<V>::find_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Callee                                                    | Location                                                                                                      |
| -----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 310.0ms | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % |    Time | Callee                                               | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 310.0ms | `memchr::arch::aarch64::neon::memchr::One::find_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % |    Time | Callee | Location                               |
| ----: | ------: | ------ | -------------------------------------- |
| 99.6% | 262.1ms | `read` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `std::sys::fs::unix::File::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Callee                               | Location                                                                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 263.1ms | `std::sys::fd::unix::FileDesc::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<&std::fs::File as std::io::Read>::read` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Callee                           | Location                                                                                                |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 263.1ms | `std::sys::fs::unix::File::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::io::impls::<impl std::io::Read for &mut R>::read` (`git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Callee                                                            | Location                                                                                         |
| -----: | ------: | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 263.1ms | `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs` |

###### `read` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|    % |  Time | Callee      | Location                               |
| ---: | ----: | ----------- | -------------------------------------- |
| 0.8% | 2.0ms | `fun_7e424` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 0.8% | 2.0ms | `fun_7e380` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 4.2ms | `fun_276d0` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_276d0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee | Location              |
| -----: | ----: | ------ | --------------------- |
| 100.0% | 4.2ms | `main` | `./target/release/rg` |

###### `fun_91a90` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Callee      | Location                               |
| ----: | ----: | ----------- | -------------------------------------- |
| 66.7% | 2.0ms | `fun_9d100` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 33.3% | 1.0ms | `fun_90b50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `realloc` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 3.0ms | `fun_91a90` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_libc_free` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee    | Location                               |
| -----: | ----: | --------- | -------------------------------------- |
| 100.0% | 2.2ms | `_munmap` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_90b50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Callee      | Location                               |
| ----: | ----: | ----------- | -------------------------------------- |
| 50.1% | 1.0ms | `fun_8ea20` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 49.9% | 1.0ms | `fun_903f0` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_7e424` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Callee       | Location                               |
| ----: | ----: | ------------ | -------------------------------------- |
| 50.1% | 1.0ms | `fun_1363d0` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_8ea20` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 1.0ms | `fun_8e950` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `malloc` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 1.0ms | `fun_90b50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

### Hottest call stacks

Call stacks with the most time spent in their leaf frame.

|     % |    Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 48.8% |   2.77s | `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`) ← `regex_automata::hybrid::search::find_fwd` ← `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`) ← `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`) ← `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` (`./crates/regex/src/matcher.rs`) ← `grep_matcher::Matcher::shortest_match` (`./crates/matcher/src/lib.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::find_candidate_line` (`./crates/regex/src/matcher.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` (`./crates/matcher/src/lib.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` ← `grep_searcher::searcher::core::Core<M,S>::find_by_line_fast` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 34.3% |   1.95s | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`) ← `regex_automata::hybrid::search::find_fwd` ← `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`) ← `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`) ← `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` (`./crates/regex/src/matcher.rs`) ← `grep_matcher::Matcher::shortest_match` (`./crates/matcher/src/lib.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::find_candidate_line` (`./crates/regex/src/matcher.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` (`./crates/matcher/src/lib.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` ← `grep_searcher::searcher::core::Core<M,S>::find_by_line_fast` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  4.5% | 258.1ms | `read` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::fs::unix::File::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<&std::fs::File as std::io::Read>::read` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<encoding_rs_io::util::BomPeeker<R> as std::io::Read>::read` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs`) ← `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs`) ← `std::io::impls::<impl std::io::Read for &mut R>::read` (`git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  2.1% | 119.7ms | `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  2.0% | 112.0ms | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  1.8% | 102.5ms | `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  1.6% |  91.5ms | `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.1% |  65.4ms | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.9% |  53.6ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned` ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.5% |  27.4ms | `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.4% |  24.3ms | `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.3% |  16.9ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  0.2% |   9.3ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned` ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.2% |   9.1ms | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::sink_matched` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                             |
|  0.2% |   8.6ms | `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::sink_matched` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  0.1% |   8.4ms | `grep_printer::standard::PreludeWriter<M,W>::write_separator` (`./crates/printer/src/standard.rs`) ← `grep_printer::standard::PreludeWriter<M,W>::end` ← `grep_printer::standard::StandardImpl<M,W>::write_prelude` ← `grep_printer::standard::StandardImpl<M,W>::sink_fast` ← `grep_printer::standard::StandardImpl<M,W>::sink` ← `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched` ← `<&mut S as grep_searcher::sink::Sink>::matched` (`./crates/searcher/src/sink.rs`) ← `grep_searcher::searcher::core::Core<M,S>::sink_matched` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.1% |   5.4ms | `_open64` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `std::sys::fs::unix::File::open_c::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::cvt_r` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::fs::unix::File::open_c` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::fs::unix::File::open::{{closure}}` ← `std::sys::pal::common::small_c_string::run_with_cstr_stack` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/common/small_c_string.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::common::small_c_string::run_with_cstr` ← `std::sys::pal::common::small_c_string::run_path_with_cstr` ← `std::sys::fs::unix::File::open` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::fs::OpenOptions::_open` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::fs::OpenOptions::open` ← `std::fs::File::open` ← `grep_searcher::searcher::Searcher::search_path` (`./crates/searcher/src/searcher/mod.rs`) ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.1% |   4.0ms | `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::sink_matched` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` ← `grep_searcher::searcher::Searcher::search_path` ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.1% |   4.0ms | `std::io::stdio::Stderr::lock` (`git:github.com/rust-lang/rust:library/std/src/io/stdio.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `termcolor::IoStandardStream::lock` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/termcolor-1.4.1/src/lib.rs`) ← `termcolor::BufferWriter::print` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| <0.1% |   2.2ms | `_munmap` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `_libc_free` ← `alloc::alloc::dealloc` (`git:github.com/rust-lang/rust:library/alloc/src/alloc.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::alloc::Global as core::alloc::Allocator>::deallocate` ← `alloc::raw_vec::RawVecInner<A>::deallocate` (`git:github.com/rust-lang/rust:library/alloc/src/raw_vec/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::raw_vec::RawVec<T,A> as core::ops::drop::Drop>::drop` ← `core::ptr::drop_in_place<alloc::raw_vec::RawVec<regex_automata::nfa::thompson::nfa::State>>` (`git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ptr::drop_in_place<alloc::vec::Vec<regex_automata::nfa::thompson::nfa::State>>` ← `core::ptr::drop_in_place<regex_automata::nfa::thompson::nfa::Inner>` ← `alloc::sync::Arc<T,A>::drop_slow` (`git:github.com/rust-lang/rust:library/alloc/src/sync.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ptr::drop_in_place<regex_automata::meta::strategy::Core>` (`git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ptr::drop_in_place<dyn regex_automata::util::prefilter::PrefilterI>` ← `alloc::sync::Arc<T,A>::drop_slow` (`git:github.com/rust-lang/rust:library/alloc/src/sync.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ptr::drop_in_place<alloc::boxed::Box<dyn core::ops::function::Fn<()>+Output = regex_automata::meta::regex::Cache+core::marker::Sync+core::panic::unwind_safe::RefUnwindSafe+core::marker::Send+core::panic::unwind_safe::UnwindSafe>>` (`git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ptr::drop_in_place<regex_automata::util::pool::inner::Pool<regex_automata::meta::regex::Cache,alloc::boxed::Box<dyn core::ops::function::Fn<()>+Output = regex_automata::meta::regex::Cache+core::marker::Sync+core::panic::unwind_safe::RefUnwindSafe+core::marker::Send+core::panic::unwind_safe::UnwindSafe>>>` ← `core::ptr::drop_in_place<alloc::boxed::Box<regex_automata::util::pool::inner::Pool<regex_automata::meta::regex::Cache,alloc::boxed::Box<dyn core::ops::function::Fn<()>+Output = regex_automata::meta::regex::Cache+core::marker::Sync+core::panic::unwind_safe::RefUnwindSafe+core::marker::Send+core::panic::unwind_safe::UnwindSafe>>>>` ← `core::ptr::drop_in_place<regex_automata::util::pool::Pool<regex_automata::meta::regex::Cache,alloc::boxed::Box<dyn core::ops::function::Fn<()>+Output = regex_automata::meta::regex::Cache+core::marker::Sync+core::panic::unwind_safe::RefUnwindSafe+core::marker::Send+core::panic::unwind_safe::UnwindSafe>>>` ← `core::ptr::drop_in_place<regex_automata::meta::regex::Regex>` ← `core::ptr::drop_in_place<grep_regex::matcher::RegexMatcher>` ← `core::ptr::drop_in_place<rg::search::PatternMatcher>` ← `core::ptr::drop_in_place<rg::search::SearchWorker<termcolor::Buffer>>` ← `rg::search_parallel` (`./crates/core/main.rs`) ← `rg::run` ← `rg::main` ← `core::ops::function::FnOnce::call_once` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::rt::lang_start::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::impls::<impl core::ops::function::FnOnce<A> for &F>::call_once` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::rt::lang_start_internal::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::rt::lang_start_internal` (`git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `main` (`./target/release/rg`) ← `fun_276d0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `_libc_start_main` ← `start` (`./target/release/rg`) |

## Sampling

### Hottest functions

#### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                                                                                                       | Location                                                                                                                                                  |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 47.1% |   2,140 | `regex_automata::hybrid::search::find_fwd_imp`                                                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`                                               |
| 35.3% |   1,605 | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked`                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`                                                  |
|  4.2% |     189 | `read`                                                                                                                         | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
|  2.3% |     104 | `memchr::arch::generic::memchr::One<V>::count_raw`                                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`                                                  |
|  2.2% |     101 | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64`                                                                 | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                    |
|  2.0% |      90 | `core::num::<impl u64>::count_ones`                                                                                            | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
|  1.8% |      81 | `core::core_arch::arm_shared::neon::generated::vorrq_u8`                                                                       | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  1.5% |      70 | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16`                                                                    | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  1.2% |      53 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                                                               |
|  0.5% |      24 | `core::core_arch::aarch64::neon::generated::vpmaxq_u8`                                                                         | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`    |
|  0.4% |      18 | `memchr::arch::generic::memchr::One<V>::find_raw`                                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`                                                  |
|  0.4% |      16 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask`       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                                                               |
|  0.1% |       5 | `_open64`                                                                                                                      | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
|  0.1% |       3 | `fun_9d100`                                                                                                                    | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
| <0.1% |       2 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half`                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`                                               |
| <0.1% |       2 | `_close`                                                                                                                       | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
| <0.1% |       2 | `fun_7e380`                                                                                                                    | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
| <0.1% |       2 | `std::io::stdio::Stderr::lock`                                                                                                 | `git:github.com/rust-lang/rust:library/std/src/io/stdio.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                      |
| <0.1% |       2 | `fun_9d240`                                                                                                                    | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
| <0.1% |       2 | `core::core_arch::arm_shared::neon::generated::vceqq_u8`                                                                       | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |

##### Categories

Categories accounting for at least 1.0% of self samples.

###### Third-party

|     % | Samples | Function                                                                                                                       | Location                                                                                                            |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| 47.1% |   2,140 | `regex_automata::hybrid::search::find_fwd_imp`                                                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`         |
| 35.3% |   1,605 | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked`                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`            |
|  2.3% |     104 | `memchr::arch::generic::memchr::One<V>::count_raw`                                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`            |
|  1.2% |      53 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                         |
|  0.4% |      18 | `memchr::arch::generic::memchr::One<V>::find_raw`                                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`            |
|  0.4% |      16 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask`       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                         |
| <0.1% |       2 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half`                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`         |
| <0.1% |       1 | `regex_automata::nfa::thompson::compiler::Compiler::c_unicode_class`                                                           | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs` |
| <0.1% |       1 | `regex_automata::nfa::thompson::builder::Builder::patch`                                                                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/builder.rs`  |
| <0.1% |       1 | `regex_syntax::utf8::Utf8Sequence::as_slice`                                                                                   | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/utf8.rs`                     |
| <0.1% |       1 | `regex_automata::meta::regex::Regex::search_half`                                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`            |
| <0.1% |       1 | `encoding_rs_io::DecodeReaderBytesBuilder::build_with_buffer`                                                                  | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs`                    |
| <0.1% |       1 | `memchr::arch::generic::memchr::One<V>::rfind_raw`                                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`            |

###### Standard library

|     % | Samples | Function                                                           | Location                                                                                                                                                  |
| ----: | ------: | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  2.2% |     101 | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64`     | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                    |
|  2.0% |      90 | `core::num::<impl u64>::count_ones`                                | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
|  1.8% |      81 | `core::core_arch::arm_shared::neon::generated::vorrq_u8`           | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  1.5% |      70 | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16`        | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.5% |      24 | `core::core_arch::aarch64::neon::generated::vpmaxq_u8`             | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`    |
| <0.1% |       2 | `std::io::stdio::Stderr::lock`                                     | `git:github.com/rust-lang/rust:library/std/src/io/stdio.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                      |
| <0.1% |       2 | `core::core_arch::arm_shared::neon::generated::vceqq_u8`           | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
| <0.1% |       1 | `std::sys::args::unix::imp::ARGV_INIT_ARRAY::init_wrapper`         | `git:github.com/rust-lang/rust:library/std/src/sys/args/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                 |
| <0.1% |       1 | `core::intrinsics::unlikely`                                       | `git:github.com/rust-lang/rust:library/core/src/intrinsics/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                               |
| <0.1% |       1 | `std::sys::fd::unix::FileDesc::read`                               | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                   |
| <0.1% |       1 | `core::slice::memchr::memchr`                                      | `git:github.com/rust-lang/rust:library/core/src/slice/memchr.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                 |
| <0.1% |       1 | `<core::result::Result<T,E> as core::ops::try_trait::Try>::branch` | `git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                       |
| <0.1% |       1 | `core::mem::replace`                                               | `git:github.com/rust-lang/rust:library/core/src/mem/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                      |

###### Native

|     % | Samples | Function           | Location                               |
| ----: | ------: | ------------------ | -------------------------------------- |
|  4.2% |     189 | `read`             | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       5 | `_open64`          | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       3 | `fun_9d100`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       2 | `_close`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       2 | `fun_7e380`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       2 | `fun_9d240`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `fun_903f0`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `fun_8e950`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `_munmap`          | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `_mmap`            | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `_open64_nocancel` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `fun_1363d0`       | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `fun_7e424`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `clock_gettime`    | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `readlink`         | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `clock_nanosleep`  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### Lines

Lines with the largest contribution to each function's self samples.

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|     % | Samples | Location                                                                                                        |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------- |
| 51.9% |   1,111 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:195` |
| 25.3% |     541 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:67`  |
| 20.0% |     429 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:197` |
|  2.0% |      43 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:217` |
|  0.5% |      10 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:210` |

###### `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % | Samples | Location                                                                                                      |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |   1,605 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs:1424` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % | Samples | Location                                                                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ |
| 98.1% |     102 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs:385` |
|  1.0% |       1 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs:382` |

###### `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                                                   |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 100.0% |     101 | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588:163` |

###### `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                        |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------- |
| 100.0% |      90 | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588:79` |

###### `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                                                                        |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% |      81 | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588:35117` |

###### `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                                                                        |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% |      70 | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588:62653` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|      % | Samples | Location                                                                                        |
| -----: | ------: | ----------------------------------------------------------------------------------------------- |
| 100.0% |      53 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs:318` |

###### `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                                                                     |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 100.0% |      24 | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588:16041` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % | Samples | Location                                                                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ |
| 94.4% |      17 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs:172` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|      % | Samples | Location                                                                                        |
| -----: | ------: | ----------------------------------------------------------------------------------------------- |
| 100.0% |      16 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs:327` |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|     % | Samples | Location                                                                                                        |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------- |
| 50.0% |       1 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs:762` |
| 50.0% |       1 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs:733` |

###### `std::io::stdio::Stderr::lock` (`git:github.com/rust-lang/rust:library/std/src/io/stdio.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `git:github.com/rust-lang/rust:library/std/src/io/stdio.rs:1159e78c4747b02ef996e55082b704c09b970588:997` |

###### `core::core_arch::arm_shared::neon::generated::vceqq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                                                                       |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588:5034` |

###### `regex_automata::nfa::thompson::compiler::Compiler::c_unicode_class` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs`)

|      % | Samples | Location                                                                                                                 |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs:1464` |

###### `regex_automata::nfa::thompson::builder::Builder::patch` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/builder.rs`)

|      % | Samples | Location                                                                                                                |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/builder.rs:1149` |

###### `regex_syntax::utf8::Utf8Sequence::as_slice` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/utf8.rs`)

|      % | Samples | Location                                                                                            |
| -----: | ------: | --------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/utf8.rs:138` |

###### `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`)

|      % | Samples | Location                                                                                                     |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs:986` |

###### `encoding_rs_io::DecodeReaderBytesBuilder::build_with_buffer` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs`)

|      % | Samples | Location                                                                                             |
| -----: | ------: | ---------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs:149` |

###### `std::sys::args::unix::imp::ARGV_INIT_ARRAY::init_wrapper` (`git:github.com/rust-lang/rust:library/std/src/sys/args/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                      |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/std/src/sys/args/unix.rs:1159e78c4747b02ef996e55082b704c09b970588:131` |

###### `core::intrinsics::unlikely` (`git:github.com/rust-lang/rust:library/core/src/intrinsics/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                        |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/core/src/intrinsics/mod.rs:1159e78c4747b02ef996e55082b704c09b970588:444` |

###### `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                   |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588:98` |

###### `core::slice::memchr::memchr` (`git:github.com/rust-lang/rust:library/core/src/slice/memchr.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                     |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/core/src/slice/memchr.rs:1159e78c4747b02ef996e55082b704c09b970588:27` |

###### `<core::result::Result<T,E> as core::ops::try_trait::Try>::branch` (`git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588:2071` |

###### `core::mem::replace` (`git:github.com/rust-lang/rust:library/core/src/mem/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/core/src/mem/mod.rs:1159e78c4747b02ef996e55082b704c09b970588:890` |

##### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % | Samples | Caller                                     | Location                                                                                                    |
| -----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   2,140 | `regex_automata::hybrid::search::find_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % | Samples | Caller                                         | Location                                                                                                    |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   1,605 | `regex_automata::hybrid::search::find_fwd_imp` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `read` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                               | Location                                                                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 100.0% |     189 | `std::sys::fd::unix::FileDesc::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % | Samples | Caller                                                     | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     104 | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                                                      | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |     101 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |      90 | `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                             | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% |      81 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                                   | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% |      70 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|     % | Samples | Caller                                                                                                                       | Location                                                                                                 |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 98.1% |      52 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`              |
|  1.9% |       1 | `memchr::arch::generic::memchr::One<V>::count_raw`                                                                           | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                                                      | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |      24 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % | Samples | Caller                                                    | Location                                                                                                      |
| -----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |      18 | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|      % | Samples | Caller                                             | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |      16 | `memchr::arch::generic::memchr::One<V>::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `_open64` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                          | Location                                                                                                |
| -----: | ------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       5 | `std::sys::fs::unix::File::open_c::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_9d100` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller            | Location                                                                                             |
| ----: | ------: | ----------------- | ---------------------------------------------------------------------------------------------------- |
| 66.7% |       2 | `fun_91a90`       | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                               |
| 33.3% |       1 | `core::ptr::copy` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|      % | Samples | Caller                                            | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `regex_automata::meta::regex::Regex::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs` |

###### `_close` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                         | Location                                                                                                |
| -----: | ------: | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `<std::os::fd::owned::OwnedFd as core::ops::drop::Drop>::drop` | `git:github.com/rust-lang/rust:library/std/src/os/fd/owned.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_7e380` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller | Location                               |
| -----: | ------: | ------ | -------------------------------------- |
| 100.0% |       2 | `read` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `std::io::stdio::Stderr::lock` (`git:github.com/rust-lang/rust:library/std/src/io/stdio.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                              | Location                                                                                    |
| -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `termcolor::IoStandardStream::lock` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/termcolor-1.4.1/src/lib.rs` |

###### `fun_9d240` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller            | Location                                                                                             |
| -----: | ------: | ----------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `core::ptr::copy` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::core_arch::arm_shared::neon::generated::vceqq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                                | Location                                                                                    |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::cmpeq` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `regex_automata::nfa::thompson::compiler::Compiler::c_unicode_class` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs`)

|      % | Samples | Caller                                                 | Location                                                                                                            |
| -----: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `regex_automata::nfa::thompson::compiler::Compiler::c` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs` |

###### `regex_automata::nfa::thompson::builder::Builder::patch` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/builder.rs`)

|      % | Samples | Caller                                                     | Location                                                                                                            |
| -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `regex_automata::nfa::thompson::compiler::Compiler::patch` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs` |

###### `regex_syntax::utf8::Utf8Sequence::as_slice` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/utf8.rs`)

|      % | Samples | Caller                                                                                   | Location                                                                                                            |
| -----: | ------: | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `regex_automata::nfa::thompson::compiler::Compiler::c_unicode_class_reverse_with_suffix` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs` |

###### `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`)

|      % | Samples | Caller                                                                            | Location                        |
| -----: | ------: | --------------------------------------------------------------------------------- | ------------------------------- |
| 100.0% |       1 | `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` | `./crates/regex/src/matcher.rs` |

###### `encoding_rs_io::DecodeReaderBytesBuilder::build_with_buffer` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs`)

|      % | Samples | Caller                                             | Location                                |
| -----: | ------: | -------------------------------------------------- | --------------------------------------- |
| 100.0% |       1 | `grep_searcher::searcher::Searcher::search_reader` | `./crates/searcher/src/searcher/mod.rs` |

###### `memchr::arch::generic::memchr::One<V>::rfind_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % | Samples | Caller                                                     | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `memchr::arch::aarch64::neon::memchr::One::rfind_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `std::sys::args::unix::imp::ARGV_INIT_ARRAY::init_wrapper` (`git:github.com/rust-lang/rust:library/std/src/sys/args/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller             | Location                               |
| -----: | ------: | ------------------ | -------------------------------------- |
| 100.0% |       1 | `_libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `core::intrinsics::unlikely` (`git:github.com/rust-lang/rust:library/core/src/intrinsics/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                 | Location                                                                                                     |
| -----: | ------: | -------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `core::num::<impl usize>::checked_mul` | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                           | Location                                                                                                |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `std::sys::fs::unix::File::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::slice::memchr::memchr` (`git:github.com/rust-lang/rust:library/core/src/slice/memchr.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                        | Location                                                                                               |
| -----: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `core::ffi::c_str::CStr::from_bytes_with_nul` | `git:github.com/rust-lang/rust:library/core/src/ffi/c_str.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<core::result::Result<T,E> as core::ops::try_trait::Try>::branch` (`git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                             | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `regex_automata::hybrid::dfa::DFA::try_search_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `core::mem::replace` (`git:github.com/rust-lang/rust:library/core/src/mem/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                          | Location                                                                                            |
| -----: | ------: | ------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `core::option::Option<T>::take` | `git:github.com/rust-lang/rust:library/core/src/option.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_903f0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       1 | `fun_90b50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_8e950` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       1 | `fun_8ea20` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_munmap` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller       | Location                               |
| -----: | ------: | ------------ | -------------------------------------- |
| 100.0% |       1 | `_libc_free` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_mmap` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                | Location                                                                                                                |
| -----: | ------: | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `std::sys::pal::unix::stack_overflow::imp::get_stack` | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/stack_overflow.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `_open64_nocancel` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller    | Location                               |
| -----: | ------: | --------- | -------------------------------------- |
| 100.0% |       1 | `opendir` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_1363d0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       1 | `fun_7e424` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_7e424` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller | Location                               |
| -----: | ------: | ------ | -------------------------------------- |
| 100.0% |       1 | `read` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `clock_gettime` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                     | Location                                                                                                      |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `std::sys::pal::unix::time::Timespec::now` | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/time.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `readlink` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller     | Location                               |
| -----: | ------: | ---------- | -------------------------------------- |
| 100.0% |       1 | `realpath` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `clock_nanosleep` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       1 | `nanosleep` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

#### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                                                                        | Location                                                                                                        |
| ----: | ------: | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 99.8% |   4,534 | `std::sys::backtrace::__rust_begin_short_backtrace`                                             | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`       |
| 99.8% |   4,534 | `std::panicking::catch_unwind::do_call`                                                         | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`           |
| 99.8% |   4,534 | `std::panicking::catch_unwind`                                                                  | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`           |
| 99.8% |   4,534 | `std::panic::catch_unwind`                                                                      | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`               |
| 99.8% |   4,532 | `std::sys::pal::unix::thread::Thread::new::thread_start`                                        | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588` |
| 99.8% |   4,532 | `fun_81d50`                                                                                     | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                          |
| 99.7% |   4,531 | `ignore::walk::Worker::run`                                                                     | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.7% |   4,531 | `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}`                      | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.7% |   4,531 | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}`                              | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`          |
| 99.7% |   4,531 | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`  |
| 99.7% |   4,531 | `std::thread::Builder::spawn_unchecked_::{{closure}}`                                           | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`          |
| 99.7% |   4,531 | `core::ops::function::FnOnce::call_once{{vtable.shim}}`                                         | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`       |
| 99.7% |   4,531 | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once`                      | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`             |
| 99.7% |   4,530 | `ignore::walk::Worker::run_one`                                                                 | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.7% |   4,529 | `rg::search_parallel::{{closure}}::{{closure}}`                                                 | `./crates/core/main.rs`                                                                                         |
| 99.7% |   4,529 | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut`                        | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`             |
| 99.7% |   4,529 | `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit`                          | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.6% |   4,527 | `rg::search::search_path`                                                                       | `./crates/core/search.rs`                                                                                       |
| 99.6% |   4,527 | `rg::search::SearchWorker<W>::search`                                                           | `./crates/core/search.rs`                                                                                       |
| 99.6% |   4,526 | `grep_searcher::searcher::Searcher::search_path`                                                | `./crates/searcher/src/searcher/mod.rs`                                                                         |

##### Categories

Categories accounting for at least 1.0% of self samples.

###### Third-party

|     % | Samples | Function                                                                                          | Location                                                                                                      |
| ----: | ------: | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 82.5% |   3,750 | `regex_automata::meta::regex::Regex::search_half`                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`      |
| 82.5% |   3,749 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`   |
| 82.5% |   3,747 | `regex_automata::hybrid::dfa::DFA::try_search_fwd`                                                | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`      |
| 82.5% |   3,747 | `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd`                               | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`   |
| 82.5% |   3,746 | `regex_automata::hybrid::search::find_fwd_imp`                                                    | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`   |
| 82.5% |   3,746 | `regex_automata::hybrid::search::find_fwd`                                                        | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`   |
| 35.3% |   1,605 | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked`                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`      |
|  6.4% |     289 | `memchr::arch::generic::memchr::One<V>::count_raw`                                                | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`      |
|  6.4% |     289 | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl`                                        | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  6.4% |     289 | `memchr::arch::aarch64::neon::memchr::One::count_raw`                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  6.4% |     289 | `memchr::arch::aarch64::memchr::count_raw`                                                        | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`      |
|  6.4% |     289 | `memchr::memchr::count_raw`                                                                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`                   |
|  6.4% |     289 | `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}`          | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`                   |
|  6.4% |     289 | `memchr::arch::generic::memchr::Iter::count`                                                      | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`      |
|  6.4% |     289 | `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count`                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`                   |
|  6.0% |     271 | `memchr::arch::generic::memchr::search_slice_with_raw`                                            | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`      |
|  5.9% |     269 | `memchr::arch::generic::memchr::One<V>::find_raw`                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`      |
|  5.9% |     269 | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl`                                         | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  5.9% |     269 | `memchr::arch::aarch64::neon::memchr::One::find_raw`                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  5.9% |     269 | `memchr::arch::aarch64::memchr::memchr_raw`                                                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`      |

###### Standard library

|     % | Samples | Function                                                                                        | Location                                                                                                                                                  |
| ----: | ------: | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 99.8% |   4,534 | `std::sys::backtrace::__rust_begin_short_backtrace`                                             | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                 |
| 99.8% |   4,534 | `std::panicking::catch_unwind::do_call`                                                         | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                     |
| 99.8% |   4,534 | `std::panicking::catch_unwind`                                                                  | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                     |
| 99.8% |   4,534 | `std::panic::catch_unwind`                                                                      | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                         |
| 99.8% |   4,532 | `std::sys::pal::unix::thread::Thread::new::thread_start`                                        | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`                                           |
| 99.7% |   4,531 | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}`                              | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                    |
| 99.7% |   4,531 | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`                                            |
| 99.7% |   4,531 | `std::thread::Builder::spawn_unchecked_::{{closure}}`                                           | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                    |
| 99.7% |   4,531 | `core::ops::function::FnOnce::call_once{{vtable.shim}}`                                         | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                 |
| 99.7% |   4,531 | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once`                      | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                       |
| 99.7% |   4,529 | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut`                        | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                       |
|  4.3% |     194 | `std::sys::fd::unix::FileDesc::read`                                                            | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                   |
|  4.3% |     194 | `std::sys::fs::unix::File::read`                                                                | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                   |
|  4.3% |     194 | `<&std::fs::File as std::io::Read>::read`                                                       | `git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                            |
|  4.3% |     194 | `std::io::impls::<impl std::io::Read for &mut R>::read`                                         | `git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                      |
|  2.2% |     101 | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64`                                  | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                    |
|  2.0% |      90 | `core::num::<impl u64>::count_ones`                                                             | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
|  1.8% |      81 | `core::core_arch::arm_shared::neon::generated::vorrq_u8`                                        | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  1.5% |      70 | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16`                                     | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.5% |      24 | `core::core_arch::aarch64::neon::generated::vpmaxq_u8`                                          | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`    |

###### Native

|     % | Samples | Function           | Location                               |
| ----: | ------: | ------------------ | -------------------------------------- |
| 99.8% |   4,532 | `fun_81d50`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  4.2% |     193 | `read`             | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       5 | `_open64`          | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       4 | `_libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       3 | `fun_91a90`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       3 | `realloc`          | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       3 | `fun_276d0`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       3 | `fun_9d100`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       2 | `fun_90b50`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       2 | `fun_7e424`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       2 | `_close`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       2 | `fun_7e380`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       2 | `fun_9d240`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `fun_903f0`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `fun_8e950`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `fun_8ea20`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `malloc`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `_munmap`          | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `_libc_free`       | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `_mmap`            | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % | Samples | Caller                                                             | Location                                                                                               |
| ----: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| 99.9% |   4,531 | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.1% |       3 | `std::rt::lang_start::{{closure}}`                                 | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`         |

###### `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                         | Location                                                                                              |
| -----: | ------: | ------------------------------ | ----------------------------------------------------------------------------------------------------- |
| 100.0% |   4,534 | `std::panicking::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panicking::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                     | Location                                                                                          |
| -----: | ------: | -------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |   4,534 | `std::panic::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % | Samples | Caller                                                | Location                                                                                               |
| ----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 99.9% |   4,531 | `std::thread::Builder::spawn_unchecked_::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.1% |       3 | `std::rt::lang_start_internal::{{closure}}`           | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`         |
|  0.1% |       3 | `std::rt::lang_start_internal`                        | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`         |

###### `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |   4,532 | `fun_81d50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `ignore::walk::Worker::run` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Caller                                                                     | Location                      |
| -----: | ------: | -------------------------------------------------------------------------- | ----------------------------- |
| 100.0% |   4,531 | `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` | `./crates/ignore/src/walk.rs` |

###### `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Caller                                              | Location                                                                                                  |
| -----: | ------: | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |   4,531 | `std::sys::backtrace::__rust_begin_short_backtrace` | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                          | Location                                                                                                       |
| -----: | ------: | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 100.0% |   4,531 | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                  | Location                                                                                              |
| -----: | ------: | --------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |   4,531 | `std::panicking::catch_unwind::do_call` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                  | Location                                                                                                  |
| -----: | ------: | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |   4,531 | `core::ops::function::FnOnce::call_once{{vtable.shim}}` | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                     | Location                                                                                            |
| -----: | ------: | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |   4,531 | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                   | Location                                                                                                        |
| -----: | ------: | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 100.0% |   4,531 | `std::sys::pal::unix::thread::Thread::new::thread_start` | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `ignore::walk::Worker::run_one` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Caller                      | Location                      |
| -----: | ------: | --------------------------- | ----------------------------- |
| 100.0% |   4,530 | `ignore::walk::Worker::run` | `./crates/ignore/src/walk.rs` |

###### `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`)

|      % | Samples | Caller                                                                   | Location                                                                                            |
| -----: | ------: | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| 100.0% |   4,529 | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                 | Location                      |
| -----: | ------: | ---------------------------------------------------------------------- | ----------------------------- |
| 100.0% |   4,529 | `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` | `./crates/ignore/src/walk.rs` |

###### `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Caller                          | Location                      |
| -----: | ------: | ------------------------------- | ----------------------------- |
| 100.0% |   4,529 | `ignore::walk::Worker::run_one` | `./crates/ignore/src/walk.rs` |

###### `rg::search::search_path` (`./crates/core/search.rs`)

|      % | Samples | Caller                                | Location                  |
| -----: | ------: | ------------------------------------- | ------------------------- |
| 100.0% |   4,527 | `rg::search::SearchWorker<W>::search` | `./crates/core/search.rs` |

###### `rg::search::SearchWorker<W>::search` (`./crates/core/search.rs`)

|      % | Samples | Caller                                          | Location                |
| -----: | ------: | ----------------------------------------------- | ----------------------- |
| 100.0% |   4,527 | `rg::search_parallel::{{closure}}::{{closure}}` | `./crates/core/main.rs` |

###### `grep_searcher::searcher::Searcher::search_path` (`./crates/searcher/src/searcher/mod.rs`)

|      % | Samples | Caller                    | Location                  |
| -----: | ------: | ------------------------- | ------------------------- |
| 100.0% |   4,526 | `rg::search::search_path` | `./crates/core/search.rs` |

###### `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`)

|      % | Samples | Caller                                                                            | Location                        |
| -----: | ------: | --------------------------------------------------------------------------------- | ------------------------------- |
| 100.0% |   3,750 | `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` | `./crates/regex/src/matcher.rs` |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|      % | Samples | Caller                                            | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,749 | `regex_automata::meta::regex::Regex::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs` |

###### `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % | Samples | Caller                                                              | Location                                                                                                    |
| -----: | ------: | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,747 | `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs` |

###### `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`)

|      % | Samples | Caller                                                                                            | Location                                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,747 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs` |

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % | Samples | Caller                                     | Location                                                                                                    |
| -----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,746 | `regex_automata::hybrid::search::find_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `regex_automata::hybrid::search::find_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % | Samples | Caller                                             | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,746 | `regex_automata::hybrid::dfa::DFA::try_search_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % | Samples | Caller                                         | Location                                                                                                    |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   1,605 | `regex_automata::hybrid::search::find_fwd_imp` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % | Samples | Caller                                                     | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     289 | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Caller                                                | Location                                                                                                      |
| -----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     289 | `memchr::arch::aarch64::neon::memchr::One::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Caller                                     | Location                                                                                                 |
| -----: | ------: | ------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% |     289 | `memchr::arch::aarch64::memchr::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs` |

###### `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % | Samples | Caller                      | Location                                                                                    |
| -----: | ------: | --------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |     289 | `memchr::memchr::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % | Samples | Caller                                                                                   | Location                                                                                    |
| -----: | ------: | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |     289 | `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % | Samples | Caller                                       | Location                                                                                                 |
| -----: | ------: | -------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |     289 | `memchr::arch::generic::memchr::Iter::count` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % | Samples | Caller                                                                      | Location                                                                                    |
| -----: | ------: | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |     289 | `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % | Samples | Caller                        | Location                         |
| -----: | ------: | ----------------------------- | -------------------------------- |
| 100.0% |     289 | `grep_searcher::lines::count` | `./crates/searcher/src/lines.rs` |

###### `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % | Samples | Caller                    | Location                                                                                    |
| ----: | ------: | ------------------------- | ------------------------------------------------------------------------------------------- |
| 99.3% |     269 | `memchr::memchr::memchr`  | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |
|  0.7% |       2 | `memchr::memchr::memrchr` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % | Samples | Caller                                                    | Location                                                                                                      |
| -----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     269 | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Caller                                               | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     269 | `memchr::arch::aarch64::neon::memchr::One::find_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Caller                                      | Location                                                                                                 |
| -----: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |     269 | `memchr::arch::aarch64::memchr::memchr_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs` |

###### `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % | Samples | Caller                       | Location                                                                                    |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |     269 | `memchr::memchr::memchr_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                           | Location                                                                                                |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |     194 | `std::sys::fs::unix::File::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::sys::fs::unix::File::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                    | Location                                                                                       |
| -----: | ------: | ----------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |     194 | `<&std::fs::File as std::io::Read>::read` | `git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<&std::fs::File as std::io::Read>::read` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                        | Location                                                                                          |
| -----: | ------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |     194 | `<encoding_rs_io::util::BomPeeker<R> as std::io::Read>::read` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs` |

###### `std::io::impls::<impl std::io::Read for &mut R>::read` (`git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                         | Location                               |
| -----: | ------: | ---------------------------------------------- | -------------------------------------- |
| 100.0% |     194 | `grep_searcher::line_buffer::LineBuffer::fill` | `./crates/searcher/src/line_buffer.rs` |

###### `read` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                               | Location                                                                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 100.0% |     193 | `std::sys::fd::unix::FileDesc::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                                                      | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |     101 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |      90 | `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                             | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% |      81 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                                   | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% |      70 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                                                      | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |      24 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `_open64` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                          | Location                                                                                                |
| -----: | ------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       5 | `std::sys::fs::unix::File::open_c::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `_libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller  | Location              |
| -----: | ------: | ------- | --------------------- |
| 100.0% |       4 | `start` | `./target/release/rg` |

###### `fun_91a90` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller    | Location                               |
| -----: | ------: | --------- | -------------------------------------- |
| 100.0% |       3 | `realloc` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `realloc` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                  | Location                                                                                            |
| -----: | ------: | ----------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |       3 | `alloc::alloc::realloc` | `git:github.com/rust-lang/rust:library/alloc/src/alloc.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_276d0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller             | Location                               |
| -----: | ------: | ------------------ | -------------------------------------- |
| 100.0% |       3 | `_libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_9d100` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller            | Location                                                                                             |
| ----: | ------: | ----------------- | ---------------------------------------------------------------------------------------------------- |
| 66.7% |       2 | `fun_91a90`       | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                               |
| 33.3% |       1 | `core::ptr::copy` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_90b50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller      | Location                               |
| ----: | ------: | ----------- | -------------------------------------- |
| 50.0% |       1 | `fun_91a90` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 50.0% |       1 | `malloc`    | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_7e424` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller | Location                               |
| -----: | ------: | ------ | -------------------------------------- |
| 100.0% |       2 | `read` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_close` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                         | Location                                                                                                |
| -----: | ------: | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `<std::os::fd::owned::OwnedFd as core::ops::drop::Drop>::drop` | `git:github.com/rust-lang/rust:library/std/src/os/fd/owned.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_7e380` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller | Location                               |
| -----: | ------: | ------ | -------------------------------------- |
| 100.0% |       2 | `read` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_9d240` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller            | Location                                                                                             |
| -----: | ------: | ----------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `core::ptr::copy` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_903f0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       1 | `fun_90b50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_8e950` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       1 | `fun_8ea20` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_8ea20` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       1 | `fun_90b50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `malloc` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                | Location                                                                                            |
| -----: | ------: | --------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `alloc::alloc::alloc` | `git:github.com/rust-lang/rust:library/alloc/src/alloc.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `_munmap` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller       | Location                               |
| -----: | ------: | ------------ | -------------------------------------- |
| 100.0% |       1 | `_libc_free` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_libc_free` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                  | Location                                                                                            |
| -----: | ------: | ----------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `alloc::alloc::dealloc` | `git:github.com/rust-lang/rust:library/alloc/src/alloc.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `_mmap` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                | Location                                                                                                                |
| -----: | ------: | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `std::sys::pal::unix::stack_overflow::imp::get_stack` | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/stack_overflow.rs:1159e78c4747b02ef996e55082b704c09b970588` |

##### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % | Samples | Callee                                                                     | Location                                                                                                  |
| ----: | ------: | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 99.9% |   4,531 | `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` | `./crates/ignore/src/walk.rs`                                                                             |
|  0.1% |       3 | `core::ops::function::FnOnce::call_once`                                   | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % | Samples | Callee                                                                                          | Location                                                                                                       |
| ----: | ------: | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 99.9% |   4,531 | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.1% |       3 | `core::ops::function::impls::<impl core::ops::function::FnOnce<A> for &F>::call_once`           | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`      |
|  0.1% |       3 | `std::rt::lang_start_internal::{{closure}}`                                                     | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`                 |

###### `std::panicking::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                  | Location                                                                                              |
| -----: | ------: | --------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |   4,534 | `std::panicking::catch_unwind::do_call` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                         | Location                                                                                              |
| -----: | ------: | ------------------------------ | ----------------------------------------------------------------------------------------------------- |
| 100.0% |   4,534 | `std::panicking::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                                                     | Location                                                                                                                |
| -----: | ------: | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% |   4,531 | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`                     |
|  <0.1% |       1 | `std::sys::pal::unix::stack_overflow::Handler::new`                        | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/stack_overflow.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee                                                   | Location                                                                                                        |
| -----: | ------: | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 100.0% |   4,532 | `std::sys::pal::unix::thread::Thread::new::thread_start` | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `ignore::walk::Worker::run` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Callee                           | Location                      |
| -----: | ------: | -------------------------------- | ----------------------------- |
| 100.0% |   4,530 | `ignore::walk::Worker::run_one`  | `./crates/ignore/src/walk.rs` |
|  <0.1% |       1 | `ignore::walk::Worker::get_work` | `./crates/ignore/src/walk.rs` |

###### `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Callee                      | Location                      |
| -----: | ------: | --------------------------- | ----------------------------- |
| 100.0% |   4,531 | `ignore::walk::Worker::run` | `./crates/ignore/src/walk.rs` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                              | Location                                                                                                  |
| -----: | ------: | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |   4,531 | `std::sys::backtrace::__rust_begin_short_backtrace` | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                                             | Location                                                                                               |
| -----: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| 100.0% |   4,531 | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                     | Location                                                                                          |
| -----: | ------: | -------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |   4,531 | `std::panic::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                                | Location                                                                                               |
| -----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 100.0% |   4,531 | `std::thread::Builder::spawn_unchecked_::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                                  | Location                                                                                                  |
| -----: | ------: | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |   4,531 | `core::ops::function::FnOnce::call_once{{vtable.shim}}` | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `ignore::walk::Worker::run_one` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Callee                                                                 | Location                      |
| -----: | ------: | ---------------------------------------------------------------------- | ----------------------------- |
| 100.0% |   4,529 | `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` | `./crates/ignore/src/walk.rs` |
|  <0.1% |       1 | `ignore::walk::Work::read_dir`                                         | `./crates/ignore/src/walk.rs` |

###### `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`)

|      % | Samples | Callee                                | Location                                                                                    |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |   4,527 | `rg::search::SearchWorker<W>::search` | `./crates/core/search.rs`                                                                   |
|  <0.1% |       2 | `termcolor::BufferWriter::print`      | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/termcolor-1.4.1/src/lib.rs` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                          | Location                |
| -----: | ------: | ----------------------------------------------- | ----------------------- |
| 100.0% |   4,529 | `rg::search_parallel::{{closure}}::{{closure}}` | `./crates/core/main.rs` |

###### `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Callee                                                                   | Location                                                                                            |
| -----: | ------: | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| 100.0% |   4,529 | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `rg::search::search_path` (`./crates/core/search.rs`)

|      % | Samples | Callee                                                | Location                                |
| -----: | ------: | ----------------------------------------------------- | --------------------------------------- |
| 100.0% |   4,526 | `grep_searcher::searcher::Searcher::search_path`      | `./crates/searcher/src/searcher/mod.rs` |
|  <0.1% |       1 | `grep_printer::standard::Standard<W>::sink_with_path` | `./crates/printer/src/standard.rs`      |

###### `rg::search::SearchWorker<W>::search` (`./crates/core/search.rs`)

|      % | Samples | Callee                    | Location                  |
| -----: | ------: | ------------------------- | ------------------------- |
| 100.0% |   4,527 | `rg::search::search_path` | `./crates/core/search.rs` |

###### `grep_searcher::searcher::Searcher::search_path` (`./crates/searcher/src/searcher/mod.rs`)

|     % | Samples | Callee                                                      | Location                                                                                             |
| ----: | ------: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 99.8% |   4,519 | `grep_searcher::searcher::Searcher::search_file_maybe_path` | `./crates/searcher/src/searcher/mod.rs`                                                              |
|  0.1% |       5 | `std::fs::File::open`                                       | `git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`       |
| <0.1% |       2 | `core::ptr::drop_in_place<std::fs::File>`                   | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`)

|      % | Samples | Callee                                                                                            | Location                                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,749 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs` |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|     % | Samples | Callee                                                              | Location                                                                                                    |
| ----: | ------: | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 99.9% |   3,747 | `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs` |

###### `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % | Samples | Callee                                                             | Location                                                                                                    |
| -----: | ------: | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,746 | `regex_automata::hybrid::search::find_fwd`                         | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |
|  <0.1% |       1 | `<core::result::Result<T,E> as core::ops::try_trait::Try>::branch` | `git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588`         |

###### `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`)

|      % | Samples | Callee                                             | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,747 | `regex_automata::hybrid::dfa::DFA::try_search_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|     % | Samples | Callee                                                            | Location                                                                                                 |
| ----: | ------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 42.8% |   1,605 | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |
| <0.1% |       1 | `regex_automata::hybrid::dfa::Cache::search_finish`               | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `regex_automata::hybrid::search::find_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % | Samples | Callee                                         | Location                                                                                                    |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,746 | `regex_automata::hybrid::search::find_fwd_imp` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % | Samples | Callee                                                                                                                         | Location                                                                                    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 31.1% |      90 | `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones`                                          | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
| 29.4% |      85 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask`       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
|  3.1% |       9 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned`   | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
|  0.3% |       1 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Callee                                             | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |     289 | `memchr::arch::generic::memchr::One<V>::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Callee                                                     | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     289 | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % | Samples | Callee                                                | Location                                                                                                      |
| -----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     289 | `memchr::arch::aarch64::neon::memchr::One::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % | Samples | Callee                                     | Location                                                                                                 |
| -----: | ------: | ------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% |     289 | `memchr::arch::aarch64::memchr::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs` |

###### `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % | Samples | Callee                      | Location                                                                                    |
| -----: | ------: | --------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |     289 | `memchr::memchr::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % | Samples | Callee                                                                                   | Location                                                                                    |
| -----: | ------: | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |     289 | `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % | Samples | Callee                                       | Location                                                                                                 |
| -----: | ------: | -------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |     289 | `memchr::arch::generic::memchr::Iter::count` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % | Samples | Callee                                 | Location                                                                                    |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------------------------------------- |
| 99.3% |     269 | `memchr::memchr::memchr::{{closure}}`  | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |
|  0.7% |       2 | `memchr::memchr::memrchr::{{closure}}` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % | Samples | Callee                                                                                                                                      | Location                                                                                    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 46.5% |     125 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
| 30.1% |      81 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or`                          | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
| 16.0% |      43 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned`                | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
|  0.7% |       2 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::cmpeq`                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Callee                                            | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |     269 | `memchr::arch::generic::memchr::One<V>::find_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Callee                                                    | Location                                                                                                      |
| -----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     269 | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % | Samples | Callee                                               | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     269 | `memchr::arch::aarch64::neon::memchr::One::find_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % | Samples | Callee | Location                               |
| ----: | ------: | ------ | -------------------------------------- |
| 99.5% |     193 | `read` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `std::sys::fs::unix::File::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                               | Location                                                                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 100.0% |     194 | `std::sys::fd::unix::FileDesc::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<&std::fs::File as std::io::Read>::read` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                           | Location                                                                                                |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |     194 | `std::sys::fs::unix::File::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::io::impls::<impl std::io::Read for &mut R>::read` (`git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                                            | Location                                                                                         |
| -----: | ------: | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     194 | `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs` |

###### `read` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|    % | Samples | Callee      | Location                               |
| ---: | ------: | ----------- | -------------------------------------- |
| 1.0% |       2 | `fun_7e424` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 1.0% |       2 | `fun_7e380` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Callee                                                     | Location                                                                                                  |
| ----: | ------: | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 75.0% |       3 | `fun_276d0`                                                | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                    |
| 25.0% |       1 | `std::sys::args::unix::imp::ARGV_INIT_ARRAY::init_wrapper` | `git:github.com/rust-lang/rust:library/std/src/sys/args/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_91a90` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Callee      | Location                               |
| ----: | ------: | ----------- | -------------------------------------- |
| 66.7% |       2 | `fun_9d100` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 33.3% |       1 | `fun_90b50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `realloc` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       3 | `fun_91a90` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_276d0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       3 | `main` | `./target/release/rg` |

###### `fun_90b50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Callee      | Location                               |
| ----: | ------: | ----------- | -------------------------------------- |
| 50.0% |       1 | `fun_903f0` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 50.0% |       1 | `fun_8ea20` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_7e424` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Callee       | Location                               |
| ----: | ------: | ------------ | -------------------------------------- |
| 50.0% |       1 | `fun_1363d0` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_8ea20` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       1 | `fun_8e950` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `malloc` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       1 | `fun_90b50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_libc_free` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee    | Location                               |
| -----: | ------: | --------- | -------------------------------------- |
| 100.0% |       1 | `_munmap` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

### Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `grep_searcher::searcher::Searcher::search_path` (`./crates/searcher/src/searcher/mod.rs`) ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 47.1% |   2,140 | `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`) ← `regex_automata::hybrid::search::find_fwd` ← `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`) ← `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`) ← `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` (`./crates/regex/src/matcher.rs`) ← `grep_matcher::Matcher::shortest_match` (`./crates/matcher/src/lib.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::find_candidate_line` (`./crates/regex/src/matcher.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` (`./crates/matcher/src/lib.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` ← `grep_searcher::searcher::core::Core<M,S>::find_by_line_fast` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                               |
| 35.3% |   1,605 | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`) ← `regex_automata::hybrid::search::find_fwd` ← `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`) ← `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`) ← `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` (`./crates/regex/src/matcher.rs`) ← `grep_matcher::Matcher::shortest_match` (`./crates/matcher/src/lib.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::find_candidate_line` (`./crates/regex/src/matcher.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` (`./crates/matcher/src/lib.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` ← `grep_searcher::searcher::core::Core<M,S>::find_by_line_fast` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                |
|  4.2% |     189 | `read` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::fs::unix::File::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<&std::fs::File as std::io::Read>::read` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<encoding_rs_io::util::BomPeeker<R> as std::io::Read>::read` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs`) ← `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs`) ← `std::io::impls::<impl std::io::Read for &mut R>::read` (`git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  2.2% |     101 | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                  |
|  2.1% |      97 | `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  1.9% |      86 | `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                   |
|  1.8% |      81 | `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                              |
|  1.3% |      61 | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                           |
|  0.9% |      43 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned` ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                          |
|  0.5% |      24 | `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                          |
|  0.4% |      18 | `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  0.4% |      16 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                     |
|  0.2% |       9 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned` ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                |
|  0.2% |       8 | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::sink_matched` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` |
|  0.2% |       7 | `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::sink_matched` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.1% |       5 | `_open64` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `std::sys::fs::unix::File::open_c::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::cvt_r` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::fs::unix::File::open_c` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::fs::unix::File::open::{{closure}}` ← `std::sys::pal::common::small_c_string::run_with_cstr_stack` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/common/small_c_string.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::common::small_c_string::run_with_cstr` ← `std::sys::pal::common::small_c_string::run_path_with_cstr` ← `std::sys::fs::unix::File::open` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::fs::OpenOptions::_open` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::fs::OpenOptions::open` ← `std::fs::File::open`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  0.1% |       4 | `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::sink_matched` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                         |
| <0.1% |       2 | `_close` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `<std::os::fd::owned::OwnedFd as core::ops::drop::Drop>::drop` (`git:github.com/rust-lang/rust:library/std/src/os/fd/owned.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ptr::drop_in_place<std::os::fd::owned::OwnedFd>` (`git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ptr::drop_in_place<std::sys::fd::unix::FileDesc>` ← `core::ptr::drop_in_place<std::sys::fs::unix::File>` ← `core::ptr::drop_in_place<std::fs::File>`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| <0.1% |       2 | `fun_7e380` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `read` ← `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::fs::unix::File::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<&std::fs::File as std::io::Read>::read` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<encoding_rs_io::util::BomPeeker<R> as std::io::Read>::read` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs`) ← `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs`) ← `std::io::impls::<impl std::io::Read for &mut R>::read` (`git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| <0.1% |       2 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`) ← `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` (`./crates/regex/src/matcher.rs`) ← `grep_matcher::Matcher::shortest_match` (`./crates/matcher/src/lib.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::find_candidate_line` (`./crates/regex/src/matcher.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` (`./crates/matcher/src/lib.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` ← `grep_searcher::searcher::core::Core<M,S>::find_by_line_fast` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
