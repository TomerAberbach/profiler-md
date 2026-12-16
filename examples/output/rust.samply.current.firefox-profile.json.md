# CPU and sampling profile

Spent 4.08s and collected 3,839 samples in a 1.04s recording (3.93 cores busy on average).

| Category         |     % |    Time | Samples |
| ---------------- | ----: | ------: | ------: |
| Third-party      | 88.6% |   3.61s |   3,391 |
| Standard library |  7.8% | 316.5ms |     312 |
| Native           |  3.6% | 146.9ms |     132 |
| Ours             |  0.1% |   3.0ms |       4 |

Paths starting with `./` or `../` are relative to `/src/ripgrep/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── … 4.07s (99.7%) grep_searcher::searcher::Searcher::search_path at ./crates/searcher/src/searcher/mod.rs
    ├── 4.06s (99.6%) grep_searcher::searcher::Searcher::search_file_maybe_path
    │   └── 4.06s (99.6%) grep_searcher::searcher::Searcher::search_reader
    │       └── 4.06s (99.6%) grep_searcher::searcher::glue::ReadByLine<M,R,S>::run at ./crates/searcher/src/searcher/glue.rs
    │           ├── 3.46s (84.8%) grep_searcher::searcher::core::Core<M,S>::match_by_line at ./crates/searcher/src/searcher/core.rs
    │           │   └── 3.46s (84.8%) grep_searcher::searcher::core::Core<M,S>::match_by_line_fast
    │           │       ├── 3.44s (84.3%) grep_searcher::searcher::core::Core<M,S>::find_by_line_fast
    │           │       │   └── 3.44s (84.3%) <&M as grep_matcher::Matcher>::find_candidate_line at ./crates/matcher/src/lib.rs
    │           │       │       └── … 3.44s (84.3%) <grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::find_candidate_line at ./crates/regex/src/matcher.rs
    │           │       │           └── 3.44s (84.3%) grep_matcher::Matcher::shortest_match at ./crates/matcher/src/lib.rs
    │           │       │               └── 3.44s (84.3%) <grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at at ./crates/regex/src/matcher.rs
    │           │       │                   └── 3.44s (84.3%) regex_automata::meta::regex::Regex::search_half at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs
    │           │       │                       └── 3.44s (84.3%) <regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs
    │           │       │                           └── 3.43s (84.2%) regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs
    │           │       │                               └── 3.43s (84.2%) regex_automata::hybrid::dfa::DFA::try_search_fwd at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs
    │           │       │                                   └── 3.43s (84.2%) regex_automata::hybrid::search::find_fwd at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs
    │           │       │                                       └── 3.43s (84.2%, self 47.2%) regex_automata::hybrid::search::find_fwd_imp
    │           │       │                                           └── 1.51s (37.0%, self 37.0%) regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs
    │           │       │                                               └── 2.1ms (0.1%) regex_automata::util::alphabet::ByteClasses::get at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/alphabet.rs
    │           │       └── … 7.0ms (0.2%) <grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched at ./crates/printer/src/standard.rs
    │           └── 602.4ms (14.8%) grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill
    │               ├── 393.1ms (9.6%) grep_searcher::line_buffer::LineBufferReader<R>::fill at ./crates/searcher/src/line_buffer.rs
    │               │   └── 393.1ms (9.6%) grep_searcher::line_buffer::LineBuffer::fill
    │               │       ├── … 251.8ms (6.2%) memchr::arch::generic::memchr::One<V>::find_raw at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs
    │               │       │   ├── 133.3ms (3.3%) memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs
    │               │       │   │   ├── 98.0ms (2.4%) core::core_arch::arm_shared::neon::generated::vgetq_lane_u64 at git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588
    │               │       │   │   └── 35.3ms (0.9%) core::core_arch::aarch64::neon::generated::vpmaxq_u8 at git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588
    │               │       │   ├── 58.0ms (1.4%) memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs
    │               │       │   │   └── 58.0ms (1.4%) core::core_arch::arm_shared::neon::generated::vorrq_u8 at git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588
    │               │       │   └── 43.7ms (1.1%) memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs
    │               │       │       └── 43.7ms (1.1%) memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned
    │               │       ├── … 132.0ms (3.2%) read at /usr/lib/aarch64-linux-gnu/libc.so.6
    │               │       └── … 3.2ms (0.1%) fun_9d240 at /usr/lib/aarch64-linux-gnu/libc.so.6
    │               └── … 209.2ms (5.1%, self 1.8%) memchr::arch::generic::memchr::One<V>::count_raw at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs
    │                   ├── 61.0ms (1.5%) memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs
    │                   │   └── 44.4ms (1.1%) core::core_arch::arm_shared::neon::generated::vshrn_n_u16 at git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588
    │                   ├── 58.6ms (1.4%) <memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones at /usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs
    │                   │   └── 58.6ms (1.4%) core::num::<impl u64>::count_ones at git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588
    │                   └── 3.0ms (0.1%) memchr::arch::generic::memchr::count_byte_by_byte
    └── … 2.7ms (0.1%) _open64 at /usr/lib/aarch64-linux-gnu/libc.so.6
```

## CPU

### Hottest functions

#### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function                                                                                                                       | Location                                                                                                                                                  |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 47.2% |   1.92s | `regex_automata::hybrid::search::find_fwd_imp`                                                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`                                               |
| 37.0% |   1.51s | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked`                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`                                                  |
|  3.2% | 132.0ms | `read`                                                                                                                         | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
|  2.4% |  98.0ms | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64`                                                                 | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                    |
|  1.9% |  79.2ms | `memchr::arch::generic::memchr::One<V>::count_raw`                                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`                                                  |
|  1.6% |  66.3ms | `core::num::<impl u64>::count_ones`                                                                                            | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
|  1.4% |  58.0ms | `core::core_arch::arm_shared::neon::generated::vorrq_u8`                                                                       | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  1.4% |  55.1ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                                                               |
|  1.2% |  47.4ms | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16`                                                                    | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.9% |  35.3ms | `core::core_arch::aarch64::neon::generated::vpmaxq_u8`                                                                         | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`    |
|  0.4% |  16.9ms | `memchr::arch::generic::memchr::One<V>::find_raw`                                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`                                                  |
|  0.4% |  16.5ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask`       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                                                               |
|  0.1% |   3.2ms | `fun_9d240`                                                                                                                    | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
|  0.1% |   3.0ms | `memchr::arch::generic::memchr::count_byte_by_byte`                                                                            | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`                                                  |
|  0.1% |   3.0ms | `core::num::<impl u64>::leading_zeros`                                                                                         | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
|  0.1% |   2.7ms | `_open64`                                                                                                                      | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
|  0.1% |   2.1ms | `regex_automata::util::alphabet::ByteClasses::get`                                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/alphabet.rs`                                               |
| <0.1% |   2.0ms | `_close`                                                                                                                       | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
| <0.1% |   1.2ms | `core::option::Option<T>::as_ref`                                                                                              | `git:github.com/rust-lang/rust:library/core/src/option.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                       |
| <0.1% |   1.1ms | `encoding_rs_io::util::PossibleBom::as_slice`                                                                                  | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs`                                                         |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Third-party

|     % |   Time | Function                                                                                                                       | Location                                                                                                       |
| ----: | -----: | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| 47.2% |  1.92s | `regex_automata::hybrid::search::find_fwd_imp`                                                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`    |
| 37.0% |  1.51s | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked`                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`       |
|  1.9% | 79.2ms | `memchr::arch::generic::memchr::One<V>::count_raw`                                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`       |
|  1.4% | 55.1ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                    |
|  0.4% | 16.9ms | `memchr::arch::generic::memchr::One<V>::find_raw`                                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`       |
|  0.4% | 16.5ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask`       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                    |
|  0.1% |  3.0ms | `memchr::arch::generic::memchr::count_byte_by_byte`                                                                            | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`       |
|  0.1% |  2.1ms | `regex_automata::util::alphabet::ByteClasses::get`                                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/alphabet.rs`    |
| <0.1% |  1.1ms | `encoding_rs_io::util::PossibleBom::as_slice`                                                                                  | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs`              |
| <0.1% |  1.0ms | `<regex_automata::nfa::thompson::map::Utf8SuffixKey as core::cmp::PartialEq>::eq`                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs` |
| <0.1% |  1.0ms | `regex_automata::hybrid::search::eoi_fwd`                                                                                      | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`       |
| <0.1% |  1.0ms | `regex_syntax::hir::interval::IntervalSet<I>::difference`                                                                      | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/interval.rs`        |
| <0.1% |  1.0ms | `regex_automata::nfa::thompson::map::Utf8SuffixMap::get`                                                                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs` |
| <0.1% |  1.0ms | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half`                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`    |
| <0.1% |  1.0ms | `regex_syntax::hir::Properties::minimum_len`                                                                                   | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/mod.rs`             |

###### Standard library

|     % |   Time | Function                                                                             | Location                                                                                                                                                  |
| ----: | -----: | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  2.4% | 98.0ms | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64`                       | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                    |
|  1.6% | 66.3ms | `core::num::<impl u64>::count_ones`                                                  | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
|  1.4% | 58.0ms | `core::core_arch::arm_shared::neon::generated::vorrq_u8`                             | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  1.2% | 47.4ms | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16`                          | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.9% | 35.3ms | `core::core_arch::aarch64::neon::generated::vpmaxq_u8`                               | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`    |
|  0.1% |  3.0ms | `core::num::<impl u64>::leading_zeros`                                               | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
| <0.1% |  1.2ms | `core::option::Option<T>::as_ref`                                                    | `git:github.com/rust-lang/rust:library/core/src/option.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                       |
| <0.1% |  1.0ms | `std::io::Write::write_all`                                                          | `git:github.com/rust-lang/rust:library/std/src/io/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                        |
| <0.1% |  1.0ms | `core::char::convert::char_try_from_u32`                                             | `git:github.com/rust-lang/rust:library/core/src/char/convert.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                 |
| <0.1% |  1.0ms | `<core::result::Result<T,E> as core::ops::try_trait::Try>::branch`                   | `git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                       |
| <0.1% |  1.0ms | `core::cell::Cell<T>::get`                                                           | `git:github.com/rust-lang/rust:library/core/src/cell.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                         |
| <0.1% |  1.0ms | `<core::ops::range::RangeFrom<usize> as core::slice::index::SliceIndex<[T]>>::index` | `git:github.com/rust-lang/rust:library/core/src/slice/index.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                  |
| <0.1% |  1.0ms | `core::ptr::write`                                                                   | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                      |
| <0.1% |  1.0ms | `<std::thread::spawnhook::SpawnHooks as core::ops::drop::Drop>::drop`                | `git:github.com/rust-lang/rust:library/std/src/thread/spawnhook.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
| <0.1% |  0.3ms | `regex_automata::util::pool::inner::THREAD_ID::{{constant}}::{{closure}}`            | `git:github.com/rust-lang/rust:library/std/src/sys/thread_local/native/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                   |

###### Native

|     % |    Time | Function     | Location                               |
| ----: | ------: | ------------ | -------------------------------------- |
|  3.2% | 132.0ms | `read`       | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |   3.2ms | `fun_9d240`  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |   2.7ms | `_open64`    | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   2.0ms | `_close`     | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `fun_9d100`  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `fun_8e300`  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `fun_8fa84`  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `_libc_free` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `readlink`   | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `getcwd`     | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `_munmap`    | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### Lines

Lines with the largest contribution to each function's self time.

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|     % |    Time | Location                                                                                                        |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------- |
| 52.5% |   1.01s | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:195` |
| 21.6% | 415.6ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:197` |
| 21.4% | 411.5ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:67`  |
|  3.7% |  71.6ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:217` |
|  0.7% |  12.7ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:204` |

###### `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % |  Time | Location                                                                                                      |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.51s | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs:1424` |

###### `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Location                                                                                                                                   |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 100.0% | 98.0ms | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588:163` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % |   Time | Location                                                                                                     |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------ |
| 100.0% | 79.2ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs:385` |

###### `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Location                                                                                                        |
| -----: | -----: | --------------------------------------------------------------------------------------------------------------- |
| 100.0% | 66.3ms | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588:79` |

###### `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Location                                                                                                                                                        |
| -----: | -----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 58.0ms | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588:35117` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|      % |   Time | Location                                                                                        |
| -----: | -----: | ----------------------------------------------------------------------------------------------- |
| 100.0% | 55.1ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs:318` |

###### `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Location                                                                                                                                                        |
| -----: | -----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 47.4ms | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588:62653` |

###### `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Location                                                                                                                                                     |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 100.0% | 35.3ms | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588:16041` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % |   Time | Location                                                                                                     |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------ |
| 100.0% | 16.9ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs:172` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|      % |   Time | Location                                                                                        |
| -----: | -----: | ----------------------------------------------------------------------------------------------- |
| 100.0% | 16.5ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs:327` |

###### `memchr::arch::generic::memchr::count_byte_by_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % |  Time | Location                                                                                                      |
| ----: | ----: | ------------------------------------------------------------------------------------------------------------- |
| 66.7% | 2.0ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs:1208` |
| 33.3% | 1.0ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs:1207` |

###### `core::num::<impl u64>::leading_zeros` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                         |
| -----: | ----: | ---------------------------------------------------------------------------------------------------------------- |
| 100.0% | 3.0ms | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588:126` |

###### `regex_automata::util::alphabet::ByteClasses::get` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/alphabet.rs`)

|      % |  Time | Location                                                                                                        |
| -----: | ----: | --------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/alphabet.rs:295` |

###### `core::option::Option<T>::as_ref` (`git:github.com/rust-lang/rust:library/core/src/option.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                |
| -----: | ----: | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.2ms | `git:github.com/rust-lang/rust:library/core/src/option.rs:1159e78c4747b02ef996e55082b704c09b970588:738` |

###### `encoding_rs_io::util::PossibleBom::as_slice` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs`)

|      % |  Time | Location                                                                                              |
| -----: | ----: | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 1.1ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs:196` |

###### `std::io::Write::write_all` (`git:github.com/rust-lang/rust:library/std/src/io/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                |
| -----: | ----: | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `git:github.com/rust-lang/rust:library/std/src/io/mod.rs:1159e78c4747b02ef996e55082b704c09b970588:1836` |

###### `<regex_automata::nfa::thompson::map::Utf8SuffixKey as core::cmp::PartialEq>::eq` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs`)

|      % |  Time | Location                                                                                                           |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% | 1.0ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs:204` |

###### `core::char::convert::char_try_from_u32` (`git:github.com/rust-lang/rust:library/core/src/char/convert.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                      |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `git:github.com/rust-lang/rust:library/core/src/char/convert.rs:1159e78c4747b02ef996e55082b704c09b970588:245` |

###### `regex_syntax::hir::interval::IntervalSet<I>::difference` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/interval.rs`)

|      % |  Time | Location                                                                                                    |
| -----: | ----: | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/interval.rs:269` |

###### `regex_automata::nfa::thompson::map::Utf8SuffixMap::get` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs`)

|      % |  Time | Location                                                                                                           |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% | 1.0ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs:277` |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|      % |  Time | Location                                                                                                        |
| -----: | ----: | --------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs:733` |

###### `regex_syntax::hir::Properties::minimum_len` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/mod.rs`)

|      % |  Time | Location                                                                                                |
| -----: | ----: | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/mod.rs:2001` |

###### `<core::result::Result<T,E> as core::ops::try_trait::Try>::branch` (`git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                 |
| -----: | ----: | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588:2071` |

###### `core::cell::Cell<T>::get` (`git:github.com/rust-lang/rust:library/core/src/cell.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                              |
| -----: | ----: | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `git:github.com/rust-lang/rust:library/core/src/cell.rs:1159e78c4747b02ef996e55082b704c09b970588:546` |

###### `<core::ops::range::RangeFrom<usize> as core::slice::index::SliceIndex<[T]>>::index` (`git:github.com/rust-lang/rust:library/core/src/slice/index.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                     |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------ |
| 100.0% | 1.0ms | `git:github.com/rust-lang/rust:library/core/src/slice/index.rs:1159e78c4747b02ef996e55082b704c09b970588:569` |

###### `core::ptr::write` (`git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                  |
| -----: | ----: | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588:1939` |

###### `<std::thread::spawnhook::SpawnHooks as core::ops::drop::Drop>::drop` (`git:github.com/rust-lang/rust:library/std/src/thread/spawnhook.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                        |
| -----: | ----: | --------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `git:github.com/rust-lang/rust:library/std/src/thread/spawnhook.rs:1159e78c4747b02ef996e55082b704c09b970588:22` |

###### `regex_automata::util::pool::inner::THREAD_ID::{{constant}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/sys/thread_local/native/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Location                                                                                                                    |
| -----: | ----: | --------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 0.3ms | `git:github.com/rust-lang/rust:library/std/src/sys/thread_local/native/mod.rs:1159e78c4747b02ef996e55082b704c09b970588:101` |

##### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % |  Time | Caller                                     | Location                                                                                                    |
| -----: | ----: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.92s | `regex_automata::hybrid::search::find_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % |  Time | Caller                                         | Location                                                                                                    |
| -----: | ----: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.51s | `regex_automata::hybrid::search::find_fwd_imp` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `read` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |    Time | Caller                               | Location                                                                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 132.0ms | `std::sys::fd::unix::FileDesc::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                                                                      | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 98.0ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % |   Time | Caller                                                     | Location                                                                                                      |
| -----: | -----: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 79.2ms | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 66.3ms | `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                                             | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% | 58.0ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|      % |   Time | Caller                                                                                                                       | Location                                                                                    |
| -----: | -----: | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 55.1ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                                                   | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% | 47.4ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                                                                      | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 35.3ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % |   Time | Caller                                                    | Location                                                                                                      |
| -----: | -----: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 16.9ms | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|      % |   Time | Caller                                             | Location                                                                                                 |
| -----: | -----: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 16.5ms | `memchr::arch::generic::memchr::One<V>::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `fun_9d240` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller            | Location                                                                                             |
| -----: | ----: | ----------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 3.2ms | `core::ptr::copy` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `memchr::arch::generic::memchr::count_byte_by_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % |  Time | Caller                                             | Location                                                                                                 |
| -----: | ----: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 3.0ms | `memchr::arch::generic::memchr::One<V>::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `core::num::<impl u64>::leading_zeros` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                                                                 | Location                                                                                    |
| -----: | ----: | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 3.0ms | `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::last_offset` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `_open64` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                                          | Location                                                                                                |
| -----: | ----: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.7ms | `std::sys::fs::unix::File::open_c::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `regex_automata::util::alphabet::ByteClasses::get` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/alphabet.rs`)

|      % |  Time | Caller                                                            | Location                                                                                                 |
| -----: | ----: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `_close` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                                                         | Location                                                                                                |
| -----: | ----: | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.0ms | `<std::os::fd::owned::OwnedFd as core::ops::drop::Drop>::drop` | `git:github.com/rust-lang/rust:library/std/src/os/fd/owned.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::option::Option<T>::as_ref` (`git:github.com/rust-lang/rust:library/core/src/option.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                        | Location                                                                                                    |
| -----: | ----: | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.2ms | `regex_automata::meta::wrappers::Hybrid::get` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs` |

###### `encoding_rs_io::util::PossibleBom::as_slice` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs`)

|      % |  Time | Caller                                        | Location                                                                                          |
| -----: | ----: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% | 1.1ms | `encoding_rs_io::util::PossibleBom::encoding` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs` |

###### `std::io::Write::write_all` (`git:github.com/rust-lang/rust:library/std/src/io/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                             | Location                           |
| -----: | ----: | -------------------------------------------------- | ---------------------------------- |
| 100.0% | 1.0ms | `grep_printer::standard::StandardImpl<M,W>::write` | `./crates/printer/src/standard.rs` |

###### `<regex_automata::nfa::thompson::map::Utf8SuffixKey as core::cmp::PartialEq>::eq` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs`)

|      % |  Time | Caller                     | Location                                                                                         |
| -----: | ----: | -------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 1.0ms | `core::cmp::PartialEq::ne` | `git:github.com/rust-lang/rust:library/core/src/cmp.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_9d100` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                           | Location                                                                                             |
| -----: | ----: | -------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `core::ptr::copy_nonoverlapping` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `regex_automata::hybrid::search::eoi_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % |  Time | Caller                                         | Location                                                                                                    |
| -----: | ----: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `regex_automata::hybrid::search::find_fwd_imp` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `core::char::convert::char_try_from_u32` (`git:github.com/rust-lang/rust:library/core/src/char/convert.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                          | Location                                                                                                  |
| -----: | ----: | ------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `core::char::convert::from_u32` | `git:github.com/rust-lang/rust:library/core/src/char/convert.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_8e300` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 1.0ms | `fun_90b50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_8fa84` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller       | Location                               |
| -----: | ----: | ------------ | -------------------------------------- |
| 100.0% | 1.0ms | `_libc_free` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_libc_free` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                    | Location                  |
| -----: | ----: | ------------------------- | ------------------------- |
| 100.0% | 1.0ms | `rg::search::search_path` | `./crates/core/search.rs` |

###### `regex_syntax::hir::interval::IntervalSet<I>::difference` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/interval.rs`)

|      % |  Time | Caller                                      | Location                      |
| -----: | ----: | ------------------------------------------- | ----------------------------- |
| 100.0% | 1.0ms | `grep_regex::strip::strip_from_match_ascii` | `./crates/regex/src/strip.rs` |

###### `regex_automata::nfa::thompson::map::Utf8SuffixMap::get` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs`)

|      % |  Time | Caller                                                                                   | Location                                                                                                            |
| -----: | ----: | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `regex_automata::nfa::thompson::compiler::Compiler::c_unicode_class_reverse_with_suffix` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs` |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|      % |  Time | Caller                                            | Location                                                                                                 |
| -----: | ----: | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `regex_automata::meta::regex::Regex::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs` |

###### `regex_syntax::hir::Properties::minimum_len` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/mod.rs`)

|      % |  Time | Caller                                                  | Location                                                                                                 |
| -----: | ----: | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `regex_automata::meta::regex::RegexInfo::is_impossible` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs` |

###### `<core::result::Result<T,E> as core::ops::try_trait::Try>::branch` (`git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                                       | Location                                                                                                            |
| -----: | ----: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `regex_automata::nfa::thompson::compiler::Utf8Compiler::add` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs` |

###### `core::cell::Cell<T>::get` (`git:github.com/rust-lang/rust:library/core/src/cell.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                          | Location                                                                                          |
| -----: | ----: | ------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `core::cell::BorrowRefMut::new` | `git:github.com/rust-lang/rust:library/core/src/cell.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<core::ops::range::RangeFrom<usize> as core::slice::index::SliceIndex<[T]>>::index` (`git:github.com/rust-lang/rust:library/core/src/slice/index.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                                                 | Location                                                                                                 |
| -----: | ----: | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `core::slice::index::<impl core::ops::index::Index<I> for [T]>::index` | `git:github.com/rust-lang/rust:library/core/src/slice/index.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `readlink` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller     | Location                               |
| -----: | ----: | ---------- | -------------------------------------- |
| 100.0% | 1.0ms | `realpath` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `getcwd` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller     | Location                               |
| -----: | ----: | ---------- | -------------------------------------- |
| 100.0% | 1.0ms | `realpath` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `core::ptr::write` (`git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                           | Location                                                                                              |
| -----: | ----: | -------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `alloc::vec::Vec<T,A>::push_mut` | `git:github.com/rust-lang/rust:library/alloc/src/vec/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `_munmap` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller       | Location                               |
| -----: | ----: | ------------ | -------------------------------------- |
| 100.0% | 1.0ms | `_libc_free` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `<std::thread::spawnhook::SpawnHooks as core::ops::drop::Drop>::drop` (`git:github.com/rust-lang/rust:library/std/src/thread/spawnhook.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                                         | Location                                                                                             |
| -----: | ----: | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `core::ptr::drop_in_place<std::thread::spawnhook::SpawnHooks>` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `regex_automata::util::pool::inner::THREAD_ID::{{constant}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/sys/thread_local/native/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                   | Location                                                                                                  |
| -----: | ----: | ---------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 0.3ms | `core::ops::function::FnOnce::call_once` | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588` |

#### Total time

Functions with the most time spent within the function and its callees.

|     % |  Time | Function                                                                                        | Location                                                                                                        |
| ----: | ----: | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 99.9% | 4.07s | `std::sys::backtrace::__rust_begin_short_backtrace`                                             | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`       |
| 99.8% | 4.07s | `std::panicking::catch_unwind::do_call`                                                         | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`           |
| 99.8% | 4.07s | `std::panicking::catch_unwind`                                                                  | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`           |
| 99.8% | 4.07s | `std::panic::catch_unwind`                                                                      | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`               |
| 99.8% | 4.07s | `fun_81d50`                                                                                     | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                          |
| 99.8% | 4.07s | `rg::search::search_path`                                                                       | `./crates/core/search.rs`                                                                                       |
| 99.8% | 4.07s | `rg::search::SearchWorker<W>::search`                                                           | `./crates/core/search.rs`                                                                                       |
| 99.8% | 4.07s | `rg::search_parallel::{{closure}}::{{closure}}`                                                 | `./crates/core/main.rs`                                                                                         |
| 99.8% | 4.07s | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut`                        | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`             |
| 99.8% | 4.07s | `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit`                          | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.8% | 4.07s | `ignore::walk::Worker::run_one`                                                                 | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.8% | 4.07s | `ignore::walk::Worker::run`                                                                     | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.8% | 4.07s | `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}`                      | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.8% | 4.07s | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}`                              | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`          |
| 99.8% | 4.07s | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`  |
| 99.8% | 4.07s | `std::thread::Builder::spawn_unchecked_::{{closure}}`                                           | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`          |
| 99.8% | 4.07s | `core::ops::function::FnOnce::call_once{{vtable.shim}}`                                         | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`       |
| 99.8% | 4.07s | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once`                      | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`             |
| 99.8% | 4.07s | `std::sys::pal::unix::thread::Thread::new::thread_start`                                        | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588` |
| 99.7% | 4.07s | `grep_searcher::searcher::Searcher::search_path`                                                | `./crates/searcher/src/searcher/mod.rs`                                                                         |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Third-party

|     % |    Time | Function                                                                                          | Location                                                                                                      |
| ----: | ------: | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 84.3% |   3.44s | `regex_automata::meta::regex::Regex::search_half`                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`      |
| 84.3% |   3.44s | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`   |
| 84.2% |   3.43s | `regex_automata::hybrid::search::find_fwd_imp`                                                    | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`   |
| 84.2% |   3.43s | `regex_automata::hybrid::search::find_fwd`                                                        | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`   |
| 84.2% |   3.43s | `regex_automata::hybrid::dfa::DFA::try_search_fwd`                                                | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`      |
| 84.2% |   3.43s | `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd`                               | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`   |
| 37.0% |   1.51s | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked`                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`      |
|  6.3% | 256.8ms | `memchr::arch::generic::memchr::search_slice_with_raw`                                            | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`      |
|  6.2% | 251.8ms | `memchr::arch::generic::memchr::One<V>::find_raw`                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`      |
|  6.2% | 251.8ms | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl`                                         | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  6.2% | 251.8ms | `memchr::arch::aarch64::neon::memchr::One::find_raw`                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  6.2% | 251.8ms | `memchr::arch::aarch64::memchr::memchr_raw`                                                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`      |
|  6.2% | 251.8ms | `memchr::memchr::memchr_raw`                                                                      | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`                   |
|  6.2% | 251.8ms | `memchr::memchr::memchr::{{closure}}`                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`                   |
|  6.2% | 251.8ms | `memchr::memchr::memchr`                                                                          | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`                   |
|  6.2% | 251.8ms | `bstr::ext_slice::ByteSlice::find_byte`                                                           | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`                 |
|  5.4% | 222.0ms | `memchr::arch::generic::memchr::One<V>::count_raw`                                                | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`      |
|  5.4% | 222.0ms | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl`                                        | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  5.4% | 222.0ms | `memchr::arch::aarch64::neon::memchr::One::count_raw`                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  5.4% | 222.0ms | `memchr::arch::aarch64::memchr::count_raw`                                                        | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`      |

###### Standard library

|     % |    Time | Function                                                                                        | Location                                                                                                                                                  |
| ----: | ------: | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 99.9% |   4.07s | `std::sys::backtrace::__rust_begin_short_backtrace`                                             | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                 |
| 99.8% |   4.07s | `std::panicking::catch_unwind::do_call`                                                         | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                     |
| 99.8% |   4.07s | `std::panicking::catch_unwind`                                                                  | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                     |
| 99.8% |   4.07s | `std::panic::catch_unwind`                                                                      | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                         |
| 99.8% |   4.07s | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut`                        | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                       |
| 99.8% |   4.07s | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}`                              | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                    |
| 99.8% |   4.07s | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`                                            |
| 99.8% |   4.07s | `std::thread::Builder::spawn_unchecked_::{{closure}}`                                           | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                    |
| 99.8% |   4.07s | `core::ops::function::FnOnce::call_once{{vtable.shim}}`                                         | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                 |
| 99.8% |   4.07s | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once`                      | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                       |
| 99.8% |   4.07s | `std::sys::pal::unix::thread::Thread::new::thread_start`                                        | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`                                           |
|  3.3% | 133.1ms | `std::io::impls::<impl std::io::Read for &mut R>::read`                                         | `git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                      |
|  3.2% | 132.0ms | `std::sys::fd::unix::FileDesc::read`                                                            | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                   |
|  3.2% | 132.0ms | `std::sys::fs::unix::File::read`                                                                | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                   |
|  3.2% | 132.0ms | `<&std::fs::File as std::io::Read>::read`                                                       | `git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                            |
|  2.4% |  98.0ms | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64`                                  | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                    |
|  1.6% |  66.3ms | `core::num::<impl u64>::count_ones`                                                             | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
|  1.4% |  58.0ms | `core::core_arch::arm_shared::neon::generated::vorrq_u8`                                        | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  1.2% |  47.4ms | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16`                                     | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.9% |  35.3ms | `core::core_arch::aarch64::neon::generated::vpmaxq_u8`                                          | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`    |

###### Native

|     % |    Time | Function           | Location                               |
| ----: | ------: | ------------------ | -------------------------------------- |
| 99.8% |   4.07s | `fun_81d50`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  3.2% | 132.0ms | `read`             | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |   3.2ms | `fun_9d240`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |   3.0ms | `_libc_free`       | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |   3.0ms | `fun_276d0`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |   3.0ms | `_libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |   2.7ms | `_open64`          | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   2.0ms | `_close`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   2.0ms | `realpath`         | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `fun_9d100`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `fun_8e300`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `fun_90b50`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `malloc`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `fun_8fa84`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `readlink`         | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `getcwd`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `_munmap`          | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |   1.0ms | `_call_tls_dtors`  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % |  Time | Caller                                                             | Location                                                                                               |
| ----: | ----: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| 99.9% | 4.07s | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.1% | 3.0ms | `std::rt::lang_start::{{closure}}`                                 | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`         |

###### `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                         | Location                                                                                              |
| -----: | ----: | ------------------------------ | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `std::panicking::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panicking::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                     | Location                                                                                          |
| -----: | ----: | -------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `std::panic::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % |  Time | Caller                                                | Location                                                                                               |
| ----: | ----: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 99.9% | 4.07s | `std::thread::Builder::spawn_unchecked_::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.1% | 3.0ms | `std::rt::lang_start_internal::{{closure}}`           | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`         |
|  0.1% | 3.0ms | `std::rt::lang_start_internal`                        | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`         |

###### `rg::search::search_path` (`./crates/core/search.rs`)

|      % |  Time | Caller                                | Location                  |
| -----: | ----: | ------------------------------------- | ------------------------- |
| 100.0% | 4.07s | `rg::search::SearchWorker<W>::search` | `./crates/core/search.rs` |

###### `rg::search::SearchWorker<W>::search` (`./crates/core/search.rs`)

|      % |  Time | Caller                                          | Location                |
| -----: | ----: | ----------------------------------------------- | ----------------------- |
| 100.0% | 4.07s | `rg::search_parallel::{{closure}}::{{closure}}` | `./crates/core/main.rs` |

###### `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`)

|      % |  Time | Caller                                                                   | Location                                                                                            |
| -----: | ----: | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                                                 | Location                      |
| -----: | ----: | ---------------------------------------------------------------------- | ----------------------------- |
| 100.0% | 4.07s | `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` | `./crates/ignore/src/walk.rs` |

###### `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Caller                          | Location                      |
| -----: | ----: | ------------------------------- | ----------------------------- |
| 100.0% | 4.07s | `ignore::walk::Worker::run_one` | `./crates/ignore/src/walk.rs` |

###### `ignore::walk::Worker::run_one` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Caller                      | Location                      |
| -----: | ----: | --------------------------- | ----------------------------- |
| 100.0% | 4.07s | `ignore::walk::Worker::run` | `./crates/ignore/src/walk.rs` |

###### `ignore::walk::Worker::run` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Caller                                                                     | Location                      |
| -----: | ----: | -------------------------------------------------------------------------- | ----------------------------- |
| 100.0% | 4.07s | `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` | `./crates/ignore/src/walk.rs` |

###### `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Caller                                              | Location                                                                                                  |
| -----: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `std::sys::backtrace::__rust_begin_short_backtrace` | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                                                                          | Location                                                                                                       |
| -----: | ----: | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                  | Location                                                                                              |
| -----: | ----: | --------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `std::panicking::catch_unwind::do_call` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                                  | Location                                                                                                  |
| -----: | ----: | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `core::ops::function::FnOnce::call_once{{vtable.shim}}` | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                                                     | Location                                                                                            |
| -----: | ----: | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller                                                   | Location                                                                                                        |
| -----: | ----: | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `std::sys::pal::unix::thread::Thread::new::thread_start` | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Caller      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 4.07s | `fun_81d50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `grep_searcher::searcher::Searcher::search_path` (`./crates/searcher/src/searcher/mod.rs`)

|      % |  Time | Caller                    | Location                  |
| -----: | ----: | ------------------------- | ------------------------- |
| 100.0% | 4.07s | `rg::search::search_path` | `./crates/core/search.rs` |

###### `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`)

|      % |  Time | Caller                                                                            | Location                        |
| -----: | ----: | --------------------------------------------------------------------------------- | ------------------------------- |
| 100.0% | 3.44s | `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` | `./crates/regex/src/matcher.rs` |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|      % |  Time | Caller                                            | Location                                                                                                 |
| -----: | ----: | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 3.44s | `regex_automata::meta::regex::Regex::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs` |

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % |  Time | Caller                                     | Location                                                                                                    |
| -----: | ----: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 3.43s | `regex_automata::hybrid::search::find_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `regex_automata::hybrid::search::find_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % |  Time | Caller                                             | Location                                                                                                 |
| -----: | ----: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 3.43s | `regex_automata::hybrid::dfa::DFA::try_search_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % |  Time | Caller                                                              | Location                                                                                                    |
| -----: | ----: | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 3.43s | `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs` |

###### `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`)

|      % |  Time | Caller                                                                                            | Location                                                                                                    |
| -----: | ----: | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 3.43s | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs` |

###### `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % |  Time | Caller                                         | Location                                                                                                    |
| -----: | ----: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.51s | `regex_automata::hybrid::search::find_fwd_imp` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % |    Time | Caller                    | Location                                                                                    |
| ----: | ------: | ------------------------- | ------------------------------------------------------------------------------------------- |
| 98.1% | 251.8ms | `memchr::memchr::memchr`  | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |
|  1.9% |   5.0ms | `memchr::memchr::memrchr` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % |    Time | Caller                                                    | Location                                                                                                      |
| -----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 251.8ms | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Caller                                               | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 251.8ms | `memchr::arch::aarch64::neon::memchr::One::find_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Caller                                      | Location                                                                                                 |
| -----: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 251.8ms | `memchr::arch::aarch64::memchr::memchr_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs` |

###### `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % |    Time | Caller                       | Location                                                                                    |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 251.8ms | `memchr::memchr::memchr_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % |    Time | Caller                                | Location                                                                                    |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 251.8ms | `memchr::memchr::memchr::{{closure}}` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::memchr::memchr::{{closure}}` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % |    Time | Caller                                                 | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 251.8ms | `memchr::arch::generic::memchr::search_slice_with_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % |    Time | Caller                                  | Location                                                                                      |
| -----: | ------: | --------------------------------------- | --------------------------------------------------------------------------------------------- |
| 100.0% | 251.8ms | `bstr::ext_slice::ByteSlice::find_byte` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs` |

###### `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`)

|      % |    Time | Caller                                         | Location                               |
| -----: | ------: | ---------------------------------------------- | -------------------------------------- |
| 100.0% | 251.8ms | `grep_searcher::line_buffer::LineBuffer::fill` | `./crates/searcher/src/line_buffer.rs` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % |    Time | Caller                                                     | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 222.0ms | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Caller                                                | Location                                                                                                      |
| -----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 222.0ms | `memchr::arch::aarch64::neon::memchr::One::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Caller                                     | Location                                                                                                 |
| -----: | ------: | ------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 222.0ms | `memchr::arch::aarch64::memchr::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs` |

###### `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % |    Time | Caller                      | Location                                                                                    |
| -----: | ------: | --------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 222.0ms | `memchr::memchr::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `std::io::impls::<impl std::io::Read for &mut R>::read` (`git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Caller                                         | Location                               |
| -----: | ------: | ---------------------------------------------- | -------------------------------------- |
| 100.0% | 133.1ms | `grep_searcher::line_buffer::LineBuffer::fill` | `./crates/searcher/src/line_buffer.rs` |

###### `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Caller                           | Location                                                                                                |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 132.0ms | `std::sys::fs::unix::File::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::sys::fs::unix::File::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Caller                                    | Location                                                                                       |
| -----: | ------: | ----------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% | 132.0ms | `<&std::fs::File as std::io::Read>::read` | `git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<&std::fs::File as std::io::Read>::read` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Caller                                                        | Location                                                                                          |
| -----: | ------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% | 132.0ms | `<encoding_rs_io::util::BomPeeker<R> as std::io::Read>::read` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs` |

###### `read` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |    Time | Caller                               | Location                                                                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 132.0ms | `std::sys::fd::unix::FileDesc::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                                                                      | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 98.0ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 66.3ms | `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                                             | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% | 58.0ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                                                   | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% | 47.4ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |   Time | Caller                                                                                                                                      | Location                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 35.3ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `fun_9d240` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller            | Location                                                                                             |
| -----: | ----: | ----------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 3.2ms | `core::ptr::copy` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `_libc_free` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Caller                    | Location                                                                                            |
| ----: | ----: | ------------------------- | --------------------------------------------------------------------------------------------------- |
| 66.6% | 2.0ms | `alloc::alloc::dealloc`   | `git:github.com/rust-lang/rust:library/alloc/src/alloc.rs:1159e78c4747b02ef996e55082b704c09b970588` |
| 33.4% | 1.0ms | `rg::search::search_path` | `./crates/core/search.rs`                                                                           |

###### `fun_276d0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller             | Location                               |
| -----: | ----: | ------------------ | -------------------------------------- |
| 100.0% | 3.0ms | `_libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller  | Location              |
| -----: | ----: | ------- | --------------------- |
| 100.0% | 3.0ms | `start` | `./target/release/rg` |

###### `_open64` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                                          | Location                                                                                                |
| -----: | ----: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.7ms | `std::sys::fs::unix::File::open_c::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `_close` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                                                         | Location                                                                                                |
| -----: | ----: | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.0ms | `<std::os::fd::owned::OwnedFd as core::ops::drop::Drop>::drop` | `git:github.com/rust-lang/rust:library/std/src/os/fd/owned.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `realpath` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                             | Location                                                                                                |
| -----: | ----: | ---------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.0ms | `std::sys::fs::unix::canonicalize` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_9d100` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                           | Location                                                                                             |
| -----: | ----: | -------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `core::ptr::copy_nonoverlapping` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_8e300` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 1.0ms | `fun_90b50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_90b50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller   | Location                               |
| -----: | ----: | -------- | -------------------------------------- |
| 100.0% | 1.0ms | `malloc` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `malloc` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller                        | Location                                                                                                  |
| -----: | ----: | ----------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `alloc::raw_vec::finish_grow` | `git:github.com/rust-lang/rust:library/alloc/src/raw_vec/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_8fa84` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller       | Location                               |
| -----: | ----: | ------------ | -------------------------------------- |
| 100.0% | 1.0ms | `_libc_free` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `readlink` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller     | Location                               |
| -----: | ----: | ---------- | -------------------------------------- |
| 100.0% | 1.0ms | `realpath` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `getcwd` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller     | Location                               |
| -----: | ----: | ---------- | -------------------------------------- |
| 100.0% | 1.0ms | `realpath` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_munmap` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller       | Location                               |
| -----: | ----: | ------------ | -------------------------------------- |
| 100.0% | 1.0ms | `_libc_free` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_call_tls_dtors` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 1.0ms | `fun_81d50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % |  Time | Callee                                                                     | Location                                                                                                  |
| ----: | ----: | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 99.9% | 4.07s | `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` | `./crates/ignore/src/walk.rs`                                                                             |
|  0.1% | 4.0ms | `core::ops::function::FnOnce::call_once`                                   | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % |  Time | Callee                                                                                          | Location                                                                                                       |
| ----: | ----: | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 99.9% | 4.07s | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.1% | 3.0ms | `core::ops::function::impls::<impl core::ops::function::FnOnce<A> for &F>::call_once`           | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`      |
|  0.1% | 3.0ms | `std::rt::lang_start_internal::{{closure}}`                                                     | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`                 |

###### `std::panicking::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                                  | Location                                                                                              |
| -----: | ----: | --------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `std::panicking::catch_unwind::do_call` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                         | Location                                                                                              |
| -----: | ----: | ------------------------------ | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `std::panicking::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee                                                   | Location                                                                                                        |
| -----: | ----: | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `std::sys::pal::unix::thread::Thread::new::thread_start` | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  <0.1% | 1.0ms | `_call_tls_dtors`                                        | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                          |

###### `rg::search::search_path` (`./crates/core/search.rs`)

|      % |  Time | Callee                                           | Location                                |
| -----: | ----: | ------------------------------------------------ | --------------------------------------- |
| 100.0% | 4.07s | `grep_searcher::searcher::Searcher::search_path` | `./crates/searcher/src/searcher/mod.rs` |
|  <0.1% | 1.0ms | `_libc_free`                                     | `/usr/lib/aarch64-linux-gnu/libc.so.6`  |

###### `rg::search::SearchWorker<W>::search` (`./crates/core/search.rs`)

|      % |  Time | Callee                    | Location                  |
| -----: | ----: | ------------------------- | ------------------------- |
| 100.0% | 4.07s | `rg::search::search_path` | `./crates/core/search.rs` |

###### `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`)

|      % |  Time | Callee                                | Location                  |
| -----: | ----: | ------------------------------------- | ------------------------- |
| 100.0% | 4.07s | `rg::search::SearchWorker<W>::search` | `./crates/core/search.rs` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                                          | Location                |
| -----: | ----: | ----------------------------------------------- | ----------------------- |
| 100.0% | 4.07s | `rg::search_parallel::{{closure}}::{{closure}}` | `./crates/core/main.rs` |

###### `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Callee                                                                   | Location                                                                                            |
| -----: | ----: | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `ignore::walk::Worker::run_one` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Callee                                                                 | Location                      |
| -----: | ----: | ---------------------------------------------------------------------- | ----------------------------- |
| 100.0% | 4.07s | `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` | `./crates/ignore/src/walk.rs` |

###### `ignore::walk::Worker::run` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Callee                          | Location                      |
| -----: | ----: | ------------------------------- | ----------------------------- |
| 100.0% | 4.07s | `ignore::walk::Worker::run_one` | `./crates/ignore/src/walk.rs` |

###### `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` (`./crates/ignore/src/walk.rs`)

|      % |  Time | Callee                      | Location                      |
| -----: | ----: | --------------------------- | ----------------------------- |
| 100.0% | 4.07s | `ignore::walk::Worker::run` | `./crates/ignore/src/walk.rs` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                                              | Location                                                                                                  |
| -----: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `std::sys::backtrace::__rust_begin_short_backtrace` | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                                                             | Location                                                                                               |
| -----: | ----: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| 100.0% | 4.07s | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                     | Location                                                                                          |
| -----: | ----: | -------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `std::panic::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                                                | Location                                                                                               |
| -----: | ----: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 100.0% | 4.07s | `std::thread::Builder::spawn_unchecked_::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                                                  | Location                                                                                                  |
| -----: | ----: | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `core::ops::function::FnOnce::call_once{{vtable.shim}}` | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |  Time | Callee                                                                     | Location                                                                                            |
| -----: | ----: | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% | 4.07s | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `grep_searcher::searcher::Searcher::search_path` (`./crates/searcher/src/searcher/mod.rs`)

|     % |  Time | Callee                                                      | Location                                                                                             |
| ----: | ----: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 99.9% | 4.06s | `grep_searcher::searcher::Searcher::search_file_maybe_path` | `./crates/searcher/src/searcher/mod.rs`                                                              |
|  0.1% | 2.7ms | `std::fs::File::open`                                       | `git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`       |
| <0.1% | 2.0ms | `core::ptr::drop_in_place<std::fs::File>`                   | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`)

|      % |  Time | Callee                                                                                            | Location                                                                                                    |
| -----: | ----: | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 3.44s | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs` |
|  <0.1% | 1.0ms | `regex_automata::meta::regex::RegexInfo::is_impossible`                                           | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`    |
|  <0.1% | 0.3ms | `regex_automata::util::pool::Pool<T,F>::get`                                                      | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/pool.rs`     |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|     % |  Time | Callee                                                              | Location                                                                                                    |
| ----: | ----: | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 99.9% | 3.43s | `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs` |
| <0.1% | 1.2ms | `regex_automata::meta::wrappers::Hybrid::get`                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs` |

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|     % |  Time | Callee                                                            | Location                                                                                                 |
| ----: | ----: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 44.0% | 1.51s | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |
| <0.1% | 1.0ms | `regex_automata::hybrid::search::eoi_fwd`                         | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `regex_automata::hybrid::search::find_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % |  Time | Callee                                         | Location                                                                                                    |
| -----: | ----: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 3.43s | `regex_automata::hybrid::search::find_fwd_imp` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % |  Time | Callee                                     | Location                                                                                                    |
| -----: | ----: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 3.43s | `regex_automata::hybrid::search::find_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`)

|      % |  Time | Callee                                             | Location                                                                                                 |
| -----: | ----: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 3.43s | `regex_automata::hybrid::dfa::DFA::try_search_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|    % |  Time | Callee                                             | Location                                                                                                    |
| ---: | ----: | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 0.1% | 2.1ms | `regex_automata::util::alphabet::ByteClasses::get` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/alphabet.rs` |

###### `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % |    Time | Callee                                 | Location                                                                                    |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------------------------------------- |
| 98.1% | 251.8ms | `memchr::memchr::memchr::{{closure}}`  | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |
|  1.9% |   5.0ms | `memchr::memchr::memrchr::{{closure}}` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % |    Time | Callee                                                                                                                                      | Location                                                                                    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 52.9% | 133.3ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
| 23.0% |  58.0ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or`                          | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
| 17.3% |  43.7ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned`                | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Callee                                            | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 251.8ms | `memchr::arch::generic::memchr::One<V>::find_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Callee                                                    | Location                                                                                                      |
| -----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 251.8ms | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % |    Time | Callee                                               | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 251.8ms | `memchr::arch::aarch64::neon::memchr::One::find_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % |    Time | Callee                                      | Location                                                                                                 |
| -----: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 251.8ms | `memchr::arch::aarch64::memchr::memchr_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs` |

###### `memchr::memchr::memchr::{{closure}}` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % |    Time | Callee                       | Location                                                                                    |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 251.8ms | `memchr::memchr::memchr_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % |    Time | Callee                                                 | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 251.8ms | `memchr::arch::generic::memchr::search_slice_with_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`)

|      % |    Time | Callee                   | Location                                                                                    |
| -----: | ------: | ------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% | 251.8ms | `memchr::memchr::memchr` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % |   Time | Callee                                                                                                                       | Location                                                                                                 |
| ----: | -----: | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 29.9% | 66.3ms | `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones`                                        | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`              |
| 27.9% | 62.0ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask`     | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`              |
|  5.2% | 11.5ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`              |
|  1.4% |  3.0ms | `memchr::arch::generic::memchr::count_byte_by_byte`                                                                          | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Callee                                             | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 222.0ms | `memchr::arch::generic::memchr::One<V>::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % |    Time | Callee                                                     | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 222.0ms | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % |    Time | Callee                                                | Location                                                                                                      |
| -----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 222.0ms | `memchr::arch::aarch64::neon::memchr::One::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `std::io::impls::<impl std::io::Read for &mut R>::read` (`git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Callee                                                            | Location                                                                                         |
| -----: | ------: | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% | 133.1ms | `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs` |

###### `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Callee | Location                               |
| -----: | ------: | ------ | -------------------------------------- |
| 100.0% | 132.0ms | `read` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `std::sys::fs::unix::File::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Callee                               | Location                                                                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 132.0ms | `std::sys::fd::unix::FileDesc::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<&std::fs::File as std::io::Read>::read` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % |    Time | Callee                           | Location                                                                                                |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 132.0ms | `std::sys::fs::unix::File::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `_libc_free` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Callee      | Location                               |
| ----: | ----: | ----------- | -------------------------------------- |
| 33.4% | 1.0ms | `fun_8fa84` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 33.2% | 1.0ms | `_munmap`   | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_276d0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee | Location              |
| -----: | ----: | ------ | --------------------- |
| 100.0% | 3.0ms | `main` | `./target/release/rg` |

###### `_libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 3.0ms | `fun_276d0` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `realpath` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Callee     | Location                               |
| ----: | ----: | ---------- | -------------------------------------- |
| 50.0% | 1.0ms | `readlink` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 50.0% | 1.0ms | `getcwd`   | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_90b50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 1.0ms | `fun_8e300` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `malloc` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee      | Location                               |
| -----: | ----: | ----------- | -------------------------------------- |
| 100.0% | 1.0ms | `fun_90b50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_call_tls_dtors` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee                                           | Location                                                                                                                  |
| -----: | ----: | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms | `std::sys::thread_local::native::eager::destroy` | `git:github.com/rust-lang/rust:library/std/src/sys/thread_local/native/eager.rs:1159e78c4747b02ef996e55082b704c09b970588` |

### Hottest call stacks

Call stacks with the most time spent in their leaf frame.

Common call stack: `grep_searcher::searcher::Searcher::search_path` (`./crates/searcher/src/searcher/mod.rs`) ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % |    Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 47.2% |   1.92s | `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`) ← `regex_automata::hybrid::search::find_fwd` ← `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`) ← `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`) ← `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` (`./crates/regex/src/matcher.rs`) ← `grep_matcher::Matcher::shortest_match` (`./crates/matcher/src/lib.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::find_candidate_line` (`./crates/regex/src/matcher.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` (`./crates/matcher/src/lib.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` ← `grep_searcher::searcher::core::Core<M,S>::find_by_line_fast` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                   |
| 37.0% |   1.51s | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`) ← `regex_automata::hybrid::search::find_fwd` ← `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`) ← `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`) ← `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` (`./crates/regex/src/matcher.rs`) ← `grep_matcher::Matcher::shortest_match` (`./crates/matcher/src/lib.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::find_candidate_line` (`./crates/regex/src/matcher.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` (`./crates/matcher/src/lib.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` ← `grep_searcher::searcher::core::Core<M,S>::find_by_line_fast` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                    |
|  3.2% | 132.0ms | `read` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::fs::unix::File::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<&std::fs::File as std::io::Read>::read` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<encoding_rs_io::util::BomPeeker<R> as std::io::Read>::read` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs`) ← `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs`) ← `std::io::impls::<impl std::io::Read for &mut R>::read` (`git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  2.4% |  98.0ms | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                      |
|  1.8% |  75.2ms | `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  1.4% |  58.6ms | `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                       |
|  1.4% |  58.0ms | `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                  |
|  1.1% |  44.4ms | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                               |
|  1.1% |  43.7ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned` ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                              |
|  0.9% |  35.3ms | `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                              |
|  0.4% |  16.9ms | `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.4% |  16.5ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                         |
|  0.3% |  11.5ms | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned` ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                    |
|  0.2% |   7.8ms | `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::sink_matched` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                             |
|  0.1% |   4.0ms | `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::sink_matched` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  0.1% |   3.2ms | `fun_9d240` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `core::ptr::copy` (`git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::slice::<impl [T]>::copy_within` (`git:github.com/rust-lang/rust:library/core/src/slice/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `grep_searcher::line_buffer::LineBuffer::roll` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  0.1% |   3.0ms | `memchr::arch::generic::memchr::count_byte_by_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.1% |   2.7ms | `_open64` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `std::sys::fs::unix::File::open_c::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::cvt_r` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::fs::unix::File::open_c` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::fs::unix::File::open::{{closure}}` ← `std::sys::pal::common::small_c_string::run_with_cstr_stack` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/common/small_c_string.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::common::small_c_string::run_with_cstr` ← `std::sys::pal::common::small_c_string::run_path_with_cstr` ← `std::sys::fs::unix::File::open` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::fs::OpenOptions::_open` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::fs::OpenOptions::open` ← `std::fs::File::open`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  0.1% |   2.1ms | `regex_automata::util::alphabet::ByteClasses::get` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/alphabet.rs`) ← `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`) ← `regex_automata::hybrid::search::find_fwd` ← `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`) ← `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`) ← `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` (`./crates/regex/src/matcher.rs`) ← `grep_matcher::Matcher::shortest_match` (`./crates/matcher/src/lib.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::find_candidate_line` (`./crates/regex/src/matcher.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` (`./crates/matcher/src/lib.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` ← `grep_searcher::searcher::core::Core<M,S>::find_by_line_fast` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` |
| <0.1% |   2.0ms | `core::num::<impl u64>::leading_zeros` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::last_offset` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::rfind_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::rfind_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::rfind_raw` ← `memchr::arch::aarch64::memchr::memrchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memrchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memrchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memrchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::rfind_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                     |

## Sampling

### Hottest functions

#### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                                                                                                       | Location                                                                                                                                                  |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 46.2% |   1,772 | `regex_automata::hybrid::search::find_fwd_imp`                                                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`                                               |
| 37.5% |   1,441 | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked`                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`                                                  |
|  3.0% |     117 | `read`                                                                                                                         | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
|  2.5% |      96 | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64`                                                                 | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                    |
|  2.1% |      81 | `memchr::arch::generic::memchr::One<V>::count_raw`                                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`                                                  |
|  1.7% |      66 | `core::num::<impl u64>::count_ones`                                                                                            | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
|  1.5% |      57 | `core::core_arch::arm_shared::neon::generated::vorrq_u8`                                                                       | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  1.3% |      50 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                                                               |
|  1.2% |      47 | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16`                                                                    | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.9% |      33 | `core::core_arch::aarch64::neon::generated::vpmaxq_u8`                                                                         | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`    |
|  0.5% |      18 | `memchr::arch::generic::memchr::One<V>::find_raw`                                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`                                                  |
|  0.4% |      17 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask`       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                                                               |
|  0.1% |       3 | `core::num::<impl u64>::leading_zeros`                                                                                         | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
|  0.1% |       3 | `_open64`                                                                                                                      | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
|  0.1% |       3 | `memchr::arch::generic::memchr::count_byte_by_byte`                                                                            | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`                                                  |
|  0.1% |       3 | `fun_9d240`                                                                                                                    | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
|  0.1% |       2 | `regex_automata::util::alphabet::ByteClasses::get`                                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/alphabet.rs`                                               |
|  0.1% |       2 | `_close`                                                                                                                       | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                                                                    |
| <0.1% |       1 | `std::sys::backtrace::__rust_begin_short_backtrace`                                                                            | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                 |
| <0.1% |       1 | `regex_syntax::hir::interval::IntervalSet<I>::difference`                                                                      | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/interval.rs`                                                   |

##### Categories

Categories accounting for at least 1.0% of self samples.

###### Third-party

|     % | Samples | Function                                                                                                                       | Location                                                                                                       |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| 46.2% |   1,772 | `regex_automata::hybrid::search::find_fwd_imp`                                                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`    |
| 37.5% |   1,441 | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked`                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`       |
|  2.1% |      81 | `memchr::arch::generic::memchr::One<V>::count_raw`                                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`       |
|  1.3% |      50 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                    |
|  0.5% |      18 | `memchr::arch::generic::memchr::One<V>::find_raw`                                                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`       |
|  0.4% |      17 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask`       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`                    |
|  0.1% |       3 | `memchr::arch::generic::memchr::count_byte_by_byte`                                                                            | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`       |
|  0.1% |       2 | `regex_automata::util::alphabet::ByteClasses::get`                                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/alphabet.rs`    |
| <0.1% |       1 | `regex_syntax::hir::interval::IntervalSet<I>::difference`                                                                      | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/interval.rs`        |
| <0.1% |       1 | `regex_automata::nfa::thompson::map::Utf8SuffixMap::get`                                                                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs` |
| <0.1% |       1 | `<regex_automata::nfa::thompson::map::Utf8SuffixKey as core::cmp::PartialEq>::eq`                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs` |
| <0.1% |       1 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half`                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`    |
| <0.1% |       1 | `regex_syntax::hir::Properties::minimum_len`                                                                                   | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/mod.rs`             |
| <0.1% |       1 | `regex_automata::hybrid::search::eoi_fwd`                                                                                      | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`       |
| <0.1% |       1 | `encoding_rs_io::util::PossibleBom::as_slice`                                                                                  | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs`              |

###### Standard library

|     % | Samples | Function                                                                             | Location                                                                                                                                                  |
| ----: | ------: | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  2.5% |      96 | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64`                       | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                    |
|  1.7% |      66 | `core::num::<impl u64>::count_ones`                                                  | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
|  1.5% |      57 | `core::core_arch::arm_shared::neon::generated::vorrq_u8`                             | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  1.2% |      47 | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16`                          | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.9% |      33 | `core::core_arch::aarch64::neon::generated::vpmaxq_u8`                               | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`    |
|  0.1% |       3 | `core::num::<impl u64>::leading_zeros`                                               | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
| <0.1% |       1 | `std::sys::backtrace::__rust_begin_short_backtrace`                                  | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                 |
| <0.1% |       1 | `<core::result::Result<T,E> as core::ops::try_trait::Try>::branch`                   | `git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                       |
| <0.1% |       1 | `core::ptr::write`                                                                   | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                      |
| <0.1% |       1 | `core::char::convert::char_try_from_u32`                                             | `git:github.com/rust-lang/rust:library/core/src/char/convert.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                 |
| <0.1% |       1 | `regex_automata::util::pool::inner::THREAD_ID::{{constant}}::{{closure}}`            | `git:github.com/rust-lang/rust:library/std/src/sys/thread_local/native/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                   |
| <0.1% |       1 | `<std::thread::spawnhook::SpawnHooks as core::ops::drop::Drop>::drop`                | `git:github.com/rust-lang/rust:library/std/src/thread/spawnhook.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
| <0.1% |       1 | `std::io::Write::write_all`                                                          | `git:github.com/rust-lang/rust:library/std/src/io/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                        |
| <0.1% |       1 | `core::cell::Cell<T>::get`                                                           | `git:github.com/rust-lang/rust:library/core/src/cell.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                         |
| <0.1% |       1 | `core::option::Option<T>::as_ref`                                                    | `git:github.com/rust-lang/rust:library/core/src/option.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                       |
| <0.1% |       1 | `<core::ops::range::RangeFrom<usize> as core::slice::index::SliceIndex<[T]>>::index` | `git:github.com/rust-lang/rust:library/core/src/slice/index.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                  |

###### Native

|     % | Samples | Function     | Location                               |
| ----: | ------: | ------------ | -------------------------------------- |
|  3.0% |     117 | `read`       | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       3 | `_open64`    | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       3 | `fun_9d240`  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       2 | `_close`     | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `fun_8e300`  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `fun_8fa84`  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `_libc_free` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `_munmap`    | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `readlink`   | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `fun_9d100`  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `getcwd`     | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### Lines

Lines with the largest contribution to each function's self samples.

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|     % | Samples | Location                                                                                                        |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------- |
| 54.1% |     959 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:195` |
| 22.5% |     398 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:197` |
| 18.5% |     327 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:67`  |
|  4.1% |      72 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:217` |
|  0.7% |      13 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs:204` |

###### `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % | Samples | Location                                                                                                      |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |   1,441 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs:1424` |

###### `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                                                   |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 100.0% |      96 | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588:163` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % | Samples | Location                                                                                                     |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------ |
| 100.0% |      81 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs:385` |

###### `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                        |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------- |
| 100.0% |      66 | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588:79` |

###### `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                                                                        |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% |      57 | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588:35117` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|      % | Samples | Location                                                                                        |
| -----: | ------: | ----------------------------------------------------------------------------------------------- |
| 100.0% |      50 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs:318` |

###### `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                                                                        |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% |      47 | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588:62653` |

###### `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                                                                     |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 100.0% |      33 | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588:16041` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % | Samples | Location                                                                                                     |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------ |
| 100.0% |      18 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs:172` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|      % | Samples | Location                                                                                        |
| -----: | ------: | ----------------------------------------------------------------------------------------------- |
| 100.0% |      17 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs:327` |

###### `core::num::<impl u64>::leading_zeros` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                         |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------------- |
| 100.0% |       3 | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588:126` |

###### `memchr::arch::generic::memchr::count_byte_by_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % | Samples | Location                                                                                                      |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------- |
| 66.7% |       2 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs:1208` |
| 33.3% |       1 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs:1207` |

###### `regex_automata::util::alphabet::ByteClasses::get` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/alphabet.rs`)

|      % | Samples | Location                                                                                                        |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/alphabet.rs:295` |

###### `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                      |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588:154` |

###### `regex_syntax::hir::interval::IntervalSet<I>::difference` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/interval.rs`)

|      % | Samples | Location                                                                                                    |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/interval.rs:269` |

###### `regex_automata::nfa::thompson::map::Utf8SuffixMap::get` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs`)

|      % | Samples | Location                                                                                                           |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs:277` |

###### `<regex_automata::nfa::thompson::map::Utf8SuffixKey as core::cmp::PartialEq>::eq` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs`)

|      % | Samples | Location                                                                                                           |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs:204` |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|      % | Samples | Location                                                                                                        |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs:733` |

###### `regex_syntax::hir::Properties::minimum_len` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/mod.rs`)

|      % | Samples | Location                                                                                                |
| -----: | ------: | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/mod.rs:2001` |

###### `encoding_rs_io::util::PossibleBom::as_slice` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs`)

|      % | Samples | Location                                                                                              |
| -----: | ------: | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs:196` |

###### `<core::result::Result<T,E> as core::ops::try_trait::Try>::branch` (`git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588:2071` |

###### `core::ptr::write` (`git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                  |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588:1939` |

###### `core::char::convert::char_try_from_u32` (`git:github.com/rust-lang/rust:library/core/src/char/convert.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                      |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/core/src/char/convert.rs:1159e78c4747b02ef996e55082b704c09b970588:245` |

###### `regex_automata::util::pool::inner::THREAD_ID::{{constant}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/sys/thread_local/native/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                                    |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/std/src/sys/thread_local/native/mod.rs:1159e78c4747b02ef996e55082b704c09b970588:101` |

###### `<std::thread::spawnhook::SpawnHooks as core::ops::drop::Drop>::drop` (`git:github.com/rust-lang/rust:library/std/src/thread/spawnhook.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                        |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/std/src/thread/spawnhook.rs:1159e78c4747b02ef996e55082b704c09b970588:22` |

###### `std::io::Write::write_all` (`git:github.com/rust-lang/rust:library/std/src/io/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                |
| -----: | ------: | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/std/src/io/mod.rs:1159e78c4747b02ef996e55082b704c09b970588:1836` |

###### `core::cell::Cell<T>::get` (`git:github.com/rust-lang/rust:library/core/src/cell.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                              |
| -----: | ------: | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/core/src/cell.rs:1159e78c4747b02ef996e55082b704c09b970588:546` |

###### `core::option::Option<T>::as_ref` (`git:github.com/rust-lang/rust:library/core/src/option.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                |
| -----: | ------: | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/core/src/option.rs:1159e78c4747b02ef996e55082b704c09b970588:738` |

###### `<core::ops::range::RangeFrom<usize> as core::slice::index::SliceIndex<[T]>>::index` (`git:github.com/rust-lang/rust:library/core/src/slice/index.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Location                                                                                                     |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `git:github.com/rust-lang/rust:library/core/src/slice/index.rs:1159e78c4747b02ef996e55082b704c09b970588:569` |

##### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % | Samples | Caller                                     | Location                                                                                                    |
| -----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   1,772 | `regex_automata::hybrid::search::find_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % | Samples | Caller                                         | Location                                                                                                    |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   1,441 | `regex_automata::hybrid::search::find_fwd_imp` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `read` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                               | Location                                                                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 100.0% |     117 | `std::sys::fd::unix::FileDesc::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                                                      | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |      96 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % | Samples | Caller                                                     | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |      81 | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |      66 | `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                             | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% |      57 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|      % | Samples | Caller                                                                                                                       | Location                                                                                    |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |      50 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                                   | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% |      47 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                                                      | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |      33 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % | Samples | Caller                                                    | Location                                                                                                      |
| -----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |      18 | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`)

|      % | Samples | Caller                                             | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |      17 | `memchr::arch::generic::memchr::One<V>::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `core::num::<impl u64>::leading_zeros` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                 | Location                                                                                    |
| -----: | ------: | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |       3 | `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::last_offset` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `_open64` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                          | Location                                                                                                |
| -----: | ------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       3 | `std::sys::fs::unix::File::open_c::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `memchr::arch::generic::memchr::count_byte_by_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % | Samples | Caller                                             | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       3 | `memchr::arch::generic::memchr::One<V>::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `fun_9d240` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller            | Location                                                                                             |
| -----: | ------: | ----------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% |       3 | `core::ptr::copy` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `regex_automata::util::alphabet::ByteClasses::get` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/alphabet.rs`)

|      % | Samples | Caller                                                            | Location                                                                                                 |
| -----: | ------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `_close` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                         | Location                                                                                                |
| -----: | ------: | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `<std::os::fd::owned::OwnedFd as core::ops::drop::Drop>::drop` | `git:github.com/rust-lang/rust:library/std/src/os/fd/owned.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                             | Location                                                                                       |
| -----: | ------: | ---------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `std::rt::lang_start::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `regex_syntax::hir::interval::IntervalSet<I>::difference` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/interval.rs`)

|      % | Samples | Caller                                      | Location                      |
| -----: | ------: | ------------------------------------------- | ----------------------------- |
| 100.0% |       1 | `grep_regex::strip::strip_from_match_ascii` | `./crates/regex/src/strip.rs` |

###### `regex_automata::nfa::thompson::map::Utf8SuffixMap::get` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs`)

|      % | Samples | Caller                                                                                   | Location                                                                                                            |
| -----: | ------: | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `regex_automata::nfa::thompson::compiler::Compiler::c_unicode_class_reverse_with_suffix` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs` |

###### `<regex_automata::nfa::thompson::map::Utf8SuffixKey as core::cmp::PartialEq>::eq` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/map.rs`)

|      % | Samples | Caller                     | Location                                                                                         |
| -----: | ------: | -------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `core::cmp::PartialEq::ne` | `git:github.com/rust-lang/rust:library/core/src/cmp.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|      % | Samples | Caller                                            | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `regex_automata::meta::regex::Regex::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs` |

###### `regex_syntax::hir::Properties::minimum_len` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-syntax-0.8.8/src/hir/mod.rs`)

|      % | Samples | Caller                                                  | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `regex_automata::meta::regex::RegexInfo::is_impossible` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs` |

###### `regex_automata::hybrid::search::eoi_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % | Samples | Caller                                         | Location                                                                                                    |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `regex_automata::hybrid::search::find_fwd_imp` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `encoding_rs_io::util::PossibleBom::as_slice` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs`)

|      % | Samples | Caller                                        | Location                                                                                          |
| -----: | ------: | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `encoding_rs_io::util::PossibleBom::encoding` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs` |

###### `<core::result::Result<T,E> as core::ops::try_trait::Try>::branch` (`git:github.com/rust-lang/rust:library/core/src/result.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                       | Location                                                                                                            |
| -----: | ------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `regex_automata::nfa::thompson::compiler::Utf8Compiler::add` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/nfa/thompson/compiler.rs` |

###### `core::ptr::write` (`git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                           | Location                                                                                              |
| -----: | ------: | -------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `alloc::vec::Vec<T,A>::push_mut` | `git:github.com/rust-lang/rust:library/alloc/src/vec/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::char::convert::char_try_from_u32` (`git:github.com/rust-lang/rust:library/core/src/char/convert.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                          | Location                                                                                                  |
| -----: | ------: | ------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `core::char::convert::from_u32` | `git:github.com/rust-lang/rust:library/core/src/char/convert.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `regex_automata::util::pool::inner::THREAD_ID::{{constant}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/sys/thread_local/native/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                   | Location                                                                                                  |
| -----: | ------: | ---------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `core::ops::function::FnOnce::call_once` | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<std::thread::spawnhook::SpawnHooks as core::ops::drop::Drop>::drop` (`git:github.com/rust-lang/rust:library/std/src/thread/spawnhook.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                         | Location                                                                                             |
| -----: | ------: | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `core::ptr::drop_in_place<std::thread::spawnhook::SpawnHooks>` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::io::Write::write_all` (`git:github.com/rust-lang/rust:library/std/src/io/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                             | Location                           |
| -----: | ------: | -------------------------------------------------- | ---------------------------------- |
| 100.0% |       1 | `grep_printer::standard::StandardImpl<M,W>::write` | `./crates/printer/src/standard.rs` |

###### `core::cell::Cell<T>::get` (`git:github.com/rust-lang/rust:library/core/src/cell.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                          | Location                                                                                          |
| -----: | ------: | ------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `core::cell::BorrowRefMut::new` | `git:github.com/rust-lang/rust:library/core/src/cell.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::option::Option<T>::as_ref` (`git:github.com/rust-lang/rust:library/core/src/option.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                        | Location                                                                                                    |
| -----: | ------: | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `regex_automata::meta::wrappers::Hybrid::get` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs` |

###### `<core::ops::range::RangeFrom<usize> as core::slice::index::SliceIndex<[T]>>::index` (`git:github.com/rust-lang/rust:library/core/src/slice/index.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                 | Location                                                                                                 |
| -----: | ------: | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `core::slice::index::<impl core::ops::index::Index<I> for [T]>::index` | `git:github.com/rust-lang/rust:library/core/src/slice/index.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_8e300` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       1 | `fun_90b50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_8fa84` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller       | Location                               |
| -----: | ------: | ------------ | -------------------------------------- |
| 100.0% |       1 | `_libc_free` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_libc_free` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                    | Location                  |
| -----: | ------: | ------------------------- | ------------------------- |
| 100.0% |       1 | `rg::search::search_path` | `./crates/core/search.rs` |

###### `_munmap` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller       | Location                               |
| -----: | ------: | ------------ | -------------------------------------- |
| 100.0% |       1 | `_libc_free` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `readlink` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller     | Location                               |
| -----: | ------: | ---------- | -------------------------------------- |
| 100.0% |       1 | `realpath` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_9d100` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                           | Location                                                                                             |
| -----: | ------: | -------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `core::ptr::copy_nonoverlapping` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `getcwd` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller     | Location                               |
| -----: | ------: | ---------- | -------------------------------------- |
| 100.0% |       1 | `realpath` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

#### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                                                                        | Location                                                                                                        |
| ----: | ------: | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 99.8% |   3,833 | `std::sys::backtrace::__rust_begin_short_backtrace`                                             | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`       |
| 99.8% |   3,832 | `std::panicking::catch_unwind::do_call`                                                         | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`           |
| 99.8% |   3,832 | `std::panicking::catch_unwind`                                                                  | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`           |
| 99.8% |   3,832 | `std::panic::catch_unwind`                                                                      | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`               |
| 99.7% |   3,829 | `fun_81d50`                                                                                     | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                          |
| 99.7% |   3,828 | `rg::search::search_path`                                                                       | `./crates/core/search.rs`                                                                                       |
| 99.7% |   3,828 | `rg::search::SearchWorker<W>::search`                                                           | `./crates/core/search.rs`                                                                                       |
| 99.7% |   3,828 | `rg::search_parallel::{{closure}}::{{closure}}`                                                 | `./crates/core/main.rs`                                                                                         |
| 99.7% |   3,828 | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut`                        | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`             |
| 99.7% |   3,828 | `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit`                          | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.7% |   3,828 | `ignore::walk::Worker::run_one`                                                                 | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.7% |   3,828 | `ignore::walk::Worker::run`                                                                     | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.7% |   3,828 | `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}`                      | `./crates/ignore/src/walk.rs`                                                                                   |
| 99.7% |   3,828 | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}`                              | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`          |
| 99.7% |   3,828 | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`  |
| 99.7% |   3,828 | `std::thread::Builder::spawn_unchecked_::{{closure}}`                                           | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`          |
| 99.7% |   3,828 | `core::ops::function::FnOnce::call_once{{vtable.shim}}`                                         | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`       |
| 99.7% |   3,828 | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once`                      | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`             |
| 99.7% |   3,828 | `std::sys::pal::unix::thread::Thread::new::thread_start`                                        | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588` |
| 99.7% |   3,827 | `grep_searcher::searcher::Searcher::search_path`                                                | `./crates/searcher/src/searcher/mod.rs`                                                                         |

##### Categories

Categories accounting for at least 1.0% of self samples.

###### Third-party

|     % | Samples | Function                                                                                          | Location                                                                                                      |
| ----: | ------: | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 83.9% |   3,220 | `regex_automata::meta::regex::Regex::search_half`                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`      |
| 83.8% |   3,218 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`   |
| 83.8% |   3,216 | `regex_automata::hybrid::search::find_fwd_imp`                                                    | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`   |
| 83.8% |   3,216 | `regex_automata::hybrid::search::find_fwd`                                                        | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`   |
| 83.8% |   3,216 | `regex_automata::hybrid::dfa::DFA::try_search_fwd`                                                | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`      |
| 83.8% |   3,216 | `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd`                               | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`   |
| 37.6% |   1,443 | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked`                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`      |
|  6.6% |     253 | `memchr::arch::generic::memchr::search_slice_with_raw`                                            | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`      |
|  6.5% |     248 | `memchr::arch::generic::memchr::One<V>::find_raw`                                                 | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`      |
|  6.5% |     248 | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl`                                         | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  6.5% |     248 | `memchr::arch::aarch64::neon::memchr::One::find_raw`                                              | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  6.5% |     248 | `memchr::arch::aarch64::memchr::memchr_raw`                                                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`      |
|  6.5% |     248 | `memchr::memchr::memchr_raw`                                                                      | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`                   |
|  6.5% |     248 | `memchr::memchr::memchr::{{closure}}`                                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`                   |
|  6.5% |     248 | `memchr::memchr::memchr`                                                                          | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`                   |
|  6.5% |     248 | `bstr::ext_slice::ByteSlice::find_byte`                                                           | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`                 |
|  5.7% |     218 | `memchr::arch::generic::memchr::One<V>::count_raw`                                                | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`      |
|  5.7% |     218 | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl`                                        | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  5.7% |     218 | `memchr::arch::aarch64::neon::memchr::One::count_raw`                                             | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |
|  5.7% |     218 | `memchr::arch::aarch64::memchr::count_raw`                                                        | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`      |

###### Standard library

|     % | Samples | Function                                                                                        | Location                                                                                                                                                  |
| ----: | ------: | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 99.8% |   3,833 | `std::sys::backtrace::__rust_begin_short_backtrace`                                             | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                 |
| 99.8% |   3,832 | `std::panicking::catch_unwind::do_call`                                                         | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                     |
| 99.8% |   3,832 | `std::panicking::catch_unwind`                                                                  | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                     |
| 99.8% |   3,832 | `std::panic::catch_unwind`                                                                      | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                         |
| 99.7% |   3,828 | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut`                        | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                       |
| 99.7% |   3,828 | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}`                              | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                    |
| 99.7% |   3,828 | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`                                            |
| 99.7% |   3,828 | `std::thread::Builder::spawn_unchecked_::{{closure}}`                                           | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                    |
| 99.7% |   3,828 | `core::ops::function::FnOnce::call_once{{vtable.shim}}`                                         | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                 |
| 99.7% |   3,828 | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once`                      | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                       |
| 99.7% |   3,828 | `std::sys::pal::unix::thread::Thread::new::thread_start`                                        | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`                                           |
|  3.1% |     118 | `std::io::impls::<impl std::io::Read for &mut R>::read`                                         | `git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                      |
|  3.0% |     117 | `std::sys::fd::unix::FileDesc::read`                                                            | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                   |
|  3.0% |     117 | `std::sys::fs::unix::File::read`                                                                | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                   |
|  3.0% |     117 | `<&std::fs::File as std::io::Read>::read`                                                       | `git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`                                                            |
|  2.5% |      96 | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64`                                  | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                    |
|  1.7% |      66 | `core::num::<impl u64>::count_ones`                                                             | `git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`                                              |
|  1.5% |      57 | `core::core_arch::arm_shared::neon::generated::vorrq_u8`                                        | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  1.2% |      47 | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16`                                     | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.9% |      33 | `core::core_arch::aarch64::neon::generated::vpmaxq_u8`                                          | `git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`    |

###### Native

|     % | Samples | Function           | Location                               |
| ----: | ------: | ------------------ | -------------------------------------- |
| 99.7% |   3,829 | `fun_81d50`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  3.0% |     117 | `read`             | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       4 | `fun_276d0`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       4 | `_libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       3 | `_libc_free`       | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       3 | `_open64`          | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       3 | `fun_9d240`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       2 | `realpath`         | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
|  0.1% |       2 | `_close`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `fun_8e300`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `fun_90b50`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `malloc`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `fun_8fa84`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `_munmap`          | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `readlink`         | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `_call_tls_dtors`  | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `fun_9d100`        | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| <0.1% |       1 | `getcwd`           | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % | Samples | Caller                                                             | Location                                                                                               |
| ----: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| 99.9% |   3,828 | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.1% |       4 | `std::rt::lang_start::{{closure}}`                                 | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`         |

###### `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                         | Location                                                                                              |
| -----: | ------: | ------------------------------ | ----------------------------------------------------------------------------------------------------- |
| 100.0% |   3,832 | `std::panicking::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panicking::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                     | Location                                                                                          |
| -----: | ------: | -------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |   3,832 | `std::panic::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % | Samples | Caller                                                | Location                                                                                               |
| ----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 99.9% |   3,828 | `std::thread::Builder::spawn_unchecked_::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.1% |       4 | `std::rt::lang_start_internal::{{closure}}`           | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`         |
|  0.1% |       4 | `std::rt::lang_start_internal`                        | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`         |

###### `rg::search::search_path` (`./crates/core/search.rs`)

|      % | Samples | Caller                                | Location                  |
| -----: | ------: | ------------------------------------- | ------------------------- |
| 100.0% |   3,828 | `rg::search::SearchWorker<W>::search` | `./crates/core/search.rs` |

###### `rg::search::SearchWorker<W>::search` (`./crates/core/search.rs`)

|      % | Samples | Caller                                          | Location                |
| -----: | ------: | ----------------------------------------------- | ----------------------- |
| 100.0% |   3,828 | `rg::search_parallel::{{closure}}::{{closure}}` | `./crates/core/main.rs` |

###### `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`)

|      % | Samples | Caller                                                                   | Location                                                                                            |
| -----: | ------: | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| 100.0% |   3,828 | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                 | Location                      |
| -----: | ------: | ---------------------------------------------------------------------- | ----------------------------- |
| 100.0% |   3,828 | `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` | `./crates/ignore/src/walk.rs` |

###### `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Caller                          | Location                      |
| -----: | ------: | ------------------------------- | ----------------------------- |
| 100.0% |   3,828 | `ignore::walk::Worker::run_one` | `./crates/ignore/src/walk.rs` |

###### `ignore::walk::Worker::run_one` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Caller                      | Location                      |
| -----: | ------: | --------------------------- | ----------------------------- |
| 100.0% |   3,828 | `ignore::walk::Worker::run` | `./crates/ignore/src/walk.rs` |

###### `ignore::walk::Worker::run` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Caller                                                                     | Location                      |
| -----: | ------: | -------------------------------------------------------------------------- | ----------------------------- |
| 100.0% |   3,828 | `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` | `./crates/ignore/src/walk.rs` |

###### `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Caller                                              | Location                                                                                                  |
| -----: | ------: | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,828 | `std::sys::backtrace::__rust_begin_short_backtrace` | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                          | Location                                                                                                       |
| -----: | ------: | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,828 | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                  | Location                                                                                              |
| -----: | ------: | --------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |   3,828 | `std::panicking::catch_unwind::do_call` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                  | Location                                                                                                  |
| -----: | ------: | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,828 | `core::ops::function::FnOnce::call_once{{vtable.shim}}` | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                     | Location                                                                                            |
| -----: | ------: | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |   3,828 | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                   | Location                                                                                                        |
| -----: | ------: | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,828 | `std::sys::pal::unix::thread::Thread::new::thread_start` | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |   3,828 | `fun_81d50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `grep_searcher::searcher::Searcher::search_path` (`./crates/searcher/src/searcher/mod.rs`)

|      % | Samples | Caller                    | Location                  |
| -----: | ------: | ------------------------- | ------------------------- |
| 100.0% |   3,827 | `rg::search::search_path` | `./crates/core/search.rs` |

###### `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`)

|      % | Samples | Caller                                                                            | Location                        |
| -----: | ------: | --------------------------------------------------------------------------------- | ------------------------------- |
| 100.0% |   3,220 | `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` | `./crates/regex/src/matcher.rs` |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|      % | Samples | Caller                                            | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,218 | `regex_automata::meta::regex::Regex::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs` |

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % | Samples | Caller                                     | Location                                                                                                    |
| -----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,216 | `regex_automata::hybrid::search::find_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `regex_automata::hybrid::search::find_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % | Samples | Caller                                             | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,216 | `regex_automata::hybrid::dfa::DFA::try_search_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % | Samples | Caller                                                              | Location                                                                                                    |
| -----: | ------: | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,216 | `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs` |

###### `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`)

|      % | Samples | Caller                                                                                            | Location                                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,216 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs` |

###### `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % | Samples | Caller                                         | Location                                                                                                    |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   1,443 | `regex_automata::hybrid::search::find_fwd_imp` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % | Samples | Caller                    | Location                                                                                    |
| ----: | ------: | ------------------------- | ------------------------------------------------------------------------------------------- |
| 98.0% |     248 | `memchr::memchr::memchr`  | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |
|  2.0% |       5 | `memchr::memchr::memrchr` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % | Samples | Caller                                                    | Location                                                                                                      |
| -----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     248 | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Caller                                               | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     248 | `memchr::arch::aarch64::neon::memchr::One::find_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Caller                                      | Location                                                                                                 |
| -----: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |     248 | `memchr::arch::aarch64::memchr::memchr_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs` |

###### `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % | Samples | Caller                       | Location                                                                                    |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |     248 | `memchr::memchr::memchr_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % | Samples | Caller                                | Location                                                                                    |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |     248 | `memchr::memchr::memchr::{{closure}}` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::memchr::memchr::{{closure}}` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % | Samples | Caller                                                 | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% |     248 | `memchr::arch::generic::memchr::search_slice_with_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % | Samples | Caller                                  | Location                                                                                      |
| -----: | ------: | --------------------------------------- | --------------------------------------------------------------------------------------------- |
| 100.0% |     248 | `bstr::ext_slice::ByteSlice::find_byte` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs` |

###### `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`)

|      % | Samples | Caller                                         | Location                               |
| -----: | ------: | ---------------------------------------------- | -------------------------------------- |
| 100.0% |     248 | `grep_searcher::line_buffer::LineBuffer::fill` | `./crates/searcher/src/line_buffer.rs` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|      % | Samples | Caller                                                     | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     218 | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Caller                                                | Location                                                                                                      |
| -----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     218 | `memchr::arch::aarch64::neon::memchr::One::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Caller                                     | Location                                                                                                 |
| -----: | ------: | ------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% |     218 | `memchr::arch::aarch64::memchr::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs` |

###### `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % | Samples | Caller                      | Location                                                                                    |
| -----: | ------: | --------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |     218 | `memchr::memchr::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `std::io::impls::<impl std::io::Read for &mut R>::read` (`git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                         | Location                               |
| -----: | ------: | ---------------------------------------------- | -------------------------------------- |
| 100.0% |     118 | `grep_searcher::line_buffer::LineBuffer::fill` | `./crates/searcher/src/line_buffer.rs` |

###### `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                           | Location                                                                                                |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |     117 | `std::sys::fs::unix::File::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::sys::fs::unix::File::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                    | Location                                                                                       |
| -----: | ------: | ----------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |     117 | `<&std::fs::File as std::io::Read>::read` | `git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<&std::fs::File as std::io::Read>::read` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                        | Location                                                                                          |
| -----: | ------: | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |     117 | `<encoding_rs_io::util::BomPeeker<R> as std::io::Read>::read` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs` |

###### `read` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                               | Location                                                                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 100.0% |     117 | `std::sys::fd::unix::FileDesc::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                                                      | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |      96 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |      66 | `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                             | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% |      57 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                                   | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% |      47 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Caller                                                                                                                                      | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |      33 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `fun_276d0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller             | Location                               |
| -----: | ------: | ------------------ | -------------------------------------- |
| 100.0% |       4 | `_libc_start_main` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller  | Location              |
| -----: | ------: | ------- | --------------------- |
| 100.0% |       4 | `start` | `./target/release/rg` |

###### `_libc_free` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller                    | Location                                                                                            |
| ----: | ------: | ------------------------- | --------------------------------------------------------------------------------------------------- |
| 66.7% |       2 | `alloc::alloc::dealloc`   | `git:github.com/rust-lang/rust:library/alloc/src/alloc.rs:1159e78c4747b02ef996e55082b704c09b970588` |
| 33.3% |       1 | `rg::search::search_path` | `./crates/core/search.rs`                                                                           |

###### `_open64` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                          | Location                                                                                                |
| -----: | ------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       3 | `std::sys::fs::unix::File::open_c::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_9d240` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller            | Location                                                                                             |
| -----: | ------: | ----------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% |       3 | `core::ptr::copy` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `realpath` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                             | Location                                                                                                |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `std::sys::fs::unix::canonicalize` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `_close` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                                         | Location                                                                                                |
| -----: | ------: | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `<std::os::fd::owned::OwnedFd as core::ops::drop::Drop>::drop` | `git:github.com/rust-lang/rust:library/std/src/os/fd/owned.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_8e300` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       1 | `fun_90b50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_90b50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller   | Location                               |
| -----: | ------: | -------- | -------------------------------------- |
| 100.0% |       1 | `malloc` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `malloc` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                        | Location                                                                                                  |
| -----: | ------: | ----------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `alloc::raw_vec::finish_grow` | `git:github.com/rust-lang/rust:library/alloc/src/raw_vec/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_8fa84` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller       | Location                               |
| -----: | ------: | ------------ | -------------------------------------- |
| 100.0% |       1 | `_libc_free` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_munmap` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller       | Location                               |
| -----: | ------: | ------------ | -------------------------------------- |
| 100.0% |       1 | `_libc_free` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `readlink` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller     | Location                               |
| -----: | ------: | ---------- | -------------------------------------- |
| 100.0% |       1 | `realpath` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_call_tls_dtors` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       1 | `fun_81d50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_9d100` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                           | Location                                                                                             |
| -----: | ------: | -------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `core::ptr::copy_nonoverlapping` | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `getcwd` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller     | Location                               |
| -----: | ------: | ---------- | -------------------------------------- |
| 100.0% |       1 | `realpath` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

##### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % | Samples | Callee                                                                     | Location                                                                                                  |
| ----: | ------: | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 99.9% |   3,828 | `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` | `./crates/ignore/src/walk.rs`                                                                             |
|  0.1% |       4 | `core::ops::function::FnOnce::call_once`                                   | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|     % | Samples | Callee                                                                                          | Location                                                                                                       |
| ----: | ------: | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 99.9% |   3,828 | `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` | `git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  0.1% |       4 | `core::ops::function::impls::<impl core::ops::function::FnOnce<A> for &F>::call_once`           | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`      |
|  0.1% |       4 | `std::rt::lang_start_internal::{{closure}}`                                                     | `git:github.com/rust-lang/rust:library/std/src/rt.rs:1159e78c4747b02ef996e55082b704c09b970588`                 |

###### `std::panicking::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                  | Location                                                                                              |
| -----: | ------: | --------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |   3,832 | `std::panicking::catch_unwind::do_call` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                         | Location                                                                                              |
| -----: | ------: | ------------------------------ | ----------------------------------------------------------------------------------------------------- |
| 100.0% |   3,832 | `std::panicking::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee                                                   | Location                                                                                                        |
| -----: | ------: | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,828 | `std::sys::pal::unix::thread::Thread::new::thread_start` | `git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588` |
|  <0.1% |       1 | `_call_tls_dtors`                                        | `/usr/lib/aarch64-linux-gnu/libc.so.6`                                                                          |

###### `rg::search::search_path` (`./crates/core/search.rs`)

|      % | Samples | Callee                                           | Location                                |
| -----: | ------: | ------------------------------------------------ | --------------------------------------- |
| 100.0% |   3,827 | `grep_searcher::searcher::Searcher::search_path` | `./crates/searcher/src/searcher/mod.rs` |
|  <0.1% |       1 | `_libc_free`                                     | `/usr/lib/aarch64-linux-gnu/libc.so.6`  |

###### `rg::search::SearchWorker<W>::search` (`./crates/core/search.rs`)

|      % | Samples | Callee                    | Location                  |
| -----: | ------: | ------------------------- | ------------------------- |
| 100.0% |   3,828 | `rg::search::search_path` | `./crates/core/search.rs` |

###### `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`)

|      % | Samples | Callee                                | Location                  |
| -----: | ------: | ------------------------------------- | ------------------------- |
| 100.0% |   3,828 | `rg::search::SearchWorker<W>::search` | `./crates/core/search.rs` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                          | Location                |
| -----: | ------: | ----------------------------------------------- | ----------------------- |
| 100.0% |   3,828 | `rg::search_parallel::{{closure}}::{{closure}}` | `./crates/core/main.rs` |

###### `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Callee                                                                   | Location                                                                                            |
| -----: | ------: | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| 100.0% |   3,828 | `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `ignore::walk::Worker::run_one` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Callee                                                                 | Location                      |
| -----: | ------: | ---------------------------------------------------------------------- | ----------------------------- |
| 100.0% |   3,828 | `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` | `./crates/ignore/src/walk.rs` |

###### `ignore::walk::Worker::run` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Callee                          | Location                      |
| -----: | ------: | ------------------------------- | ----------------------------- |
| 100.0% |   3,828 | `ignore::walk::Worker::run_one` | `./crates/ignore/src/walk.rs` |

###### `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` (`./crates/ignore/src/walk.rs`)

|      % | Samples | Callee                      | Location                      |
| -----: | ------: | --------------------------- | ----------------------------- |
| 100.0% |   3,828 | `ignore::walk::Worker::run` | `./crates/ignore/src/walk.rs` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                              | Location                                                                                                  |
| -----: | ------: | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,828 | `std::sys::backtrace::__rust_begin_short_backtrace` | `git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                                             | Location                                                                                               |
| -----: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| 100.0% |   3,828 | `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                     | Location                                                                                          |
| -----: | ------: | -------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |   3,828 | `std::panic::catch_unwind` | `git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                                | Location                                                                                               |
| -----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 100.0% |   3,828 | `std::thread::Builder::spawn_unchecked_::{{closure}}` | `git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                                  | Location                                                                                                  |
| -----: | ------: | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,828 | `core::ops::function::FnOnce::call_once{{vtable.shim}}` | `git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                                                     | Location                                                                                            |
| -----: | ------: | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% |   3,828 | `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` | `git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `grep_searcher::searcher::Searcher::search_path` (`./crates/searcher/src/searcher/mod.rs`)

|     % | Samples | Callee                                                      | Location                                                                                             |
| ----: | ------: | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 99.9% |   3,822 | `grep_searcher::searcher::Searcher::search_file_maybe_path` | `./crates/searcher/src/searcher/mod.rs`                                                              |
|  0.1% |       3 | `std::fs::File::open`                                       | `git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`       |
|  0.1% |       2 | `core::ptr::drop_in_place<std::fs::File>`                   | `git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`)

|     % | Samples | Callee                                                                                            | Location                                                                                                    |
| ----: | ------: | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 99.9% |   3,218 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs` |
| <0.1% |       1 | `regex_automata::util::pool::Pool<T,F>::get`                                                      | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/pool.rs`     |
| <0.1% |       1 | `regex_automata::meta::regex::RegexInfo::is_impossible`                                           | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`    |

###### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`)

|     % | Samples | Callee                                                              | Location                                                                                                    |
| ----: | ------: | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 99.9% |   3,216 | `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs` |
| <0.1% |       1 | `regex_automata::meta::wrappers::Hybrid::get`                       | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs` |

###### `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|     % | Samples | Callee                                                            | Location                                                                                                 |
| ----: | ------: | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 44.9% |   1,443 | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |
| <0.1% |       1 | `regex_automata::hybrid::search::eoi_fwd`                         | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `regex_automata::hybrid::search::find_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`)

|      % | Samples | Callee                                         | Location                                                                                                    |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,216 | `regex_automata::hybrid::search::find_fwd_imp` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|      % | Samples | Callee                                     | Location                                                                                                    |
| -----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,216 | `regex_automata::hybrid::search::find_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs` |

###### `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`)

|      % | Samples | Callee                                             | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |   3,216 | `regex_automata::hybrid::dfa::DFA::try_search_fwd` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs` |

###### `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`)

|    % | Samples | Callee                                             | Location                                                                                                    |
| ---: | ------: | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 0.1% |       2 | `regex_automata::util::alphabet::ByteClasses::get` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/alphabet.rs` |

###### `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % | Samples | Callee                                 | Location                                                                                    |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------------------------------------- |
| 98.0% |     248 | `memchr::memchr::memchr::{{closure}}`  | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |
|  2.0% |       5 | `memchr::memchr::memrchr::{{closure}}` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % | Samples | Callee                                                                                                                                      | Location                                                                                    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 52.0% |     129 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
| 23.0% |      57 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or`                          | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |
| 17.7% |      44 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned`                | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Callee                                            | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |     248 | `memchr::arch::generic::memchr::One<V>::find_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Callee                                                    | Location                                                                                                      |
| -----: | ------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     248 | `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % | Samples | Callee                                               | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     248 | `memchr::arch::aarch64::neon::memchr::One::find_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % | Samples | Callee                                      | Location                                                                                                 |
| -----: | ------: | ------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |     248 | `memchr::arch::aarch64::memchr::memchr_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs` |

###### `memchr::memchr::memchr::{{closure}}` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % | Samples | Callee                       | Location                                                                                    |
| -----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------- |
| 100.0% |     248 | `memchr::memchr::memchr_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`)

|      % | Samples | Callee                                                 | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% |     248 | `memchr::arch::generic::memchr::search_slice_with_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`)

|      % | Samples | Callee                   | Location                                                                                    |
| -----: | ------: | ------------------------ | ------------------------------------------------------------------------------------------- |
| 100.0% |     248 | `memchr::memchr::memchr` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs` |

###### `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`)

|     % | Samples | Callee                                                                                                                       | Location                                                                                                 |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 30.3% |      66 | `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones`                                        | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`              |
| 28.4% |      62 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask`     | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`              |
|  2.8% |       6 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`              |
|  1.4% |       3 | `memchr::arch::generic::memchr::count_byte_by_byte`                                                                          | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Callee                                             | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |     218 | `memchr::arch::generic::memchr::One<V>::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs` |

###### `memchr::arch::aarch64::neon::memchr::One::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`)

|      % | Samples | Callee                                                     | Location                                                                                                      |
| -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     218 | `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`)

|      % | Samples | Callee                                                | Location                                                                                                      |
| -----: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     218 | `memchr::arch::aarch64::neon::memchr::One::count_raw` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs` |

###### `std::io::impls::<impl std::io::Read for &mut R>::read` (`git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                                                            | Location                                                                                         |
| -----: | ------: | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |     118 | `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read` | `/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs` |

###### `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee | Location                               |
| -----: | ------: | ------ | -------------------------------------- |
| 100.0% |     117 | `read` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `std::sys::fs::unix::File::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                               | Location                                                                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 100.0% |     117 | `std::sys::fd::unix::FileDesc::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `<&std::fs::File as std::io::Read>::read` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`)

|      % | Samples | Callee                           | Location                                                                                                |
| -----: | ------: | -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |     117 | `std::sys::fs::unix::File::read` | `git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588` |

###### `fun_276d0` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       4 | `main` | `./target/release/rg` |

###### `_libc_start_main` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       4 | `fun_276d0` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_libc_free` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Callee      | Location                               |
| ----: | ------: | ----------- | -------------------------------------- |
| 33.3% |       1 | `fun_8fa84` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 33.3% |       1 | `_munmap`   | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `realpath` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Callee     | Location                               |
| ----: | ------: | ---------- | -------------------------------------- |
| 50.0% |       1 | `readlink` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |
| 50.0% |       1 | `getcwd`   | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_90b50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       1 | `fun_8e300` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `malloc` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee      | Location                               |
| -----: | ------: | ----------- | -------------------------------------- |
| 100.0% |       1 | `fun_90b50` | `/usr/lib/aarch64-linux-gnu/libc.so.6` |

###### `_call_tls_dtors` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee                                           | Location                                                                                                                  |
| -----: | ------: | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `std::sys::thread_local::native::eager::destroy` | `git:github.com/rust-lang/rust:library/std/src/sys/thread_local/native/eager.rs:1159e78c4747b02ef996e55082b704c09b970588` |

### Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `grep_searcher::searcher::Searcher::search_path` (`./crates/searcher/src/searcher/mod.rs`) ← `rg::search::search_path` (`./crates/core/search.rs`) ← `rg::search::SearchWorker<W>::search` ← `rg::search_parallel::{{closure}}::{{closure}}` (`./crates/core/main.rs`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnMut<Args>>::call_mut` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<ignore::walk::FnVisitorImp as ignore::walk::ParallelVisitor>::visit` (`./crates/ignore/src/walk.rs`) ← `ignore::walk::Worker::run_one` ← `ignore::walk::Worker::run` ← `ignore::walk::WalkParallel::visit::{{closure}}::{{closure}}::{{closure}}` ← `std::sys::backtrace::__rust_begin_short_backtrace` (`git:github.com/rust-lang/rust:library/std/src/sys/backtrace.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<core::panic::unwind_safe::AssertUnwindSafe<F> as core::ops::function::FnOnce<()>>::call_once` (`git:github.com/rust-lang/rust:library/core/src/panic/unwind_safe.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind::do_call` (`git:github.com/rust-lang/rust:library/std/src/panicking.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::panicking::catch_unwind` ← `std::panic::catch_unwind` (`git:github.com/rust-lang/rust:library/std/src/panic.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::thread::Builder::spawn_unchecked_::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/thread/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::ops::function::FnOnce::call_once{{vtable.shim}}` (`git:github.com/rust-lang/rust:library/core/src/ops/function.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<alloc::boxed::Box<F,A> as core::ops::function::FnOnce<Args>>::call_once` (`git:github.com/rust-lang/rust:library/alloc/src/boxed.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::thread::Thread::new::thread_start` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/thread.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `fun_81d50` (`/usr/lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 46.2% |   1,772 | `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`) ← `regex_automata::hybrid::search::find_fwd` ← `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`) ← `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`) ← `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` (`./crates/regex/src/matcher.rs`) ← `grep_matcher::Matcher::shortest_match` (`./crates/matcher/src/lib.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::find_candidate_line` (`./crates/regex/src/matcher.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` (`./crates/matcher/src/lib.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` ← `grep_searcher::searcher::core::Core<M,S>::find_by_line_fast` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                   |
| 37.5% |   1,441 | `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`) ← `regex_automata::hybrid::search::find_fwd` ← `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`) ← `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`) ← `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` (`./crates/regex/src/matcher.rs`) ← `grep_matcher::Matcher::shortest_match` (`./crates/matcher/src/lib.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::find_candidate_line` (`./crates/regex/src/matcher.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` (`./crates/matcher/src/lib.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` ← `grep_searcher::searcher::core::Core<M,S>::find_by_line_fast` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                    |
|  3.0% |     117 | `read` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `std::sys::fd::unix::FileDesc::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fd/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::fs::unix::File::read` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<&std::fs::File as std::io::Read>::read` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<encoding_rs_io::util::BomPeeker<R> as std::io::Read>::read` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/util.rs`) ← `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/encoding_rs_io-0.1.7/src/lib.rs`) ← `std::io::impls::<impl std::io::Read for &mut R>::read` (`git:github.com/rust-lang/rust:library/std/src/io/impls.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  2.5% |      96 | `core::core_arch::arm_shared::neon::generated::vgetq_lane_u64` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/macros.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                      |
|  2.0% |      77 | `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  1.5% |      58 | `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                       |
|  1.5% |      57 | `core::core_arch::arm_shared::neon::generated::vorrq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::or` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                  |
|  1.1% |      44 | `core::core_arch::arm_shared::neon::generated::vshrn_n_u16` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/arm_shared/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                               |
|  1.1% |      44 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned` ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                              |
|  0.9% |      33 | `core::core_arch::aarch64::neon::generated::vpmaxq_u8` (`git:github.com/rust-lang/rust:library/core/src/../../stdarch/crates/core_arch/src/aarch64/neon/generated.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask_will_have_non_zero` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                              |
|  0.5% |      18 | `memchr::arch::generic::memchr::One<V>::find_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::find_raw` ← `memchr::arch::aarch64::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::find_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.4% |      17 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::movemask` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                         |
|  0.2% |       8 | `core::num::<impl u64>::count_ones` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::count_ones` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::sink_matched` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                             |
|  0.2% |       6 | `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_unaligned` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::vector::aarch64neon::<impl memchr::vector::Vector for core::core_arch::arm_shared::neon::uint8x16_t>::load_aligned` ← `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                    |
|  0.1% |       4 | `memchr::arch::generic::memchr::One<V>::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::sink_matched` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  0.1% |       3 | `_open64` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `std::sys::fs::unix::File::open_c::{{closure}}` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::unix::cvt_r` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/unix/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::fs::unix::File::open_c` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::fs::unix::File::open::{{closure}}` ← `std::sys::pal::common::small_c_string::run_with_cstr_stack` (`git:github.com/rust-lang/rust:library/std/src/sys/pal/common/small_c_string.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::sys::pal::common::small_c_string::run_with_cstr` ← `std::sys::pal::common::small_c_string::run_path_with_cstr` ← `std::sys::fs::unix::File::open` (`git:github.com/rust-lang/rust:library/std/src/sys/fs/unix.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::fs::OpenOptions::_open` (`git:github.com/rust-lang/rust:library/std/src/fs.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `std::fs::OpenOptions::open` ← `std::fs::File::open`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  0.1% |       3 | `memchr::arch::generic::memchr::count_byte_by_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::generic::memchr::One<V>::count_raw` ← `memchr::arch::aarch64::neon::memchr::One::count_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::count_raw` ← `memchr::arch::aarch64::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::count_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count::{{closure}}` ← `memchr::arch::generic::memchr::Iter::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `<memchr::memchr::Memchr as core::iter::traits::iterator::Iterator>::count` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `grep_searcher::lines::count` (`./crates/searcher/src/lines.rs`) ← `grep_searcher::searcher::core::Core<M,S>::count_lines` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::roll` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.1% |       3 | `fun_9d240` (`/usr/lib/aarch64-linux-gnu/libc.so.6`) ← `core::ptr::copy` (`git:github.com/rust-lang/rust:library/core/src/ptr/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `core::slice::<impl [T]>::copy_within` (`git:github.com/rust-lang/rust:library/core/src/slice/mod.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `grep_searcher::line_buffer::LineBuffer::roll` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  0.1% |       2 | `core::num::<impl u64>::leading_zeros` (`git:github.com/rust-lang/rust:library/core/src/num/uint_macros.rs:1159e78c4747b02ef996e55082b704c09b970588`) ← `<memchr::vector::aarch64neon::NeonMoveMask as memchr::vector::MoveMask>::last_offset` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/vector.rs`) ← `memchr::arch::generic::memchr::One<V>::rfind_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::rfind_raw_impl` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/neon/memchr.rs`) ← `memchr::arch::aarch64::neon::memchr::One::rfind_raw` ← `memchr::arch::aarch64::memchr::memrchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/aarch64/memchr.rs`) ← `memchr::memchr::memrchr_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `memchr::memchr::memrchr::{{closure}}` ← `memchr::arch::generic::memchr::search_slice_with_raw` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/arch/generic/memchr.rs`) ← `memchr::memchr::memrchr` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/memchr-2.7.6/src/memchr.rs`) ← `bstr::ext_slice::ByteSlice::rfind_byte` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/bstr-1.12.0/src/ext_slice.rs`) ← `grep_searcher::line_buffer::LineBuffer::fill` (`./crates/searcher/src/line_buffer.rs`) ← `grep_searcher::line_buffer::LineBufferReader<R>::fill` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::fill` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path`                                                                                                                                                                                                                                                                     |
|  0.1% |       2 | `regex_automata::util::alphabet::ByteClasses::get` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/util/alphabet.rs`) ← `regex_automata::hybrid::dfa::DFA::next_state_untagged_unchecked` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::hybrid::search::find_fwd_imp` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/search.rs`) ← `regex_automata::hybrid::search::find_fwd` ← `regex_automata::hybrid::dfa::DFA::try_search_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/hybrid/dfa.rs`) ← `regex_automata::meta::wrappers::HybridEngine::try_search_half_fwd` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/wrappers.rs`) ← `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/strategy.rs`) ← `regex_automata::meta::regex::Regex::search_half` (`/usr/local/cargo/registry/src/index.crates.io-1949cf8c6b5b557f/regex-automata-0.4.13/src/meta/regex.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::shortest_match_at` (`./crates/regex/src/matcher.rs`) ← `grep_matcher::Matcher::shortest_match` (`./crates/matcher/src/lib.rs`) ← `<grep_regex::matcher::RegexMatcher as grep_matcher::Matcher>::find_candidate_line` (`./crates/regex/src/matcher.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` (`./crates/matcher/src/lib.rs`) ← `<&M as grep_matcher::Matcher>::find_candidate_line` ← `grep_searcher::searcher::core::Core<M,S>::find_by_line_fast` (`./crates/searcher/src/searcher/core.rs`) ← `grep_searcher::searcher::core::Core<M,S>::match_by_line_fast` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run` (`./crates/searcher/src/searcher/glue.rs`) ← `grep_searcher::searcher::Searcher::search_reader` (`./crates/searcher/src/searcher/mod.rs`) ← `grep_searcher::searcher::Searcher::search_file_maybe_path` |
