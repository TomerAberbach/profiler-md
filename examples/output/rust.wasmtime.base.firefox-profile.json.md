# Sampling profile

Collected 1,494 samples in a 3.93s recording.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Native           | 99.6% |   1,488 |
| Standard library |  0.4% |       6 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── … 1,494 samples (100.0%) rg::main::h79e313687e39562b
    ├── 1,481 samples (99.1%) rg::search::search_path::hc9c33e5557259a77
    │   └── 1,481 samples (99.1%) grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951
    │       ├── 1,480 samples (99.1%) grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f
    │       │   ├── 1,096 samples (73.4%) grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0
    │       │   │   ├── 1,076 samples (72.0%) regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78
    │       │   │   │   └── 1,076 samples (72.0%) <regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd
    │       │   │   │       └── 1,075 samples (72.0%) regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e
    │       │   │   ├── 14 samples (0.9%) grep_searcher::lines::count::h42d344b3d57c49d7
    │       │   │   ├── 4 samples (0.3%) <grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::hc692d714ac45497e
    │       │   │   │   └── 2 samples (0.1%) grep_printer::standard::StandardImpl<M,W>::sink::hfba46020aafa83a1
    │       │   │   │       ├── 1 sample (0.1%) grep_printer::util::PrinterPath::as_hyperlink::hb5e24164984eca2b
    │       │   │   │       └── 1 sample (0.1%) std::io::Write::write_all::hc63c46a0ca600b39
    │       │   │   └── 1 sample (0.1%) grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h6f8e675347bd4f0b
    │       │   ├── 237 samples (15.9%) grep_searcher::searcher::core::Core<M,S>::roll::h3121e4548176464a
    │       │   │   └── 237 samples (15.9%, self 16.8% globally) grep_searcher::lines::count::h42d344b3d57c49d7
    │       │   └── 144 samples (9.6%, self 4.3%) grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672
    │       │       ├── 73 samples (4.9%) grep_searcher::line_buffer::LineBuffer::free_buffer::h61874990092ada31
    │       │       ├── 4 samples (0.3%) grep_searcher::line_buffer::LineBuffer::ensure_capacity::h333c7f79dd476085
    │       │       └── 3 samples (0.2%) grep_searcher::line_buffer::LineBuffer::buffer::hdbb680d5371ba197
    │       └── … 1 sample (0.1%) __rustc[de2ca18b4c54d5b8]::__rust_dealloc
    ├── 7 samples (0.5%) rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b
    │   └── 7 samples (0.5%) rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89
    │       └── 7 samples (0.5%) grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18
    │           ├── … 6 samples (0.4%) regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4
    │           │   ├── … 4 samples (0.3%) regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f
    │           │   │   ├── … 1 sample (0.1%) dlmalloc
    │           │   │   ├── … 1 sample (0.1%) regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd
    │           │   │   └── … 1 sample (0.1%) regex_automata::nfa::thompson::builder::Builder::add_range::ha0cf890db9ce3ddb
    │           │   └── 2 samples (0.1%) regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558
    │           │       └── 2 samples (0.1%) regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6
    │           │           └── … 1 sample (0.1%) dlfree
    │           └── … 1 sample (0.1%) malloc
    ├── 5 samples (0.3%) <core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h41ce0019185441c0
    │   ├── 4 samples (0.3%) <walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec
    │   │   └── 4 samples (0.3%) <std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce
    │   │       └── 4 samples (0.3%) <std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d
    │   └── … 1 sample (0.1%) std::path::Path::_strip_prefix::h008f5fce2b1085d6
    └── 1 sample (0.1%) rg::flags::parse::parse::h63dfba553971baf7
        └── 1 sample (0.1%) rg::flags::hiargs::HiArgs::from_low_args::h3b55c9d124c8fe0b
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                                                                                             | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| 72.0% |   1,075 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e`                                                        | `<unknown>` |
| 16.8% |     251 | `grep_searcher::lines::count::h42d344b3d57c49d7`                                                                     | `<unknown>` |
|  4.9% |      73 | `grep_searcher::line_buffer::LineBuffer::free_buffer::h61874990092ada31`                                             | `<unknown>` |
|  4.3% |      64 | `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672`                                                    | `<unknown>` |
|  0.3% |       5 | `grep_searcher::line_buffer::LineBuffer::buffer::hdbb680d5371ba197`                                                  | `<unknown>` |
|  0.3% |       4 | `<std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d`                   | `<unknown>` |
|  0.3% |       4 | `grep_searcher::line_buffer::LineBuffer::ensure_capacity::h333c7f79dd476085`                                         | `<unknown>` |
|  0.1% |       2 | `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::hc692d714ac45497e`               | `<unknown>` |
|  0.1% |       1 | `rg::flags::hiargs::HiArgs::from_low_args::h3b55c9d124c8fe0b`                                                        | `<unknown>` |
|  0.1% |       1 | `dlmalloc`                                                                                                           | `<unknown>` |
|  0.1% |       1 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f`                                            | `<unknown>` |
|  0.1% |       1 | `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd`                                                          | `<unknown>` |
|  0.1% |       1 | `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6`                                                  | `<unknown>` |
|  0.1% |       1 | `regex_automata::nfa::thompson::builder::Builder::add_range::ha0cf890db9ce3ddb`                                      | `<unknown>` |
|  0.1% |       1 | `dlfree`                                                                                                             | `<unknown>` |
|  0.1% |       1 | `malloc`                                                                                                             | `<unknown>` |
|  0.1% |       1 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |
|  0.1% |       1 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0`                                         | `<unknown>` |
|  0.1% |       1 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f`                                           | `<unknown>` |
|  0.1% |       1 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc`                                                                          | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                                                                                             | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| 72.0% |   1,075 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e`                                                        | `<unknown>` |
| 16.8% |     251 | `grep_searcher::lines::count::h42d344b3d57c49d7`                                                                     | `<unknown>` |
|  4.9% |      73 | `grep_searcher::line_buffer::LineBuffer::free_buffer::h61874990092ada31`                                             | `<unknown>` |
|  4.3% |      64 | `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672`                                                    | `<unknown>` |
|  0.3% |       5 | `grep_searcher::line_buffer::LineBuffer::buffer::hdbb680d5371ba197`                                                  | `<unknown>` |
|  0.3% |       4 | `grep_searcher::line_buffer::LineBuffer::ensure_capacity::h333c7f79dd476085`                                         | `<unknown>` |
|  0.1% |       2 | `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::hc692d714ac45497e`               | `<unknown>` |
|  0.1% |       1 | `rg::flags::hiargs::HiArgs::from_low_args::h3b55c9d124c8fe0b`                                                        | `<unknown>` |
|  0.1% |       1 | `dlmalloc`                                                                                                           | `<unknown>` |
|  0.1% |       1 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f`                                            | `<unknown>` |
|  0.1% |       1 | `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd`                                                          | `<unknown>` |
|  0.1% |       1 | `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6`                                                  | `<unknown>` |
|  0.1% |       1 | `regex_automata::nfa::thompson::builder::Builder::add_range::ha0cf890db9ce3ddb`                                      | `<unknown>` |
|  0.1% |       1 | `dlfree`                                                                                                             | `<unknown>` |
|  0.1% |       1 | `malloc`                                                                                                             | `<unknown>` |
|  0.1% |       1 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |
|  0.1% |       1 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0`                                         | `<unknown>` |
|  0.1% |       1 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f`                                           | `<unknown>` |
|  0.1% |       1 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc`                                                                          | `<unknown>` |
|  0.1% |       1 | `grep_printer::util::PrinterPath::as_hyperlink::hb5e24164984eca2b`                                                   | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e` (`<unknown>`)

|      % | Samples | Caller                                                                                                               | Location    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |   1,075 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |

##### `grep_searcher::lines::count::h42d344b3d57c49d7` (`<unknown>`)

|     % | Samples | Caller                                                                       | Location    |
| ----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| 94.4% |     237 | `grep_searcher::searcher::core::Core<M,S>::roll::h3121e4548176464a`          | `<unknown>` |
|  5.6% |      14 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::free_buffer::h61874990092ada31` (`<unknown>`)

|      % | Samples | Caller                                                            | Location    |
| -----: | ------: | ----------------------------------------------------------------- | ----------- |
| 100.0% |      73 | `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672` (`<unknown>`)

|      % | Samples | Caller                                                                     | Location    |
| -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 100.0% |      64 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::buffer::hdbb680d5371ba197` (`<unknown>`)

|     % | Samples | Caller                                                                     | Location    |
| ----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 60.0% |       3 | `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672`          | `<unknown>` |
| 40.0% |       2 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` | `<unknown>` |

##### `<std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d` (`<unknown>`)

|      % | Samples | Caller                                                                                  | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       4 | `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::ensure_capacity::h333c7f79dd476085` (`<unknown>`)

|      % | Samples | Caller                                                            | Location    |
| -----: | ------: | ----------------------------------------------------------------- | ----------- |
| 100.0% |       4 | `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672` | `<unknown>` |

##### `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::hc692d714ac45497e` (`<unknown>`)

|      % | Samples | Caller                                                                       | Location    |
| -----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| 100.0% |       2 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0` | `<unknown>` |

##### `rg::flags::hiargs::HiArgs::from_low_args::h3b55c9d124c8fe0b` (`<unknown>`)

|      % | Samples | Caller                                       | Location    |
| -----: | ------: | -------------------------------------------- | ----------- |
| 100.0% |       1 | `rg::flags::parse::parse::h63dfba553971baf7` | `<unknown>` |

##### `dlmalloc` (`<unknown>`)

|      % | Samples | Caller    | Location    |
| -----: | ------: | --------- | ----------- |
| 100.0% |       1 | `realloc` | `<unknown>` |

##### `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` (`<unknown>`)

|      % | Samples | Caller                                                                           | Location    |
| -----: | ------: | -------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` | `<unknown>` |

##### `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd` (`<unknown>`)

|      % | Samples | Caller                                                                    | Location    |
| -----: | ------: | ------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` | `<unknown>` |

##### `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6` (`<unknown>`)

|      % | Samples | Caller                                                                      | Location    |
| -----: | ------: | --------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558` | `<unknown>` |

##### `regex_automata::nfa::thompson::builder::Builder::add_range::ha0cf890db9ce3ddb` (`<unknown>`)

|      % | Samples | Caller                                                                    | Location    |
| -----: | ------: | ------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` | `<unknown>` |

##### `dlfree` (`<unknown>`)

|      % | Samples | Caller    | Location    |
| -----: | ------: | --------- | ----------- |
| 100.0% |       1 | `realloc` | `<unknown>` |

##### `malloc` (`<unknown>`)

|      % | Samples | Caller                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |       1 | `__rustc[de2ca18b4c54d5b8]::__rdl_alloc` | `<unknown>` |

##### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` (`<unknown>`)

|      % | Samples | Caller                                                               | Location    |
| -----: | ------: | -------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0` (`<unknown>`)

|      % | Samples | Caller                                                                     | Location    |
| -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` | `<unknown>` |

##### `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` (`<unknown>`)

|      % | Samples | Caller                                                              | Location    |
| -----: | ------: | ------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` | `<unknown>` |

##### `__rustc[de2ca18b4c54d5b8]::__rust_dealloc` (`<unknown>`)

|      % | Samples | Caller                                              | Location    |
| -----: | ------: | --------------------------------------------------- | ----------- |
| 100.0% |       1 | `std::sys::fs::wasi::File::open::h8a7338de04990a87` | `<unknown>` |

##### `grep_printer::util::PrinterPath::as_hyperlink::hb5e24164984eca2b` (`<unknown>`)

|      % | Samples | Caller                                                               | Location    |
| -----: | ------: | -------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `grep_printer::standard::StandardImpl<M,W>::sink::hfba46020aafa83a1` | `<unknown>` |

### Total samples

Functions with the most samples collected within the function and its callees.

|      % | Samples | Function                                                                                                             | Location    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |   1,494 | `rg::main::h79e313687e39562b`                                                                                        | `<unknown>` |
| 100.0% |   1,494 | `std::sys::backtrace::__rust_begin_short_backtrace::h3ad3a2d3df3e801b`                                               | `<unknown>` |
| 100.0% |   1,494 | `std::rt::lang_start::{{closure}}::h473ef0186da2d8b5`                                                                | `<unknown>` |
| 100.0% |   1,494 | `std::rt::lang_start_internal::h472f826eb9e04ba3`                                                                    | `<unknown>` |
| 100.0% |   1,494 | `__main_void`                                                                                                        | `<unknown>` |
| 100.0% |   1,494 | `_start`                                                                                                             | `<unknown>` |
|  99.1% |   1,481 | `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951`                                                  | `<unknown>` |
|  99.1% |   1,481 | `rg::search::search_path::hc9c33e5557259a77`                                                                         | `<unknown>` |
|  99.1% |   1,480 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f`                                           | `<unknown>` |
|  73.4% |   1,096 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0`                                         | `<unknown>` |
|  72.0% |   1,076 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |
|  72.0% |   1,076 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78`                                                 | `<unknown>` |
|  72.0% |   1,075 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e`                                                        | `<unknown>` |
|  16.8% |     251 | `grep_searcher::lines::count::h42d344b3d57c49d7`                                                                     | `<unknown>` |
|  15.9% |     237 | `grep_searcher::searcher::core::Core<M,S>::roll::h3121e4548176464a`                                                  | `<unknown>` |
|   9.6% |     144 | `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672`                                                    | `<unknown>` |
|   4.9% |      73 | `grep_searcher::line_buffer::LineBuffer::free_buffer::h61874990092ada31`                                             | `<unknown>` |
|   0.5% |       7 | `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18`                                            | `<unknown>` |
|   0.5% |       7 | `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89`                                                         | `<unknown>` |
|   0.5% |       7 | `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b`                                                              | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|      % | Samples | Function                                                                                                             | Location    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |   1,494 | `rg::main::h79e313687e39562b`                                                                                        | `<unknown>` |
| 100.0% |   1,494 | `__main_void`                                                                                                        | `<unknown>` |
| 100.0% |   1,494 | `_start`                                                                                                             | `<unknown>` |
|  99.1% |   1,481 | `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951`                                                  | `<unknown>` |
|  99.1% |   1,481 | `rg::search::search_path::hc9c33e5557259a77`                                                                         | `<unknown>` |
|  99.1% |   1,480 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f`                                           | `<unknown>` |
|  73.4% |   1,096 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0`                                         | `<unknown>` |
|  72.0% |   1,076 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |
|  72.0% |   1,076 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78`                                                 | `<unknown>` |
|  72.0% |   1,075 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e`                                                        | `<unknown>` |
|  16.8% |     251 | `grep_searcher::lines::count::h42d344b3d57c49d7`                                                                     | `<unknown>` |
|  15.9% |     237 | `grep_searcher::searcher::core::Core<M,S>::roll::h3121e4548176464a`                                                  | `<unknown>` |
|   9.6% |     144 | `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672`                                                    | `<unknown>` |
|   4.9% |      73 | `grep_searcher::line_buffer::LineBuffer::free_buffer::h61874990092ada31`                                             | `<unknown>` |
|   0.5% |       7 | `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18`                                            | `<unknown>` |
|   0.5% |       7 | `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89`                                                         | `<unknown>` |
|   0.5% |       7 | `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b`                                                              | `<unknown>` |
|   0.4% |       6 | `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4`                                      | `<unknown>` |
|   0.4% |       6 | `regex_automata::meta::strategy::new::h4b5ea50b93715738`                                                             | `<unknown>` |
|   0.4% |       6 | `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf`                                            | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `rg::main::h79e313687e39562b` (`<unknown>`)

|      % | Samples | Caller                                                                 | Location    |
| -----: | ------: | ---------------------------------------------------------------------- | ----------- |
| 100.0% |   1,494 | `std::sys::backtrace::__rust_begin_short_backtrace::h3ad3a2d3df3e801b` | `<unknown>` |

##### `std::sys::backtrace::__rust_begin_short_backtrace::h3ad3a2d3df3e801b` (`<unknown>`)

|      % | Samples | Caller                                                | Location    |
| -----: | ------: | ----------------------------------------------------- | ----------- |
| 100.0% |   1,494 | `std::rt::lang_start::{{closure}}::h473ef0186da2d8b5` | `<unknown>` |

##### `std::rt::lang_start::{{closure}}::h473ef0186da2d8b5` (`<unknown>`)

|      % | Samples | Caller                                            | Location    |
| -----: | ------: | ------------------------------------------------- | ----------- |
| 100.0% |   1,494 | `std::rt::lang_start_internal::h472f826eb9e04ba3` | `<unknown>` |

##### `std::rt::lang_start_internal::h472f826eb9e04ba3` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |   1,494 | `__main_void` | `<unknown>` |

##### `__main_void` (`<unknown>`)

|      % | Samples | Caller   | Location    |
| -----: | ------: | -------- | ----------- |
| 100.0% |   1,494 | `_start` | `<unknown>` |

##### `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` (`<unknown>`)

|      % | Samples | Caller                                       | Location    |
| -----: | ------: | -------------------------------------------- | ----------- |
| 100.0% |   1,481 | `rg::search::search_path::hc9c33e5557259a77` | `<unknown>` |

##### `rg::search::search_path::hc9c33e5557259a77` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |   1,481 | `rg::main::h79e313687e39562b` | `<unknown>` |

##### `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` (`<unknown>`)

|      % | Samples | Caller                                                              | Location    |
| -----: | ------: | ------------------------------------------------------------------- | ----------- |
| 100.0% |   1,480 | `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0` (`<unknown>`)

|      % | Samples | Caller                                                                     | Location    |
| -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 100.0% |   1,096 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` | `<unknown>` |

##### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` (`<unknown>`)

|      % | Samples | Caller                                                               | Location    |
| -----: | ------: | -------------------------------------------------------------------- | ----------- |
| 100.0% |   1,076 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` | `<unknown>` |

##### `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` (`<unknown>`)

|      % | Samples | Caller                                                                       | Location    |
| -----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| 100.0% |   1,076 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0` | `<unknown>` |

##### `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e` (`<unknown>`)

|      % | Samples | Caller                                                                                                               | Location    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |   1,075 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |

##### `grep_searcher::lines::count::h42d344b3d57c49d7` (`<unknown>`)

|     % | Samples | Caller                                                                       | Location    |
| ----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| 94.4% |     237 | `grep_searcher::searcher::core::Core<M,S>::roll::h3121e4548176464a`          | `<unknown>` |
|  5.6% |      14 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0` | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::roll::h3121e4548176464a` (`<unknown>`)

|      % | Samples | Caller                                                                     | Location    |
| -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 100.0% |     237 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672` (`<unknown>`)

|      % | Samples | Caller                                                                     | Location    |
| -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 100.0% |     144 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::free_buffer::h61874990092ada31` (`<unknown>`)

|      % | Samples | Caller                                                            | Location    |
| -----: | ------: | ----------------------------------------------------------------- | ----------- |
| 100.0% |      73 | `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672` | `<unknown>` |

##### `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` (`<unknown>`)

|      % | Samples | Caller                                                       | Location    |
| -----: | ------: | ------------------------------------------------------------ | ----------- |
| 100.0% |       7 | `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` | `<unknown>` |

##### `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` (`<unknown>`)

|      % | Samples | Caller                                                  | Location    |
| -----: | ------: | ------------------------------------------------------- | ----------- |
| 100.0% |       7 | `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b` | `<unknown>` |

##### `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       7 | `rg::main::h79e313687e39562b` | `<unknown>` |

##### `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` (`<unknown>`)

|      % | Samples | Caller                                                   | Location    |
| -----: | ------: | -------------------------------------------------------- | ----------- |
| 100.0% |       6 | `regex_automata::meta::strategy::new::h4b5ea50b93715738` | `<unknown>` |

##### `regex_automata::meta::strategy::new::h4b5ea50b93715738` (`<unknown>`)

|      % | Samples | Caller                                                                    | Location    |
| -----: | ------: | ------------------------------------------------------------------------- | ----------- |
| 100.0% |       6 | `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` | `<unknown>` |

##### `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` (`<unknown>`)

|      % | Samples | Caller                                                           | Location    |
| -----: | ------: | ---------------------------------------------------------------- | ----------- |
| 100.0% |       6 | `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` | `<unknown>` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `rg::main::h79e313687e39562b` (`<unknown>`)

|     % | Samples | Callee                                                                                                                  | Location    |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------- | ----------- |
| 99.1% |   1,481 | `rg::search::search_path::hc9c33e5557259a77`                                                                            | `<unknown>` |
|  0.5% |       7 | `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b`                                                                 | `<unknown>` |
|  0.3% |       5 | `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h41ce0019185441c0` | `<unknown>` |
|  0.1% |       1 | `rg::flags::parse::parse::h63dfba553971baf7`                                                                            | `<unknown>` |

##### `std::sys::backtrace::__rust_begin_short_backtrace::h3ad3a2d3df3e801b` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |   1,494 | `rg::main::h79e313687e39562b` | `<unknown>` |

##### `std::rt::lang_start::{{closure}}::h473ef0186da2d8b5` (`<unknown>`)

|      % | Samples | Callee                                                                 | Location    |
| -----: | ------: | ---------------------------------------------------------------------- | ----------- |
| 100.0% |   1,494 | `std::sys::backtrace::__rust_begin_short_backtrace::h3ad3a2d3df3e801b` | `<unknown>` |

##### `std::rt::lang_start_internal::h472f826eb9e04ba3` (`<unknown>`)

|      % | Samples | Callee                                                | Location    |
| -----: | ------: | ----------------------------------------------------- | ----------- |
| 100.0% |   1,494 | `std::rt::lang_start::{{closure}}::h473ef0186da2d8b5` | `<unknown>` |

##### `__main_void` (`<unknown>`)

|      % | Samples | Callee                                            | Location    |
| -----: | ------: | ------------------------------------------------- | ----------- |
| 100.0% |   1,494 | `std::rt::lang_start_internal::h472f826eb9e04ba3` | `<unknown>` |

##### `_start` (`<unknown>`)

|      % | Samples | Callee        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |   1,494 | `__main_void` | `<unknown>` |

##### `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` (`<unknown>`)

|     % | Samples | Callee                                                                     | Location    |
| ----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 99.9% |   1,480 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` | `<unknown>` |
|  0.1% |       1 | `std::fs::OpenOptions::_open::hbeb7d79a5eaf614f`                           | `<unknown>` |

##### `rg::search::search_path::hc9c33e5557259a77` (`<unknown>`)

|      % | Samples | Callee                                                              | Location    |
| -----: | ------: | ------------------------------------------------------------------- | ----------- |
| 100.0% |   1,481 | `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` | `<unknown>` |

##### `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` (`<unknown>`)

|     % | Samples | Callee                                                                       | Location    |
| ----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| 74.1% |   1,096 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0` | `<unknown>` |
| 16.0% |     237 | `grep_searcher::searcher::core::Core<M,S>::roll::h3121e4548176464a`          | `<unknown>` |
|  9.7% |     144 | `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672`            | `<unknown>` |
|  0.1% |       2 | `grep_searcher::line_buffer::LineBuffer::buffer::hdbb680d5371ba197`          | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0` (`<unknown>`)

|     % | Samples | Callee                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 98.2% |   1,076 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78`                                   | `<unknown>` |
|  1.3% |      14 | `grep_searcher::lines::count::h42d344b3d57c49d7`                                                       | `<unknown>` |
|  0.4% |       4 | `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::hc692d714ac45497e` | `<unknown>` |
|  0.1% |       1 | `grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h6f8e675347bd4f0b`                   | `<unknown>` |

##### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` (`<unknown>`)

|     % | Samples | Callee                                                        | Location    |
| ----: | ------: | ------------------------------------------------------------- | ----------- |
| 99.9% |   1,075 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e` | `<unknown>` |

##### `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` (`<unknown>`)

|      % | Samples | Callee                                                                                                               | Location    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |   1,076 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::roll::h3121e4548176464a` (`<unknown>`)

|      % | Samples | Callee                                           | Location    |
| -----: | ------: | ------------------------------------------------ | ----------- |
| 100.0% |     237 | `grep_searcher::lines::count::h42d344b3d57c49d7` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672` (`<unknown>`)

|     % | Samples | Callee                                                                       | Location    |
| ----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| 50.7% |      73 | `grep_searcher::line_buffer::LineBuffer::free_buffer::h61874990092ada31`     | `<unknown>` |
|  2.8% |       4 | `grep_searcher::line_buffer::LineBuffer::ensure_capacity::h333c7f79dd476085` | `<unknown>` |
|  2.1% |       3 | `grep_searcher::line_buffer::LineBuffer::buffer::hdbb680d5371ba197`          | `<unknown>` |

##### `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` (`<unknown>`)

|     % | Samples | Callee                                                                     | Location    |
| ----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 85.7% |       6 | `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7`           | `<unknown>` |
| 14.3% |       1 | `grep_regex::config::ConfiguredHIR::non_matching_bytes::h428c42950c89243c` | `<unknown>` |

##### `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` (`<unknown>`)

|      % | Samples | Callee                                                                    | Location    |
| -----: | ------: | ------------------------------------------------------------------------- | ----------- |
| 100.0% |       7 | `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` | `<unknown>` |

##### `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b` (`<unknown>`)

|      % | Samples | Callee                                                       | Location    |
| -----: | ------: | ------------------------------------------------------------ | ----------- |
| 100.0% |       7 | `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` | `<unknown>` |

##### `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` (`<unknown>`)

|     % | Samples | Callee                                                                                                     | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------- | ----------- |
| 66.7% |       4 | `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` | `<unknown>` |
| 33.3% |       2 | `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558`                                | `<unknown>` |

##### `regex_automata::meta::strategy::new::h4b5ea50b93715738` (`<unknown>`)

|      % | Samples | Callee                                                                          | Location    |
| -----: | ------: | ------------------------------------------------------------------------------- | ----------- |
| 100.0% |       6 | `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` | `<unknown>` |

##### `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` (`<unknown>`)

|      % | Samples | Callee                                                   | Location    |
| -----: | ------: | -------------------------------------------------------- | ----------- |
| 100.0% |       6 | `regex_automata::meta::strategy::new::h4b5ea50b93715738` | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `rg::main::h79e313687e39562b` ← `std::sys::backtrace::__rust_begin_short_backtrace::h3ad3a2d3df3e801b` ← `std::rt::lang_start::{{closure}}::h473ef0186da2d8b5` ← `std::rt::lang_start_internal::h472f826eb9e04ba3` ← `__main_void` ← `_start`

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 72.0% |   1,075 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e` ← `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` ← `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` ← `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` ← `rg::search::search_path::hc9c33e5557259a77`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 15.9% |     237 | `grep_searcher::lines::count::h42d344b3d57c49d7` ← `grep_searcher::searcher::core::Core<M,S>::roll::h3121e4548176464a` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` ← `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` ← `rg::search::search_path::hc9c33e5557259a77`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  4.9% |      73 | `grep_searcher::line_buffer::LineBuffer::free_buffer::h61874990092ada31` ← `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` ← `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` ← `rg::search::search_path::hc9c33e5557259a77`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  4.3% |      64 | `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` ← `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` ← `rg::search::search_path::hc9c33e5557259a77`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  0.9% |      14 | `grep_searcher::lines::count::h42d344b3d57c49d7` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` ← `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` ← `rg::search::search_path::hc9c33e5557259a77`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  0.3% |       4 | `<std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d` ← `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce` ← `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec` ← `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h41ce0019185441c0`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  0.3% |       4 | `grep_searcher::line_buffer::LineBuffer::ensure_capacity::h333c7f79dd476085` ← `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` ← `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` ← `rg::search::search_path::hc9c33e5557259a77`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.2% |       3 | `grep_searcher::line_buffer::LineBuffer::buffer::hdbb680d5371ba197` ← `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` ← `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` ← `rg::search::search_path::hc9c33e5557259a77`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  0.1% |       2 | `grep_searcher::line_buffer::LineBuffer::buffer::hdbb680d5371ba197` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` ← `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` ← `rg::search::search_path::hc9c33e5557259a77`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  0.1% |       2 | `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::hc692d714ac45497e` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` ← `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` ← `rg::search::search_path::hc9c33e5557259a77`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.1% |       1 | `rg::flags::hiargs::HiArgs::from_low_args::h3b55c9d124c8fe0b` ← `rg::flags::parse::parse::h63dfba553971baf7`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  0.1% |       1 | `dlmalloc` ← `realloc` ← `__rustc[de2ca18b4c54d5b8]::__rdl_realloc` ← `__rustc[de2ca18b4c54d5b8]::__rust_realloc` ← `alloc::raw_vec::finish_grow::h883a8d31765632bb` ← `alloc::raw_vec::RawVec<T,A>::grow_one::h1919c1b59e650a69` ← `regex_automata::nfa::thompson::compiler::Utf8Compiler::compile_from::h3b9cb06d69b7c19a` ← `regex_automata::nfa::thompson::compiler::Utf8Compiler::add::h086c42d494bc3b44` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` ← `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` ← `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` ← `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b` |
|  0.1% |       1 | `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` ← `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` ← `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` ← `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b`                                                                                                                                                                                                                                                                                                                                                    |
|  0.1% |       1 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` ← `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` ← `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` ← `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b`                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.1% |       1 | `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6` ← `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` ← `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` ← `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.1% |       1 | `regex_automata::nfa::thompson::builder::Builder::add_range::ha0cf890db9ce3ddb` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` ← `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` ← `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` ← `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b`                                                                                                                                                                                                                                                                                                                                |
|  0.1% |       1 | `dlfree` ← `realloc` ← `__rustc[de2ca18b4c54d5b8]::__rdl_realloc` ← `__rustc[de2ca18b4c54d5b8]::__rust_realloc` ← `alloc::raw_vec::finish_grow::h883a8d31765632bb` ← `alloc::raw_vec::RawVec<T,A>::grow_one::h3650b60bef38754f` ← `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6` ← `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` ← `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` ← `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  0.1% |       1 | `malloc` ← `__rustc[de2ca18b4c54d5b8]::__rdl_alloc` ← `__rustc[de2ca18b4c54d5b8]::__rust_alloc` ← `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd` ← `grep_regex::non_matching::remove_matching_bytes::h466c403f2dec8f64` ← `grep_regex::non_matching::remove_matching_bytes::h466c403f2dec8f64` ← `grep_regex::config::ConfiguredHIR::non_matching_bytes::h428c42950c89243c` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` ← `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` ← `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.1% |       1 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc` ← `std::sys::fs::wasi::File::open::h8a7338de04990a87` ← `std::fs::OpenOptions::_open::hbeb7d79a5eaf614f` ← `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` ← `rg::search::search_path::hc9c33e5557259a77`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  0.1% |       1 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` ← `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` ← `rg::search::search_path::hc9c33e5557259a77`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
